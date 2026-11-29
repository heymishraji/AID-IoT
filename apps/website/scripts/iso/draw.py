#!/usr/bin/env python3
"""AID isometric line drawings (SKILL.md §12): one CAD model, exact hidden-line removal, every view projected.

Writes components/drawings/<name>.json for the site:
  { viewBox, assembled: {ol, in}, parts: [{name, label, hot, lift, face, ol, in}] }
`assembled` is the true drawing of the closed device. `parts` are drawn one by one with a paper fill so they can
slide apart along the vertical axis (an isometric explode is a pure vertical move on screen).

Style: true isometric (azimuth 45°, elevation 35.264°), outline 2 px, interior 1 px, tangent seams dropped,
one copper part at most. Run: python3 scripts/iso/draw.py   (needs: pip install build123d shapely)
"""
import json, math, pathlib
from build123d import Box, Cylinder, Pos, Compound, fillet, Axis, Align, GeomType
from shapely.geometry import LineString, Point
from shapely.ops import polygonize, unary_union
from OCP.HLRAlgo import HLRAlgo_Projector
from OCP.HLRBRep import HLRBRep_Algo, HLRBRep_HLRToShape
from OCP.TopExp import TopExp_Explorer
from OCP.TopAbs import TopAbs_ShapeEnum
from OCP.BRepLib import BRepLib
from OCP.gp import gp_Ax2, gp_Ax1
from build123d import Vector, Edge
from build123d.topology import downcast

OUT = pathlib.Path(__file__).resolve().parents[2] / 'components' / 'drawings'
EYE, UP, S = (1, -1, 1), (0, 0, 1), 3.2  # S = px per mm
LIFT = S * math.cos(math.radians(35.264))  # world +Z mm -> screen px up
MIN = (Align.CENTER, Align.CENTER, Align.MIN)


def hlr(shape):
    algo = HLRBRep_Algo(); algo.Add(shape.wrapped)
    eye = Vector(EYE); d = eye.normalized()
    ax = gp_Ax2(); ax.SetAxis(gp_Ax1(eye.to_pnt(), d.to_dir())); ax.SetYDirection(Vector(UP).normalized().to_dir())
    algo.Projector(HLRAlgo_Projector(ax)); algo.Update(); algo.Hide()
    h = HLRBRep_HLRToShape(algo)
    def ex(c):
        out = []
        if c.IsNull(): return out
        e = TopExp_Explorer(c, TopAbs_ShapeEnum.TopAbs_EDGE)
        while e.More():
            x = downcast(e.Current()); BRepLib.BuildCurves3d_s(x, 1e-6); out.append(Edge(x)); e.Next()
        return out
    return ex(h.VCompound()) + ex(h.OutLineVCompound())  # visible sharp edges + silhouettes; seams dropped


def pts(ed, n=20):
    k = 1 if ed.geom_type == GeomType.LINE else n
    return [(ed.position_at(t / k).X * S, -ed.position_at(t / k).Y * S) for t in range(k + 1)]


