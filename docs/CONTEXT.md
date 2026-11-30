# Context — AID brand system + design system

_Last rewritten: 2026-11-30 (end of day: Home page through the finish gate; AID Defence nuances defined; design system
v0.3 with both brands; reference zip built and delivered). Branch `claude/hopeful-mayer-451w4q`; not on main yet._

## Where we are
- **AID IoT Home page** (apps/website, Next.js 14 static export + Tailwind v4 + @aid/ui-react): 16 sections built on
  the owner's references (Mobbin collection "AID IOT Reference by Ankit"): header with mega menus (Remote), hero photo
  card + trust row + collaborator reel (Amperos), problem list, solution explorer, products, isometric scroll stack,
  splits, use cases, Cortex capability grid, industries (black liquid-metal band), customer story, resources,
  Signal Orange CTA, FAQ, lead form with pixel game, footer.
  Preview: https://claude.ai/artifact/QXQjyaDzG8pwd3oMaoT4vD (v7). First load 123 KB.
- **Finish gate passed** (2026-11-30): audits page/code/copy at 0 fail; deslop, impeccable and Apple design reviews
  (Opus, separate passes) applied. Report: `docs/reviews/home-finish-gate-2026-11-30.md`. Deferred with reasons there.
- **Design system v0.2** (apps/design-system, Vite): https://claude.ai/artifact/Mq4y8UNQW5u6ZfuRNiV5p5
  - One page per component (59 shadcn + AID patterns), shadcn docs format: Preview/Code tabs, copy; generated from
    `src/examples/*.tsx` (module + `?raw`, so code shown = code running).
  - Website section: web principles, Home page blocks (captures at 1440/390), shaders, photo finish, brand pattern,
    partner logos.
  - Logo › Applications: AID IoT and AID Defence as app icon, favicon, brand icon, on a product, on a T-shirt.
  - Not yet: copy-to-Figma (components are copyable as code only).
- **@aid/ui-react 0.3**: web layer on its own entry `@aid/ui-react/web` + `web.css`: Pattern (node lattice), Shade +
  SHADER_PRESETS (signalMesh, blackMetal, stageWaves(family), tileMesh), PartnerLogoReel + PARTNER_LOGOS, photo finish
  (`.aid-photo`) and grain (`.aid-grain`). Website and design system both use it (one source).
  react-resizable-panels pinned to v3 (React 18). Focus: solid 2 px outline in the link colour on every component.
- **Skill aid-iot-brand v0.4**: §24 web page playbook (order of work, page frame, blocks, visual layer, motion, done
  means); LEARNINGS L-2026-11-30-1 to -11. The design-system site and skill are what further pages build from.

## AID Defence (2026-11-30)
- Owner: AID Defence is a version of AID IoT; only Defence nuances change. Shared playbook: `packages/brand-library/core/web/WEB-PLAYBOOK.md`.
- AID Defence skill v0.1 (`brands/aid-defence/skills/aid-defence-brand/SKILL.md`): the nuance table (DECIDED vs NEW awaiting approval).
- Web layer: `presetsFor('aid-iot' | 'aid-defence')` (roles cta, darkBand, stage, tile), DEFENCE_HEX, pattern tones follow
  data-brand, `.aid-photo--muted`. Design system v0.3: "Two brands, one system" page; website pages switch with the brand;
  `brands.json` and `llms.txt` for agents (generated from `apps/design-system/src/doc/brands.ts`).
- Reference zip: `scripts/build-reference.py <dir>` (start-here docs in `scripts/reference/`); 1,071 files, 50 MB.

## Owner decisions this session (all logged in DECISIONS.md)
- Palette A: white page, ink #141414, Signal Orange #FF9A04 as the only action colour with ink text; green and blue as
  family keys. First screen follows industry convention (category headline, one real photo, actions; no data).
- Positioning: an IoT embedded design and development (engineering) company, not a manufacturer.
- Shaders calm but brand-rich, one hue family per surface: Signal Orange mesh on the light CTA; black liquid metal on the
  industries band. Every photo gets the grain finish; text on photos gets a scrim.
- Internal notes never on pages: status lives in `docs/plans/home-content-notes.md`.
- Partner logos: one tint, equal optical weight, clean vectors, slow reel; Ministry of Defence stays off AID IoT.
- Products never AI-generated (photos or CAD renders). Light mode only.
- Final zip (on "build zip" only): skill, design system, pages and code, all assets, and all research for both AID IoT
  and AID Defence websites.

## Imagery and assets
- Figma AI images (owner's credits, Figma file `Tk7xJsXiet6wzeP14ZIMdy`): hero lab, utilities, smart cities
  (`assets/imagery/generated/figma/`). Stock: `assets/imagery/stock/` (CREDITS.md). Products: CAD studio renders.
- Partner logos: sources in `assets/partners/source/`; traced with `scripts/trace-logo.py`; Precision rebuilt as a
  clean vector (ask Precision for theirs).

## Open with the owner
- L-2026-11-30-5: one capability grid (bento) per page allowed? Kept on Home with a visible audit ignore.
- Confirm the six collaborator relationships and the AID ERP case study (client name, quote, permission).
- Deferred review notes (use-case icon tiles, splits' dotted cards, resource thumbnails): structure is owner-approved.
- Vercel connection; leadership facts (IA.md §6); logo approvals; merge to main; repo visibility.

## Links
- Home preview: https://claude.ai/artifact/QXQjyaDzG8pwd3oMaoT4vD · Design system: https://claude.ai/artifact/Mq4y8UNQW5u6ZfuRNiV5p5
- Decision tracker: https://claude.ai/artifact/XJfR1n8t9czc79kuS1ARhA · Lighthouse: https://claude.ai/artifact/6meXki1aqQyD1Yn6tTwcNU
- Website plan: `docs/plans/website-plan.md` · research 01–28 in `docs/research/`.

## Where things live
- npm workspaces: `packages/brand-library`, `packages/ui-react`, `apps/lighthouse`, `apps/design-system`, `apps/website`.
- Commands: `npm run build`, `npm run check`, `npm run dev:ds`, `npm run decisions`; website preview build
  `AID_PREVIEW=1 npx next build` in apps/website; audits `node packages/brand-library/brands/aid-iot/skills/aid-iot-brand/scripts/audit.mjs page|code|copy`.
- Previous history (27–29 Nov: Lighthouse v0.2, logos, skill v0.1–v0.3, palette research): git log and DECISIONS.md.

## Known gaps
- Pages linked from the Home page (Log in, About, product and industry pages) do not exist yet.
- Design system bundle is large (one 900 KB+ chunk); code-split later. Lighthouse ~1.9 MB.
- Live Ola/Google map tiles need API keys; lockups are live text (no outlined print files yet).
