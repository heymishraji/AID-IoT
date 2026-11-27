# AGENTS.md · @aid/ui-react (v0.1.0)

React + TypeScript components for AID product UI (Lighthouse first). Brand-agnostic: every colour, size and font
comes from the AID brand library's tokens and component CSS; this package adds structure, behaviour, types and
accessibility. The brand is a data attribute set by `<ThemeProvider brand="…">`.

## Read first
1. `README.md`: install, load order, what each export is for.
2. The brand library's `core/components/README.md` (CSS classes, states, do/don't) and the brand's `DESIGN.md`.

## Rules
- No literal colours, sizes or fonts in this package. Styling lives in the brand library CSS; components only set
  classes and data attributes. Canvas code reads tokens with `readToken()` keyed on `useTheme().appliedKey`.
- Icons by meaning: `<Icon name="satellite" />`. Add a name to `src/icons.tsx`; never import Tabler in an app.
- Units and vehicles use `UnitSymbol` / `symbolDataUri` (milsymbol), never an icon.
- Every interactive component: keyboard reachable, visible focus, 44 px target, an accessible name.
- Status is always a word plus colour (`StatusPill`, `FreshnessText`), never colour alone.
- A missing pattern goes into the library (CSS in brand-library `core/components/`, React here), not into an app.

## Commands
- `npm run typecheck` (from the repo root: `npm run typecheck -w @aid/ui-react`).

## Map
- `src/theme.tsx` ThemeProvider, useTheme, readToken · `src/icons.tsx` icon vocabulary + AID glyphs
- `src/components.tsx` shell, rail, app bar, panel, buttons, switch, toggle group, tabs, status, banner, alert item…
- `src/symbol.tsx` tactical symbols · `src/format.ts` ages, clocks, quantities
