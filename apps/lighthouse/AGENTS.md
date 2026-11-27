# AGENTS.md · Lighthouse app (v0.1.0, concept)

The Lighthouse platform UI for AID Defence. Today: the v1 concept of the operations dashboard with sample data, the
UX audit of the current dashboard, the design-system reference and the developer handoff. Deployed on Vercel.

## Read first
1. `README.md`: run, build, deploy.
2. `@aid/ui-react` (`packages/ui-react/AGENTS.md`) and the brand library (`packages/brand-library/AGENTS.md`).
3. `src/domain/types.ts`: the data contracts the back end will send.

## Rules
- Build screens from `@aid/ui-react`; add missing patterns to the library, not here. `src/styles.css` is layout only,
  tokens only (no hex, no px colours).
- British English. Spell it "AID Defence", "NavIC", "LoRa", "SatCom".
- Sample data only (`src/domain/sample.ts`): invented sector, places, call signs. Never real units or locations.
- Every screen in light, dark and night; WCAG 2.2 AA; 44 px targets; text equivalents for map and charts.
- No external requests at runtime (fonts, icons and symbols are bundled). The Vercel CSP enforces it.

## Commands (from the repo root)
- `npm run dev` (builds the brand library, then serves the app) · `npm run build` · `npm run check`.

## Map
- `src/App.tsx` shell, places, app bar · `src/screens/` Operations (map, alerts, convoy lines, detail), Audit,
  DesignSystem, Handoff, NotInConcept · `src/domain/` types, sample data, geometry.
