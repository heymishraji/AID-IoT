# 22 — Isometric line illustration: exploded and assembled product drawings

Date: 2026-11-29. Status: research plus a working proof of concept (run in this cloud container). Not yet a
brand rule. Author: research agent for the owner.

**Plain-language summary.** The owner wants product drawings in a clean, technical, isometric line style
(service-manual or Apple/Framework/Teenage Engineering exploded views) that agents and people can make the same
way for every AID product, for the website (static and animated on scroll), datasheets and slides.

- The **agent skills** that exist today are inspiring but none fits as-is. The best ones (Anatomy, iso-figure)
  draw by hand-placing shapes and sorting them by depth. They do no real hidden-line removal and have their own
  look, not AID's.
- **AI image models and LoRAs** produce raster pictures that invent parts and change between runs. The good
  line-art LoRAs carry a FLUX.1-dev non-commercial licence. They are not usable for product truth.
- The most consistent route is **a CAD kernel doing true hidden-line removal**: build123d (Python, Apache-2.0, on
  OpenCascade) projects a 3D model to an exact isometric view and splits the edges into silhouette, sharp,
  tangent and hidden lines. A small AID script then writes brand-styled SVG.
  **I built and ran this here** (no GPU, about 3 s per drawing). It produces service-manual-quality line art of an
  exploded GPS tracker (section 6).
- When no CAD exists, the same script models the device from measured dimensions with boxes, cylinders and
  fillets. That is the fallback, and it is the same pipeline, not a different style.
- For the web, each part is exported as its own SVG group with a paper-coloured fill. GSAP ScrollTrigger slides
  the groups apart along the screen's vertical axis, which is exactly the isometric explode direction. No WebGL
  is needed. three.js line rendering is kept for one optional orbitable hero.

**Conflict to resolve first.** The shipped brand skill says *"No isometric scenes and no soft duotone blobs (both
excluded by the study)"* (`packages/brand-library/brands/aid-iot/skills/aid-iot-brand/SKILL.md` §illustration,
line 545). Research 14 excluded isometric because it is "hard to draw correctly by hand in SVG". This report
removes that reason: nobody draws it by hand. The proposal is to keep the orthographic **signal schematic** for
states, mechanisms and UI, and to add **isometric product line drawings** as a second, separate family used
**only for hardware anatomy** (product pages, datasheets, decks). The owner must log this in `docs/DECISIONS.md`
before the skill changes.

Legend: **[verified]** = fetched or run in this session; **[unverified]** = from a directory/mirror page or
from memory, not confirmed at source; **[ran]** = executed in this container.

---

## 1. What "good" looks like (exemplars)

| Exemplar | What to learn | URL | Status |
|---|---|---|---|
| Apple Self Service Repair manuals | Each manual has an "Exploded View" section: thin uniform lines, no shading, parts on one axis, callout numbers | https://support.apple.com/self-service-repair ; e.g. https://support.apple.com/en-gb/123029 | Section names [verified via search]; drawings not inspected |
| iFixit teardowns and guides | Real part breakdowns to model from. Framework guides show the module order | https://www.ifixit.com/Teardown/Framework+Laptop+Teardown/145124 ; https://guides.frame.work/Guide/Checking+out+the+inside+of+a+Framework+Laptop/101 | [verified via search] |
| Framework Computer | Publishes CAD and drawings on GitHub (docs CC BY 4.0, per search). Proof that a CAD-first brand gets drawings "for free" | https://github.com/FrameworkComputer/Mainboard ; https://knowledgebase.frame.work/availability-of-schematics-and-boardviews-BJMZ6EAu | [unverified licence scope] |
| Teenage Engineering | Official manuals use precise line drawings for step sequences; product site uses clean renders | https://teenage.engineering/_img/676030a8ef599a28c8bc97cf_original.pdf | Style claim [unverified] |
| Enes Ozturk, *dimensional-drawing* | Apple accessory-sheet style for UI components; companion motion skill animates the sheet into an exploded isometric (strokes draw first, fills fade in, layers staggered ~0.1 s) | https://github.com/enesozturk/dimensional-drawing | [verified] MIT, ~2.3k stars |
| Ather (from research 20) | Scroll-led feature reveals, callouts tied to parts | https://www.atherenergy.com | from research 20 |
| Vercel, Linear, Stripe technical graphics | Hairline isometric/axonometric diagrams, one accent, generous air | see research 14 | not re-fetched |
| Nothing, Rivian | Exploded/transparent product storytelling (renders, not line art) | nothing.tech, rivian.com | [unverified] not fetched |

