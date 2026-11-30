# AID Design Reference

Everything needed to build on-brand web pages for **AID IoT** and **AID Defence**, two brands of Inordinate Industrial
Innovations Pvt Ltd on one design system. Built 30 November 2026 from the AID workspace repository.

**AID Defence is a version of AID IoT:** the same engine, components, layout and web playbook. Only the nuances listed
in `BRANDS.md` change (mark ends, palette, action colour, voice, disclosure, imagery, shader presets, lead block).

## Start here
| You are | Read |
|---|---|
| A person building a page | This file, then `BRANDS.md`, then `skills/WEB-PLAYBOOK.md`, then your brand's skill |
| An AI agent | `AGENTS.md` (reading order and rules), `brands.json` (machine-readable differences) |
| Reviewing the look | Open the design system and the Home page (see "View the built sites") |

## What is in the folder
| Folder | What | Notes |
|---|---|---|
| `skills/` | `WEB-PLAYBOOK.md` (shared), `aid-iot-brand/` (v0.4, with LEARNINGS and the audit script), `aid-defence-brand/` (v0.1, with STRATEGY, VOICE, DESIGN), `companions/` (frontend-design-deslop and apple-design, MIT) | Drop a skill folder into `.claude/skills/` to use it with Claude Code |
| `built/` | `design-system/` (every component with code, both brands, website layer, logo applications) and `website-home/` (the finished AID IoT Home page) | Static files |
| `code/` | The npm workspace: `packages/brand-library` (tokens, both brands, core), `packages/ui-react` (59 components + AID patterns + web layer), `apps/website`, `apps/design-system`, scripts | `npm install`, then see below |
| `assets/` | Logos (both brands), imagery, website images and product renders, partner logos, fonts, shader presets, patterns, gradients, motion | `assets/README.md` |
| `research/` | Research 01 to 28 (both brands), studies, plans, reviews, brand docs, the decision log, Home screenshots | `research/DECISIONS.md` is the record of every decision |

## View the built sites
Module scripts do not run from `file://`, so serve each folder:

```bash
cd built/design-system && python3 -m http.server 8080
```

```bash
cd built/website-home && python3 -m http.server 8081
```

Then open http://localhost:8080 (switch brands in the top bar) and http://localhost:8081.

## Build from source
```bash
cd code && npm install && npm run build
```

```bash
cd code/apps/website && npx next build
```

```bash
cd code/apps/design-system && npm run build
```

## One source of truth
Change a colour, the logo or type in `code/packages/brand-library` (tokens), or a shader preset in
`code/packages/ui-react/src/web/shader-presets.ts`, and both the website and the design system follow. Never copy values.

## Status and care
- Items marked **NEW** in `BRANDS.md` (most AID Defence web nuances) were defined on 30 Nov 2026 from decided material
  and await the owner's approval.
- AID Defence material is internal: its website shows tier 1 only (see `skills/aid-defence-brand/brand/STRATEGY.md` §8).
  Do not publish research or strategy documents.
- Not included: the `impeccable` review skill (its licence is not recorded in the workspace); install it separately.
- Imagery licences: `assets/imagery/stock/**/CREDITS.md`. Figma AI images were generated with the owner's Figma account.
