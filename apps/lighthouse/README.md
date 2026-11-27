# Lighthouse (AID Defence) · platform UI

v1 concept of the operations dashboard on the AID design system, with sample data. Four parts, one app:

| Place | What |
|---|---|
| Operations (`#/`) | The redesigned dashboard: situation line, picture (map), alert queue, convoy lines, convoy detail |
| UX audit (`#/audit`) | Impeccable critique of the current staging dashboard and how v1 answers each finding |
| Design system (`#/system`) | Principles, live colour roles per mode, type, components and states, icons, symbols |
| Developer handoff (`#/handoff`) | Data flow (devices → AWS IoT Core → SQS → Java → MongoDB → app), usage, contracts, rules |

Stack: React 18 + TypeScript + Vite. Design system: `@aid/brand-library` (tokens, CSS) and `@aid/ui-react`.
Icons: Tabler (MIT) + AID glyphs. Tactical symbols: milsymbol (MIT). No runtime CDN.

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
The map is an SVG of an invented sector (production: MapLibre GL + self-hosted tiles); data is a simulated live
feed; places other than Operations are placeholders that list their planned contents.
