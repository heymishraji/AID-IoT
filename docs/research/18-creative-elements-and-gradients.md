# 13 — Creative, information-carrying UI elements and gradients

Research date: 2026-11-28. Audience: the owner, design and build agents working on the AID IoT website
(Next.js + shadcn/ui + Tailwind) and product UI. Scope: AID IoT only; AID Defence is noted only where an
element suits it better.

**What this is.** A catalogue of 62 interface elements from community libraries and tutorial sites,
each judged by one question: *does it explain something about IoT hardware or data, or is it decoration?*
Part 2 studies how Stripe and six other brands use gradients, and ends with 15 rules for copper gradients.

**How it was checked.**
- Library indexes were fetched live on 2026-11-28 (Aceternity, Magic UI, React Bits, Motion Primitives,
  Cult UI, Kokonut UI via its `llms.txt`, Origin UI via coss.com, shadcn/ui blocks and charts). An element
  marked **V** appeared in that live index. **S** means it was found only through web search results.
  **U** means unverified (from prior knowledge; check before use).
- Licences were read from each repository's `LICENSE` file (raw.githubusercontent.com) or the vendor's
  licence page on the same date, except where marked.
- Stripe, Linear, Vercel, Raycast, Clerk, Resend, Framer and Stripe Newsroom were downloaded and their
  HTML/CSS searched for gradient declarations, canvases and video. Findings quoted below come from that
  source code unless marked U.
- Not reachable: motion-primitives.com via WebFetch (read with curl instead), the Codrops licensing page
  (Cloudflare challenge), Land-book (403), Awwwards (timeout). Godly now redirects to recent.design.
  Gallery-level ideas therefore rest on search results and case studies, and are marked S.

---

## 0. Summary for the owner

1. **The best elements for AID explain a mechanism.** Data moving from sensor to gateway to cloud, a device
   coming apart to show its layers, a route drawn as you scroll, a reading that changes digit by digit, a
   before/after slider. These are worth building as house components.
2. **Most "wow" components are tells of AI-built sites.** Aurora, meteors, sparkles, beams, spotlights,
   lamp, shimmer and border-beam buttons, neon cards, bento grids, globes. Avoid them all. The rejected
   "navy + orange glow + device on a sweep + bento" look is made of exactly these parts.
3. **Licences are mostly fine.** Magic UI, Motion Primitives, Cult UI, Kokonut UI (free tier), Origin UI
   and shadcn/ui are MIT. React Bits is MIT + Commons Clause (fine for our site; we may not resell the
   components). Aceternity uses its own licence (commercial end products allowed, no redistribution).
   21st.dev varies per component, and some have none; treat those as idea-only.
4. **Stripe uses gradients less than people remember.** In late 2026 its home page has one gradient
   "wave" in the hero (WebGL, with WebP fallbacks for three breakpoints), gradient-filled statistics and
   small icon gradients. Everything else is white, hairlines and type. The lesson: one hero moment, plus
   tiny echoes.
5. **Recommended copper gradient:** a 3–4 stop warm mesh (`#8D3700 → #B1582B → #FFA87B → #FFD6A8`) on warm
   paper (`#FDF9F4`), used at most once per page, never behind body text, still in reduced-motion mode,
   with the logo's orange, green and blue appearing only in launch and event moments.

---

## 1. The selection test

Every element was scored against six questions. An element needs "yes" to the first two to be used.

| # | Question | Why it matters for AID |
|---|----------|------------------------|
| 1 | Does it carry information a static image could not carry as well? | Motion must explain (flow, sequence, change), not decorate. |
| 2 | Can it be re-skinned to copper, warm neutrals, small radii and no glow without losing its point? | Many components *are* their glow; strip it and nothing is left. |
| 3 | Does it degrade to a meaningful still image under `prefers-reduced-motion` and on low-end Android? | Indian buyers often browse on mid-range phones over 4G. |
| 4 | Is the licence clear for a commercial company site? | AID must own its site code. |
| 5 | Is it already a cliché of AI-generated or template sites? | The owner rejected generic design. |
| 6 | Does it fit motion-led scroll storytelling (pin, scrub, reveal) rather than hover-only tricks? | Hover does not exist on phones. |

**Verdict key.** *Use*: adopt close to as-is, re-skinned. *Adapt*: keep the idea and structure, rebuild
the visual. *Idea-only*: borrow the concept; do not copy code (licence unclear or code too heavy).
*Avoid*: do not use on AID IoT, with the reason.

**Weight key.** **L** = CSS or a small React component, Motion (framer-motion) at most. **M** = GSAP +
ScrollTrigger, canvas 2D, or many animated SVG nodes. **H** = three.js / React Three Fiber / WebGL
shaders; needs a still or video fallback on mobile.

---

## 2. Source libraries at a glance

| Library | URL | Licence (checked 2026-11-28) | Stack | Character | Fit for AID |
|---|---|---|---|---|---|
| shadcn/ui (blocks, charts) | https://ui.shadcn.com/blocks | MIT (repo LICENSE.md) | Radix/Base UI, Tailwind, Recharts | Neutral primitives; the base we build on | High, as plumbing; looks generic if left default |
| Origin UI (now coss.com) | https://coss.com/origin | MIT for `apps/origin` and `apps/ui`; rest of the coss repo is AGPL-3.0 (S) | shadcn conventions | Sober, accessible: timeline, stepper, tree, table, slider | High; copy only from the MIT folders |
| Magic UI | https://magicui.design/docs/components | MIT (repo LICENSE) | Motion, Tailwind | Marketing effects; many tells, some gems | Medium; pick carefully |
| Aceternity UI | https://ui.aceternity.com/components | Aceternity Licence: free items allow unlimited end products for self/clients; no redistribution or resale; all-access is a one-time payment | Motion, Tailwind, some three.js | The source of most AI-site tells | Low–medium; a few structural pieces |
| Motion Primitives | https://motion-primitives.com/docs | MIT (README) | Motion | Restrained, well-engineered primitives | High |
| React Bits | https://reactbits.dev | MIT + Commons Clause (repo LICENSE) | Motion, GSAP, OGL/three | Huge, playful, shader-heavy | Low–medium; a handful of useful parts |
| Cult UI | https://www.cult-ui.com/docs | MIT (repo LICENSE); "AI SDK Agents" is paid | Motion, Tailwind | Vercel-like illustrations, textures | Medium; good illustration ideas |
| Kokonut UI | https://kokonutui.com/docs | MIT (repo LICENSE); items marked "Part of Kokonut UI Pro" are paid | Motion, canvas, WebGL | Physical, tactile micro-interactions; strong data cards | High for product UI |
| 21st.dev | https://21st.dev | Per component; some listings show "unknown" or "no-license" (S) | Mixed | Community registry, mirrors of the above | Idea-only unless the licence is stated |
| Codrops | https://tympanus.net/codrops | Demo repos on GitHub are MIT (checked `codrops/3DStackMotion`); check each repo | Vanilla, GSAP, three.js | Tutorials for bespoke scroll and 3D | High for the hero and product stories |
| Paper Shaders | https://github.com/paper-design/shaders | Apache-2.0 (repo LICENSE); commercial use without attribution | Zero-dependency canvas shaders | Mesh gradient, grain, dot orbit | High for the one gradient moment |
| GSAP (+ ScrollTrigger, DrawSVG, MotionPath, SplitText) | https://gsap.com | "100% free" incl. plugins (README); GSAP's own standard licence, not MIT | Vanilla | Industry-standard scroll engine | High; already used for video work |
| three.js / React Three Fiber | https://threejs.org | MIT / MIT | WebGL | 3D engine | Only for exploded/3D views that earn it |
| Lenis | https://github.com/darkroomengineering/lenis | MIT | Vanilla | Smooth scroll | Optional; must respect reduced motion |