def path(edges):
    return ' '.join('M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts(e)) for e in edges)


def split(edges, boundary):
    ol, inn = [], []
    for e in edges:
        m = e.position_at(0.5)
        (ol if boundary.distance(Point(m.X * S, -m.Y * S)) < 0.4 else inn).append(e)
    return ol, inn


def silhouette(edges):
    ls = unary_union([LineString(pts(e)) for e in edges])
    poly = unary_union(list(polygonize(ls)) + [ls.buffer(0.05)])
    return unary_union([g for g in getattr(poly, 'geoms', [poly])])


def drawing(name, parts, pad=24):
    """parts: list of (label, shape, z_assembled_mm, explode_mm, hot)."""
    placed = [Pos(0, 0, z) * s for _, s, z, _, _ in parts]
    asm_edges = hlr(Compound(children=placed))
    asm_sil = unary_union([silhouette(hlr(p)).boundary for p in placed])
    a_ol, a_in = split(asm_edges, asm_sil)
    out, allpts = [], [p for e in asm_edges for p in pts(e)]
    for (label, _, _, explode, hot), p in zip(parts, placed):
        edges = hlr(p); sil = silhouette(edges); ol, inn = split(edges, sil.boundary)
        face = ' '.join('M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in g.exterior.coords) + 'Z' for g in getattr(sil, 'geoms', [sil]))
        lift = explode * LIFT
        allpts += [(x, y - lift) for e in edges for x, y in pts(e)]
        rx, ry = max((pt for e in edges for pt in pts(e)), key=lambda q: q[0])  # right-hand corner of the part
        out.append(dict(label=label, hot=hot, lift=round(lift, 1), face=face, ol=path(ol), **{'in': path(inn)},
                        anchor=[round(rx, 1), round(ry, 1)]))
    ax_, ay_ = [p[0] for e in asm_edges for p in pts(e)], [p[1] for e in asm_edges for p in pts(e)]
    avb = [round(min(ax_) - pad), round(min(ay_) - pad), round(max(ax_) - min(ax_) + 2 * pad), round(max(ay_) - min(ay_) + 2 * pad)]
    xs, ys = [p[0] for p in allpts], [p[1] for p in allpts]
    vb = [round(min(xs) - pad), round(min(ys) - pad), round(max(xs) - min(xs) + 2 * pad), round(max(ys) - min(ys) + 2 * pad)]
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f'{name}.json').write_text(json.dumps(dict(viewBox=vb, assembledViewBox=avb, assembled={'ol': path(a_ol), 'in': path(a_in)}, parts=out)))
    print(f'{name}: {len(out)} parts, viewBox {vb}')


# ---- Cold-room sensor (AID Fresh style wall unit; dimensions illustrative, not a spec) ----
L, W = 92, 62
rounded = lambda l, w, h, r: fillet(Box(l, w, h, align=MIN).edges().filter_by(Axis.Z), r)
mount = rounded(L, W, 12, 8) - Pos(0, 0, 2) * rounded(L - 5, W - 5, 12, 6)
for x in (-30, 30):
    mount = mount - Pos(x, 0, 0) * Cylinder(2.6, 2, align=MIN)
battery = fillet(Box(54, 30, 14, align=MIN).edges().filter_by(Axis.X), 3)
board = Box(L - 10, W - 10, 1.6, align=MIN)
board = board + Pos(-22, -6, 1.6) * Box(14, 14, 2.4, align=MIN) + Pos(6, 12, 1.6) * Box(18, 8, 3, align=MIN)
sensor_chip = Pos(28, -12, 1.6) * Box(9, 9, 3.5, align=MIN)
board = board + sensor_chip
cover = rounded(L, W, 10, 8) - Pos(-10, 4, 9) * rounded(44, 22, 1.2, 3)
for i in range(4):
    cover = cover - Pos(26 + i * 0, -16 + i * 6, 9) * Box(14, 2.2, 1.2, align=MIN)
cover = cover - Pos(30, 18, 9) * Cylinder(2.2, 1.2, align=MIN)

drawing('sensor', [
    ('Wall mount', mount, 0, 0, False),
    ('Battery', battery, 2, 30, False),
    ('Sensor board (temperature, door)', board, 10, 64, True),
    ('Front cover and display', cover, 12, 118, False),
])

# ---- Gateway (wall unit with antenna) ----
gw = rounded(46, 30, 78, 5) + Pos(14, 0, 78) * Cylinder(3, 30, align=MIN) + Pos(-8, 0, 40) * Box(18, 31, 14, align=MIN)
drawing('gateway', [('Gateway', gw, 0, 0, False)], pad=12)

# ---- GPS tracker (wired unit with a cable gland; illustrative) ----
from build123d import Rot
tracker = rounded(64, 40, 16, 6) - Pos(18, 8, 15) * Cylinder(2.2, 1.2, align=MIN)
tracker = tracker - Pos(-12, 0, 15) * rounded(26, 14, 1.2, 2)
tracker = tracker + Pos(-32, 0, 8) * (Rot(0, 90, 0) * Cylinder(4, 10)) + Pos(-44, 0, 8) * (Rot(0, 90, 0) * Cylinder(2, 18))
drawing('tracker', [('GPS tracker', tracker, 0, 0, False)], pad=12)

# ---- Reefer truck (simplified, unbranded; illustrative) ----
def wheel(x, y):
    return Pos(x, y, 9) * (Rot(90, 0, 0) * Cylinder(9, 7))
cab = Pos(58, 0, 12) * fillet(Box(34, 46, 40, align=MIN).edges().filter_by(Axis.X), 4)
cab = cab - Pos(74, 0, 34) * Box(3, 40, 14, align=MIN)
reefer = Pos(-12, 0, 14) * Box(104, 50, 52, align=MIN)
unit = Pos(36, 0, 50) * Box(6, 30, 14, align=MIN)
chassis = Pos(10, 0, 8) * Box(150, 40, 6, align=MIN)
truck = chassis + cab + reefer + unit
for x in (-46, -26, 62):
    for y in (-23, 23):
        truck = truck + wheel(x, y)
drawing('truck', [('Reefer truck', truck, 0, 0, False)], pad=12)

# ---- Custom electronics board (Connected Machines; illustrative) ----
pcb = Box(90, 60, 2, align=MIN)
pcb = pcb + Pos(-22, 8, 2) * Box(22, 22, 4, align=MIN) + Pos(14, 14, 2) * Box(30, 12, 6, align=MIN)
pcb = pcb + Pos(26, -16, 2) * Box(16, 14, 9, align=MIN) + Pos(-30, -20, 2) * Cylinder(5, 12, align=MIN)
for i in range(6):
    pcb = pcb + Pos(-8 + i * 5, -22, 2) * Box(2.5, 6, 3, align=MIN)
drawing('board', [('Electronics board', pcb, 0, 0, False)], pad=12)

# ---- Tablet with a dashboard (Business Software; illustrative) ----
tab = fillet(Box(96, 66, 6, align=MIN).edges().filter_by(Axis.Z), 6)
tab = tab - Pos(0, 0, 5) * fillet(Box(86, 56, 1.2, align=MIN).edges().filter_by(Axis.Z), 3)
for i, h in enumerate([10, 18, 14, 24]):
    tab = tab + Pos(-30 + i * 10, -14, 4.8) * Box(6, 4, 0.01 + h * 0.06, align=MIN)
tab = tab + Pos(18, 6, 4.8) * Box(30, 20, 0.4, align=MIN)
drawing('tablet', [('Tablet with dashboard', tab, 0, 0, False)], pad=12)

# ---- IIoT Bridge (industrial protocol gateway; proportions illustrative, features from the product page) ----
BL, BW = 104, 72
clip = Box(BL * 0.7, 14, 4, align=MIN) + Pos(0, -9, 0) * Box(BL * 0.7, 3, 7, align=MIN) + Pos(0, 9, 0) * Box(BL * 0.7, 3, 7, align=MIN)
housing = rounded(BL, BW, 22, 6) - Pos(0, 0, 2) * rounded(BL - 5, BW - 5, 22, 4)
housing = housing - Pos(-BL / 2 + 1, -12, 8) * Box(6, 30, 8, align=MIN)  # terminal opening
bboard = Box(BL - 10, BW - 10, 1.6, align=MIN)
for i in range(6):  # pluggable terminal blocks (RS-485, RS-232, power)
    bboard = bboard + Pos(-BL / 2 + 12, -22 + i * 8.6, 1.6) * Box(9, 7.5, 8, align=MIN)
bboard = bboard + Pos(10, -12, 1.6) * Box(16, 16, 2.6, align=MIN)          # processor
bboard = bboard + Pos(30, 18, 1.6) * Box(16, 12, 2.2, align=MIN)          # SIM holder
bboard = bboard + Pos(30, -4, 1.6) * Box(12, 11, 1.8, align=MIN)          # micro-SD
bboard = bboard + Pos(44, -22, 1.6) * Cylinder(3, 9, align=MIN)           # antenna connector
bcover = rounded(BL, BW, 6, 6) - Pos(8, 8, 5) * rounded(42, 22, 1.2, 2)   # OLED window
for i in range(2):
    bcover = bcover - Pos(-26 + i * 8, 18, 5) * Cylinder(2, 1.2, align=MIN)  # status LEDs
bcover = bcover - Pos(-26, -18, 5) * Box(18, 3, 1.2, align=MIN) - Pos(-26, -24, 5) * Box(18, 3, 1.2, align=MIN)
drawing('bridge', [
    ('DIN-rail clip', clip, -8, 0, False),
    ('Housing', housing, 0, 22, False),
    ('Board: Modbus, RS-485, 4G, micro-SD', bboard, 2, 58, True),
    ('Front cover and display', bcover, 22, 96, False),
], pad=24)

# ---- Produce crate with a per-item freshness label (AidFresh; illustrative) ----
crate = Box(80, 56, 34, align=MIN) - Pos(0, 0, 3) * Box(74, 50, 34, align=MIN)
for z in (10, 20):
    crate = crate - Pos(0, -28, z) * Box(60, 4, 5, align=MIN)
crate = crate + Pos(-22, -28.6, 6) * Box(24, 0.6, 16, align=MIN)  # label on the front face
drawing('crate', [('Crate with freshness label', crate, 0, 0, False)], pad=12)
