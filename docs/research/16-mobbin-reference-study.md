# 11 — Mobbin reference study: pages, sections and product UI for AID IoT

Date: 2026-11-28. Source: Mobbin MCP (web sections, web screens, web flows, a few iOS screens).
Purpose: give the AID IoT brand skill concrete, citable references for page structure, hierarchy and product UI,
and turn them into rules an LLM agent can follow.

Mobbin collection (private to the owner's account and team): **AID IoT — brand skill references**,
id `52fccc4c-1796-4704-aee9-32db1b0c68a0`,
https://mobbin.com/collections/52fccc4c-1796-4704-aee9-32db1b0c68a0 — 58 items (39 sections, 15 screens, 4 flows).

---

## 0. How to read this report, and what it cannot tell you

- Every reference below was seen as a low-resolution preview (about 768 px wide). Layout, order, hierarchy and colour
  use are reliable. **Pixel values (padding, type sizes) are estimates**, scaled from the preview to a 1440 px desktop.
  Treat them as ratios, not specs.
- Mobbin shows static frames. **Motion, scroll behaviour and 3D interaction were not visible.** Where I say "scroll
  story" I am inferring from numbered chapters, sticky product nav or step counters in the frame.
- **Not on Mobbin (or not surfaced by search):** Samsara, Motive, Verkada, Particle, Tulip, Rivian product pages beyond
  one spec block, Nothing, Raycast, Arc, Retool, Vercel marketing pages. A search for "Samsara fleet management" returned
  unrelated apps. Fleet and IoT dashboard references below are therefore *analogues* (Felt, Shopify Live View,
  DoorDash, Tailscale, Vanta, incident.io), not direct competitors. Use `docs/research/07-iot-competitors-and-exemplars.md`
  for the real competitor set.
- B2B mega menus were not found in an open state; the open mega menus Mobbin returned were consumer retail. The nav
  advice in section 3.6 is assembled from adjacent evidence and marked as such.
- No complete long-form B2B case-study page surfaced. Section 3.4 is built from proof *sections*.
- Many of the strongest marketing references are dark (Linear, Atlas, Railway, ReadMe's sales page). AID is light mode
  only for now, so those are cited for **structure**, never for palette.

Mobbin links below drop tracking parameters. Section links are `https://mobbin.com/sites/sections/<id>`,
screens `https://mobbin.com/screens/<id>`, flows `https://mobbin.com/flows/<id>`. A star (★) marks items saved to the
collection.

---

## 1. Summary for the owner (plain language)

1. **The best hardware sites explain the machine by taking it apart.** T1 Energy, Atlas, Mercury and Linear all show a
   product or system as stacked layers with labels on thin leader lines, and let you open each layer. That is the
   right pattern for the GPS tracker, AID Fresh and the IIoT Bridge — and it is the opposite of "device on a radial
   glow".
2. **Copper works best as a material, not a fill.** Atlas shows real copper coil windings; Apple's iPhone 17 Pro page
   shows copper as anodised metal. A copper brand reads premium when it appears in photography, line drawings and thin
   rules, and cheap when it floods buttons and backgrounds.
3. **Proof is numbers plus a named person, side by side.** Lightdash, Linear and Upwork pair one quote with two or three
   result numbers. Humble puts four risk-reversals ("Live in 11 days", "100% refund if we miss", "No rip-and-replace")
   directly under the hero — exactly what a plant head needs to hear.
4. **The best "talk to us" pages say what happens next and ask about the problem, not the budget.** Sana, Webflow and
   Base44 list what you get from the call, keep the form short, and ask "new project or existing setup?" with chips.
5. **For dashboards, the strongest pattern is "numbers on the left, map on the right, alerts floating on top"**
   (Shopify Live View, Felt, Nextdoor), with every number stamped "updated just now" and plain status words
   ("On time", "Firing", "Connected") instead of codes.
6. **Gradient discipline:** Stripe and Linear use their famous gradients as a *plate behind the product* or a thin
   diagonal sliver — never behind body text, never on every section.

---

## 2. Reference catalogue by page type

Each table: what it does well → what AID should adapt (in AID terms) → what to avoid.

### 2.1 Home pages and heroes

| Ref | What it does well | Adapt for AID | Avoid |
|---|---|---|---|
| ★ Humble — manufacturing ops hero [ff333f58](https://mobbin.com/sites/sections/ff333f58-f578-4221-8c24-e510e2a74d67) | Headline left with a thin vertical rule; short body + two CTAs right (black pill primary, outline secondary). Wide illustrated factory scene. **Four proof cells under the hero**: "Live in 11 days", "100% refund if we miss", "No rip-and-replace", "SOC 2". | Closest tone match to "Understood first. Built to fit." Put a 4-cell assurance strip under every AID hero: e.g. "Works with your existing vehicles", "Installed by our engineers", "Data stays in India", "Support in Hindi and English" (claims must be real — confirm with CEO). | Illustration style (pastoral, generic). Use real Indian plants, depots and cold rooms instead. |
| ★ Fauna Robotics — hero [5f102176](https://mobbin.com/sites/sections/5f102176-119f-4b67-b224-49ca9d2e2b44) | Warm cream background, two-line centred headline (~56 px), then a full-width rounded (~24 px) video of a real lab bench. One orange CTA in a floating pill nav. | Warm off-white base works with copper. Lead with real footage of AID engineers fitting a tracker or wiring a gateway. | Playful robot cuteness; consumer tone. |
| Fauna — about [1f935ff6](https://mobbin.com/sites/sections/1f935ff6-b667-475a-8ada-27d0ddeaffaf) | Pill card "Designed in NYC, Assembled in America" next to a photo. | "Designed and built in India" origin card — a genuine differentiator for Indian buyers and for AID Defence later. | — |
| ★ Stripe — current home [fc905901](https://mobbin.com/sites/sections/fc905901-fe5f-4813-bc2a-112fd8de0c21) | Live counter as eyebrow ("Global GDP running on Stripe 1.56…%"). **Two-tone headline**: first sentence near-black, continuation in muted colour. Gradient ribbon only at the right edge. Thin vertical grid guides. Logo row in bordered cells. | Two-tone headline is ideal for problem-first copy: dark = the problem, muted = how AID fits. Live counter eyebrow: "Vehicles tracked right now: 12,4xx" (only if real and live). | Copying the rainbow ribbon. AID's gradient must be copper-tonal and rarer. |
| ★ Stripe — classic home [f8f0c7c8](https://mobbin.com/sites/sections/f8f0c7c8-7538-4d10-b49a-d7e6c9e16d61) | Slanted gradient band, very large headline (~90 px at 1440), real product UI (phone + dashboard) layered with soft shadow for depth. | Depth from layered *real* UI (AID app on phone over the web dashboard). | Huge saturated band behind headline — too loud for a non-IT buyer. |
| Stripe — Payments product hero [8247f8fd](https://mobbin.com/sites/sections/8247f8fd-e608-43c7-a149-92d16e163277) | Product sub-nav (Overview / Features / Docs) under global nav. Gradient only as a low diagonal sliver at the bottom edge. | Product sub-nav on every AID product page (Overview / How it works / Specs / Pricing / Docs). | — |
| ★ Ramp — home [c224c647](https://mobbin.com/sites/sections/c224c647-a876-44fc-ad18-ac01acee3004) | Product document UI with corner-bracket annotations; **running ticker** along the bottom ("Agents at work today: 774… / fields coded 25…") in mono. | A live operations ticker under the hero: "Alerts handled today · Km tracked · Cold-chain hours in range". Atkinson Hyperlegible Next, tabular figures. | Neon-lime accent. |
| ★ Square — home [d177e538](https://mobbin.com/sites/sections/d177e538-7fcc-423a-af99-c9a142303422) | A hardware + software company: "Hardware" is a top-level nav item. Rounded full-width video hero, then "New / Square Handheld" with a giant product name. | AID is also hardware + software: give "Devices" its own nav item; introduce a hero product with a giant name ("AID Fresh"). | — |
| Webflow — home [6c07a4e9](https://mobbin.com/sites/sections/6c07a4e9-a657-487f-9b42-bd22b2afd4fe) | Centred two-line headline at ~100 px, soft radial glow, "Watch demo" + "Talk to sales". | Watch-demo + talk-to-sales pairing for AID. | Radial glow behind the headline — this is the rejected "glow" look. |
| Daylight — hero [a934cc95](https://mobbin.com/sites/sections/a934cc95-697d-4051-8d07-16e8d1a75e34) | Lifestyle photo full-bleed, serif-italic mix headline, glass nav. | Only the idea of a product held by a real person in real light. | Consumer lifestyle tone; italic serif. |
| Robot.com [5bbc90c2](https://mobbin.com/sites/sections/5bbc90c2-05e6-4626-a10c-3da9e38830ce) | Editorial: full-bleed photo, small inset video, tiny body text bottom-right. | — | Too art-led for plant heads; body text too small. |
| Photon [0c5edfe3](https://mobbin.com/sites/sections/0c5edfe3-d1cd-4c2f-936d-6d7243ba1f56) | Inline chips inside the headline. | — | Mosaic gradient; playful. |

### 2.2 Product pages: specs, how it works, exploded views, comparison

| Ref | What it does well | Adapt for AID | Avoid |
|---|---|---|---|
| ★ T1 Energy — technology [d768b5c8](https://mobbin.com/sites/sections/d768b5c8-b3a1-49c6-aff9-df1e13e4a440) | Large 3D cross-section of a solar cell on the left; right: mono caps eyebrow "■ TECHNOLOGY", then an accordion of each physical layer (TOPCon, SiNy coating, AlOx…). Warm greige background, floating pill nav. | **The model for AID product "How it's built" sections.** Exploded IIoT Bridge on the left; accordion of layers (enclosure, power, radio, I/O, firmware) on the right; opening a layer highlights it in copper. | — |
| ★ T1 Energy — manufacturing [7720cba3](https://mobbin.com/sites/sections/7720cba3-16ac-4a04-8f81-1f9153811bb9) | Real factory photo, rounded corners; accordion of process steps (Stringing, Placement, Encapsulation, Framing, Testing). | "How we install" accordion: Survey → Fit → Configure → Train → Support, with real photos. | — |
| ★ Atlas — process [f4bb0189](https://mobbin.com/sites/sections/f4bb0189-fdb7-4075-a704-8f2f7b91f926) | White line-art **exploded motor** on a visible grid; step counter "01" with dots; one giant word ("INTEGRATE"). | Exploded line drawing in copper on off-white for the GPS tracker. Step counter for scroll chapters. Strong candidate for AID Defence too. | Dark background (for AID IoT now). |
| ★ Atlas — materials [2f379c3d](https://mobbin.com/sites/sections/2f379c3d-dfcb-4eb2-8a2f-d01cc298f5f5) | Macro photo of **copper coil windings**, thumbnail strip. | Brand photography rule: copper appears as real material (PCB traces, antenna coils, cable cores) in macro shots. | — |
| ★ Mercury — layers [3a483a4e](https://mobbin.com/sites/sections/3a483a4e-ab5c-494e-9db9-c6d41660be22) | Isometric 4-layer stack; each layer labelled "LAYER 1…4" on a leader line with a two-line description. | AID system diagram: Layer 1 your vehicles and machines → Layer 2 AID devices → Layer 3 network and platform → Layer 4 your decisions (alerts, reports, ERP). | Purple dusk palette. |
| ★ Linear — system stack [f8b93019](https://mobbin.com/sites/sections/f8b93019-f62b-4e58-8f0d-e577baa204f3) | Same idea in pure line: stacked isometric planes, mono labels on hairline leaders left and right. | Second confirmation of the layered-diagram pattern. Lines in copper at 1–1.5 px. | Dark. |
| ★ metic. — stack [0f340dd3](https://mobbin.com/sites/sections/0f340dd3-ec4c-4acb-a215-51c912ddafc8) | Single isometric plane that (by inference) assembles on scroll; numbered mono list 01–04 in red. | Scroll story: one plane per chapter, number in copper. | — |
| ★ Fauna — technical specs [30698000](https://mobbin.com/sites/sections/30698000-885e-4983-af51-e8a1fa72a043) | Spec table left with category pills (Overview, Human interaction, Manipulation…); 3D render right with finish swatches and a thumbnail strip; CTAs "Full specs (PDF)" and "Technical report". | **Spec block template**: category pills (Power, Connectivity, Sensors, Environment, Certification), table, render, PDF datasheet download. | Toy colours. |
| ★ Rivian — specs [4e15c487](https://mobbin.com/sites/sections/4e15c487-5553-4441-a9d7-29331a22361d) | Left: six big-number tiles (32 watt-hours, 3 hours, 2 years warranty, User guide → Download, Questions → Contact us). Right: key/value table. | Datasheet top: 4–6 key-figure tiles (battery days, IP rating, operating temperature, warranty), then the full table. Include "Questions? Talk to an engineer" as a tile. | — |
| ★ In Common With — specs + downloads [6c5ddd6d](https://mobbin.com/sites/sections/6c5ddd6d-bd8e-4cbf-9616-8016064f2bdc) | Spec table with a **downloads column** beside it (Tear sheet, Assembly guide, 2D drawing, 3D drawing). | Downloads beside specs: Datasheet PDF, Installation guide, Wiring diagram, Certificates (BIS, ARAI/AIS-140 where applicable). | — |
| ★ Daylight — specs [5d57fbff](https://mobbin.com/sites/sections/5d57fbff-5355-4f3d-91b4-eff403615a2d) | Three feature cards with macro product shots, then three spec columns (Display / Performance / Connectivity) with hairline dividers. | Feature cards above spec columns. | Floating newsletter box over content. |
| ★ Sunday — full spec page [e1cb2694](https://mobbin.com/sites/sections/e1cb2694-869f-4952-b8f7-4a323ab925d0) | Long page with a side index, dimensioned line drawings, safety section, glossary. | Web datasheet layout; a **glossary** helps non-IT buyers (IMEI, geofence, CAN bus, IP67). | — |
| Oura — tech specs [9db806a4](https://mobbin.com/sites/sections/9db806a4-abfc-4190-acc1-bc23cea12a01) | 3×2 grid: icon, caps label, short lines. | Compact spec summary. | Dark grey. |
| Ghost — specs accordion [d2a5c3c6](https://mobbin.com/sites/sections/d2a5c3c6-d10f-4d64-bb8e-a306ac311f78) | Accordion with an image per group. | Mobile spec pattern. | — |
| Apple — A19 chip [6806e82f](https://mobbin.com/sites/sections/6806e82f-61da-4620-9497-aa59694d9c2f) | One component macro, glowing in a circuit-board field; sticky product bar with "Pre-order". | Sticky product bar on product pages ("AID Fresh · Talk to an engineer"). | Glow effect. |
| Sunday — "Designed for real use" [e8714fa3](https://mobbin.com/sites/sections/e8714fa3-9716-45f1-80a8-ec75f10465c1) | Giant headline, card carousel, toggle Features / 360° / Anatomy. | Toggle between "In use" (photo), "360°" (3D) and "Inside" (exploded). | Carousels that hide content. |
| MOUTHWASH Studio on T1 [f1dc0b80](https://mobbin.com/sites/sections/f1dc0b80-5422-410e-86fd-0d64a1b998e5) | Stated aim: "explained visually rather than verbally. Deep with detail, without feeling dense." Cell / Module / Battery toggle. | Adopt the sentence as a principle for AID explainers. | — |
| ★ Apple — compare [ea6ca9ff](https://mobbin.com/sites/sections/ea6ca9ff-2e14-4e13-8bff-c57ce4ef5159) | "Which iPhone is right for you?" — 4 columns, product image, one-liner, price, then rows aligned per spec group. | "Which tracker is right for you?" comparing AID tracker variants and OBD unit. | — |
| ★ Superpower — compare vs status quo [9baa0d2c](https://mobbin.com/sites/sections/9baa0d2c-5a70-4013-bfa7-75bcb19f9f79) | Compares against "Typical annual physical", not a competitor. Accent ticks vs grey crosses, zebra rows. | "AID vs a manual logbook" or "AID vs a basic GPS tracker" — honest, non-combative, problem-first. | Naming competitors. |
| 1Password — compare [134bb37a](https://mobbin.com/sites/sections/134bb37a-7cf0-46f3-8f06-0668e83eb5d5) | Highlighted column with a tab "Best value for up to 10 users". | Recommend by fleet size ("Best for 10–50 vehicles"). | — |
| ★ PayPal — hardware family cards [32eba099](https://mobbin.com/sites/sections/32eba099-2228-4e0d-a380-fe7e7754f9f5) | Two warm-cream cards, each a clean product render, a title, a use-case sentence ("from a food truck, farmer's market booth…"), "More about →". | AID product family cards: render + one sentence naming the *situation*, not the spec. | — |

### 2.3 Proof: stats, testimonials, logos

| Ref | What it does well | Adapt for AID | Avoid |
|---|---|---|---|
| ★ Sana — stats grid [6ab74ca3](https://mobbin.com/sites/sections/6ab74ca3-c6b1-4b6c-b10b-a7ee6050158c) | 3×2 grid with hairline dividers; number top-left, label bottom-left; tall cells with lots of air. | Stats on off-white with copper hairlines; Atkinson for numerals. | Saturated blue field. |
| ★ Spade — stat cards [34a2151f](https://mobbin.com/sites/sections/34a2151f-c9b2-4121-b790-8e85202fe9ca) | Mono eyebrow "▸ STAT" + description at top, big number at bottom, **corner tick marks** on each card. | Engineering-drawing feel: corner ticks in copper; description first so the number has meaning. | — |
| ★ Railway — split-flap counters [fdccd8a8](https://mobbin.com/sites/sections/fdccd8a8-b0fc-4cf4-ac07-75a7775ee4e3) | Live totals on a departure-board grid. | A light, restrained live board for "Today across AID": vehicles moving, cold rooms in range, machines online. Motion-led, but must have a reduced-motion state. | Dark; gimmick if numbers are not real. |
| SpaceXAI — stats [3dbbd5c1](https://mobbin.com/sites/sections/3dbbd5c1-3e61-4c38-aeec-7475b43e0e7f) | Three huge numbers, tiny grey labels, faint grid. | Minimal variant for brochures. | Labels too faint for WCAG. |
| Robot.com — stat bento [f85060f2](https://mobbin.com/sites/sections/f85060f2-e490-4793-b11f-86d41a6a2cd0) | Large title tile + three number tiles + a dot-matrix tile. | — | This is bento; AID was told to avoid generic bento. |
| ★ Lightdash — quote + results [a6a0d0f3](https://mobbin.com/sites/sections/a6a0d0f3-949e-40a9-bb0a-e45ee8bae4a9) | One quote card, then three result cards beneath (70% / 100% / 95%). | **Default AID proof block**: quote from a named plant/fleet head + three outcome numbers. | Pixel-art decoration. |
| ★ Zendesk — customer story teaser [3a64e81f](https://mobbin.com/sites/sections/3a64e81f-06c5-4047-b8c6-f1d008ff3b80) | Real photo left; customer-name eyebrow; **outcome headline** ("Custom solution helps Siemens drive agility and scale"); then quote; then link. | Outcome first, quote second: "How a Pune dairy cut cold-chain losses by 40%" (example only — needs real data). | — |
| ★ ReadMe — quote [59c9902b](https://mobbin.com/sites/sections/59c9902b-cb6d-4b1b-8d22-85c95aefd48e) | Centred quote, mono eyebrow "CUSTOMER PROOF", corner markers, faint grid. Very restrained. | Quote-only variant. | Serif face (AID uses Archivo). |
| Intercom — quote with bold metric [31bc4196](https://mobbin.com/sites/sections/31bc4196-cde8-43c0-90ed-72995baa377b) | The number inside the quote is bold ("3,600 hours per month"). | Bold the metric inside AID quotes. | Blob-cut portrait. |
| Upwork — results [c350d539](https://mobbin.com/screens/c350d539-c4d7-4401-8f0b-b8367196ec5e) | "Members typically see these results within 30 days" + three deltas + three quotes. | State the time frame next to every result. | — |
| Hers — before/after [3c79e8c3](https://mobbin.com/screens/3c79e8c3-577e-407b-b5a5-21e8ee1ded28) | Month 0 vs Month 8 pairs, plus a footnote stating the data basis. | Before/after for fuel loss, idle hours, spoilage; always footnote the data basis. | — |
| WRITER — proof in hero [ae6c954c](https://mobbin.com/screens/ae6c954c-e003-49f8-993f-f56696f053cf) | Customer photo centred under hero, 70% metric left, name/role/logo right. | Industry pages can open with one customer + one number. | Dark radial burst. |
| ★ Granola — logos [a078fa25](https://mobbin.com/sites/sections/a078fa25-3483-47ff-ade9-aee498fda4c2) | Warm off-white, caption names the sectors ("teams in tech, finance, media, and more"), 2×6 greyscale logos with even rhythm. | Caption that names AID sectors: "Trusted by fleets, dairies, pharma cold chains and factories across India." | — |
| ★ Profound — logo grid [a98104bd](https://mobbin.com/sites/sections/a98104bd-7957-4d9e-8e03-38c4f1d88231) | Logos in bordered cells + "Meet our customers →" on the right. | Cell-bordered logo grid linking to stories. | Dark. |
| Grammarly — logos [e9c50d77](https://mobbin.com/sites/sections/e9c50d77-d998-426a-b2e0-a1cc13f13202) | — | — | Big H2 "Trusted by teams at" gives logos too much weight. |
| monday.com — carousel [99285f4e](https://mobbin.com/sites/sections/99285f4e-1d88-4dea-ac8d-e31feaee1d44) | — | — | Testimonial carousel with dots: hides proof. |

### 2.4 Industry / solution pages

| Ref | What it does well | Adapt for AID | Avoid |
|---|---|---|---|
| ★ Giga — industries [3d319855](https://mobbin.com/sites/sections/3d319855-f6a3-4f40-ab76-cf4cc860b765) | Each industry card carries one **pain line** ("Outage nights and launch weeks: the queue can't scale"). | Problem-first industry cards: "Dairy — milk spoils between the chiller and the store" → AID Fresh. | Dark. |
| ★ Spade — industries [24be4dcb](https://mobbin.com/sites/sections/24be4dcb-f6d5-4d86-96fb-eac6eb912911) | Two cards with bracketed mono eyebrow "[FINTECHS]", engraved line-art 3D objects, one light and one dark tint. | Line-engraved object per industry (milk can, truck axle, CNC spindle) in copper line. | — |
| Zendesk — industry hub [a7beb694](https://mobbin.com/sites/sections/a7beb694-c7f2-4d1e-bc8f-b109efb061c7) | Centred headline, 3-column art-directed photo cards. | Industry hub layout. | Abstract still-life photos — AID should show real sites. |
| Cohere — industries [67216acf](https://mobbin.com/sites/sections/67216acf-375e-430d-b218-a463f7a2613d) | Real environment photos with label overlay. | Real Indian environments. | Carousel. |
| Canva, TheyDo, ElevenLabs [e1809f9a](https://mobbin.com/sites/sections/e1809f9a-8dd4-4011-938b-4b3f1f1e863b), [fec992c6](https://mobbin.com/sites/sections/fec992c6-ba64-47e5-ba47-178c1b4b452e), [4fe09499](https://mobbin.com/sites/sections/4fe09499-45f6-4560-a108-3d25e00f5c2d) | — | — | Icon-card grids and glossy 3D icons: the generic template look. |
| Beside — Industries dropdown [c7ef469a](https://mobbin.com/sites/sections/c7ef469a-1eec-485d-9a0f-d61416ab7d4f) | Plain list (Realtors, Plumbers, HVAC… All industries). | Industries menu as a plain list of 5–7 named sectors + "All industries". | — |

### 2.5 Pricing

| Ref | What it does well | Adapt for AID | Avoid |
|---|---|---|---|
| ★ AngelList — flat pricing [370a227d](https://mobbin.com/sites/sections/370a227d-3a6b-4449-a5d0-dc9464b8dfdd) | Split: left statement + CTA; right "One-time setup fee $8k" + feature list + optional add-ons. | Hardware businesses need this split: **one-time device + installation**, then **monthly per vehicle / per sensor**. | — |
| Square — Kiosk upsell (in flow [0a25cdbf](https://mobbin.com/flows/0a25cdbf-362d-4fb7-aac1-1daf35da4460)) | "$50/month software fee per device", "plus standard fees". | Per-device price language. | — |
| Mobbin — single plan [4fb04832](https://mobbin.com/sites/sections/4fb04832-6b0b-45ed-806d-48358b8b442a) | One plan card: price, primary + "Contact sales", checklist. | Simple published starter price if AID publishes one. | — |
| Epidemic Sound — tiers [2e9b00d8](https://mobbin.com/sites/sections/2e9b00d8-3046-4435-b50d-877c5202d58d) | Last tier says "Request a quote" instead of a price; comparison table below. | Large-fleet / custom tier = "Request a quote". | Dark. |
| MasterClass — device tiers [04be53c0](https://mobbin.com/sites/sections/04be53c0-c109-4e4d-b398-64246fe4cbf9) | Tiers named by device count. | Tiers by fleet size. | — |

### 2.6 Contact, "talk to sales", lead flows

| Ref | What it does well | Adapt for AID | Avoid |
|---|---|---|---|
| ★ Sana — "Book an intro" flow [b579b13d](https://mobbin.com/flows/b579b13d-0b90-4ca4-9b77-e03c42a7c851) | Left: headline, three checks of what you get, a customer quote, certification badges with a small mono caption. Right: card form (2-column on desktop), CTA "Select a time" that leads to a calendar. | **Default AID contact page layout.** Replace badges with real certifications only. | 9 required fields — too many. |
| ★ Base44 — contact modal [296515dc](https://mobbin.com/screens/296515dc-7633-4de3-906e-d2189ba72a9b) | Radio cards "New project / Existing app"; chips "What do you need help with?"; optional phone; budget optional with "Not sure yet". | **Problem-first intake**: "New setup / Fix or extend what you have"; chips "Vehicles · Cold chain · Machines · ERP · Not sure"; budget optional. | — |
| ★ Salesforce — stepped form [5de38a69](https://mobbin.com/screens/5de38a69-8a1d-4912-bd5e-450e03a9c9f7) | "8 answers total", "Step 1 of 3", three fields per step; phone number in the left column ("Questions? Talk to an expert"). | Show total effort up front; show a phone number (Indian buyers call). | Cartoon mascot, busy illustration. |
| ★ Webflow — demo CTA [ef9c85e5](https://mobbin.com/sites/sections/ef9c85e5-7828-40bc-93af-3f3ac086771b) | "Schedule a product demo" with a checklist of what you get (onboarding, technical consulting, dedicated CSM). | "What happens after you write to us": reply within one working day, a site visit, a written proposal. | — |
| ★ ReadMe — talk to sales [fc18984b](https://mobbin.com/sites/sections/fc18984b-8b57-4960-b3c7-ffa9b054666f) | Left headline + value line + customer quote; right four-field form; **support routed separately** ("Have an issue? Contact support"). | Separate "existing customer support" from "new enquiry" on the contact page. | Dark grid. |
| Okta — in-product "Discuss your needs" [c44aa299](https://mobbin.com/flows/c44aa299-abca-4715-9b27-fe35141f507a) | One textarea, confirmation email shown, success toast. | In-dashboard upgrade request ("Add more vehicles"). | — |
| Calendly — contact sales [732847b6](https://mobbin.com/flows/732847b6-28f1-4624-a4c2-5c6103433d26) | Clear success screen. | — | Vague "will be in contact soon"; AID should give a time and a name. |
| Superhuman — talk to sales [51d47445](https://mobbin.com/screens/51d47445-4b4b-45df-9ae8-953a92bc897e) | One dropdown + benefits + logos. | Minimal variant for in-app. | — |

### 2.7 Navigation, CTA bands and footers

| Ref | What it does well | Adapt for AID | Avoid |
|---|---|---|---|
| ★ Apple — Mac family strip [5ff618d9](https://mobbin.com/sites/sections/5ff618d9-a57d-4a50-802c-aa17a1b0e29f) | Row of line icons for each model + "Compare", with "New" tags, under the global nav. Page title huge left, tagline right. | Product family strip on "Devices": GPS tracker · OBD · AID Fresh · IIoT Bridge · Compare. Line icons in the AID icon style. | — |
| Stripe dashboard settings grid [a38f79d5](https://mobbin.com/screens/a38f79d5-b63f-4a6e-b77e-6c51beb22a60) | Icon + product name + one-line job, in three columns. | **Content model for an AID mega menu** (unverified as a menu — inferred from this grid): name + "what it does for you" line. | — |
| Hers / lululemon mega menus [39a7b0cf](https://mobbin.com/screens/39a7b0cf-7909-478c-b837-e6131c5b364b), [597d7d8b](https://mobbin.com/screens/597d7d8b-9199-47c2-b625-a8860c91f447) | Caps column labels, large first column, a promo card on the right, a bottom filter row. | Mega menu skeleton: Products / Industries / one featured story card. | Consumer merchandising density. |
| ★ Notion — CTA + footer [8abed1a3](https://mobbin.com/sites/sections/8abed1a3-73c3-46af-a057-9e45bf8840bf) | "Let's talk" + one line + one button; then a five-column footer with a "Notion for" (audience) column. | Footer column "AID for" (Fleets, Cold chain, Factories). | — |
| OpenTable — footer phone [d4302d2c](https://mobbin.com/sites/sections/d4302d2c-e0d9-4848-8b2b-87c7d1fe056f) | "Need help deciding? Give us a call" with a large phone number in the footer. | Large phone + WhatsApp in the footer. | Gradient CTA band in red-purple. |
| ★ Sequence — footer [91ab3ff8](https://mobbin.com/sites/sections/91ab3ff8-d285-4695-8ffd-15c86b43b467) | Footer holds a "Book a call" card; "Built in London & New York" bottom right. | "Designed and built in India" in the footer; a contact card inside it. | — |
| Ada — inline CTA [719dadf3](https://mobbin.com/sites/sections/719dadf3-2b7e-44b1-81f2-1492ae96ca6b) | Button sits inside the headline sentence. | Occasional end-of-page flourish. | Overuse. |

### 2.8 Product UI: fleet, maps, devices, alerts, onboarding

| Ref | What it does well | Adapt for AID | Avoid |
|---|---|---|---|
| ★ Felt — map with selected item [58a17ddb](https://mobbin.com/screens/58a17ddb-ae85-48cf-96d8-aa8c632517d7) | Muted grey basemap so data dots carry colour; left legend/list toggle; floating "Selected item" card with ID, zone, street, **status pill**, coordinates; pager "1 of 2". | Fleet map: desaturated basemap, vehicles as status-coloured dots, floating vehicle card (plate, driver, speed, last update, status). | Too many legend widgets for a fleet owner. |
| ★ Shopify — Live View [dfca7e4b](https://mobbin.com/screens/dfca7e4b-461b-49bc-9377-92575543a585) | KPI cards stacked on the left with sparklines and a "Just now" live dot; map fills the right. | **Fleet overview layout**: Moving / Idle / Stopped / Offline counts left, map right. | — |
| ★ DoorDash — order tracking [7dd1a9a3](https://mobbin.com/screens/7dd1a9a3-3e80-4ee0-8c05-a56fb85bd5d0) | Map left; right panel with a 4-stage stepper, "Updated 8:18–8:32", call and message actions. | Consignment / trip detail for AID Fresh: Dispatched → In transit → At store → Delivered, with temperature along the way. | — |
| ★ Nextdoor — alerts over map [4ecb2d52](https://mobbin.com/screens/4ecb2d52-8337-4786-adaf-118b1019164b) | Alert feed floating over the map with filter chips (All / Safety / Outages / Weather / Fires); "Resolved" state; distance + age. | Alert feed over the fleet map: chips "All · Overspeed · Geofence · Temperature · Tamper". | — |
| Klaviyo — geofences [10110e7f](https://mobbin.com/screens/10110e7f-769d-427f-a420-e52e9ecc585e) | List/Map toggle; "Create geofence" primary; search on map. | Geofence screen. | Saturated basemap. |
| Deputy — geolocation [06640527](https://mobbin.com/screens/06640527-965e-4fe2-95f4-edde24aad4aa) | "Last refreshed: date time (timezone)" under the map. | Freshness label on every live widget (IST). | — |
| ★ Tailscale — machines [df8e39bc](https://mobbin.com/screens/df8e39bc-0025-4b45-916b-a620ca633c91) | Device table: name + tag chips, address, version, **Last seen** with a dot; below, an inline "Add devices to your network" panel grouped by platform. | Device list: device name, vehicle/asset, firmware, last seen, signal; inline "Add a device" panel when the list is short. | — |
| ★ Tailscale — add device flow [a20bdd03](https://mobbin.com/flows/a20bdd03-774a-49df-b900-e85b003af39c) | Modal: platform picker, tabs "Email link / Copy link / Read guide", numbered steps; toast "Sent download link via email"; rows show "Connected". | Device activation: enter IMEI or scan QR; send install guide to the fitter by SMS/WhatsApp; row flips to "Connected". | — |
| ★ Vanta — computers [3a576fae](https://mobbin.com/screens/3a576fae-5de1-4241-97bd-420225181c90) | Monitored / Unmonitored tabs; filter dropdowns; **check/cross status matrix** columns; "Last check 5 days"; bulk action + export. | Device health matrix: Power · GPS fix · GSM signal · Sensor · Tamper, with relative "last check". | Icon-only columns without a legend (add text labels for accessibility). |
| ★ Neon — branches [3bd5034c](https://mobbin.com/screens/3bd5034c-7783-48e1-bbb9-2e87d0ac8402) | "All OK" status pill in the top bar; usage summary strip (3/10, 0.35/100…) with a "metrics may be delayed" note; status pills Idle / Active. | Global "All OK / 2 need attention" pill in the AID app bar; usage strip (devices active / licensed). | — |
| ★ Toggl — create alert [031a6f67](https://mobbin.com/screens/031a6f67-a595-4c90-bb30-3a44ea1e4e34) | Alert builder reads as a sentence: IF [type] FOR [project] REACHES [50%, 90%] ALERT [person]. | **Plain-language rule builder for non-IT users**: "If Cold room 2 goes above 8 °C for 10 minutes, tell Ravi by SMS." | — |
| Braintrust — alert sheet [316e9c98](https://mobbin.com/screens/316e9c98-031a-4960-b53e-b0afee1f6a05) | Side sheet: enabled toggle, filter with example chips, notify interval with an explanation, action radios, "Test". | "Advanced" view for engineers (one level down), including a Test button. | Showing this to plant heads by default. |
| ★ incident.io — alerts [17cf085a](https://mobbin.com/screens/17cf085a-f013-4461-832f-b1c914b0d153) | Table: alert, created (relative), status dot "Firing", source, priority pill "Urgent"; primary "Escalate to someone". | AID alert list: what, where, since when, status (Open / Acknowledged / Resolved), priority; primary action is human ("Call driver", "Assign"). | — |
| Sentry — alert rules [3f302b42](https://mobbin.com/screens/3f302b42-c710-4b24-a157-2abcf8767753) | Each rule shows "Alert not triggered yet" / "Triggered 7 days ago". | Rules list with last-fired line. | — |
| Stripe — alerts [1d54a8a8](https://mobbin.com/screens/1d54a8a8-7019-48a2-bb04-31e3e673b6d5) | Active toggle inline; last fired "Never"; toast "Alert saved · View". | Inline on/off for rules. | — |
| Databricks — annotated chart [07f017b1](https://mobbin.com/screens/07f017b1-eff5-4995-b346-a0cc108b5940) | Big single number + time series with an annotation line ("Solar irradiance drop"). | Temperature chart with threshold band and annotations ("Door opened 14:02"). | Chart styling itself (default). |
| Fey — daily recap [4c06e82d](https://mobbin.com/screens/4c06e82d-ede4-49b3-bd0d-62701780688e) | "Summarised at 9:00 AM" plain-language recap beside the chart. | Morning summary for ops heads: "2 trucks idle over 2 h; Cold room 3 out of range for 14 min." | Dark. |
| ★ incident.io — empty state [be44e893](https://mobbin.com/screens/be44e893-021b-4e7c-8000-5bbe321cdf1f) | Faded preview of the finished feature, headline "Keep your users in the loop", two CTAs, three type cards. | Empty states show a faded example of the filled screen + one action ("Add your first vehicle"). | — |
| ★ Hotjar — empty widgets [218cadbc](https://mobbin.com/screens/218cadbc-a8b4-4630-9d00-853236d84d73) | Empty state *inside* a dashboard card ("Looks like NPS isn't set up" + CTA); dashed placeholder card. | Per-widget empty states. | Cartoon illustration. |
| ★ Perplexity — connect device flow [f3f56867](https://mobbin.com/flows/f3f56867-12f7-41bd-b907-db768de5cb87) | Split screen: left step with provider list + Connect buttons; right shows the **resulting insight cards** and "What you'll get"; ends with "All set! How would you like to start?"; dashboard uses plain words "Poor / Normal / Good" and "Updated just now". | Onboarding that shows the outcome while you set up. Plain status words. | — |
| ★ Square — device management flow [0a25cdbf](https://mobbin.com/flows/0a25cdbf-362d-4fb7-aac1-1daf35da4460) | Setup checklist with "Required" pill and a locked next step; key metrics showing "N/A" before data; hardware profile empty state with three benefits. | First-run checklist: Add device → Assign to vehicle → Set first alert → Invite a colleague. | — |
| ★ Searchable — report [9203518b](https://mobbin.com/screens/9203518b-1a6c-4770-bc07-92687c694619) | Report page: date range, one-sentence executive summary with numbers, a "what to do next" callout, chart. | Monthly AID operations report (web + PDF), same structure. | — |
| ★ Careem (iOS) — live trip [947b9924](https://mobbin.com/screens/947b9924-ec96-462a-a6b6-bf0a4c3ab7c2) | Big time window, "On time" pill, **WhatsApp** and call buttons. | Mobile vehicle card: ETA, status pill, WhatsApp/call driver. | Ads in the flow. |
| Bolt (iOS) [ba45f249](https://mobbin.com/screens/ba45f249-6dba-4711-86e3-0c06c07af24c) | Licence plate as a chip next to vehicle model and render. | Plate chip as the primary vehicle identifier (Indian format). | — |

---

## 3. Recurring patterns by page type

### 3.1 Home page — section order seen in the strongest examples

Assembled from Stripe, Humble, Square, Ramp, Linear and Notion (no single site showed all of it in one frame):

1. **Hero**: eyebrow (live number or category) → headline (two-tone or two lines) → one or two sentences → primary +
   secondary CTA → product in use (real UI or real footage).
2. **Assurance / logo strip** directly under the hero (Humble's four risk-reversals; Stripe's logo cells).
3. **Problem framing** — one statement section, lots of air.
4. **How it works** as a layered or exploded diagram (Mercury, Linear, T1), usually a scroll chapter.
5. **Product family** — 2–4 cards with renders and situation sentences (PayPal, Apple).
6. **Proof** — quote + 2–3 numbers (Lightdash, Linear) or outcome-headline story (Zendesk).
7. **Industries** — pain-led cards (Giga, Spade).
8. **Live/stat moment** — ticker or counters (Ramp, Railway).
9. **CTA band** — "Let's talk", one line, one button (Notion), with what happens next (Webflow).
10. **Footer** — products, "for" audiences, company, phone/WhatsApp, origin line (Notion, OpenTable, Sequence).

### 3.2 Product page

Sub-nav (Overview / How it works / Specs / Pricing / Docs) → hero with giant product name → "in use" photo →
exploded/layer accordion (T1, Atlas) → feature cards with macro shots (Daylight) → key-figure tiles + full spec table +
downloads column (Rivian, In Common With, Fauna) → comparison (Apple, Superpower) → proof → FAQ (buyer questions,
Lattice) → sticky "Talk to an engineer" bar (Apple).

### 3.3 Industry page

Pain headline → one customer + one number (WRITER) → "what goes wrong today" vs "with AID" (Superpower-style
comparison, not competitor-naming) → the relevant AID products only → installation steps (T1 manufacturing accordion)
→ story → CTA.

### 3.4 Customer story (inferred; no full page seen)

Outcome headline → customer, sector, city → before/after numbers with time frame and data footnote (Hers, Upwork) →
challenge → what AID installed (layer diagram) → quote with bold metric (Intercom) → related products → CTA.

### 3.5 Contact / talk-to-us

Two columns: left = headline, three "what you get" checks, one quote, phone + WhatsApp; right = short card form
(problem-first chips, 4–6 fields, budget optional) → calendar or explicit promise ("We'll call within one working day")
→ success screen naming the person who will call. Existing-customer support routed separately (ReadMe).

### 3.6 Navigation (partly inferred)

Top level: Devices · Solutions (by problem) · Industries · Customers · Resources · Pricing, plus "Talk to us"
primary. Devices opens a product family strip or a grid of *name + one-line job* (Apple, Stripe grid). Industries
is a plain list (Beside). One featured story card at most.

### 3.7 Dashboards

App bar with global health pill ("All OK") → left: KPIs with freshness dot → right/centre: map or table → floating
alert feed with filter chips → selected-item card or right-hand detail panel with a stepper → plain status words →
empty states that preview the filled screen → plain-sentence alert builder with an "Advanced" engineer view.

---

## 4. Spacing and hierarchy observations (estimated)

| Measure | What the references show (scaled to 1440 px) | Suggested AID default |
|---|---|---|
| Content max width | Stripe, Linear, Notion: text column ~1080–1200 px; full-bleed media allowed | 1200 px content, 720 px reading column, full-bleed only for media |
| Section vertical padding | Premium sites ~120–200 px between sections; Sana stats cells nearly square | 128 px desktop, 80 px tablet, 56 px mobile; hero top 96–160 px |
| Hero headline vs body | Stripe ~90/18 px (5×); Webflow ~100/18 (5.5×); Humble ~48/14 (3.4×, calmer) | 4–5× for marketing heroes; 3× for product/industry heroes |
| Section headline vs body | ~2.2–3× (e.g. 44/18) | H2 40–48 px over 18 px body |
| Stat numbers vs label | 3–5× (Sana, SpaceXAI, Spade) | Number 56–72 px (Atkinson, tabular) over 14–16 px label |
| Elements per viewport | Best examples: 1 headline, ≤2 sentences, ≤2 CTAs, 1 visual. Busy examples (Expedia, Salesforce) carry 4+ competing blocks | Max one idea per viewport; max 2 CTAs; max 6 tiles in any grid |
| Line length | Most body copy 50–75 characters | 60–72 characters |
| Corner radius | Media 16–24 px (Fauna, Square, T1); buttons pill or 6–8 px | Media 20 px; cards 12 px; buttons pill (owner to confirm) |
| Dividers | Hairlines (1 px, low contrast) carry structure in Sana, Rivian, Daylight, Profound | Hairlines in a warm grey; copper hairline only for emphasis |
| Dashboard density | Tailscale, Vanta, incident.io rows ~40–48 px; Twingate airier | 48 px rows default, 40 px compact; 44 px minimum hit targets |

---

## 5. Rules for agents (do / don't)

Each rule: the rule, why, then do / don't. All rules assume light mode, Archivo for text, Atkinson Hyperlegible Next for
data, copper as the brand colour.

1. **Explain hardware by taking it apart.** Show each AID device as layers with labels on hairline leaders, or as an
   exploded view with an accordion. *Why:* T1, Atlas, Mercury and Linear make technical depth feel calm.
   Do: exploded IIoT Bridge left, layer accordion right, opening a layer tints it copper.
   Don't: a single device floating on a glow or radial sweep.

2. **Use copper as material and line, not as a flood.** *Why:* Atlas and Apple show copper reads premium as metal.
   Do: macro photos of coil, trace and cable; 1–1.5 px copper line drawings; copper for the one primary action.
   Don't: copper section backgrounds, copper body text, more than one copper-filled element per viewport.

3. **Gradients are a plate behind the product or a thin edge, at most once per page.** *Why:* Stripe and Linear keep
   their gradients behind UI or as a sliver. Do: a soft copper-to-warm-neutral plate behind the dashboard screenshot.
   Don't: gradients behind headlines or body text; gradients on cards, buttons or icons.

4. **Every hero has one idea, one visual, at most two actions.** Do: headline, one or two sentences, "Talk to an
   engineer" + "See how it works", real footage or real UI. Don't: badges, chat widgets, cookie banners and carousels
   competing in the first viewport.

5. **Write the headline problem-first; use the two-tone pattern when it helps.** *Why:* Stripe and Apple's
   dark/muted split lets one line carry problem and answer. Do: "Milk spoils between the chiller and the shelf.
   *AID Fresh tells you the minute it starts.*" Don't: abstract claims ("Powering intelligent operations").

6. **Put an assurance strip directly under the hero.** *Why:* Humble's risk-reversals answer a plant head's fear of
   disruption. Do: four short, true claims with small line icons. Don't: vague adjectives ("seamless", "robust"), or
   any claim the CEO has not confirmed.

7. **Proof = a named person + two or three numbers + a time frame.** Do: Lightdash layout; bold the number in the
   quote; footnote the data basis. Don't: anonymous quotes, testimonial carousels, numbers without a period.

8. **Lead customer stories with the outcome.** Do: "How a Nashik dairy cut spoilage by X% in 90 days" (only with real
   data), then the quote. Don't: start with "About the customer".

9. **Logos get a caption that names sectors, not a big heading.** Do: Granola-style caption + greyscale logos in
   bordered cells + "Read their stories →". Don't: an H2 "Trusted by" above six logos.

10. **Industry cards carry a pain line.** *Why:* Giga's pattern is problem-first by construction. Do: "Cold chain —
    you find out about a warm truck after the delivery is rejected." Don't: icon + industry name + "Learn more" grids.

11. **Product pages always include key-figure tiles, a full spec table and a downloads column.** Do: 4–6 tiles
    (battery, IP rating, temperature range, warranty), category pills, datasheet PDF, install guide, certificates.
    Don't: specs only inside a PDF; specs as marketing prose.

12. **Compare against the status quo, not competitors.** Do: "AID vs a manual logbook" with ticks and crosses, and a
    recommended column by fleet size. Don't: name rival brands or use red crosses that read as alarms.

13. **Show price structure even when the price is "on request".** Do: "One-time: device + installation" and
    "Monthly: per vehicle", with a "Request a quote" tier for large fleets. Don't: hide all pricing behind a form.

14. **Contact forms ask about the problem, keep effort visible, and promise a time.** Do: chips for the problem, 4–6
    fields, budget optional ("Not sure yet"), phone and WhatsApp visible, "We'll call within one working day"
    (if true). Don't: 9 required fields, "Company size" before "What's the problem?", "We'll be in touch soon".

15. **Separate new enquiries from existing-customer support.** Do: a clear "Already a customer? Get support" route on
    the contact page and footer. Don't: one form for both.

16. **Navigation names jobs, not just products.** Do: each menu item = name + one-line job ("IIoT Bridge — connect
    old machines to your ERP"); a product family strip with "Compare". Don't: menus of bare product codes or icon
    walls.

17. **Scroll stories use numbered chapters.** *Why:* Atlas (01), metic (01–04) and Linear (1.0 Intake) make long pages
    navigable. Do: chapter number in Atkinson, copper; each chapter one idea; a reduced-motion version that shows the
    final state. Don't: scroll-jacking without a visible position, or motion that carries information not in text.

18. **Dashboards lead with status in words, not colour alone.** Do: "Moving · Idle · Stopped · Offline", "On time",
    "Open / Acknowledged / Resolved", with colour as a second cue. Don't: colour-only dots or codes like "ERR_12".

19. **Every live number shows its freshness.** *Why:* Deputy, Shopify and Neon stamp data. Do: "Updated 2 min ago
    (IST)" and a live dot; say when data is delayed. Don't: live-looking numbers with no time stamp.

20. **The fleet overview is KPIs left, map right, alerts floating over the map.** Do: desaturated basemap, vehicles
    as status dots, a floating vehicle card with plate chip, driver, speed, last update, WhatsApp/call. Don't:
    full-colour basemaps that fight the data; KPI tiles above the map pushing it below the fold.

21. **Alert rules read as a sentence; engineers get an "Advanced" view.** Do: "If [Cold room 2] goes above [8 °C] for
    [10 minutes], tell [Ravi] by [SMS]" with a Test button. Don't: open with SQL-like filters or JSON.

22. **Alert lists end in a human action.** Do: primary actions "Call driver", "Assign", "Acknowledge"; show since
    when and where. Don't: lists whose only action is "View".

23. **Empty states preview the finished screen.** Do: a faded example of the filled map or table + one action
    ("Add your first vehicle") + a link to the install guide. Don't: "No data" alone, or cartoon mascots.

24. **Onboarding shows the outcome while setting up.** Do: Perplexity-style split — steps left, the resulting
    dashboard cards right; a checklist with one required step at a time (Square). Don't: long settings forms before
    the first device is live.

25. **Hairlines and corner ticks carry structure; shadows are rare.** *Why:* Sana, Spade, ReadMe and Profound feel
    engineered through lines, not drop shadows. Do: 1 px warm-grey dividers, small copper corner ticks on stat and
    spec cards, one soft shadow level for layered product UI. Don't: stacked shadows, glassmorphism, or bento grids of
    equal tiles.

---

## 6. What we should not copy (consolidated)

- Radial glows behind headlines or products (Webflow hero, Apple chip glow) — this is the rejected look.
- Bento grids of equal tiles (Robot.com stats, Linear feature tiles) as a default section pattern.
- Icon-card grids and glossy 3D icons for industries or features (Canva, TheyDo, ElevenLabs, Linear icon wall).
- Carousels for testimonials, industries or products (monday.com, Cohere, TheyDo).
- Rainbow gradients (Stripe, Photon) and saturated full-section colour fields (Sana blue, Deputy navy).
- Dark-first palettes (Linear, Atlas, Railway, ReadMe sales) — for AID IoT today; possibly relevant to AID Defence.
- Consumer lifestyle tone and serif-italic display type (Daylight, Fauna's playfulness).
- Busy lead-gen pages (Expedia, Salesforce mascot) and long required forms (Sana's 9 fields, Calendly).

---

## 7. Gaps and honesty notes

- **Not verified:** motion, scroll pinning, 3D interactivity, hover states, actual CSS values, responsive behaviour.
  All spacing numbers are estimates from previews.
- **Not found on Mobbin:** Samsara, Motive, Verkada, Particle, Tulip, Nothing, Raycast, Arc, Retool, Vercel marketing.
  Rivian appears only as one spec block. If these are needed, capture them directly (browser screenshots) and add to
  `07-iot-competitors-and-exemplars.md`.
- **Industrial IoT dashboards** (cold-chain monitors, machine OEE screens) were not on Mobbin; the analogues are from
  logistics, security and dev-ops tools. A second pass with real IoT platforms is still needed.
- **Mega menus** for B2B were not seen open; section 3.6 is inferred.
- **Claims in examples** (e.g. "Data stays in India", "reply within one working day") are placeholders and must be
  confirmed by the CEO before any use.

---

## Next steps

1. **Owner reviews the 58-item Mobbin collection and marks keep / drop** (30 minutes). *Why next:* the rules above
   lean on a handful of references (T1, Mercury, Lightdash, Sana, Shopify Live View, Toggl); the owner's taste
   should confirm them before they enter the brand skill.
2. **Turn sections 3 and 5 into brand-library page templates and rules** — home, product, industry, contact,
   fleet overview — each with a light-mode mockup in real AID content (GPS tracker, AID Fresh, IIoT Bridge).
   *Why next:* the owner wants options shown in use, not as swatches; templates are where these rules become testable.
3. **Prototype the two signature patterns first: the layered/exploded product explainer and the plain-sentence
   alert builder.** *Why next:* they are the most distinctive, most reusable ideas found, they directly answer the
   rejected "device on a glow" look, and both need motion and reduced-motion states designed early
   (see `15-motion-3d-performance.md`).
4. **Close the evidence gap on real IoT dashboards** (Samsara, Motive, Verkada, Indian cold-chain vendors) with
   direct screenshots. *Why next:* the dashboard rules here come from analogues; they need checking against the
   category before the product UI kit is built.
5. **Ask the CEO to confirm the assurance-strip claims** (install time, data residency, support languages, response
   time) in one batched message at the end of the round. *Why next:* rules 6, 13 and 14 depend on true claims, and
   the owner prefers no mid-round questions to the CEO.