---

## 3. The catalogue

Columns: **Src** = verification (V / S / U). **Licence**: MIT, MIT+CC (Commons Clause), Acet (Aceternity
Licence), Apache, Paid, Unclear. Adapting always assumes the shared tokens: copper `#B1582B` (accent),
`#8D3700` (deep, text-safe), `#FFA87B` and `#FFD6A8` (tints), paper `#FDF9F4`, stone `#EBE7E2`, radii 2–6px,
hairline borders instead of shadows-with-colour, and no glow, bloom or neon.

### 3.1 Data flow and layered architecture

| # | Element | Source | Src | Licence | What it communicates | Where AID uses it | How to adapt | Weight | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Animated Beam | https://magicui.design/docs/components/animated-beam | V | MIT | A packet travelling along a path between nodes | Home "how it works": sensor → gateway → AID Cloud → app; integrations page | 1px stone path, copper 2px pulse with a short tail; no blur. Label each node with the protocol (BLE, LoRa, 4G, MQTT). Pulse speed reflects real cadence ("every 5 min") | L (Motion, SVG) | **Use** |
| 2 | Gateway Route / Gateway Endpoint illustrations | https://www.cult-ui.com/docs/components/gateway-route-illustration | V | MIT | Requests routed through a central edge to many endpoints | Industrial gateway product page: Modbus/CAN in, MQTT/HTTPS out | Redraw nodes as our device line icons; copper for the live route only; static labelled state for reduced motion | L–M | **Adapt** |
| 3 | Circuit Board | https://www.cult-ui.com/docs/components/circuit-board | V | MIT | Signals running over PCB traces | Engineering/"made in India" capability page; datasheet headers | Use real trace geometry from our own PCB (export from the EDA tool), copper traces at low contrast on paper; motion only on hover or once on reveal | M | **Adapt** (risk of tech-cliché if generic) |
| 4 | Exploded layer stack (3D stack motion) | https://github.com/codrops/3DStackMotion | V (repo) | MIT | Layers separating in depth: a stack you can read | Platform page: Device → Connectivity → Platform → Apps → Integrations | Isometric planes in stone with copper edge on the active layer; scroll scrubs separation; each plane carries a one-line label | M (CSS 3D + GSAP) | **Adapt** |
| 5 | File Tree | https://magicui.design/docs/components/file-tree | V | MIT | Hierarchy of folders/files | Developer docs: SDK and firmware package layout; MQTT topic tree (`fleet/{id}/gps`) | Use for topic trees, not only files; Atkinson mono-like numerals for paths | L | **Use** |
| 6 | Terminal / Terminal Animation | https://magicui.design/docs/components/terminal ; https://www.cult-ui.com/docs/components/terminal-animation | V | MIT | Commands typed and answered in sequence | Developer page: "provision a device in three commands"; API quick start | Paper background terminal (not black), copper prompt, real commands and real output | L | **Adapt** |
| 7 | Code Comparison | https://magicui.design/docs/components/code-comparison | V | MIT | Two versions side by side, with differences highlighted | Integration guides: "polling vs webhooks"; firmware migration notes | Diff colours from the system's status tokens, not red/green neon | L | **Idea-only** (shadcn + a diff library is enough) |
| 8 | Orbiting Circles | https://magicui.design/docs/components/orbiting-circles | V | MIT | Many satellites around one hub | Integrations wall | — | L | **Avoid**: an AI-site cliché; a labelled grid or the Animated Beam says more |
| 9 | Icon Cloud | https://magicui.design/docs/components/icon-cloud | V | MIT | A sphere of logos | — | — | M | **Avoid**: decoration, unreadable, no hierarchy |
| 10 | Tracing Beam | https://ui.aceternity.com/components/tracing-beam | V | Acet | Progress down a long narrative, a line that fills as you read | Case studies and long-form engineering articles | Hairline in stone filling with solid copper (no gradient glow); dots at each section heading act as an index | L | **Adapt** |

### 3.2 How a device works (product and hardware stories)

