# Lighthouse (AID Defence) · platform UI

Concept v0.2 of the Lighthouse dashboard on the AID design system (shadcn/ui themed with AID tokens), light mode,
sample data. One app, with the review material beside the product:

| Place | What |
|---|---|
| Dashboard (`#/`) | Verdict line, four question cards, live map + alerts, active journeys, schedule, needs attention, journey panel |
| UX brief (`#/brief`) | Why each element was kept, changed or removed, per persona (renders `docs/studies/lighthouse-dashboard/UX-BRIEF.md`) |
| Reference research (`#/research`) | Heuristic evaluation of reference products and the component inventory (research 12) |
| Audit of current app (`#/audit`) | Impeccable critique of the current staging dashboard (13/40) |
| Illustration styles (`#/illustrations`) | Four candidate languages on the same scenes, and the working set |
| Design system (`#/system`) | shadcn components, AID patterns, theme roles, icons |
| Developer handoff (`#/handoff`) | `HANDOFF.md`: data flow, packages, rules, contracts |

Stack: React 18 + TypeScript + Vite + Tailwind v4. Design system: `@aid/brand-library` (tokens) and `@aid/ui-react`
(shadcn/ui + AID patterns). Map: MapLibre GL with a bundled Natural Earth basemap. Icons: Tabler. No runtime CDN.

## Run
From the repo root (npm workspaces):
```bash
npm install
```
```bash
npm run dev
```

## Deploy on Vercel
1. New project → import the GitHub repository.
2. **Root Directory:** `apps/lighthouse`. Vercel reads `vercel.json` there: it installs and builds from the repo root
   (workspaces), builds the brand library first, and serves `apps/lighthouse/dist`.
3. Turn on **Deployment Protection** (password or Vercel Authentication) before sharing: the concept is
   defence material, even with sample data. `vercel.json` already sends `noindex` and a strict CSP.
4. Every push to the connected branch redeploys; pull requests get preview links.

## What is concept, not product
Data is a simulated live feed on real civilian roads; the basemap is a bundled Natural Earth extract (production:
Ola Maps or Google Maps, chosen by the user, or self-hosted tiles offline); places other than the dashboard are
placeholders.
