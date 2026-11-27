# Context — AID brand system + design system

_Last rewritten: 2026-11-27 (Lighthouse round: UX audit, platform design system, v1 dashboard concept as a React app)_

## This session (2026-11-27): Lighthouse platform, round 1
- Owner's brief: build the Lighthouse platform first. Stack: React + TypeScript front end, Java back end, MongoDB,
  AWS IoT Core + SQS. AID Defence theme: **Graphite & Glacier**. One design system for every brand and product.
  Host on Vercel as a living link and developer handoff. Concept for a meeting on 2026-11-28.
- Branch `claude/eloquent-feynman-qmhbhh` merges the two earlier unmerged branches (the 26 Nov Impeccable fixes,
  the 27 Nov Lighthouse tracker) and adds this round. Nothing is on `main` yet.
- **UX audit** of the current staging dashboard (Impeccable critique, design review + pixel measurement): 13/40,
  three P0s. `docs/studies/lighthouse-dashboard/AUDIT.md`. Screenshots not committed (public repo).
- **Research 11** (command and fleet platforms, ops design systems, maps, icons, React delivery):
  `docs/research/11-lighthouse-platform.md` (principles + 30-item dashboard checklist at the end).
- **Design system additions** (brand library, all brands): Graphite & Glacier palette for AID Defence;
  `brand.neutral` role; `color.chrome.*`; `core/components/app.css` (shell, rail, app bar, panel, alert item,
  freshness, banner, switch, badge, progress, empty, skeleton, legend); typed tokens `dist/<id>/js/tokens.js`.
  531 contrast pairs + night suitability pass.
- **`packages/ui-react/`** (new): React + TS components, ThemeProvider, icon vocabulary (Tabler + AID glyphs),
  tactical symbols (milsymbol), formatters.
- **`apps/lighthouse/`** (new, Vite): Operations (v1 dashboard), UX audit, Design system, Developer handoff.
  Signature move: the **convoy line** (route strip + order of march). Light, dark, night; iPad landscape first.
  Preview artifact: https://claude.ai/artifact/6meXki1aqQyD1Yn6tTwcNU · Vercel: not connected yet (owner).
- Icon library decided: Tabler Icons + AID glyphs + milsymbol (DECISIONS log).

## Working from a browser or iPad (since 2026-11-04)
- Guide: `docs/CLOUD.md`. The repo is **public** (open decision). Figma not connected on claude.ai.
- Skills in `.claude/skills/` (Impeccable included). Video: `scripts/video-kit.sh` (render browser has no internet).
- Leadership questionnaire copy: `docs/brand/LEADERSHIP-QUESTIONS.md`.

## Lighthouse project tracker (since 2026-11-27)
- `docs/projects/lighthouse/lighthouse-tracker.xlsx` (simple: Features, Build Tracker) and
  `lighthouse-tracker-detailed.xlsx` (9 tabs). Owner runs them in Google Sheets; keep filled copies out of the repo.

## State
- Fresh start on 2026-10-27; old website work in git tag `archive/website-v3`.
- Research 01–11 done. Brand strategy v0 drafted. Type decided. AID Defence palette decided; AID IoT colour, both
  logos and imagery still await the owner's identity-round-1 picks.
- Waiting on leadership answers to the questionnaire: https://claude.ai/artifact/HH6YJ7DN16ZXoF9GUJSr7w

## Confirmed (docs/brand/DISCOVERY.md, docs/DECISIONS.md)
- House of brands: legal parent Inordinate Industrial Innovation Pvt Ltd; AID IoT and AID Defence are separate
  identities on one shared core; each brand exports to its own repo. "Defence" spelling. British English.
- Two shared faces: Archivo (text), Atkinson Hyperlegible Next (data, via `.aid-data`), self-hosted by default.
- Lighthouse needs symbology, classification banners, night mode, offline operation.

## Where things live
- GitHub: https://github.com/heymishraji/AID-IoT. Push after every task.
- npm workspaces at the root: `packages/brand-library`, `packages/ui-react`, `apps/lighthouse`. One `npm install`.
- Commands (Node 22+): `npm run build` (all three), `npm run check` (library checks + type checks), `npm run dev`
  (Lighthouse), `npm run export -- --brand <id> --out <dir>`, `npm run decisions`.
- Brand library: `AGENTS.md`, `INDEX.md`, `docs/LIBRARY.md`, `core/` (tokens, components.css, app.css, fonts),
  `brands/<id>/` (tokens, DESIGN.md, VOICE.md, STRATEGY.md, assets, templates, skills).
- Contract and sharing: `README.md`. Apps are the one exception to "runs on its own": they build from the root.
- Decision tracker: `npm run decisions` → docs/decisions.html → https://claude.ai/artifact/XJfR1n8t9czc79kuS1ARhA
- graphify graph in `graphify-out/`: `graphify query "<question>"` before reading research.

## Research (do not auto-load): docs/research/
01 brand anatomy · 02 open-source DS · 03 tokens · 04 LLM library + skills · 05 domain · 06 collateral ·
07 IoT competitors · 08 defence competitors · 09 multi-product/multi-brand · 10 modern brands, rebrands, fonts ·
11 Lighthouse platform (C2 and fleet UI, ISA-101/EEMUA alarms, maps offline, icons, React delivery).

## Working recommendations (not yet approved)
- Lighthouse v1 direction (map-led picture, alert queue, convoy lines, chrome shell, rail grouped by job).
- Strategy v0: AID IoT "Understood first. Built to fit."; AID Defence "established challenger", three-tier
  disclosure, CTA "Request a private briefing".
- Logo: modernised current mark (Beacon + Facet). Figma: https://www.figma.com/design/IxAZrYXdTZpYgPzZD8mWSV
- Naming risks: NAVIC (ISRO), Cortex (Arm), Lighthouse (Google, DGLL).

## Known gaps
- milsymbol makes the app bundle ~1.1 MB (273 KB gzip): build a custom milsymbol with only the sets used.
- Concept map is SVG of an invented sector; production map (MapLibre + offline tiles + SoI boundaries) not built.
- Status colours are still the bright Astro defaults; classification colours are placeholders.

## Agents and setup
- Helper agents default to Sonnet; pass Opus for crucial work. SessionStart hook runs `scripts/setup.sh`.