| # | Element | Source | Src | Licence | What it communicates | Where AID uses it | How to adapt | Weight | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| 11 | Exploding 3D objects | https://tympanus.net/codrops/2019/03/26/exploding-3d-objects-with-three-js/ (S: listed as "Exploding 3D Objects with Three.js", 2019) | S | MIT (Codrops repos; check this one) | Parts separating from an assembly | Product page hero for a tracker or cold-chain logger: enclosure, PCB, battery, antenna, sensor | Drive `progress` from ScrollTrigger; label each part as it separates (with spec: "10,000 mAh Li-SOCl₂"). Use the real CAD (GLB, Draco-compressed) | H (three.js) | **Adapt**; only for flagship products |
| 12 | Scroll-folding cardboard box | https://tympanus.net/codrops/2022/12/13/how-to-code-an-on-scroll-folding-3d-cardboard-box-animation-with-three-js-and-gsap | S | MIT (check repo) | An object assembling as you scroll; separation of scroll state from 3D code | Pattern reference for all scroll-driven 3D; unboxing/"what's in the box" | Use its architecture (an animated parameter object between GSAP and three.js), not its visuals | H | **Idea-only** (technique) |
| 13 | Scroll-driven 3D camera path from Blender | https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/ | S | Check repo | A camera flying through a scene along an authored path | Industry page: a cold store or warehouse fly-through with sensors highlighted | Author the path in Blender; keep the scene low-poly in stone tones; copper only on our devices | H | **Adapt** for one industry story; ship a video fallback |
| 14 | Model Viewer | https://reactbits.dev (Components → Model Viewer) | V | MIT+CC | A rotatable 3D model | Product pages: spin the device to see ports and mounting | Neutral studio lighting, paper floor shadow, no environment glow; lazy-load on intent ("View in 3D" button) | H (three/R3F) | **Adapt** |
| 15 | Sticky Scroll Reveal | https://ui.aceternity.com/components/sticky-scroll-reveal | V | Acet | Steps on one side, a changing visual pinned on the other | "How it works" on every product page; installation sequence | Replace its gradient panels with real renders/screens; copper index numerals; works as stacked cards on mobile | L–M | **Use** (re-skinned) |
| 16 | Feature Sticky Section | https://www.cult-ui.com/docs/components/feature-sticky-section | V | MIT | Same pattern as #15 | Same | MIT alternative to #15; prefer this if Aceternity's licence is unwanted | L–M | **Use** (pick one of #15/#16) |
| 17 | Container Scroll Animation | https://ui.aceternity.com/components/container-scroll-animation | V | Acet | A tilted screen that flattens to face you as you scroll | Platform/dashboard reveal | Use once, on the platform page, with a real dashboard screenshot; no glow frame | M | **Adapt** (overused; keep it subtle) |
| 18 | Macbook Scroll | https://ui.aceternity.com/components/macbook-scroll | V | Acet | Laptop lid opening to show a screen | — | — | M | **Avoid**: shows Apple hardware, not ours; template tell |
| 19 | Scroll Stack | https://reactbits.dev (Components → Scroll Stack) | V | MIT+CC | Cards stacking one over another in order | Deployment steps; "a day in the life of a shipment" | Flat stone cards, 4px radius, offset hairline edges instead of drop shadows | M | **Adapt** |
| 20 | Stepper | https://coss.com/origin/stepper | V | MIT | Position in a sequence | Product UI: device onboarding wizard; site: installation guide | Copper for current step, deep copper for done, stone for future; numerals in Archivo | L | **Use** |
| 21 | Lens | https://magicui.design/docs/components/lens ; https://ui.aceternity.com/components/lens | V | MIT / Acet | Magnified detail under the pointer | Product photos: inspect connectors, IP67 seals, labels | Circular loupe with a hairline copper ring; on touch, tap-to-zoom with fixed callouts | L | **Adapt** (Magic UI version) |
| 22 | Tilt | https://motion-primitives.com/docs/tilt | V | MIT | Object has physical depth | Product cards in the catalogue | Max 4° tilt; no glare layer; disabled on touch and reduced motion | L | **Idea-only** (nice, not informative) |
| 23 | 3D Pin | https://ui.aceternity.com/components/3d-pin | V | Acet | A location pinned on a card | — | — | M | **Avoid**: glow-led; the map elements below do this better |
| 24 | Halftone / Dither image | https://kokonutui.com/docs/backgrounds/halftone-background.md ; https://www.cult-ui.com/docs/components/dither-image | V | MIT | A photo rendered as print dots | Datasheet and brochure covers; section breaks in print-like pages | Two-tone copper halftone of real product photos; static image export for print | M (canvas) | **Adapt** for brand texture, sparingly |

### 3.3 Before/after and comparison

| # | Element | Source | Src | Licence | What it communicates | Where AID uses it | How to adapt | Weight | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| 25 | Image Comparison | https://motion-primitives.com/docs/image-comparison | V | MIT | Drag a divider between two states | Case study: paper logbook vs live temperature dashboard; dark warehouse vs mapped assets | Copper 2px divider with a 44px handle; keyboard arrows; caption under each side | L | **Use** |
| 26 | Compare | https://ui.aceternity.com/components/compare | V | Acet | Same as #25, with autoplay | Same | Prefer #25 (MIT); keep autoplay off | L | **Idea-only** (duplicate) |
| 27 | Spec comparison table | https://coss.com/origin/table ; https://ui.shadcn.com/docs/components | V | MIT | Rows of specs across models | Product family page: compare trackers by battery, IP rating, connectivity | Sticky first column, copper tick for "included", hairline rows, tabular numerals; collapse to model-by-model cards on mobile | L | **Use** |
| 28 | Transition Panel / Direction-aware tabs | https://motion-primitives.com/docs/transition-panel ; https://www.cult-ui.com/docs/components/direction-aware-tabs | V | MIT | Switching between related views, with direction | Industry page: "Pharma / Food / Chemicals" variants of one solution | Content slides in the direction of the tab change; copper underline indicator | L | **Use** |
| 29 | Focus Cards | https://ui.aceternity.com/components/focus-cards | V | Acet | Hovered item sharpens, others blur | — | — | L | **Avoid**: hover-only, hides information |

### 3.4 Timeline and process

| # | Element | Source | Src | Licence | What it communicates | Where AID uses it | How to adapt | Weight | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| 30 | Timeline (scroll beam) | https://ui.aceternity.com/components/timeline | V | Acet | Dated milestones with a line filling as you scroll | About page (company history); case study rollout phases | Year in Archivo display weight, copper fill line, real photos per milestone | L | **Adapt** |
| 31 | Timeline (accessible list) | https://coss.com/origin/timeline | V | MIT | Ordered events with status | Product UI: shipment event log ("Door opened 14:02, 6.1 °C"); device history | Status dots use system status colours; times in tabular numerals | L | **Use** |
| 32 | Currency Transfer (filling rail) | https://kokonutui.com/docs/cards/currency-transfer.md | V | MIT | A process walking through steps on a filling rail, ending with a reference | Chain-of-custody card: picked up → in transit → delivered, with a proof-of-delivery reference | Swap currency for custody steps; copper rail fills; reference number copyable | L | **Adapt** |
| 33 | Process Timeline ("how it works") | https://21st.dev/blog/react-timeline-components | S | Unclear | Steps rather than history | Home "how it works" | Build our own from #20/#31 | L | **Idea-only** (licence unclear) |
| 34 | Radial Orbital Timeline | https://21st.dev/@jsnmhbl/components/radial-orbital-timeline | S | Unclear | Events placed around a circle | — | — | M | **Avoid**: hard to read, gimmick |
| 35 | Scroll Index | https://kokonutui.com/docs/navigation/scroll-index.md | V | MIT | Where you are in a long page; jump between sections | Long product pages, datasheets on the web, the brand library itself | Copper tick for current section; labels appear on focus as well as hover | L | **Use** |
| 36 | Scroll Progress | https://motion-primitives.com/docs/scroll-progress ; https://magicui.design/docs/components/scroll-progress | V | MIT | Reading progress | Case studies, articles | 2px copper bar under the header; no gradient | L | **Use** |

### 3.5 Live status and readings

