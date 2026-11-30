# AGENTS.md · AID Design Reference

You are building or reviewing a web page (or any output) for **AID IoT** or **AID Defence**. Follow this exactly.

## Reading order
1. `BRANDS.md` (or `brands.json`): what both brands share, and the nuances that differ. Status DECIDED = final;
   NEW = defined, awaiting owner approval (apply it and list it in your hand-off).
2. `skills/WEB-PLAYBOOK.md`: the shared, brand-neutral playbook (order of work, page frame, blocks, visual layer,
   motion, accessibility, finish gate, done means). Brand slots are marked ⟨like this⟩.
3. The brand skill, which fills the slots and lists overrides:
   - AID IoT: `skills/aid-iot-brand/SKILL.md` (§24 is the playbook with AID IoT values; LEARNINGS.md holds the owner's rulings)
   - AID Defence: `skills/aid-defence-brand/SKILL.md`, then `brand/VOICE.md` and `brand/STRATEGY.md` §8 (disclosure)
4. The reference build: `code/apps/website/components/home/*` (16 blocks) and `built/design-system` › Home page blocks.

## Rules that are easy to miss
- One engine: style only through tokens (`data-brand="aid-iot" | "aid-defence"` on `<html>`), components from
  `@aid/ui-react`, web layer from `@aid/ui-react/web`. No raw colours. Shaders only via `presetsFor(brand)`.
- Never put internal notes on a page ("to be confirmed", "sample", image credits): use `docs/plans/<page>-content-notes.md`.
- Products are photographs or CAD renders, never AI-generated. AID Defence never shows real kit, sites, units or locations.
- Spell "AID Defence", never "Defense". British English. Light mode only.
- Neither brand's package names the other; compare brands only in BRANDS.md / the design system's Brands page.
- Before hand-off: run `node code/packages/brand-library/brands/aid-iot/skills/aid-iot-brand/scripts/audit.mjs page|code|copy`
  (zero fails), then the three reviews (deslop, impeccable, Apple design), fix, and record the result.
- Every deliverable ends with "Next steps" and why each step is next.
