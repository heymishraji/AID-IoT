# AGENTS.md · AID design system site (v0.2.0)

The documentation website of the AID design system, in the spirit of Material Design: brand (logo, loader, colour,
type, icons, illustration), foundations, components and patterns, each with the reason behind it. Both brands
(AID IoT, AID Defence) switch live from the top bar. Deployed on Vercel (Root Directory `apps/design-system`).

## Rules
- Every page shows live components from `@aid/ui-react`; never screenshots or copies.
- Every rule states its reason ("why") and, where useful, a do / don't pair.
- Brand roles and theme classes only; the only literal colours are the founders' logo colours (from the generated geometry).
- British English; "AID Defence"; plain language first.

## Commands (repo root)
- `npm run dev:ds` · `npm run build -w @aid/design-system-site` · `npm run typecheck -w @aid/design-system-site`

## Map
- `src/App.tsx` shell, navigation, brand switch · `src/doc/` page building blocks · `src/pages/` one file per page
  (Foundations.tsx holds Colour, Typography, Iconography, Illustration, Layout, Accessibility).

## Components and the web layer (v0.2)
- One page per component, shadcn docs format: `src/examples/<slug>.tsx` exports `meta` and one function per example;
  `src/doc/registry.ts` loads each file twice (module + `?raw`) so the code shown is the code that runs. Add a
  component = add one file; navigation and page appear on their own (`#/components/<slug>`).
- Website pages (`src/pages/Web.tsx`): web principles, Home blocks (captures in `public/web/blocks`, regenerate from the
  website build), shaders, photo finish, brand pattern, partner logos. They render `@aid/ui-react/web`, the same code
  the website uses.
- Logo applications (`src/pages/Applications.tsx`): both brands as app icon, favicon, brand icon, on a product, T-shirt.
