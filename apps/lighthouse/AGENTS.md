# AGENTS.md · Lighthouse app (v0.1.0, concept)

The Lighthouse platform UI for AID Defence. Today: concept v0.2 of the dashboard (light mode, sample data) on
shadcn/ui + AID tokens, with the UX brief, research, audit, illustration styles, design system and handoff pages.
Deployed on Vercel.

## Read first
1. `README.md`: run, build, deploy.
2. `@aid/ui-react` (`packages/ui-react/AGENTS.md`) and the brand library (`packages/brand-library/AGENTS.md`).
3. `src/domain/types.ts`: the data contracts the back end will send.

## Rules
- Build screens from `@aid/ui-react` (shadcn + AID patterns) with Tailwind theme classes only; add missing patterns
  to the package, not here. No hex values in app code.
- British English. Spell it "AID Defence", "NavIC", "LoRa", "SatCom".
- Sample data only (`src/domain/sample.ts`): invented sector, places, call signs. Never real units or locations.
- Light mode only for release 1; WCAG 2.2 AA; 44 px touch targets; text equivalents for map and charts.
- No external requests at runtime (fonts, icons and symbols are bundled). The Vercel CSP enforces it.

## Commands (from the repo root)
- `npm run dev` (builds the brand library, then serves the app) · `npm run build` · `npm run check`.

## Map
- `src/App.tsx` sidebar shell and routing · `src/screens/` Dashboard (+ journey panel), MapView, Illustrations,
  DesignSystem, Doc (renders repo Markdown) · `src/illustrations/` the illustration set and style study ·
  `src/domain/` types, sample data, basemap.
