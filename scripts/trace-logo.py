#!/usr/bin/env python3
"""Trace a partner logo bitmap into a clean one-colour SVG (fill="currentColor"), so every partner logo on the site
shares one tint and one weight.

  trace-logo.py in.png out.svg [--th 170] [--invert] [--speck 8] [--open 0] [--crop y0,y1,x0,x1]

--th      grey level below which a pixel is ink (after flattening on white)
--invert  for logos drawn light on a dark box
--speck   smallest island to keep, in px at the 2400 px working size
--open    remove features thinner than this many px (morphological opening), e.g. a dot texture
--crop    keep only this part, as fractions of the source (primary mark only, no tiny tag lines)
Edges are smoothed before tracing (upscale to 2400 px + slight blur), so curves come out clean, not stepped."""
import argparse, potrace, numpy as np
from PIL import Image, ImageOps, ImageFilter
ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('out')
ap.add_argument('--th', type=int, default=170); ap.add_argument('--invert', action='store_true')
ap.add_argument('--speck', type=int, default=8); ap.add_argument('--open', type=int, default=0)
ap.add_argument('--crop', default=None); a = ap.parse_args()
im = Image.open(a.src).convert('RGBA')
bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
g = ImageOps.grayscale(bg)
if a.crop:
    y0, y1, x0, x1 = map(float, a.crop.split(','))
    g = g.crop((round(x0 * g.width), round(y0 * g.height), round(x1 * g.width), round(y1 * g.height)))
k = 2400 / max(g.size); g = g.resize((round(g.width * k), round(g.height * k)), Image.LANCZOS)
g = g.filter(ImageFilter.GaussianBlur(k * 0.45))
m = Image.fromarray(((np.array(g) > a.th) if a.invert else (np.array(g) < a.th)).astype(np.uint8) * 255)
if a.open:
    n = a.open | 1; m = m.filter(ImageFilter.MinFilter(n)).filter(ImageFilter.MaxFilter(n))
mask = np.array(m) > 127
ys, xs = np.where(mask); p = 6
mask = mask[max(ys.min() - p, 0):ys.max() + p, max(xs.min() - p, 0):xs.max() + p]
path = potrace.Bitmap(~mask).trace(turdsize=a.speck, alphamax=1.1, opticurve=True, opttolerance=0.4)
d = []
for c in path:
    s = c.start_point; d.append(f"M{s.x:.1f} {s.y:.1f}")
    for seg in c.segments:
        if seg.is_corner: d.append(f"L{seg.c.x:.1f} {seg.c.y:.1f}L{seg.end_point.x:.1f} {seg.end_point.y:.1f}")
        else: d.append(f"C{seg.c1.x:.1f} {seg.c1.y:.1f} {seg.c2.x:.1f} {seg.c2.y:.1f} {seg.end_point.x:.1f} {seg.end_point.y:.1f}")
    d.append('Z')
h, w = mask.shape
open(a.out, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}"><path fill="currentColor" fill-rule="evenodd" d="{"".join(d)}"/></svg>\n')
print(a.out, w, h, round(w / h, 3), len(path), 'paths')