**Common traits of the good ones** (these become the rules in section 7):
1. One projection for the whole family, never mixed.
2. Two line weights: a heavier outline (silhouette) and a lighter interior edge. No shading, or one flat tint.
3. Tangent seams (where a fillet meets a flat face) are **not drawn**. This is the single biggest
   "CAD export vs illustration" tell.
4. Parts move apart on **one axis**, the assembly axis, in assembly order, with even visual gaps.
5. Labels sit outside the object on thin leaders that end in a dot on the part.
6. One accent colour, used only on the part the text is about.

---

## 2. Agent skills, prompts and MCP servers

Repository stats come from the github.com page (the GitHub API is blocked in this container). Treat star
counts as approximate.

| Skill | What it makes | Method | Explode? | Licence / health | Fit for AID |
|---|---|---|---|---|---|
| **Anatomy** (wheresryan22/anatomy) — https://github.com/wheresryan22/anatomy | Interactive isometric figures of machines: SVG, SVG+WebGL, 3D beta; HTML, lone `.svg`, React/Next components, A4 PDF | Hand-built world-unit geometry, camera az 45° / el 30°, **solid four-tone shaded parts**, painter's-order sort with an audit script. "No see-through edges and no dashed hidden lines" | Raptor example explodes into 11 assemblies | MIT © 2026, ~29.7k stars, 153 commits [verified] | **Reference only.** Shaded, not line art; 30° elevation is not true isometric; 40–150 hand-placed parts per figure. Its `--audit` idea (check depth order and clearance in every frame) is worth copying. |
| **iso-figure** (MrBongoC/ai-iso-skill) — https://skillsllm.com/skill/ai-iso-skill | Single HTML file with a **hairline** isometric SVG on a numbered plate; parts respond to presses | 30° iso matrix, flat shapes placed on face planes with SVG `matrix()`, `stroke-width:1` + `vector-effect:non-scaling-stroke`, painter's order (x+y then z), light theme `#f6f6f5` panel | No | MIT, ~331 stars, added 2026-10-05 [verified via SKILL.md fetch] | **Closest look**, but limited to boxy primitives drawn by hand. Borrow: non-scaling hairlines, painter order, reduced-motion handling. |
| **teardown** and **technical-drawing** (jakubkrehel) — https://www.ui-skills.com/skills/jakubkrehel/teardown | Exploded axonometric with an assembled-view switch, part fills, annotations; preview page with SVG/PNG/PDF | "Build one model, then project every view from it"; keeps `evidence.md` per feature | Yes, viewer toggle | Listed in directories with `npx skills add https://github.com/jakubkrehel/skills --skill teardown`, but **not in the repo's current skill list** and the raw path 404s [verified 2026-11-29] | **Right philosophy** (one model, all views projected, evidence log), but the skill could not be obtained. Possibly removed or renamed. |
| **dimensional-drawing (+ -motion)** (enesozturk) — https://github.com/enesozturk/dimensional-drawing | Apple-style dimensional sheets of **UI components**; motion companion animates layers rising into an exploded isometric | SVG drawn once, camera wrapper keyframed; Playwright + ffmpeg headless path | Layers rise ~4.2–7.2 s | MIT, ~2.3k stars [verified] | Good **motion choreography reference** (strokes before fills, 0.1 s stagger). Not for hardware. |
| **technical-wireframe-info-layout** (MengTo/Skills) — https://tessl.io/registry/skills/github/MengTo/Skills/technical-wireframe-info-layout | Dark monochrome layout around an exploded wireframe object with info pills and dashed connectors | three.js or SVG/canvas line work | Yes (layered primitives) | Licence not stated [verified page] | Dark-only. Reference for label pills and connectors. |
| **teardown** (elvarofficial) — https://raw.githubusercontent.com/elvarofficial/teardown/main/README.md | Offline HTML 3D simulator of a machine, video tour, sound | three.js inlined, Playwright, ffmpeg | "Opens the part doing the work" | MIT [verified] | Not line art. |
| iso-scene (vm0-ai), isometric-design (sickn33), isometric-ops (0xdarkmatter), svg-illustration (narumiruna) | Flat editorial iso scenes, principles, game assets, generic SVG | — | No | from directory pages [unverified] | Not fit (scene/stock style, the "isometric stock" risk research 14 warned about). |

