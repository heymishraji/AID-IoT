# Research 12 · Dashboard references: heuristic evaluation and component inventory

_2026-11-27. Source: Mobbin (web screens, live captures of real products), plus research 11. Purpose: learn what
works in operations dashboards, list the components they use, and check which ones our chosen system (shadcn/ui)
already has. Each reference was scored on Nielsen's ten heuristics (0–4) from the captured screens; scores are
indicative, from screenshots only._

## 1. References evaluated

| Product (screen) | Why it is relevant | Score /40 | What works | What does not |
|---|---|---|---|---|
| **Cloudflare** (Workers overview, metrics) · [1](https://mobbin.com/screens/f036f9a0-8261-46e4-9ad0-b00f419aeb6e) [2](https://mobbin.com/screens/c7df115b-d9fc-4882-90a1-6399623e1fe8) | Live service health, map of traffic | 33 | Metric strip: number + unit + trend + tiny chart, one row; time range always visible ("Last 24 hours", UTC); light grey sidebar with grouped nav and ⌘K search; map as one card among others | Many tabs; charts dense for a non-technical reader |
| **AWS CloudWatch** (overview) · [link](https://mobbin.com/screens/41358c09-0c66-4855-b820-9052e0da9d62) | Alarm state across many resources | 27 | "In alarm / insufficient data / OK" as one stacked bar with counts: state distribution at a glance; recent alarms as small cards | Visually busy chrome; jargon |
| **OpenAI Platform** (service health) · [link](https://mobbin.com/screens/d605f83d-3869-4ecc-8874-b913e09e2930) | Health status for a non-expert | 32 | One sentence verdict first ("All systems operational") with a green check; "Live" pill; incident history list on the right; expandable rows per component | Uptime chart mostly empty space |
| **Vapi** (issues) · [link](https://mobbin.com/screens/9afecd03-c74c-41b9-b1f3-a4eee7089c21) | Alerts by severity | 29 | Critical / Warning counts with icons, time-range toggle (1h / 24h / 7d); empty state that reassures ("No issues found. Great news!") and offers the next step | Dark only; counts with zero still coloured |
| **Twingate** (overview) · [link](https://mobbin.com/screens/32b62405-88c7-451d-9cab-637b12682553) | Devices and their state | 30 | Counts with a plain breakdown: "2 Remote networks · 1 online · 1 offline"; recent activity with an icon per event; "Updated just now" | Little hierarchy between items |
| **DoorDash** (delivery tracking) · [link](https://mobbin.com/screens/03555ab9-dd42-45cc-97b7-aa608e1e9c4e) | One vehicle on a route, ETA | 34 | Map left, story right; ETA window as the headline; four-step stepper with icons (picked up, on the way, nearby, delivered); contact actions next to the person | Consumer tone |
| **Uber Eats** (order tracking) · [link](https://mobbin.com/screens/4e64d758-051e-47d1-a949-8c20dec091b2) | Progress + live position | 33 | Segmented progress bar (5 segments) that reads at a glance; "Latest arrival by 8:15" (a promise with a bound); floating panels over a full map | Panels hide part of the map |
| **Urban Outfitters** (package tracking) · [link](https://mobbin.com/screens/640f7618-77c5-44f4-abdb-2f7f3e413fad) | Milestones + event log | 31 | Milestone stepper with checks + "Latest update" timeline (date, time, place, event): exactly the shape of a journey's checkpoints and events | Large type wastes space |
| **Felt** (operations map) · [link](https://mobbin.com/screens/58a17ddb-ae85-48cf-96d8-aa8c632517d7) | Many vehicles on a map, filtering | 30 | Legend with state dots (active / inactive) and filters beside the map; selected-item popover with ID, zone, status badge; quiet light basemap | Legend clutter from unrelated layers |
| **Deputy / Square / 7shifts** (schedules) · [Deputy](https://mobbin.com/screens/bc3250cd-2659-4d23-8cb0-186681b16e91) [Square](https://mobbin.com/screens/9eba6531-f7ba-44e9-b6c0-07ccf28d85c8) | Who is booked when | 31 | Resource timeline: rows = resources, bars = bookings, hours across the top, a "now" line; legend for bar meaning; day/week toggle | Dense when many rows |
| **Shopify** (orders / labels list) · [link](https://mobbin.com/screens/a695818f-5b4a-4c5c-a3ed-d6fb92be38c7) | Operational list with status | 33 | Filter tabs above the table ("All · Purchased today · …"); status badges with a dot; quiet grey sidebar with counts; one primary action top right | — |

### Non-competitors suggested by the owner: the crux of how each solves its problem

| Product | Score /40 | The crux (what problem the home screen solves, and how) | What Lighthouse takes from it |
|---|---|---|---|
| **Vercel** (project overview) · [1](https://mobbin.com/screens/3784e0bf-583f-43a5-9c7f-237b31d88ac6) [2](https://mobbin.com/screens/d8e63884-5d43-4337-bf31-5667bc4ba5db) [3](https://mobbin.com/screens/a8d666ee-3303-4b28-9e1f-06b8dbd63cb6) | 35 | *"Is production healthy, and what changed last?"* It leads with **the one object that matters** (the production deployment) as a large card: status dot + word ("Ready"), when, who, which commit, with Rollback next to it. Below, small cards each scoped to a time window ("Observability 6h", "Analytics 1w") with "→" into the full page. Problems appear as a single inline banner inside the object ("To undo the rollback…"). Platform status ("All systems normal") lives quietly in the user menu. | Lead with the object (active journeys), not with counters. Every metric card states its time window. A problem is shown on the thing it affects. Cards link into their page. |
| **Jira / Confluence** ("For you") · [Jira](https://mobbin.com/screens/32dfdbe2-99a5-46c1-9d61-15347b98011e) [Jira 2](https://mobbin.com/screens/3b566b9c-8b6d-49c4-96b8-245c08fc0e87) [Confluence](https://mobbin.com/screens/074d1008-22d5-4aee-a263-bc15b5a3492d) | 31 | *"What is mine to do?"* Personal first: tabs "Worked on · Viewed · **Assigned to me (3)** · Starred", lists **grouped by time** (Yesterday, In the last week), each row with a type icon, key, place and state. Space cards carry quick links with counts and a warning icon when something is wrong. Calm empty state ("No more activity"). | A "Needs action" view with a count on the tab, separate from "All". Lists grouped by time. Warnings attached to the card they concern. |
| **YouTube Studio** (channel dashboard; not on Mobbin, described from the product) | 33 | *"How is my latest thing doing compared with normal?"* One card per question (latest video, channel analytics, latest comments), each comparing to **your own typical** ("ranking 3 of 10", "typical range" band on the chart) rather than showing raw numbers, with "Go to video analytics" at the bottom. | Compare against plan or normal, not raw: "22 min late", "on time", "fuel use 12 % above typical for this route". One card, one question, one link out. |

**Our current Lighthouse dashboard: 13/40** (full audit: `docs/studies/lighthouse-dashboard/AUDIT.md`).

## 2. What the good ones have in common (rules we adopt)
1. **Verdict first.** A sentence or a single state ("All systems operational", "Arriving 8:35–8:41") before any chart.
2. **Counts with their breakdown, never alone** ("11 of 13 reporting · 1 delayed · 1 offline").
3. **State distribution as one stacked bar** (CloudWatch, Uber): reads faster than three numbers.
4. **Progress as milestones**, not a bare percentage (DoorDash, Urban Outfitters).
5. **A live list next to the picture**: map or chart on the left, what changed on the right (OpenAI, DoorDash, Twingate).
6. **Time is explicit**: data age ("Updated just now"), time range, time zone.
7. **Quiet light shell**: light grey sidebar, white content, hairline borders, one accent colour for the primary
   action and selection; colour otherwise only for state.
8. **Reassuring empty states** that say what normal looks like and offer the next step.
9. **Filters as tabs above lists**, one primary action per page, top right.
10. **Lead with the object, not the counter** (Vercel): the active journeys are the hero; counters support them.
11. **Compare with plan or normal** (YouTube Studio): "late by", "on time", "above typical", never a bare value.
12. **Personal and time-grouped lists** (Jira): "Needs action (3)" before "All"; group by Today / Earlier.

## 3. Component inventory: what we need, and whether shadcn/ui has it

Rules for anything we build ourselves (so it looks native to shadcn): Radix primitive when there is behaviour;
`cva` variants named like shadcn's (`variant`, `size`); `cn()` for classes; tokens only through the shadcn CSS
variables (`bg-card`, `text-muted-foreground`, `border`, `ring`, `--radius`); same focus ring
(`focus-visible:ring-[3px] ring-ring/50`), same heights (h-8 / h-9 / h-10), same radius scale, `data-slot` attributes.

| Component | Used by | shadcn/ui | Our decision |
|---|---|---|---|
| Sidebar (groups, collapsible, badge, footer user) | Cloudflare, Shopify | **Yes** (`sidebar`) | Use |
| Card (header, title, description, action, content) | all | **Yes** (`card`) | Use |
| Button, Badge, Avatar, Separator, Tooltip, Dropdown menu | all | **Yes** | Use |
| Tabs (as filters above a list) | Shopify, Cloudflare | **Yes** (`tabs`) | Use |
| Table | Shopify, Canva | **Yes** (`table`; data table recipe with TanStack) | Use |
| Sheet (side panel for detail) | DoorDash-like detail | **Yes** (`sheet`) | Use for journey detail |
| Progress (single bar) | Uber, Canva | **Yes** (`progress`) | Use |
| Chart (area, bar, line with tooltip) | Cloudflare, Asana | **Yes** (`chart`, Recharts) | Use for speed and trends |
| Alert (inline message) | Wix, PayPal | **Yes** (`alert`) | Use for "sound off" and system notices |
| Empty state | Vapi | **Yes** (`empty`) | Use |
| Skeleton, Scroll area, Switch, Toggle group, Kbd, Command (⌘K) | Cloudflare | **Yes** | Use |
| **Stat card with breakdown** | Twingate, Cloudflare | Composed (Card) | **Build** as a pattern: `StatCard` |
| **Segmented state bar** (reporting / delayed / offline) | CloudWatch, Uber | No (Progress is single) | **Build**: `StatusBar`, same height and radius as Progress |
| **Status dot + label** | Felt, Shopify | Partly (Badge) | **Build**: `StatusDot`, a Badge variant |
| **Milestone track** (route with checkpoints) | DoorDash, Urban Outfitters | No | **Build**: `MilestoneTrack`, Progress styling + checkpoint dots |
| **Activity timeline** (events with time and place) | Urban Outfitters, Twingate | No | **Build**: `Timeline`, list with icon column |
| **Resource timeline / Gantt** (today's schedule) | Deputy, Square | No | **Build**: `ScheduleTimeline`, rows + bars + now line |
| **Map** (MapLibre GL, markers, routes, controls) | Felt, Cloudflare | No | **Build**: `MapView` wrapper; controls styled as shadcn buttons |
| **Data age** ("Updated 4 s ago", stale and lost states) | OpenAI, Twingate | No | **Build**: `Freshness`, text + dot, Badge styling |
| **Vehicle marker** (map) and vehicle illustration | DoorDash, Uber | No | **Build**: SVG marker in the icon style; illustrations from Figma AI later |

## 4. Next steps
1. Build the dashboard from this inventory (shadcn first, our components only for the "Build" rows). Why: one
   system, fewer custom parts, AI tools already know shadcn.
2. Review the custom components together in the session. Why: they carry the product's identity (milestone track,
   schedule timeline) and should be approved before other pages reuse them.
