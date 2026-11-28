# Context — AID brand system + design system

_Last rewritten: 2026-11-28 (AID IoT brand skill and its research round). Branch `claude/hopeful-mayer-451w4q`,
which contains `claude/eloquent-feynman-qmhbhh` (27 Nov work) plus this session; neither is on main yet._

## This session (2026-11-28): the AID IoT brand skill
- Owner answered the skill questionnaire (`docs/brand/SKILL-QUESTIONS.md`): Copper for AID IoT; AID IoT mark = the
  original drawing in its original colours, optically corrected; light mode only for every output; one big skill file
  as the single source of truth; plan, build and review modes; hard rules block hand-off; Next.js + shadcn; one icon
  system for every brand; the owner approves every UX/UI skill change.
- **Research 16–21** (six parallel agents): 16 Mobbin reference study (58 refs saved to the owner's Mobbin collection
  "AID IoT — brand skill references"), 17 heuristic UX audit of 15 direct and indirect competitors (Nielsen + brand
  lenses, 34 rules), 18 creative elements (66, from 21st.dev and others) and Stripe-style copper gradients,
  19 AI slop checklist + illustration + imagery + icons, 20 motion/3D/performance (libraries measured), 21 design
  systems, stack and site architecture.
- **The skill**: `packages/brand-library/brands/aid-iot/skills/aid-iot-brand/` = `SKILL.md` (v0.1.1, 23 sections,
  13 hard rules, taste rubric), `LEARNINGS.md` (owner-approved loop, merged back into SKILL.md), `scripts/audit.mjs`
  (copy, code, and page checks at 8 widths + reduced motion; tested on planted faults). Linked at
  `.claude/skills/aid-iot-brand`; ships in the aid-iot export. Aligned with @aid/ui-react (2 px Tabler, signal
  schematics) after merging the 27 Nov branch.
- **Analysis page** (heuristic evaluation, nuances, creative patterns, choices needing a yes):
  https://claude.ai/artifact/MgDamuSKBTYyTzFUBomgUP

## Previous session (2026-11-27), round 2

## This session (2026-11-27), round 2
- Owner rejected the v0.1 concept (dark chrome in light mode, generic, not grounded). Round 2, light mode only:
  - **UX brief** `docs/studies/lighthouse-dashboard/UX-BRIEF.md`: the dashboard's job, five personas, every element
    of the current app questioned (keep / change / remove, why), data → insight → visual, hierarchy.
  - **Research** (docs/research/): 12 dashboard references (Mobbin heuristic evaluations incl. Vercel, Jira,
    YouTube Studio; component inventory vs shadcn), 13 design-system choice (shadcn/ui), 14 illustration styles,
    15 map providers (Ola Maps is MapLibre underneath; Google needs Map ID + deck.gl). Map spec:
    `docs/studies/lighthouse-dashboard/MAP-SPEC.md`.
  - **@aid/ui-react v0.2**: shadcn/ui (Radix, Tailwind v4, 22 components via the CLI, Tabler icons) themed from the
    brand library by `src/styles/theme.css` (brand roles only); AID patterns (StatCard, StatusBar, StatusDot,
    StateBadge, Freshness, MilestoneTrack, Timeline, ScheduleTimeline); AidMark, AidLockup, AidLoader, Spinner;
    illustrations (style A working set + style study).
  - **Lighthouse v0.2** (`apps/lighthouse`): verdict line, four question cards, MapLibre map (bundled Natural Earth
    basemap, Ola/Google switch), alerts with acknowledge/undo, active journeys with milestone tracks, schedule,
    needs attention, journey side panel with actions. Pages for the brief, research, audit, illustration styles,
    map providers, design system, handoff (`apps/lighthouse/HANDOFF.md`).
  - **Impeccable**: current staging app 13/40; v0.2 23/40 before fixes; fixes applied (state colours, acknowledged ≠
    resolved, iPad layout, focus return, landmarks, contrast, targets). Detector: dashboard clean except MapLibre
    third-party text.
  - **Logos**: `scripts/aid-mark.py` generates both marks from one construction in the founders' colours: AID IoT
    round ends, AID Defence cut ends ("arc reactor"); small masters, mono, reverse. Original kept as
    `aid-iot-mark-original.svg`. Awaiting approval.
  - **Design system site** (`apps/design-system`): Material-style docs, brand switch; Logo page (family, construction,
    polish, lockups, colour versions, clear space, applications, subtlety, misuse, files), Loader ("Fix" + when to use
    what), colour, type, icons, illustration, layout, accessibility, components (need → component), patterns.
- Brand library: Graphite & Glacier for AID Defence; brand.neutral; chrome tokens; typed tokens; 531 contrast pairs pass.

## Links
- Lighthouse preview: https://claude.ai/artifact/6meXki1aqQyD1Yn6tTwcNU · Design system site: https://claude.ai/artifact/Vxau8djczeamKHUiqzPoZG
- Responsive rule: every screen checked at 360/390/768/1024/1280/1440/1920 (both apps pass; scan script in the session only).
- Decision tracker: https://claude.ai/artifact/XJfR1n8t9czc79kuS1ARhA · Vercel: not connected yet (owner).

## State and confirmed
- Research 01–21. Type decided (Archivo + Atkinson Hyperlegible Next). AID Defence palette decided. Logos polished,
  pending approval. AID IoT colour route = Copper (values in the skill; not yet in tokens). Leadership questionnaire pending:
  https://claude.ai/artifact/HH6YJ7DN16ZXoF9GUJSr7w
- House of brands; "AID Defence"; British English; light mode only for every brand and output (2026-11-28).
- Repo is public (open decision). Figma MCP is not connected in cloud sessions (vehicle imagery drawn as SVG instead).

## Where things live
- npm workspaces: `packages/brand-library`, `packages/ui-react`, `apps/lighthouse`, `apps/design-system`.
- Commands: `npm run build`, `npm run check` (library checks + type checks), `npm run dev` (Lighthouse),
  `npm run dev:ds` (site), `npm run decisions`, `python3 scripts/aid-mark.py` (logos).
- Lighthouse tracker: `docs/projects/lighthouse/` (keep filled copies out of the public repo).

## Known gaps
- Live Ola/Google tiles need API keys (next build step); production map spec in MAP-SPEC.
- Lockups are live text; outlined SVG/PDF for print not yet made.
- Bundle sizes: Lighthouse ~1.9 MB (MapLibre, Recharts) — code-split later.