**MCP servers:** none found that output hidden-line isometric drawings. CAD MCP servers exist (e.g. for
FreeCAD/OpenSCAD) but add nothing over calling build123d directly in a container [unverified, not evaluated].

### 2.1 Image models, LoRAs and prompt guides

| Model / guide | Notes | Licence | Verdict |
|---|---|---|---|
| `jeremytai/techlinedrawing` (FLUX.1-dev LoRA) — https://huggingface.co/jeremytai/techlinedrawing | Trigger `techlinedrawing`; pen-and-ink, patent-illustration style | FLUX.1-dev **non-commercial** [verified] | Moodboards only |
| `fofr/flux-cross-section` — https://huggingface.co/fofr/flux-cross-section | Trigger `XSEC`, "exploded illustration" prompts | FLUX.1-dev non-commercial [verified] | Moodboards only |
| `obsidianab/flux_lineart` — https://huggingface.co/obsidianab/flux_lineart | Generic line art, no card detail | unclear | No |
| Isometric LoRAs (strangerzonehf Flux-Isometric-3D, Leon1000 ISOMETRIC-REDMOND) | Shaded 3D-ish renders, not line art | various | No |
| Midjourney "exploded view" style / prompt guides — https://midlibrary.io/styles/exploded-view ; https://blog.printpal.io/how-to-generate-stunning-exploded-view-blueprint-images-from-any-product-photo-free-prompt-included/ | Recipe: "exploded isometric technical line drawing, black ink linework, pure white background, no colour, no shading, 3/4 view, `--style raw`" | MJ terms | Sketching a layout only |

**Why AI images are out for final art:** raster output (needs tracing, which gives wobbly lines). It invents
ports, screws and antennas, which breaks the skill's "never invent ports, antennas or screens" rule. A second
run gives a different object. Line weight and angle drift. Non-commercial licences on the best LoRAs. No GPU
here anyway. Allowed use: a throwaway thumbnail to agree a composition, never published.

---

## 3. Code approaches that render line drawings from 3D

