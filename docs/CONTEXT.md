# Context — AID brand system + design system

_Last rewritten: 2026-11-27 (round 2 of the Lighthouse dashboard, shadcn-based design system, polished logos,
design system site). Branch `claude/eloquent-feynman-qmhbhh` (not yet on main)._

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
- Research 01–15. Type decided (Archivo + Atkinson Hyperlegible Next). AID Defence palette decided. Logos polished,
  pending approval. AID IoT colour route still open. Leadership questionnaire pending:
  https://claude.ai/artifact/HH6YJ7DN16ZXoF9GUJSr7w
- House of brands; "AID Defence"; British English; light mode only for Lighthouse release 1.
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
