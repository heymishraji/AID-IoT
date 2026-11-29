#!/usr/bin/env python3
"""Make responsive images for the site: AVIF + WebP at 640/1080/1600 px wide, cropped to 3:2 (16:10 for the hero).
Usage: python3 scripts/images.py <name>=<source.jpg> [...]   (writes public/images/<name>-<w>.<ext>)"""
import sys, pathlib
from PIL import Image, ImageOps
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'images'
OUT.mkdir(parents=True, exist_ok=True)
for arg in sys.argv[1:]:
    name, src = arg.split('=', 1)
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    ratio = 16 / 10 if name == 'hero' else 3 / 2
    w, h = im.size
    if w / h > ratio: nw = int(h * ratio); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else: nh = int(w / ratio); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    for width in (640, 1080, 1600):
        r = im.resize((width, round(width / ratio)), Image.LANCZOS)
        r.save(OUT / f'{name}-{width}.webp', 'WEBP', quality=78, method=6)
        r.save(OUT / f'{name}-{width}.avif', 'AVIF', quality=55)
    print('ok', name)
