# AGENTS.md · @aid/ui-react (v0.2.0)

AID product UI for React + TypeScript: **shadcn/ui** components (Radix primitives, Tailwind v4) themed by the AID
brand library, plus AID patterns built on shadcn's rules. Brand-agnostic: colours come from tokens via
`src/styles/theme.css`; the brand is `data-brand` on <html> and its `tokens.css`.

## Read first
1. `README.md`: install, load order, what each export is for.
2. The app's handoff (`apps/lighthouse/HANDOFF.md` in the AID workspace) for product rules.

## Rules
- `src/components/ui/` is shadcn source fetched with the shadcn CLI. Keep it unedited (only icons swapped to Tabler)
  so it can be updated. Change looks through `src/styles/theme.css` variables, never in the components.
- New components go in `src/patterns.tsx` on shadcn's rules: `data-slot` on parts, `cn()`, `cva` variants, theme
  variables only (`bg-card`, `text-muted-foreground`, state roles `ok|warn|danger|info|idle`), shadcn radius and ring.
- No literal colours anywhere. Icons by meaning: `<Icon name="satellite" />` (Tabler + AID glyphs in `src/icons.tsx`).
- State is a word plus colour, never colour alone. Light mode only for release 1 (keep the dark custom variant).
- Touch targets: the theme makes controls 44 px on coarse pointers; do not hard-code smaller touch targets.

## Commands
- From the repo root: `npm run typecheck -w @aid/ui-react`.