| # | Element | Source | Src | Licence | What it communicates | Where AID uses it | How to adapt | Weight | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| 37 | Sliding Number | https://motion-primitives.com/docs/sliding-number | V | MIT | A value changing digit by digit | Hero live reading ("4.2 °C, door closed"); product UI telemetry | Tabular numerals; only changed digits move; `aria-live="polite"` throttled | L | **Use** |
| 38 | Animated Number / Number Ticker / Count Up | https://motion-primitives.com/docs/animated-number ; https://magicui.design/docs/components/number-ticker ; reactbits.dev Count Up | V | MIT / MIT / MIT+CC | Magnitude, by counting up | Statistics band ("1.2 million readings a day") | Pick one (Motion Primitives); count once on first view, never loop; show final value for reduced motion and to crawlers | L | **Use** (one of them) |
| 39 | Rolling Number | https://www.cult-ui.com/docs/components/rolling-number | V | MIT | Same as #37 (odometer) | Same | Alternative to #37 | L | **Idea-only** (duplicate) |
| 40 | Boarding Pass (changed characters roll, old value struck through) | https://kokonutui.com/docs/cards/boarding-pass.md | V | MIT | What changed, and what it was before | Shipment card: ETA moves 16:40 → ~~16:10~~; dock reassigned | The best "change" metaphor in this survey: keep the strike-through of the old value; copper for the new value | L | **Adapt** |
| 41 | Split-flap text | https://kokonutui.com/docs/texts/split-flap-text.md ; reactbits.dev Split Flap Text | V | MIT / MIT+CC | Departure-board updates | Fleet/logistics industry page: vehicle arrivals board | Use once, for a logistics story; monochrome tiles with copper status; no sound | L–M | **Adapt** (sparingly) |
| 42 | Animated List | https://magicui.design/docs/components/animated-list | V | MIT | Events arriving in real time | Hero or platform page: an alert feed ("Reefer 12: 8.4 °C, above limit") | Calm entry (fade + 8px rise), real event copy, max 4 visible, pauses on hover/focus | L | **Use** |
| 43 | Uptime Card (90 daily bars, click for incident) | https://kokonutui.com/docs/cards/uptime-card.md | V | MIT | Reliability over time | Platform/trust page: AID Cloud availability; product UI: device connectivity history | Stone bars, deep copper for degraded, status red for outage; no hover-swell on touch | L | **Use** |
| 44 | Metric Card (scrub a day, line morphs) | https://kokonutui.com/docs/cards/metric-card.md | V | MIT | A KPI with its trend and breakdown | Dashboard; case-study results ("excursions down 63 %") | Line in copper on stone grid; numbers in Archivo; tooltips work on tap | L | **Use** |
| 45 | Liquid Gauge | https://kokonutui.com/docs/cards/liquid-gauge.md | V | MIT | Fill level of a vessel | Fuel and tank-level monitoring products | Remove bubbles; damp the slosh to a slow settle; show the number and unit beside it | M | **Adapt** |
| 46 | Animated Circular Progress | https://magicui.design/docs/components/animated-circular-progress-bar | V | MIT | A percentage of a whole | Battery state, SIM data use, storage | Copper arc on stone track; value inside in tabular numerals | L | **Use** |
| 47 | Status Island | https://kokonutui.com/docs/navigation/status-island.md | V | MIT | Background work in progress | Product UI: OTA firmware rollout across 240 devices | Neutral pill, copper progress; opens to a per-device list | L | **Adapt** (product UI only) |
| 48 | Inline Alert (re-runs checks, red → green) | https://kokonutui.com/docs/feedback/inline-alert.md | V | MIT | A problem, and that it is being fixed | Product UI: device health checks; onboarding diagnostics | Status tokens; text first, colour second | L | **Use** |
| 49 | Heatmap hero / Activity Terrain | https://www.cult-ui.com/docs/components/hero-heatmap ; https://kokonutui.com/docs/cards/activity-terrain.md | V | MIT | Intensity over time; the terrain version lifts it into 3D | Cold-chain case study: temperature by hour across a season, excursions as peaks | Sequential copper ramp (`#FFD6A8 → #B1582B → #8D3700`); a 2D heatmap first, terrain only as an optional "explore" view | M | **Adapt** (2D) / **Idea-only** (terrain) |
| 50 | shadcn charts + dashboard-01 | https://ui.shadcn.com/charts ; https://ui.shadcn.com/blocks | V | MIT | Area, bar, line, radial charts; a full dashboard shell | Product UI baseline; website dashboard mock-ups | Replace the default chart palette with AID's validated data palette; hairline grids; this is plumbing, not identity | L (Recharts) | **Use** |

### 3.6 Geography and routes

| # | Element | Source | Src | Licence | What it communicates | Where AID uses it | How to adapt | Weight | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| 51 | Scroll-driven SVG map route | https://tympanus.net/codrops/2026/05/21/creating-scroll-driven-svg-map-animations-with-gsap | S | Check repo | A route drawing itself while a marker moves and the view pans/zooms with scroll; no map API | Fleet and cold-chain story: Pune plant → Bhiwandi DC → Delhi, with stop events appearing along the route | DrawSVG + MotionPath (both free); India outline in stone, route in copper, events as small labelled ticks; static full-route SVG for reduced motion | M (GSAP) | **Use** — a signature element for AID IoT |
| 52 | Dotted Map | https://magicui.design/docs/components/dotted-map | V | MIT | Presence across a territory | Coverage/deployments page: India dotted map with city clusters | Dots in stone, deployments in copper sized by count; label the top five cities | L | **Use** |
| 53 | World Map (dots + animated arcs) | https://ui.aceternity.com/components/world-map ; https://21st.dev/@manuarora700/components/world-map | V | Acet | Connections between places | Export/partners page only | Use an India-centred projection; arcs as thin copper lines, no glow; or replace with #52 | M | **Adapt** (rarely) |
| 54 | Delivery card with moving courier and ETA | https://kokonutui.com/docs/ai/ai-order-status.md | V | MIT | Live vehicle position, ETA countdown, arrival | Fleet tracking product page; hero "live" vignette | Lift it out of the chat context; route in copper, vehicle as our tracker icon; turns status-green on arrival | L–M | **Adapt** |
| 55 | Location Picker (drag map under a fixed pin) | https://kokonutui.com/docs/inputs/location-picker.md | V | MIT | Setting a point precisely | Product UI: drawing a geofence or setting a depot | Use for geofence centre; radius ring in copper tint | M | **Adapt** (product UI) |
| 56 | Topographic background | https://kokonutui.com/docs/backgrounds/topo-background.md ; reactbits.dev Topography | V | MIT / MIT+CC | Terrain, ruggedness | Mining, agriculture and outdoor-asset industry pages | Static or very slow; contour lines in stone at low contrast; never behind body text | M (canvas) | **Idea-only** (texture, export as SVG) |
| 57 | Globes (COBE, GitHub Globe, 3D Globe) | https://magicui.design/docs/components/globe ; https://ui.aceternity.com/components/github-globe | V | MIT / Acet | "We are global" | — | — | M–H | **Avoid**: the most common AI/SaaS hero tell; AID's story is India-first and precise, a globe is vague |
| 58 | Radar sweep | reactbits.dev Radar | V | MIT+CC | Scanning | AID Defence only, if at all | — | M | **Avoid** for IoT (it is the rejected "radial sweep") |

