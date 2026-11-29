# AGENTS.md · AID IoT website

Read first: the aid-iot-brand skill (`@aid/brand-library` → `brands/aid-iot/skills/aid-iot-brand/SKILL.md`). It is the
single source of truth; this app follows it. Light mode only (`data-mode="light"`).

## Rules
- Tokens only: `--aid-*` variables from the brand library, plus `app/aid-pending.css` for tokens the skill defines but
  the library does not ship yet. No hex, rgb or px font sizes in components.
- Facts not yet cleared by leadership are visible placeholders (`.tbc`), never invented numbers or customers.
- Illustrations: run `python3 scripts/iso/draw.py` (needs `pip install build123d shapely`); never hand-draw paths.
- Photos: `python3 scripts/images.py name=source.jpg` (AVIF + WebP at 640/1080/1600). Credits live with the originals.
- Before showing work: `npm run build`, serve `out/`, then run the skill audit (`page`, `code`, `copy`) and fix every fail.