| Approach | Hidden-line removal | Vector out | Silhouette vs interior | Runs here (Linux, Node + Python, no GPU) | Licence | Verdict |
|---|---|---|---|---|---|---|
| **build123d `project_to_viewport` / OCCT HLRBRep** — https://build123d.readthedocs.io | **Exact, analytic** (B-rep), across all parts of an assembly | Yes: `ExportSVG` with layers, `LineType` (incl. `ISO_DASH`), line weight/colour; or your own writer | OCCT returns separate sets: sharp (`VCompound`), **tangent/smooth (`Rg1LineVCompound`)**, outline of curved faces (`OutLineVCompound`), hidden (`HCompound`…) | **Yes [ran]**: `pip install build123d` 0.13.0 (OCP wheels), ~3 s per drawing | Apache-2.0 [verified] | **Recommended core** |
| CadQuery `exporters.export(..., 'svg', opt={projectionDir, showHidden, strokeWidth, strokeColor, hiddenColor, focus})` — https://cadquery.readthedocs.io/en/stable/importexport.html | Exact (same OCCT kernel) | Yes, single style | No class split; up-vector control is poor (issue #1685) | Should (pip) [not run] | Apache-2.0 | Workable, less control than build123d |
| FreeCAD TechDraw | Exact; ISO views, dashed hidden, balloons | SVG/PDF | Yes (visible/hidden/smooth/seam toggles) | Heavy (apt/AppImage, GUI-oriented) [not run] | LGPL | Good for engineers, poor for agents |
| Blender Freestyle + "Freestyle SVG Exporter" add-on — https://docs.blender.org/manual/en/latest/addons/render/render_freestyle_svg.html | Image-space; line sets by visibility (visible/hidden) | SVG, but "a one-on-one translation is not possible", fills unreliable | Yes (silhouette, crease, border edge types) | `bpy` wheel possible, CPU render slow [not run] | GPL | Powerful but fiddly, and mesh-based (needs good topology) |
| Blender Grease Pencil **Line Art** modifier → SVG | Yes | SVG/PDF; past bugs with ortho cameras (T86942) and modifiers not exported | Yes | as above | GPL | Not dependable for automation |
| **three.js `EdgesGeometry(geo, thresholdAngle)` + `LineSegments2`/`LineMaterial`** (fat lines, `worldUnits`) | Only via depth test against a white mesh (`polygonOffset`). **Raster**, not vector | No (screen pixels) | Crease edges only; silhouettes of curved surfaces missing unless you add an outline pass | Browser [three 0.187.0 MIT verified] | MIT | **Web hero only** (orbit, live). Look close to, but not identical to, the SVG. |
| three.js LDraw conditional lines (`LDrawConditionalLineMaterial` in `examples/jsm/materials`) / drei `<Edges>` | Depth-tested; conditional lines give view-dependent silhouettes on curved meshes | No | Yes (conditional = silhouette) | Browser | MIT | Best real-time line look for curved bodies |
| three.js `SVGRenderer` (`examples/jsm/renderers/SVGRenderer.js`) | **None**: sorts whole triangles (painter's), `overdraw` hack | Yes | No | Browser/jsdom | MIT | No: triangle soup, not line art |
| `three-svg-renderer` (LokiResearch) | Yes (experimental) | Yes | Yes | Browser | **GPL-3.0**, last release 2023 [verified npm] | No (licence and stale) |
| **three-edge-projection** (gkjohnson) — https://github.com/gkjohnson/three-edge-projection | Yes, BVH-accelerated edge trimming; visible + hidden sets; "draw-through"; silhouette mesh via clipper2 | Line geometry → you write SVG | Per-mesh line ranges for styling (June 2026) | Browser (WebGPU demo); install from GitHub only — **npm package unpublished 2025-10-28** [verified] | licence [unverified] | Promising JS-only alternative; watch it |
| OpenSCAD `projection()` | Only a 2D shadow/section, no HLR of a 3D view | SVG | No | apt | GPL | No |

**Why OCCT/build123d wins for consistency.** It works on exact B-rep surfaces, not triangles. So curves come out as
real arcs and ellipses, silhouettes of cylinders are exact, and the kernel itself tells you which edges are
tangent seams, so they can be dropped. Mesh-based tools (Blender, three.js) need angle thresholds that change per
model. That is where the inconsistency comes from.

## 4. Pure-SVG / JS isometric libraries

| Library | What it is | Line-art exploded views? | Health [verified npm] |
|---|---|---|---|
| **heerich** (meodai) | Voxel scenes → SVG polygons; `isometric` camera (pitch 35.264°), CSS-styleable faces, built-in occlusion culling, clip planes with `cutLine` | Box/voxel shapes only; good for **diagrammatic** iso blocks, not product geometry | 0.21.0, MIT, updated 2026-11-07 (active) |
| isomer (jdan) | Canvas isometric primitives | Canvas, filled, no lines | 0.2.6, MIT, last 2022 |
| obelisk.js | Pixel-art isometric on canvas | No | 1.2.2, MIT, last 2022 |
| Zdog (metafizzy) | Round, flat pseudo-3D, canvas/SVG | Stylised, no HLR; cute not technical | 1.1.3, MIT, last 2022 |
| `iso-svg` | — | — | Not on npm |

**Verdict:** none can draw a real product from real dimensions with correct occlusion of curved parts. heerich
is the one live option, useful for isometric **system** diagrams (rack, cabinet, site blocks) if the owner ever
wants them. It is not for product anatomy.

---

## 5. Recommended pipeline: "AID line drawing" (build123d → classified HLR → brand SVG)

```
model.py (build123d)        parts.yaml                     scripts/iso/draw.py              outputs
 real STEP import  ──┐       name, order, explode,   ──►   1 global HLR (assembled)   ──►  <p>-assembled.svg
 or measured model ──┴──►    accent part, labels           2 per-part HLR + fill      ──►  <p>-exploded.svg
                                                           3 classify edges                <p>-layers.svg  (web, data-part groups)
                                                           4 write SVG with CSS classes    <p>-print.pdf / .png@2x
                                                           5 lint + Chrome screenshot      contact sheet at 360/768/1440
```

### 5.1 Camera
- **True isometric**: eye direction `(1, −1, 1)` looking at the assembly origin, up = +Z. That is azimuth 45°,
  elevation 35.264° (atan(1/√2)). Pass `look_at=(0,0,0)` explicitly. build123d otherwise centres each shape
  on itself, and separately projected parts stop lining up [found in the proof of concept].
- Orientation: the device's front (ports, LEDs, label) faces the viewer's **left-front** face. Use the mirrored
  view `(−1, −1, 1)` only when the hero features are on the other side, and then for the whole product family.
- Never perspective (`focus` unset). Never dimetric "because it looks nicer" for one product: consistency first.

### 5.2 Line classes and weights
Weights are set in CSS with `vector-effect: non-scaling-stroke`, so they stay constant at any display size.
Geometry is in mm × 4 px.

| Class | Source edges | Screen (web, slides) | Print (datasheet, ISO 128 pair) | Colour |
|---|---|---|---|---|
| `.ol` outline | Each part's **silhouette** (boundary of its projected area) and curved-surface outlines | **2 px** (≥640 px wide art), 1.5 px below 480 px | 0.35 mm | ink `#24211D` |
| `.in` interior | Visible sharp edges inside the silhouette | **1 px** | 0.18 mm | ink `#24211D` |
| (dropped) | Tangent/smooth edges (`Rg1Line`) | not drawn | not drawn | — |
| `.hid` hidden | `HCompound` + `OutLineHCompound` | **Off by default.** On only for an "inside view": 1 px, dash 3/3 | 0.18 mm dashed | ink-3 grey (neutral 400/500), never copper |
| `.ax` travel/centre | Explode axis lines between parts | 0.75 px, dash 8/3/1/3 | 0.13 mm dash-dot | neutral 300 |
| `.ldr` leader | Label leaders | 0.75 px ending in a 3 px dot on the part (matches the skill) | 0.13 mm | ink |

This keeps the brand skill's "2 px ink + one secondary weight" rule (2 / 1), with leaders at the skill's 0.75 px.

### 5.3 Faces and colour
- Faces: **paper white `#FFFFFF`** fill on every part (this hides what is behind in layered mode), on a warm
  page background. No shading and no gradients. Optional single flat tint (neutral 50) on top faces only if a
  datasheet needs more separation. Decide that once, not per drawing.
- **Copper `#A74F21`** on the one part the caption is about: stroke of `.ol` and `.in` in copper, optional 6–8%
  copper tint fill. At most one accent part per drawing (the skill's "copper ≤ 20% and only on what to look at first").
- Logo colours (orange `#FF9A04`, green `#37A955`, blue `#4586F3`) only as **small signal marks**: an LED dot, a
  radio-link glyph, a status pip. Never on whole parts, never more than one per drawing.
- Labels: live SVG text, Archivo 500, 12–14 px, sentence case. Values in the data face with units
  ("2000 mAh Li-ion").

### 5.4 Explode rules
- Explode along the **assembly axis only** (usually +Z), in **assembly order** (what comes off first is on
  top). Isometric maps world +Z to screen up by `cos 35.264° = 0.8165`, so screen offset = `d × 0.8165 × scale`.
  That is why an SVG translate is exact.
- Gap between neighbouring parts after the move: **constant on screen**, ≥ 0.25 × the shorter footprint side
  of the larger part, so every top face reads. In practice 12–20 mm for an 80 × 50 mm tracker.
- Max **6 groups** per exploded drawing. Group screws, gaskets and labels with their parent, or show them in a
  detail inset.
- Fasteners travel on a `.ax` centre line through their hole.
- Sideways explode (a SIM tray, a connector) only for that one part, along its own axis, also with an `.ax` line.

### 5.5 Labels and leaders
- Labels outside the object's bounding box, in a left or right column, aligned to the 4-unit grid. Leaders are
  horizontal + one 30° or vertical segment (isometric-aligned), never crossing another leader.
- Name the part in plain words first ("Main board"), spec one level down ("nRF9160 + GNSS").
- In web layered mode, labels are HTML/SVG siblings tied to `data-part`, so they move with the part.

### 5.6 Outputs per product

| File | Use | Notes |
|---|---|---|
| `<product>-assembled.svg` | Product cards, datasheet cover, slides | One global HLR; most accurate |
| `<product>-exploded.svg` | Datasheet "what's inside", slides | Global HLR of the exploded assembly |
| `<product>-layers.svg` | Website scroll animation | One `<g data-part>` per part, each with its own HLR + paper fill, painter order bottom→top |
| `<product>-print.pdf` | Datasheets | Colours resolved from tokens (cairosvg cannot read CSS variables [found in proof of concept]) |
| `<product>@2x.png` | Slides/social where SVG is not accepted | Rendered by headless Chrome |
| `parts.yaml`, `model.py`, `evidence.md` | Source of truth | evidence.md lists where each dimension came from (borrowed from the teardown skill) |

SVGs use CSS classes and `var(--ink)`, `var(--paper)`, `var(--accent)` with fallbacks, so a token change
re-colours every drawing (the "one source of truth" rule). Run them through SVGO (MIT, 4.1.0) with
`removeViewBox:false`.

### 5.7 Web animation
- **Default (no WebGL):** inline `<product>-layers.svg` in a client component. GSAP + ScrollTrigger (already
  chosen in research 20) scrubs `translateY` per group by `explode × i × 0.8165 × scale`, staggered top part
  first. Labels and leaders fade in after the parts settle. Strokes may draw on with `pathLength="1"` +
  `stroke-dashoffset` before fills, as in dimensional-drawing-motion.
- **Why crossfade:** layered mode uses painter's order, which is only correct once parts no longer overlap in
  depth (a battery inside a shell would paint over the shell's front wall). So frame 0 shows the global-HLR
  `assembled.svg`. The first ~5% of scroll crossfades to the layered version as parts lift.
- **Reduced motion:** show the static exploded SVG with labels; no scrub.
- **Responsive:** the art is one viewBox. Below 768 px, labels move from side columns to a numbered list under
  the drawing (callout numbers on the leaders), so there is no horizontal scroll at 360 px.
- **Optional orbit hero (one per site):** R3F + drei `<Edges threshold={20}>` or LDraw conditional lines on a
  white mesh, with `LineSegments2` at 2 px / 1 px. Accept that it will not match the SVG pixel-for-pixel.
  Use it only where turning the device adds meaning.

---

## 6. Proof of concept (run in this container)

**Setup [ran]:** `python3 -m venv venv && venv/bin/pip install build123d shapely cairosvg` → build123d 0.13.0,
OCP wheels, no system packages, no GPU. Headless `google-chrome` is present for screenshots.

**Model:** an 80 × 50 × 14 mm tracker. Shell with 6 mm vertical fillets and a 2 mm wall, a 40 × 30 × 6
battery with rounded long edges, a 1.6 mm board with a module and a GNSS patch, and a 2 mm lid with a
10 mm window. All primitives: `Box`, `Cylinder`, `fillet`, boolean subtract.

**Results:**
1. Plain `project_to_viewport` + `ExportSVG` (visible ink, hidden copper `ISO_DASH`): correct isometric with exact
   HLR across all parts. But fillet seam lines are drawn and hidden lines clutter the image.
2. Custom HLR wrapper (below) that **drops `Rg1Line` tangent edges** removes the seams. Silhouette per part =
   exterior of the union of shapely-polygonised projected edges. Visible edges within 0.3 px of a silhouette
   become `.ol`, the rest `.in`. The output reads as service-manual line art.
3. Layered web SVG (per-part HLR + paper fill + translate by `explode × 0.8165`), viewed in Chrome with CSS
   variables and copper on the main board: correct occlusion between separated parts.
   Time: about 3 s for 4 parts.

Files (scratch, not committed): `/tmp/claude-0/-home-user-AID-IoT/5bcacdeb-e8a8-5978-913e-3d601a57404e/scratchpad/`
`hlr.py`, `poc3.py`, `gen.py`, `view.png`, `t3_14.png`.

The load-bearing piece is the classified HLR (24 lines). It is adapted from build123d's own `project_to_viewport`
(Apache-2.0):

```python
from OCP.HLRAlgo import HLRAlgo_Projector
from OCP.HLRBRep import HLRBRep_Algo, HLRBRep_HLRToShape
from OCP.TopExp import TopExp_Explorer
from OCP.TopAbs import TopAbs_ShapeEnum
from OCP.BRepLib import BRepLib
from OCP.gp import gp_Ax2, gp_Ax1
from build123d import Vector, Edge, ShapeList
from build123d.topology import downcast

def project(shape, eye=(1,-1,1), up=(0,0,1), look_at=(0,0,0)):
    algo = HLRBRep_Algo(); algo.Add(shape.wrapped)
    eye = Vector(eye); d = (eye - Vector(look_at)).normalized()
    ax = gp_Ax2(); ax.SetAxis(gp_Ax1(eye.to_pnt(), d.to_dir())); ax.SetYDirection(Vector(up).normalized().to_dir())
    algo.Projector(HLRAlgo_Projector(ax)); algo.Update(); algo.Hide()
    h = HLRBRep_HLRToShape(algo)
    def ex(c):
        out = []
        if c.IsNull(): return out
        e = TopExp_Explorer(c, TopAbs_ShapeEnum.TopAbs_EDGE)
        while e.More():
            x = downcast(e.Current()); BRepLib.BuildCurves3d_s(x, 1e-6); out.append(Edge(x)); e.Next()
        return ShapeList(out)
    return dict(sharp=ex(h.VCompound()), smooth=ex(h.Rg1LineVCompound()),   # smooth = tangent seams: drop
                outline=ex(h.OutLineVCompound()),                            # curved-surface silhouettes
                hidden=ex(h.HCompound()) + ex(h.OutLineHCompound()))
```

Known gaps to close when building the real script:
- Silhouette detection via polygonise needs a 0.05 mm buffer to close tiny gaps. Test it on complex parts.
- The SVG writer samples curves at 24 points. Emit real arcs/ellipses (`A` commands) or cubic Béziers for
  smaller files.
- The viewBox must come from the projected bounds plus margin. In the proof of concept it was hard-coded.
- Thin parts (a 1.6 mm board) look like a single line pair at small sizes. Set a minimum drawn thickness or
  accept it.

---

## 7. Rules an agent follows (draft for the brand skill, after the owner decides)

**Do**
- Model once, project every view from that model (assembled, exploded, inside view). Never draw an isometric by hand.
- Use the `(1,−1,1)` isometric camera for every product.
- Use two weights: 2 px outline, 1 px interior. Drop tangent seams. Hidden lines off unless the drawing's job is "what's inside".
- Paper-white faces. One copper part at most. Logo colours only as small signal marks.
- Explode along the assembly axis in assembly order, with even gaps, max 6 groups.
- Labels outside the object, 0.75 px leaders ending in 3 px dots, Archivo 500 12–14 px.
- Record every dimension's source in `evidence.md`.

**Don't**
- Don't use AI image output, traced rasters or stock isometric packs as final art.
- Don't invent ports, screws, antennas, LEDs or screens. Unknown detail stays out.
- Don't use perspective, shading, gradients, drop shadows or glow.
- Don't mix isometric product drawings and orthographic schematics in one figure. Isometric is for hardware
  anatomy only; states, flows and UI stay schematic.
- Don't use isometric under 240 px wide. Use the schematic pictogram there.

### 7.1 How an agent makes a new product illustration (step by step)
1. **Gather evidence.** Is there a STEP file from the hardware team? Use `import_step()`. If not, collect a
   datasheet, caliper measurements and 3–6 photos (front, back, sides, open). Write `evidence.md`.
2. **Model.** Write `illustrations/<product>/model.py`: one build123d part per serviceable component, named,
   positioned at assembled Z. Use detail tier 1 (envelope, fillets, holes, ports) for web and tier 2 (+ screws,
   connectors, label recess) for datasheets.
3. **Describe.** Write `parts.yaml`: order, explode distance per step, accent part, label text and spec line,
   optional sideways parts.
4. **Draw.** Run `python scripts/iso/draw.py illustrations/<product>`. It writes the assembled, exploded and
   layers SVGs, the PDF and the PNG.
5. **Check.** The linter checks: only the allowed classes; colours only via variables; no `<image>`,
   gradients or filters; at most one accent; viewBox margin ≥ 8%. Then take Chrome screenshots at 360, 768 and
   1440 px and compare against the photos for invented or missing features.
6. **Ship.** Copy the outputs into the brand library's product assets. Record the change in the CHANGELOG.

### 7.2 Fallback when no CAD exists
Same pipeline, simpler model: build123d primitives from measured dimensions (`Box` + `fillet` for shells,
`Cylinder` for connectors, LEDs and antennas, subtractions for openings). The proof of concept tracker is
exactly this and took about 30 lines. Accuracy target: ±1 mm on envelope, features in the right place and
proportion. If even measurements are missing, the drawing waits. No guessed product drawings.
(three.js primitives are the alternative for a web-only hero, but they give no vector output and no exact
HLR, so build123d stays the source.)

### 7.3 What runs in this container

| Tool | Status |
|---|---|
| build123d 0.13.0 + OCP (OpenCascade), shapely, cairosvg | pip install, works [ran] |
| Headless Chrome (screenshots, CSS variables, check widths) | present [ran] |
| three 0.187.0, heerich 0.21.0 (npm) | install [ran]; rendering needs a browser (WebGL not tested, no GPU) |
| CadQuery | pip, should work (same kernel) [not run] |
| Blender (`bpy`), FreeCAD | not installed; heavy; not needed |
| AI image LoRAs | need a GPU, non-commercial licences; out |

---

## 8. Risks

| Risk | Mitigation |
|---|---|
| Owner sees "isometric" as the stock look research 14 warned about | It is hairline, real geometry, one accent, no scenes or people. Show it in use on a product page and a datasheet before deciding |
| Models drift from real hardware | `evidence.md` per product; hardware team supplies STEP where possible; review against photos |
| Complex parts (PCB with 200 components) make noisy drawings | Model tier 1/2 only; components as a few blocks; never import a full PCB STEP unfiltered |
| Layered mode occlusion errors when parts overlap in depth | Crossfade from global-HLR assembled frame; explode gaps ≥ rule in 5.4 |
| Two illustration families confuse agents | Skill states the split: isometric = hardware anatomy only; everything else schematic |

---

## Sources
- Anatomy skill: https://github.com/wheresryan22/anatomy , https://raw.githubusercontent.com/wheresryan22/anatomy/main/SKILL.md
- iso-figure: https://skillsllm.com/skill/ai-iso-skill , https://raw.githubusercontent.com/MrBongoC/ai-iso-skill/main/skills/iso-figure/SKILL.md
- jakubkrehel skills: https://github.com/jakubkrehel/skills , https://www.ui-skills.com/skills/jakubkrehel/teardown , https://aiuxplayground.com/skills/teardown , https://www.ui-skills.com/skills/jakubkrehel/technical-drawing
- dimensional-drawing: https://github.com/enesozturk/dimensional-drawing , https://www.ui-skills.com/skills/enesozturk/dimensional-drawing-motion
- MengTo technical wireframe: https://tessl.io/registry/skills/github/MengTo/Skills/technical-wireframe-info-layout
- elvarofficial teardown: https://raw.githubusercontent.com/elvarofficial/teardown/main/README.md
- LoRAs: https://huggingface.co/jeremytai/techlinedrawing , https://huggingface.co/fofr/flux-cross-section , https://huggingface.co/obsidianab/flux_lineart , https://huggingface.co/strangerzonehf/Flux-Isometric-3D-LoRA
- CadQuery export: https://cadquery.readthedocs.io/en/stable/importexport.html ; build123d: https://build123d.readthedocs.io
- three-edge-projection: https://github.com/gkjohnson/three-edge-projection , https://discourse.threejs.org/t/three-edge-projection-generating-vector-drawings-from-models/92165
- LDraw-like edges: https://discourse.threejs.org/t/ldraw-like-edges/17100
- Blender Freestyle SVG: https://docs.blender.org/manual/en/latest/addons/render/render_freestyle_svg.html ; Line Art ortho bug: https://developer.blender.org/T86942
- heerich: https://www.npmjs.com/package/heerich ; GSAP licence: see research 20
- Exemplars: https://support.apple.com/self-service-repair , https://www.ifixit.com/Teardown/Framework+Laptop+Teardown/145124 , https://teenage.engineering/_img/676030a8ef599a28c8bc97cf_original.pdf

---

## Next steps
1. **Owner decision: add "isometric product line drawing" as a second illustration family for hardware
   anatomy only** (log in `docs/DECISIONS.md`, then update SKILL.md line 545). *Why next:* the shipped skill
   forbids isometric, so nothing below can ship until that rule changes. The reason for the ban (hand-drawing
   is error-prone) no longer applies.
2. **Turn the proof of concept into `scripts/iso/draw.py` + linter, and draw one real product (the GPS tracker)
   from real dimensions or a STEP from the hardware team**, shown on a product page section, a datasheet page
   and a slide at 360/768/1440 px. *Why next:* the owner decides from options in use, not swatches. One real
   product exposes the gaps (arcs, viewBox, thin parts) before rules are frozen.
3. **Ask the hardware team for STEP files of the top 3 products.** *Why next:* CAD-first is what makes the
   drawings accurate and cheap. Measured models are the fallback, not the plan.
4. **Build the scroll-explode client component in `@aid/ui-react`** (GSAP ScrollTrigger, crossfade, reduced
   motion, phone label list) once one drawing is approved. *Why later:* animation should follow an approved static drawing.
