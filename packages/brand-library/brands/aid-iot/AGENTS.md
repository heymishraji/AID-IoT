# AGENTS.md · AID IoT (DRAFT)

You are producing work for **AID IoT**: IoT products and solutions (hardware, software, or both).
Status: rules decided 2026-11-28 (Copper, light mode only); token values still being written into `tokens/`.

## Read first
1. **`skills/aid-iot-brand/SKILL.md`: the single source of truth** (plan, build, review). It wins over older drafts.
2. `DESIGN.md`: generated YAML tokens. `VOICE.md`, `STRATEGY.md`: background drafts, consolidated into the skill.

## Rules
- This brand only. Never use another brand's logo, colours, imagery, templates or voice.
- Use tokens: web code links `dist/aid-iot/css/tokens.css` and sets
  `data-brand="aid-iot" data-mode="auto|light|dark|night" data-density="comfortable|compact"`.
- Components and templates use semantic tokens only; never hex, rgb, `--aid-palette-*` or `--aid-brand-*`.
- Do not override `status`, `focus` (protected, owned by core).
- To change the identity, edit `tokens/` only, then `npm run build` and `npm run check`.

## Folder map
- `tokens/`: `palette.tokens.json` (brand-private primitives), `brand.tokens.json` (brand roles).
- `assets/`: logos, imagery, fonts. See `assets/README.md`.
- `templates/`: collateral templates. See `templates/README.md`.
- `skills/`: Agent Skills for this brand.