### 3.7 Scale, statistics, structure and reading aids

| # | Element | Source | Src | Licence | What it communicates | Where AID uses it | How to adapt | Weight | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| 59 | Gradient statistic row (one gradient spans all figures) | stripe.com home, CSS class `hds-stat--gradient` | V (source CSS) | Pattern only | Several numbers read as one connected achievement | Home and investor/about pages: 4 figures | Per-figure `background-clip:text` with stop positions offset per column so one copper gradient continues across the row (see §5.1) | L (CSS) | **Adapt** — the main place copper gradients appear outside the hero |
| 60 | Hairline guides (Stripe-style vertical grid lines) | https://www.cult-ui.com/docs/components/stripe-bg-guides ; Stripe Newsroom CSS `--guideDashedColor` | V | MIT / pattern | The page's grid made visible; order and precision | Every marketing page as structure; diagrams sit on the guides | Stone 1px lines, dashed on paper; align to the 12-column grid; never animated | L | **Use** |
| 61 | Text Reveal / Scroll Reveal (words brighten as you scroll) | https://magicui.design/docs/components/text-reveal ; reactbits.dev Scroll Reveal | V | MIT / MIT+CC | Emphasis and pacing of one statement | One manifesto line per page at most ("Every reading, accounted for.") | Words go from stone to ink, not to a gradient; full text present in the DOM | L | **Adapt** (once per page) |
| 62 | Progressive Blur | https://motion-primitives.com/docs/progressive-blur ; https://magicui.design/docs/components/progressive-blur | V | MIT | There is more content beyond the edge | Scrolling lists and carousels; under a sticky header | Short blur band on paper; prefer a mask fade where blur is costly | L | **Use** (utility) |
| 63 | Morphing Dialog | https://motion-primitives.com/docs/morphing-dialog | V | MIT | A card is the summary of a detail view | Product catalogue card → spec sheet | Shared-element morph, 240ms; focus trapped; no scale bounce | L | **Adapt** |
| 64 | Infinite Slider (logo marquee) | https://motion-primitives.com/docs/infinite-slider | V | MIT | Breadth of customers | Social proof band | Monochrome logos, slow, pauses on hover/focus; static grid for reduced motion | L | **Use** (quietly) |
| 65 | Marker Text (hand-drawn underline in reading order) | https://kokonutui.com/docs/texts/marker-text.md | V | MIT | What to notice in a sentence | Case-study pull quotes | Copper underline only; one per section | L | **Idea-only** (may read informal) |
| 66 | Scroll Based Velocity text | https://magicui.design/docs/components/scroll-based-velocity | V | MIT | — | — | — | L | **Avoid**: kinetic filler |

### 3.8 The avoid list (AI-slop and template tells)

All verified in the live indexes. Do not use these on AID IoT, even re-skinned, because the effect is the
whole component and it carries no information.

| Element (library) | Why we avoid it |
|---|---|
| Aurora Background (Acet), Aurora Text (Magic UI), Soft Aurora / Aurora (React Bits) | The defining AI-site background; colour soup with no meaning |
| Meteors, Shooting Stars, Glowing Stars, Sparkles, Sparkles Text, Particles, Galaxy | Space decoration; "glow" in the rejected direction |
| Background Beams, Beams With Collision, Light Rays, Lamp Effect, Spotlight, Spotlight New, Hyperspeed, Laser Flow | Dark-hero light effects; the "orange glow" look |
| Bento Grid (Acet, Magic UI), Magic Bento (React Bits) | Explicitly rejected |
| Border Beam, Shine Border, Moving Border, Hover Border Gradient, Glowing Effect, Neon Gradient Card, Electric Border, Star Border | Glowing edges; template tell |
| Shimmer, Rainbow, Pulsating, Shiny buttons; Gradient Button (Kokonut) | Buttons must look the same everywhere; effects reduce trust |
| Retro Grid, Warp Background, Vortex, Wavy Background, Background Gradient Animation | Generic motion backgrounds |
| Hyper Text, Decrypted/Scrambled Text, Text Scramble, Encrypted Text, Glitch Text | Hacker cliché; possible on AID Defence only, with care |
| Evervault Card, Wobble Card, Glare Card, Comet Card, Holo Card | Novelty surfaces |
| Floating Dock, macOS Dock | Desktop-OS mimicry in a website |
| Confetti, Cool Mode, Click Spark, Splash Cursor, Smooth Cursor, cursor trails | Play, not information |
| Infinite Moving Cards (testimonials) | Moving text that cannot be read; use a static quote grid |

---

## 4. Page-level patterns (galleries and case studies)

Gallery pages could not be fetched directly (Land-book 403, Awwwards timeout; Godly redirects to
recent.design). These patterns come from search results and case studies (S) plus the brand sites
downloaded for Part 2.

