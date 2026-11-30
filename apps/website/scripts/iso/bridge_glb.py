#!/usr/bin/env python3
# Run: python3 scripts/iso/bridge_glb.py <out-dir>   (needs build123d). Writes bridge-{clip,housing,board,cover}.glb.
# Note: export_gltf drops each part's Pos() offset and wraps a Z-up->Y-up root; the viewer re-centres each part on plan
# and re-applies the CAD stack heights (see docs/studies/home-round3/bridge3d.js).
# Export the IIoT Bridge CAD model (same geometry as apps/website/scripts/iso/draw.py) as one GLB per part.
import sys, pathlib
from build123d import Box, Cylinder, Pos, fillet, Axis, Align, export_gltf
MIN = (Align.CENTER, Align.CENTER, Align.MIN)
rounded = lambda l, w, h, r: fillet(Box(l, w, h, align=MIN).edges().filter_by(Axis.Z), r)
BL, BW = 104, 72
clip = Box(BL * 0.7, 14, 4, align=MIN) + Pos(0, -9, 0) * Box(BL * 0.7, 3, 7, align=MIN) + Pos(0, 9, 0) * Box(BL * 0.7, 3, 7, align=MIN)
housing = rounded(BL, BW, 22, 6) - Pos(0, 0, 2) * rounded(BL - 5, BW - 5, 22, 4)
housing = housing - Pos(-BL / 2 + 1, -12, 8) * Box(6, 30, 8, align=MIN)
bboard = Box(BL - 10, BW - 10, 1.6, align=MIN)
for i in range(6):
    bboard = bboard + Pos(-BL / 2 + 12, -22 + i * 8.6, 1.6) * Box(9, 7.5, 8, align=MIN)
bboard = bboard + Pos(10, -12, 1.6) * Box(16, 16, 2.6, align=MIN)
bboard = bboard + Pos(30, 18, 1.6) * Box(16, 12, 2.2, align=MIN)
bboard = bboard + Pos(30, -4, 1.6) * Box(12, 11, 1.8, align=MIN)
bboard = bboard + Pos(44, -22, 1.6) * Cylinder(3, 9, align=MIN)
bcover = rounded(BL, BW, 6, 6) - Pos(8, 8, 5) * rounded(42, 22, 1.2, 2)
for i in range(2):
    bcover = bcover - Pos(-26 + i * 8, 18, 5) * Cylinder(2, 1.2, align=MIN)
bcover = bcover - Pos(-26, -18, 5) * Box(18, 3, 1.2, align=MIN) - Pos(-26, -24, 5) * Box(18, 3, 1.2, align=MIN)
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
for name, shape, z in [('clip', clip, -8), ('housing', housing, 0), ('board', bboard, 2), ('cover', bcover, 22)]:
    export_gltf(Pos(0, 0, z) * shape, str(out / f'bridge-{name}.glb'), binary=True, linear_deflection=0.05, angular_deflection=0.2)
    print(name, (out / f'bridge-{name}.glb').stat().st_size)
