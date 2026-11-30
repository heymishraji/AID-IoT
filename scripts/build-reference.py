#!/usr/bin/env python3
"""Assemble the AID design reference folder and zip it.
Usage: python3 scripts/build-reference.py <out-parent-dir>
Expects fresh builds: apps/website/out (AID_PREVIEW=1 build, relative paths) and apps/design-system/dist."""
import shutil, subprocess, sys, zipfile, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PARENT = Path(sys.argv[1]).resolve()
NAME = 'AID-Design-Reference'
OUT = PARENT / NAME
if OUT.exists(): shutil.rmtree(OUT)
OUT.mkdir(parents=True)
SKIP = shutil.ignore_patterns('node_modules', '.next', '.turbo', '*.map', '.DS_Store', '__pycache__', 'aid-audit')

def cp(src, dst, ignore=SKIP):
    s, d = ROOT / src, OUT / dst
    d.parent.mkdir(parents=True, exist_ok=True)
    (shutil.copytree(s, d, ignore=ignore) if s.is_dir() else shutil.copy2(s, d))

# 1. Start-here files (written in scripts/reference/)
for f in ['README.md', 'AGENTS.md']: cp(f'scripts/reference/{f}', f)
cp('apps/design-system/public/llms.txt', 'BRANDS.md')
cp('apps/design-system/public/brands.json', 'brands.json')

# 2. Skills: both brand skills, the shared playbook, companion review skills (MIT) with the licence register
cp('packages/brand-library/core/web/WEB-PLAYBOOK.md', 'skills/WEB-PLAYBOOK.md')
cp('packages/brand-library/brands/aid-iot/skills/aid-iot-brand', 'skills/aid-iot-brand')
cp('packages/brand-library/brands/aid-defence/skills/aid-defence-brand', 'skills/aid-defence-brand')
for f in ['STRATEGY.md', 'VOICE.md', 'DESIGN.md']: cp(f'packages/brand-library/brands/aid-defence/{f}', f'skills/aid-defence-brand/brand/{f}')
for s in ['frontend-design-deslop', 'apple-design', '_licences']: cp(f'.claude/skills/{s}', f'skills/companions/{s}')

# 3. Code: the workspace needed to build both apps (packages + apps + root manifest)
for f in ['package.json', 'package-lock.json']: cp(f, f'code/{f}')
cp('packages/brand-library', 'code/packages/brand-library')
cp('packages/ui-react', 'code/packages/ui-react')
cp('apps/website', 'code/apps/website', shutil.ignore_patterns('node_modules', '.next', 'out', '.impeccable', '*.map'))
cp('apps/design-system', 'code/apps/design-system', shutil.ignore_patterns('node_modules', 'dist', '*.map'))
for f in ['aid-mark.py', 'trace-logo.py', 'reference-assets.mjs', 'build-reference.py']: cp(f'scripts/{f}', f'code/scripts/{f}')

# 4. Built, viewable: Home page and design system (serve each folder with any static server)
cp('apps/website/out', 'built/website-home', shutil.ignore_patterns('*.map'))
cp('apps/design-system/dist', 'built/design-system', shutil.ignore_patterns('*.map'))

# 5. Assets
cp('packages/brand-library/brands/aid-iot/assets/logo', 'assets/logos/aid-iot')
cp('packages/brand-library/brands/aid-defence/assets/logo', 'assets/logos/aid-defence')
cp('assets/imagery', 'assets/imagery')
cp('apps/website/public/images', 'assets/website-images')
cp('apps/website/public/logos/partners', 'assets/partner-logos/svg')
cp('assets/partners/source', 'assets/partner-logos/source')
cp('packages/brand-library/core/fonts', 'assets/fonts')
subprocess.run(['node', 'scripts/reference-assets.mjs', str(OUT / 'assets')], cwd=ROOT, check=True)
cp('packages/ui-react/src/web', 'assets/shaders/source')
cp('scripts/reference/ASSETS.md', 'assets/README.md')

# 6. Research and records, both brands
for d in ['research', 'studies', 'plans', 'reviews', 'brand']: cp(f'docs/{d}', f'research/{d}')
for f in ['DECISIONS.md', 'CONTEXT.md', 'NEXT.md', 'PRODUCT-FACTS.md', 'RESEARCH-SYNTHESIS.html', 'decisions.html']: cp(f'docs/{f}', f'research/{f}')
for f in ['full-1440.png', 'full-390.png', 'first-viewport-1440.png', 'first-viewport-390.png']:
    src = ROOT / 'apps/website/.impeccable/finish' / f
    if src.exists(): cp(f'apps/website/.impeccable/finish/{f}', f'research/screenshots/home-{f}')

# 7. Zip
stamp = datetime.date.today().isoformat()
z = PARENT / f'{NAME}-{stamp}.zip'
if z.exists(): z.unlink()
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
    for p in sorted(OUT.rglob('*')):
        if p.is_file(): zf.write(p, Path(NAME) / p.relative_to(OUT))
n = sum(1 for p in OUT.rglob('*') if p.is_file())
print(f'{n} files · folder {OUT} · zip {z} ({z.stat().st_size / 1e6:.1f} MB)')