| Pattern | Seen in | What it communicates | AID use | Verdict |
|---|---|---|---|---|
| Product comes apart with the scroll, piece by piece | iyO audio computer case study on Awwwards (S) | What is inside and why each part exists | Flagship tracker page (#11) | Adapt |
| 3D models drifting into focus as you scroll, to make complex IoT hardware approachable | Elecctro IoT vending case study, Contra (S) | Hardware made friendly | Product family overview | Adapt (with stills on mobile) |
| Pinned sections revealing copy and product images in sequence | Framer hardware-launch templates such as Techoice, Numi (S) | Ordered story | All product pages (#15/#16) | Use the pattern, not the templates |
| Live counter in the hero eyebrow ("Global GDP running on Stripe:") | stripe.com source, `hero-section__eyebrow-value` (V) | Scale, right now | "Readings received today: 1,24,03,512" with Indian digit grouping | Adapt — strong, cheap, honest |
| Hero title in two layers (foreground/background) over the gradient | stripe.com source, `hero-section__title--foreground/--background` (V) | Type and image interleaved, depth | Copper mesh behind part of the headline | Adapt (see §5) |
| Full-bleed hairlines framing the hero, blended with `mix-blend-mode:multiply` | stripe.com source, `hero-section__fullbleed-line` (V) | Precision, structure | Every hero | Use |
| Sizzle video instead of a live effect | stripe.com/sessions (`recap-s26-sizzle.webm`) (V) | Event energy without runtime cost | Launch/event pages | Use |
| Apple-style pinned product scroll (pin, scrub, snap) | Apple-style scroll write-ups (S) | Cinematic product reveal | One per flagship | Adapt |

---

## 5. Part 2 — Gradients

### 5.1 Stripe

**Where gradients appear (stripe.com, downloaded 2026-11-28).**
- **Hero only, once.** The hero has a `hero-section__background` layer that reaches under the navigation
  (`inset: calc(-1 * var(--navigation-height)) 0 0 0`). Its image set is
  `wave-fallback-desktop / -tablet / -mobile` WebP files at 1x and 2x, so the animated wave has a static
  image fallback per breakpoint. One `<canvas>` on the page belongs to a carousel, not the hero, so the
  live wave is probably mounted by script after load (the canvas mechanism was not confirmed: **U**).
- **Statistics.** `.hds-stat--gradient .hds-stat__value` uses `background-clip:text` with
  `linear-gradient(270deg, #ffd601, #ee30fb, #635bff)`. The stop positions shift per column
  (`-380% / -60% / 110%` for the first, `-15% / 315% / 490%` for the fourth), so **one gradient runs across
  the whole row of four numbers**. This is the single most useful technique for AID.
- **Icons and accents.** Design-system tokens `--hds-color-accentColorMode-{ruby, orange, magenta, lemon}-icon-gradientStart/Middle/End`
  give each product family a three-stop gradient used on small icons and "charm" badges.
- **Bento dialogs.** `.bento-overlay-gradient` with blurred `__orb` elements (`filter: blur(10px)`,
  `will-change: transform`), shown only on screens wider than 639px.
- **Everything else** is white or very light surfaces, neutral-900 type and hairline borders.

**Stripe Newsroom and press.** A four-stop token set (`--gradientColorZero … Three`) is swapped per story
or section (values found include `#56f`, `#00a8ff`, `#1df5e9`, `#ff80ff`, `#ff7600`, `#ffa832`, `#ff333d`),
painted as a `linear-gradient(90deg, …)` strip in carousel navigation. Dashed vertical "guides"
(`--guideDashedColor`) give the page its structure. Gradient = accent strip; guides = structure.

**Sessions (event).** The hero is a muted, looping `webm` sizzle video, not a live shader.

**The original mesh-gradient technique (2020–2023 home page).** Reverse-engineered by Kevin Hufnagl and
written up by Bram.us (https://www.bram.us/2021/10/13/how-to-create-the-stripe-website-gradient-effect).
A small WebGL wrapper ("minigl") renders a finely subdivided plane. The vertex shader displaces it with
simplex noise and blends four colours, read from CSS custom properties (`--gradient-color-1…4`), in noise
layers; the fragment shader adds little. The canvas sat in a skewed section so the gradient read as a
diagonal band. Open copies: jordienr's Whatamesh (https://github.com/jordienr/whatamesh) and gists that
credit Stripe. **Licence of those copies is unclear** (the code is Stripe's), so AID must not ship them.
Codrops also has "How to Recreate Stripe's Lava Lamp Gradient with Three.js" (S). A GreenSock forum thread
notes the WebGL version drains battery (S). Shader details beyond the write-up are **U**.

**Characteristics.** Colour count: 3–4 per gradient. Saturation: very high (yellow, magenta, violet, cyan)
but always on white, and never under body text. Motion: slow, continuous drift in the hero only; stats and
icons are static. Contrast: the headline sits *outside* or above the gradient's busiest area, or the title
is layered (foreground/background copies) so it stays legible. How it avoids slop: it is one consistent,
owned motif (the "wave"), not a stack of glows; the rest of the page is disciplined white space and
hairlines. Performance: static WebP per breakpoint; orbs hidden on mobile; a live shader only where it pays.

### 5.2 Six other brands

| Brand | Where gradients appear | Colour count / saturation | Motion | Text contrast | How it avoids slop | Implementation (found in source) |
|---|---|---|---|---|---|---|
| **Linear** (linear.app) | Almost nowhere: one soft pastel panel (`#b2d5ff → #dfd1ff` under a 40 % white wash) | 2 stops, low saturation | None found in HTML | Text on near-flat colour | Restraint: dark/neutral surfaces, the product UI is the image | CSS `linear-gradient`; 4 declarations in the home HTML |
| **Vercel** (vercel.com) | Grid lines drawn *with* gradients; a "peel" sticker effect (`--peel-paper/-shade/-highlight/-crease`) | Monochrome (white at 16 % alpha) | Hover/peel only | Black/white type | Gradients used as geometry (lines, paper curl), not as colour | CSS repeating `linear-gradient` for grid lines |
| **Raycast** (raycast.com) | Card and section backgrounds on a dark page | 2 stops per card, each a different hue (blue, violet, plum, slate) at 70 % alpha fading to near-black | Little | White on dark tint; tints kept dark | Each gradient is tied to one feature/extension; the hue identifies it | CSS `radial-gradient(… at 50% 25–32%)`, 17 declarations |
| **Clerk** (clerk.com) | Mostly as **masks**: edges of carousels and logo rows fade out (`transparent → white 2rem → white calc(100% - 2rem) → transparent`) | Monochrome | Marquees | Unaffected | The gradient is invisible as "colour"; it manages edges | CSS masks; 314 declarations, nearly all masks |
| **Resend** (resend.com) | **Gradient borders** on cards and buttons (`padding-box` fill + `border-box` gradient), soft top-down fades | Greys only | Minimal | High | Depth from light, not hue; feels engraved | CSS `linear-gradient(42deg, …) padding-box, … border-box`; 271 declarations |
| **Framer** (framer.com) | Masks on media and marquees; a dark overlay on video | Monochrome alpha | Video | High | Colour comes from the work shown, not from gradients | CSS mask gradients (`add` compositing); one `<video>` |
| **Apple product pages** | Product photography and rendered materials carry the colour; text gradients appear on some launch headlines (U) | Taken from the product finish | Scroll-scrubbed video and image sequences (U) | Very high | The gradient *is* the product's material | Images and video; the downloaded iPhone page (0 canvas, 0 video tags in static HTML) loads media by script (U) |

**What the best of them share.**
1. **One expressive gradient, many quiet ones.** Stripe has one hero wave; everything else is a mask, a
   border, a text fill or a tiny icon.
2. **Gradients as geometry and light** (Vercel's lines, Resend's borders, Clerk's masks) are invisible as
   "colour" but give depth. This suits "depth and hierarchy" without glow.
3. **Hue carries meaning** (Raycast per feature, Stripe per product family and per news story).
4. **Static first.** WebP fallbacks, video for events, live shaders only where they pay.
5. **Text sits on flat colour.** No brand puts paragraphs on a busy gradient.

---

## 6. Rules for copper gradients at AID IoT

### 6.1 Contrast checks (WCAG 2.x, computed 2026-11-28)

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| `#8D3700` deep copper | `#FDF9F4` paper | 7.48 | Body-size copper text: yes (AAA) |
| `#B1582B` copper | `#FDF9F4` paper | 4.66 | Text ≥ 16px: AA |
| `#B1582B` copper | `#EBE7E2` stone | 3.97 | Large text and UI only |
| `#FFFFFF` | `#B1582B` | 4.88 | Button label: AA |
| `#FFFFFF` | `#8D3700` | 7.84 | Button label: AAA |
| `#8D3700` | `#FFD6A8` | 5.76 | Text on the light tint: AA |
| `#8D3700` | `#FFA87B` | 4.16 | Large text only |
| `#1A1A1A` ink | `#FFA87B` | 9.23 | Ink on the mid tint: AAA |
| `#FFFFFF` | `#FFA87B` | 1.89 | Never |
| `#FF9A04` logo orange | `#FDF9F4` | 2.03 | Never as text; graphic only |
| `#37A955` logo green | `#FDF9F4` | 2.87 | Never as text; graphic ≥ 3:1 fails too |
| `#4586F3` logo blue | `#FDF9F4` | 3.36 | Graphic only, large shapes |

Consequence: text on any copper gradient must be checked against the *lightest and darkest* point under
it. White text is only safe over the `#B1582B`–`#8D3700` end; ink text only over the `#FFA87B`–`#FFD6A8` end.

### 6.2 Candidate gradients (tokens to add to the brand library)

| Token (proposal) | Stops | Type | Where |
|---|---|---|---|
| `gradient.copper.mesh` | `#8D3700` 0 %, `#B1582B` 30 %, `#FFA87B` 65 %, `#FFD6A8` 85 %, `#FDF9F4` 100 % | Mesh / WebGL (Paper Shaders `MeshGradient`) or a baked WebP | The one hero moment per page; launch banners; presentation title slides |
| `gradient.copper.text` | `#8D3700` → `#B1582B` → `#C96F3E` (U: midpoint to be tuned) | `linear-gradient(90deg)` with `background-clip:text`, stop positions offset per column | Statistic rows (Stripe technique); never body text |
| `gradient.copper.edge` | `#B1582B` 0 % alpha → 40 % → 0 % | Border-box gradient (Resend technique) | Focus and "featured" card edges; the active layer in diagrams |
| `gradient.paper.depth` | `#FDF9F4` → `#EBE7E2` | Vertical linear, very long | Section-to-section depth; under product renders as a floor |
| `gradient.copper.sequential` | `#FFD6A8` → `#FFA87B` → `#B1582B` → `#8D3700` | Stepped (5–7 steps), not continuous | Heatmaps and data ramps (#49); this is a data scale, not decoration |
| `gradient.brand.moment` | `#FF9A04`, `#37A955`, `#4586F3` as three soft blobs inside the copper mesh | Mesh | Launches, anniversaries, event stages only (rule 13) |

### 6.3 The rules

1. **One expressive gradient per page, at most.** The copper mesh appears once, in the hero or a single
   section break. Every other gradient on the page is quiet: a text fill, an edge, a mask, a floor.
   *Why:* scarcity makes it a signature; repetition makes it wallpaper. *Do:* hero mesh, flat sections
   below. *Don't:* mesh hero, mesh cards, mesh footer.
2. **Copper family only on everyday pages.** Stops come from `#8D3700`, `#B1582B`, `#FFA87B`, `#FFD6A8`
   and the paper/stone neutrals. *Why:* a single-hue warm family reads as material (polished copper,
   warm light), not as the purple-pink SaaS gradient. *Don't:* add a cool second hue "for interest".
3. **Three to five stops, and always end in paper.** The gradient must resolve into `#FDF9F4` at one edge
   so it sits *in* the page rather than on it. *Why:* hard-edged gradient boxes look like stock banners.
4. **No glow, ever.** No `blur()` halos around devices, no bloom, no coloured `box-shadow`, no radial
   "light source" behind a product. *Why:* this is the rejected "orange glow" direction. *Do:* a neutral
   paper floor shadow under a render. *Don't:* a copper aura.
5. **Text never sits on the busy part.** Headlines may overlap the calmest region; body text never sits on
   a gradient. Check contrast at the lightest and darkest point beneath the text (table 6.1). *Why:*
   WCAG 2.2 AA, and Stripe's own practice. *Do:* layered title (Stripe foreground/background) over the
   paper end. *Don't:* a paragraph over the `#FFA87B` band in white.
6. **Gradients carry meaning or material, not mood.** Allowed meanings: heat/temperature (sequential
   ramp), energy flowing (edge on the active path), "this is the headline number" (text fill), copper as
   material (renders, the mesh). *Why:* the owner wants gradients "only in relevant places".
7. **Motion is slow, and stills are designed.** If the mesh moves, one loop is ≥ 20 s and the movement is
   drift, not swirl. Under `prefers-reduced-motion` it is a designed still frame (not the first frame
   by accident). It pauses when off-screen and when the tab is hidden. *Why:* WCAG 2.2 (2.2.2, 2.3.3) and
   battery.
8. **Static first, shader second.** Ship a baked WebP per breakpoint (as Stripe does) and mount the live
   shader only on capable desktops after first paint. Budget: ≤ 30 KB JavaScript for the shader, ≤ 120 KB
   per WebP, no layout shift, LCP not delayed. *Why:* Indian mid-range Android over 4G.
9. **Use owned or permissive code.** Paper Shaders (Apache-2.0) or our own shader. Do not ship Stripe's
   reverse-engineered Gradient.js/minigl copies; their licence is unclear. *Why:* AID owns its site.
10. **The statistics row is the second gradient moment.** Use one `gradient.copper.text` that continues
    across the row, with per-column stop offsets. Only the figures, never labels. *Why:* it ties numbers
    into one achievement and is pure CSS.
11. **Edges and floors give depth.** `gradient.copper.edge` on the active card or diagram layer,
    `gradient.paper.depth` as a long floor under renders. *Why:* depth and hierarchy without glow
    (Resend, Vercel).
12. **Data gradients are stepped and documented.** Heatmaps use 5–7 discrete steps from the sequential
    ramp, with a legend and values; never a decorative continuous blend. *Why:* readers must map colour
    back to a number; colour-blind safety needs lightness steps, not hue.
13. **The logo colours are for brand moments only.** Orange `#FF9A04`, green `#37A955` and blue `#4586F3`
    may appear as three soft regions inside the copper mesh on: product launches, the annual event
    stage, the brand film's end card, and anniversary pieces. Never on product, industry or support
    pages, never as text (contrast 2.0–3.4:1), and never all three at full saturation in one place:
    keep them at 30–60 % opacity over copper so the field still reads warm. *Why:* they echo the mark
    without turning the site into a rainbow.
14. **Print and slides get a baked version.** The mesh is exported as a CMYK-checked image with a flat
    `#B1582B` fallback for one-colour print; slide title masters use the same still. *Why:* one source
    of truth across touchpoints.
15. **Dark mode later, same logic.** When dark mode arrives, the mesh darkens towards `#8D3700` and a
    warm near-black, never towards navy. *Why:* navy + orange is the rejected look. (Light mode only
    for now; this rule protects the future.)

### 6.4 Do / don't at a glance

| Do | Don't |
|---|---|
| One copper mesh in the hero, resolving into paper | Mesh behind every section |
| Statistic figures filled with one continuous copper gradient | Gradient on labels, buttons or paragraphs |
| Copper edge on the one active card or diagram layer | Glowing borders on all cards |
| Sequential copper ramp with a legend in a heatmap | Decorative blend used as a "data" background |
| Logo orange/green/blue softly inside the mesh on launch day | Logo colours in UI, charts or body copy |
| Baked WebP + optional live shader on desktop | Shader on every phone, no fallback |

---

## 7. Implementation notes for the build

- **Shader.** `@paper-design/shaders-react` `MeshGradient` (Apache-2.0, zero-dependency canvas). Feed it
  token values from the brand library so a colour change propagates. Wrap in a component that: renders
  the WebP first; mounts the canvas with `IntersectionObserver` only when `matchMedia('(prefers-reduced-motion: no-preference)')`
  and a desktop pointer are present; pauses on `visibilitychange`.
- **Scroll engine.** GSAP ScrollTrigger for pinned and scrubbed stories (#11, #13, #15, #51); Motion
  (framer-motion) for component-level transitions (#25, #37, #63). Do not mix two scroll engines on one
  section. Use `gsap.matchMedia()` to swap mobile and reduced-motion timelines.
- **3D.** React Three Fiber + drei for #11 and #14; Draco-compressed GLB under 1.5 MB; a poster image and
  a short `webm`/`mp4` as the mobile and reduced-motion fallback. Load on intent where possible.
- **Licence hygiene.** Keep a `THIRD_PARTY.md` in the website repo listing each copied component, its
  source URL, licence and the date copied. Copy Origin UI only from its MIT folders. Treat 21st.dev items
  without a stated licence as reference only.
- **Accessibility.** Every animated reading (#37, #42) uses throttled `aria-live="polite"`; every
  drag control (#25, #55) has keyboard equivalents; all targets ≥ 44px; hover-only content is also on
  focus and tap.

---

## 8. Sources

Live pages and files read on 2026-11-28:
- Aceternity UI components: https://ui.aceternity.com/components ; licence: https://ui.aceternity.com/licence
- Magic UI components: https://magicui.design/docs/components ; LICENSE: https://raw.githubusercontent.com/magicuidesign/magicui/main/LICENSE.md
- React Bits index: https://reactbits.dev/get-started/index ; LICENSE: https://raw.githubusercontent.com/DavidHDev/react-bits/main/LICENSE.md
- Motion Primitives docs (via curl): https://motion-primitives.com/docs ; README licence section: https://raw.githubusercontent.com/ibelick/motion-primitives/main/README.md
- Cult UI docs: https://www.cult-ui.com/docs ; LICENSE: https://raw.githubusercontent.com/nolly-studio/cult-ui/main/LICENSE.md
- Kokonut UI index: https://kokonutui.com/llms.txt ; LICENSE: https://raw.githubusercontent.com/kokonut-labs/kokonutui/main/LICENSE
- Origin UI: https://coss.com/origin ; LICENSE: https://raw.githubusercontent.com/origin-space/originui/main/LICENSE ; coss licence split (S): https://cdn.jsdelivr.net/gh/cosscom/coss@main/README.md
- shadcn/ui: https://ui.shadcn.com/blocks ; https://ui.shadcn.com/charts ; LICENSE.md in shadcn-ui/ui
- 21st.dev: https://21st.dev ; https://21st.dev/blog/react-timeline-components (S)
- Codrops: https://github.com/codrops/3DStackMotion (MIT) ; https://tympanus.net/codrops/2026/05/21/creating-scroll-driven-svg-map-animations-with-gsap (S) ; https://tympanus.net/codrops/2022/12/13/how-to-code-an-on-scroll-folding-3d-cardboard-box-animation-with-three-js-and-gsap (S) ; https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/ (S)
- Paper Shaders: https://github.com/paper-design/shaders (Apache-2.0)
- GSAP README: https://github.com/greensock/GSAP ; three.js, React Three Fiber, Lenis LICENSE files (MIT)
- Stripe home HTML and CSS (b.stripecdn.com `mkt-ssr-statics`), https://stripe.com/sessions , https://stripe.com/newsroom
- Linear, Vercel, Raycast, Clerk, Resend, Framer home pages; Apple iPhone page (HTML only)
- Bram.us on the Stripe gradient: https://www.bram.us/2021/10/13/how-to-create-the-stripe-website-gradient-effect ; Whatamesh: https://github.com/jordienr/whatamesh (S)
- Case studies (S): Elecctro IoT (Contra), iyO (Awwwards), Framer hardware templates

---

## Next steps

1. **Pick the house set (about 20 elements) and write them as rules in the brand library.** Start from the
   "Use" and "Adapt" rows in §3, one per information job (flow, layers, sequence, change, place, scale).
   *Why next:* agents need a short, named list before they build pages, or they will reach for the avoid
   list by default.
2. **Prototype the three signature elements in light mode on real content:** the copper mesh hero with its
   WebP fallback (§6, Paper Shaders), the scroll-drawn India route (#51), and the sensor → gateway → cloud
   Animated Beam (#1), on one home-page mock-up. *Why next:* the owner judges options in use, and these
   three carry most of the brand's motion identity.
3. **Add the gradient tokens in §6.2 to `packages/brand-library/` and tune `gradient.copper.text`'s
   midpoint against contrast.** *Why next:* one source of truth; the hero, stat row, slides and print
   must all read from the same stops before any page is built.
4. **Before copying any code, create `THIRD_PARTY.md` and confirm the licence of each Codrops and 21st.dev
   item marked "S" or "Unclear".** *Why next:* cheap now, expensive after launch.
