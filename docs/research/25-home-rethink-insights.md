# 25 · Home page rethink: research insights per section (30 Nov 2026)

Extracted from research 07, 12, 16–20 after the owner judged the Home page pale and said the research did not show. Used by the round-3 direction board (docs/studies/home-round3/).


Files cited by filename in `docs/research/` (the H1 inside some files carries an older number: 16 = "11", 17 = "12",
18 = "13", 20 = "15", 19 = "14"). `§` = heading number in that file. Mobbin ids are as recorded in 16/12/17.
Format per row: insight · source (file §) · how AID applies it. Items marked (unverified) are marked so in the source.
Products in scope: IIoT Bridge, vehicle tracker / OBD, embedded engineering, Cortex platform.

## 1. Insights by home-page section

### Navigation
1. Three doors (product, need, industry), with the first door setting the voice. For a problem-first brand: Problems, Industries, Products. · Samsara, Motive, Geotab, LocoNav, Tagbox; 17 §6 item 1, rule R1; 07 §4 item 1 · Menu order: "Problems we solve" first, products one click away.
2. Every family gets a one-line job under its name (Tive menu: Tracking, Platform, Intelligence, Monitoring). Stripe settings grid (Mobbin a38f79d5) is the content model: name + "what it does for you". · 17 §6 item 2, R2; 16 §2.7 · Each Solutions entry: name + job sentence; model numbers one level down.
3. A "Featured" list of 8-10 nouns buyers actually type (Motive products menu: GPS tracker, fuel sensor, dashcam, temperature logger). · 17 §4.7 "Steal this nuance", R5 · Add "GPS tracker, OBD device, gateway, Modbus reader" beside the structured families.
4. Utility bar = the device's after-sale life: Tive "Return Trackers / Track my Tive", Particle "System status", Verkada "Find Local Installers". · 17 §6 item 5, R7; §4.10 · Keep Login, Support ticket, Device status, Return/repair in the utility bar; add a public "System status" link as proof by behaviour.
5. Engineer links live inside the buyer menu (LocoNav "Supported Hardware", "APIs for Developers"); compliance gets its own door (AIS-140, NavIC, GST). · 17 §6 items 3 and 10, R4, R6 · "Supported hardware / API docs" inside Solutions; a Compliance entry (needs facts confirmed).
6. Mega-menu skeleton: caps column labels, large first column, promo card right (Hers/lululemon 39a7b0cf, 597d7d8b); Apple Mac family strip with "Compare" (5ff618d9). Mega menus for B2B were not seen open. · 16 §2.7, §7 · Devices panel as a family strip with plain job lines; one featured story card at most.

### Hero / first screen
1. Show the device in the first screen of a hardware page, with a one-sentence install line (Geotab: "plugs into the OBD II port"). Fleetx/Intangles hide hardware behind "Request a demo". · 17 §7, §9, R10 · Hero or sub-hero names the box: "IIoT Bridge sits between your machines and your ERP. Clips on in minutes."
2. Live counter as eyebrow (Stripe "Global GDP running on Stripe", fc905901) and a mono ticker under the hero (Ramp c224c647). · 16 §2.1; 18 §4 · "Readings received today" in Indian digit grouping, server-rendered (see proof strip for the no-count-up rule).
3. Humble hero: headline left on a thin rule, two CTAs right, wide illustrated scene, four risk-reversal cells directly under it (ff333f58). Fauna: cream base, full-width rounded video of a real bench (5f102176). · 16 §2.1, §1 item 3 · Hero + assurance row; real bench or site footage, not a glow.
4. Two-tone headline (first sentence ink, continuation muted) and Stripe's hairline frame with multiply blend. · 16 §2.1; 18 §4 · Cheap, committed typographic move; no gradient behind text.
5. Hero must carry one message, one image, one CTA pair; no carousels. Every pain named in the hero needs a section below it (Samsara promises fuel, has no fuel section). · 17 R31, R9; §9 · Audit headline claims against section headings before shipping.
6. Avoid: radial glow behind headline (Webflow 6c07a4e9), dark HUD dashboard hero, div-built fake dashboard, pill badge above H1, "AI" in line one. · 16 §6; 19 §1.3 L1, L2, L15; 17 §9 · Real product surface only; copper gradient at most once per page (18 §0 item 5).

### Proof strip (directly under hero)
1. Humble's four risk-reversals: "Live in 11 days", "100% refund if we miss", "No rip-and-replace" (ff333f58). · 16 §1 item 3, §3.1 step 2 · Four plain assurances (install time, works with your machines, made in India, reply time); CEO must confirm each (16 "Next steps" item 5).
2. Arrow-metric chip: direction + number + named customer + link (Tulip "↓66% Product Defects"). · 17 §4.11, §7, R19 · "↓18% diesel loss, 42 trucks" as Sample until a real customer exists.
3. Never animate proof numbers from zero (Fleetx, Tive render "0 +" when JS is slow); source, baseline and time frame for each. · 17 §0, §9, R18, R20; 19 D1 · Final number in HTML; claims register behind it.
4. Compliance chip on every product card (iTriangle "AIS 140 Certified"); name the standard and scope, not "ISO-certified". · 17 §4.3, R21 · Chip row only for certifications AID holds.

### Problem / solutions
1. Problem-first statement: "Your biggest cost is also your biggest blind spot" followed by 8 alert-type cards (Fleetx fuel page). · 17 §4.1 "Steal this nuance" · Open Problems with the buyer's sentence, then the alerts AID sends.
2. Giga industry cards each carry one pain line (3d319855). · 16 §2.4 · Problem cards: "Machines stop without warning", "I can't see my old machines' data".
3. Contrarian empathetic opener (Verdigris "Green dashboards are the most expensive colour in the building"; Augury "Your production isn't the problem. Your tech is."). Only they do it; no Indian brand does. · 07 §4 item 8, §6 item 2 · Page order: your problem, what we saw, the solution you can adjust.
4. Problem-framing is one statement section with lots of air, not a card grid. · 16 §3.1 step 3; 19 L3 · One sentence, one diagram, no three-icon-cards.

### How it works (signature story)
1. Exploded or layered diagram with labels on hairline leaders: T1 d768b5c8, Atlas f4bb0189, Mercury 3a483a4e (4-layer isometric stack), Linear f8b93019. "Explained visually rather than verbally" (MOUTHWASH on T1). · 16 §1 item 1, §2.2 · IIoT Bridge exploded in copper line on paper; Layer 1 machines, 2 AID devices, 3 Cortex, 4 your people.
2. Numbered three-verb mechanism: Tive "01 Monitor, 02 Catch, 03 Prove"; Intangles detect, alert, repair. The third verb is what rivals miss. · 17 §4.13, §7, R11 · Sense, Tell, Prove (or sense, connect, decide); end on the report, not the alert.
3. Show the output the customer receives: the alert as the WhatsApp/SMS text, then the reply (Ather voice dialogue; Fleetx alert cards). · 17 §7, R16, R33 · Alert bubble then acknowledgement, with a still frame for reduced motion.
4. One worked example carries the page (Linear DRV-8852; Intangles). · 07 §4 item 7, §7 #2 · One truck or furnace, traced sensor to action, with timestamps.
5. Pinned stage + steps; sticky media beside scrolling copy; unpin on phones; one idea per 0.75-1 viewport; pins at most 3 viewports. · 20 §4.1, §4.3, §4.4 · Pin only the exploded stage; stack steps on mobile.
6. Say where the box sits in one sentence (Litmus: "at the operational boundary between machines and enterprise systems"). · 17 §4.12, §7, R12 · "Sits between your machines and your ERP. Reads Modbus so you don't have to."

### Products / families
1. Hardware and software both top-level (Square "Hardware" in nav, d177e538); PayPal family cards: clean render, title, use-case sentence, "More about" (32eba099). · 16 §2.1, §2.2 · Four family cards with render + situation sentence.
2. One identical product-page skeleton: problem, how it works (3 steps), what you get, which one, proof, FAQ, next step (Tive cold chain; Framework Specs/Parts/Downloads/Configure). · 17 §6 item 6, R8; 07 §7 #5 · Home family cards link to pages built from one skeleton.
3. "Which one?" selector: Range, Sensors, Best for (Tive); Apple compare (ea6ca9ff); recommend by fleet size (1Password 134bb37a). · 17 R15; 16 §2.2 · "Best for: a reefer truck / a cold room / a plant floor" per device.
4. Spec to consequence (Ather "26 Nm instant torque. So you can take off in a blink."); name devices by what they do, model number below. · 17 §7, R13; 07 §7 #3 · "IP67: survives a monsoon wash-down."
5. Honest maturity badges Available / Pilot / Coming (Particle NEW/BETA/COMING SOON). · 07 §4 item 5, §7 #8 · Battery GNSS tracker "Coming" as a badge, not a hidden claim.
6. Datasheet beside specs: downloads column (In Common With 6c5ddd6d); key-figure tiles (Rivian 4e15c487). · 16 §2.2 · Datasheet PDF, install guide, wiring drawing links on each card.

### Platform (Cortex) preview
1. Open on exceptions in plain words with the next action; the full map one click away (Geotab rules to exceptions; Samsara list sorted In Motion). Gap: no competitor shows plain-language alerts with a next action. · 17 §11.1, §11.3, R34; 07 §7 #6 · Preview = "3 need attention" panel with Call driver / Book service buttons.
2. Sample-data empty state (Geotab) and public demo account (Zoho "Explore demo account"). · 17 §7, §10 item 7, R28 · "See a sample dashboard" as the low-commitment CTA; always labelled Sample.
3. Verdict first, counts with breakdown, time explicit ("Updated just now"). · 12 §2 rules 1, 2, 6 · Preview header: "11 of 13 reporting · 1 delayed · 1 offline · updated just now".
4. Container-scroll tilt used once with a real screenshot; no glow frame. · 18 §3.2 #17 · One platform reveal, not repeated.

### Industries
1. Pain-led industry cards with real Indian environments, plain list menu of 5-7 sectors (Giga 3d319855; Beside c7ef469a; Cohere 67216acf). · 16 §2.4 · Dairy, cold chain, plants, fleets by pain line, with photographs.
2. Industry pages are product maps: each pain links to a product section (Samsara logistics). · 17 §6 item 9 · Each industry card names the one or two products that fix it.
3. Line-engraved object per industry in copper (Spade 24be4dcb: milk can, axle, spindle). · 16 §2.4 · Field-drawing object per industry.
4. Avoid: icon-card grids (Canva e1809f9a, TheyDo, ElevenLabs), carousels, abstract still-life photos (Zendesk hub). · 16 §6, §2.4 · Do not make a 3x2 icon grid.

### Built for India
1. India-native details as trust: rupee prices or ranges, GST invoices, AIS-140/NavIC status, Indian digit grouping, Hindi option, WhatsApp. Zoho does some; no IoT rival does all. · 17 §10 item 6 · One band that shows these as facts, not slogans.
2. "Designed and built in India" origin card (Fauna 1f935ff6; Sequence footer 91ab3ff8) and Ather's ownership programmes; "Owner's promise" strip. · 16 §2.1; 07 §7 #10 · Origin card with photos of the board shop; warranty and repair terms once confirmed.
3. Local voice used once, well (Ecozen "Batti Gul, Fir bhi Cool"; Ather "4,00,000+ families"). · 07 §4 item 9, §7 #9; 17 §8 · One Hindi/Hinglish anchor line, not a bilingual gimmick.
4. Real Indian conditions in imagery: right-hand-drive vehicles, PPE, dust; prompt includes an India accuracy block. · 19 §0 item 8, §3.3 · Photography must pass the 20-point reject list (19 §3.4).
5. Fast on a mid-range Android on 4G is a brand promise: first HTML under 150 KB (Zoho 17 KB, Tive 98 KB vs Intangles 1.5 MB); JS at most 170 KB, LCP at most 2.5 s. · 17 §3, R32; 20 §6.1-6.2 · Budget in CI.

### Process
1. Real process earns numbers; name each step by its verb (Atlas step counter "01"; T1 manufacturing accordion: Stringing, Placement, Testing, f4bb0189, 7720cba3). · 16 §2.2; 19 L7 · Understand, Pilot, Scale as an accordion with a photo of a real site.
2. A pilot kit as the trial: Verkada 30-day trial, free shipping both ways; AID version is one device, one login, a named engineer, two weeks. · 17 §4.9, §10 item 4 · Make Pilot a visible offer with terms (placeholders until CEO confirms).
3. Timeline = filling copper rail (Aceternity Timeline; Origin UI Timeline; Kokonut Currency Transfer). · 18 §3.4 #30-32 · See section 4.

### Social proof / customers
1. Default proof block: one named quote + three outcome numbers (Lightdash a6a0d0f3; Linear; Upwork c350d539 with time frame). · 16 §1 item 3, §2.3 · Quote with bold metric (Intercom 31bc4196) + three results with period and data footnote (Hers 3c79e8c3).
2. Outcome headline before the quote (Zendesk 3a64e81f); title stories by the problem solved ("Stopping diesel theft in a 40-truck fleet"). · 16 §2.3; 17 §4.4, R22 · Story titles by fault.
3. Logo strip: caption naming sectors (Granola a078fa25), bordered cells linking to stories (Profound a98104bd); real alt text (Fleetx "Trusted customer 2" is the anti-example). · 16 §2.3; 17 R23 · Only named, permissioned logos; otherwise omit.
4. Avoid: testimonial carousels (monday.com 99285f4e), Infinite Moving Cards, fake logos and "Trusted by 500+", John Doe / Acme. · 16 §6; 18 §3.8; 19 D3, D4 · Use "Sample" labels, never invented customers.

### Contact / CTA
1. One easy question before any form (Samsara pricing: fleet-size bands + progress bar); plain problem chips (Base44 296515dc). · 17 §4.6, §10 item 3, R24; 16 §2.6 · Already shipped as chips; keep.
2. At most three fields and a promised reply time (Tive: two fields; Fleetx: eight, no promise); name the person who will call (Calendly is the anti-example). · 17 R25; 16 §2.6 · "An engineer replies within one working day"; success screen names the person.
3. Human alternative beside every form including WhatsApp; phone large in footer (OpenTable d4302d2c; Salesforce 5de38a69). · 17 R26; 16 §2.6, §2.7 · Add WhatsApp button next to the phone number.
4. Low-commitment path beside the main CTA: sample dashboard, datasheet, watch demo (Webflow ef9c85e5). One label, one destination. · 17 R27, R28 · Secondary CTA "See a sample dashboard".
5. List what happens after you write (Webflow; Sana b579b13d); route support separately (ReadMe fc18984b). · 16 §2.6 · Three-line "what you get" + "Existing customer? Raise a ticket".

### Footer
1. Audience column "AID for" (Notion 8abed1a3); book-a-call card inside footer and "Built in India" line (Sequence 91ab3ff8). · 16 §2.7 · "AID for: fleets, plants, cold chain, product makers".
2. Operational openness: Verkada "Real-Time Support Stats", "Platform SLA", "Brand Guidelines"; Particle "System status". · 17 §8 · Add status link; shows confidence without adjectives.
3. Large phone + WhatsApp (OpenTable); footer must not disagree with menu (Samsara). · 16 §2.7; 07 §5 · One shared nav data source (also R-consistency).
4. Link text says where it goes ("See AID Fresh sensors", not "Learn more"). · 17 R29 · Lint for generic link text.

## 2. Competitors: top six (one thing done well, one thing to avoid)

| Competitor | Do well | Avoid | Source |
|---|---|---|---|
| Samsara (global, indirect) | Pricing flow asks one question first (fleet-size bands + progress); outcome-grouped menu; named proof ("City of El Paso recovers $1.3M") | 14-section home repeating a block; ~30-item mega-menu; "Talk to sales" linking to pricing (H4) | 17 §4.6; 07 §2 #1 |
| Tive (global, cold chain) | "01 Monitor 02 Catch 03 Prove"; device selector (Range, Sensors, Best for); two-field form; 98 KB HTML | 22 of 44 images lacking alt (measured); logo-wall weight | 17 §4.13, §3 |
| Geotab (global, OBD) | "Plugs into the OBD II port" install sentence; exceptions-by-rule; sample-data empty state | 45 external scripts; broken "Models" anchor; heavy menu | 17 §4.8, §3 |
| Fleetx (India, direct) | Problem-first fuel hero naming the cost + 8 alert-type cards | Eight-field form, no response promise; "Trusted customer 2" alt; fuel page with no how-it-works | 17 §4.1, §6 |
| Ather Energy (India, hardware storytelling) | Number then "so you can..." sentence; voice-command dialogue as demo; Indian number formats | 44 external scripts, 728 KB HTML; hero carousel | 17 §4.15, §7, §9 |
| Litmus (global, industrial edge/gateway) | One-sentence "where the box sits" | "AI" in first line; opaque jargon | 17 §4.12, §9 |

Also: LocoNav (Supported Hardware inside Products menu; 179 of 231 images without alt, 17 §3), Tagbox (system map sense, monitor, foresee; dated site, 17 §4.5), Verkada (30-day device trial, 17 §4.9). Whitespace: no Indian rival passes consistency, shows device + install sentence, or offers a designed "tell us the problem" flow (17 §10; 07 §6).

## 3. Dashboard references (12): three patterns for the marketing preview

1. **Verdict first + counts with breakdown + time stamp** (OpenAI service health d605f83d, Twingate 32b62405, CloudWatch stacked state bar 41358c09). · 12 §1-2 rules 1-3, 6. Preview strip: "All machines in range except 1 · 11 of 13 reporting · updated just now", one stacked state bar. Scores 32/30/27.
2. **Single journey: map left, story right, milestone stepper and ETA window as headline** (DoorDash 03555ab9 scored 34; Uber Eats 4e64d758 segmented progress; Urban Outfitters 640f7618 event log). · 12 §1-2 rules 4, 5. Preview one truck trip: ETA window, four-step stepper, call-driver button.
3. **Lead with the object, compare to normal** (Vercel project overview, 35: one large production card with status word, when, rollback; YouTube Studio: "typical range"). · 12 non-competitors table, rules 10, 11. Preview: one furnace/vehicle card with "22 min late" or "12% above typical", not a bare value.

Runners-up: Felt legend + selected-item popover (30; 12 §1, 17 §11.2); Vanta device list with "Last check" relative-time column (17 §11.2) for "last seen"; incident.io alert table with Firing/Urgent chips (17 §11.2). Layout rule: numbers left, map right, alerts floating on top (16 §1 item 5, §3.7). Quiet light shell, one accent colour (12 §2 rule 7). Not seen: any competitor dashboard in a logged-in session (17 §11 intro) and industrial IoT dashboards on Mobbin (16 §7).

## 4. Elements from 18 (21st.dev and similar libraries) mapped to sections

21st.dev entries recorded in 18 are only three (licence per component, idea-only unless stated, 18 §2):

| Element (18 #) | Name / URL as recorded | Section | Verdict in 18 |
|---|---|---|---|
| #33 Process Timeline | https://21st.dev/blog/react-timeline-components | Process, How it works | Idea-only; build own from Stepper (#20) / Timeline (#31) |
| #34 Radial Orbital Timeline | https://21st.dev/@jsnmhbl/components/radial-orbital-timeline | none | Avoid (hard to read, gimmick) |
| #53 World Map (dots + animated arcs) | https://21st.dev/@manuarora700/components/world-map (also Aceternity world-map) | Built for India / Industries (deployment map) | Use India-centred projection, thin copper arcs, no glow; or replace with Dotted Map #52 |

Similar-library elements (18 §3) that fit home sections (verdict as recorded):

| Section | Elements (18 #, URL) | Verdict |
|---|---|---|
| Hero | Live-counter eyebrow, hairline frame (§4, stripe.com); Paper Shaders mesh gradient (https://github.com/paper-design/shaders, §2); Text Reveal #61 (magicui.design/docs/components/text-reveal) | Use / adapt; one gradient moment max |
| Proof strip / Proof | Sliding Number #37 (motion-primitives.com/docs/sliding-number); Animated Number #38 (motion-primitives.com/docs/animated-number); Gradient statistic row #59 (stripe.com `hds-stat--gradient`); Marker Text #65 (kokonutui.com/docs/texts/marker-text.md) | Adapt; count once, final value for reduced motion |
| Problem / solutions | Spec comparison table #27 (coss.com/origin/table); Image Comparison #25 (motion-primitives.com/docs/image-comparison) before/after | Use / adapt |
| How it works | Animated Beam #1 (magicui.design/docs/components/animated-beam); Gateway Route #2 (cult-ui.com/docs/components/gateway-route-illustration); Exploded layer stack #4 (github.com/codrops/3DStackMotion); Sticky Scroll Reveal #15 (ui.aceternity.com/components/sticky-scroll-reveal) or Feature Sticky Section #16 (cult-ui.com/docs/components/feature-sticky-section); Exploding 3D objects #11 (tympanus.net/codrops/2019/03/26/exploding-3d-objects-with-three-js/); Scroll-folding box #12 | Adapt / Use; #15/#16 pick one |
| Products / families | Model Viewer #14 (reactbits.dev); Lens #21 (magicui.design/docs/components/lens); Tilt #22 (idea-only); Transition Panel #28 (motion-primitives.com/docs/transition-panel); Halftone/Dither #24 | Adapt; lazy-load 3D on intent |
| Platform preview | Container Scroll #17 (ui.aceternity.com/components/container-scroll-animation); Uptime Card #43, Metric Card #44 (kokonutui.com/docs/cards/); Animated List #42 (magicui.design/docs/components/animated-list); Status Island #47; Inline Alert #48; shadcn charts #50 (ui.shadcn.com/charts) | Adapt; real screenshot, no glow frame |
| Industries / India | Scroll-driven SVG map route #51 (tympanus.net/codrops/2026/05/21/creating-scroll-driven-svg-map-animations-with-gsap); Dotted Map #52 (magicui.design/docs/components/dotted-map); Topographic background #56 | Adapt; label top five cities |
| Process | Stepper #20 (coss.com/origin/stepper); Timeline #30 (ui.aceternity.com/components/timeline) / #31 (coss.com/origin/timeline); Scroll Stack #19 (reactbits.dev); Tracing Beam #10 | Use / adapt |
| Social proof | Infinite Slider #64 (motion-primitives.com/docs/infinite-slider) logos only, pausable | Adapt; static grid for reduced motion |
| Nav / page | Scroll Progress #36 (motion-primitives.com/docs/scroll-progress); Scroll Index #35 (kokonutui.com/docs/navigation/scroll-index.md) | Use |
| Footer / CTA | Hairline guides #60 (cult-ui.com/docs/components/stripe-bg-guides) | Use |

Avoid list (18 §3.8): Aurora, Meteors, Sparkles, Beams, Spotlight, Bento, Border Beam, Shimmer buttons, Orbiting Circles #8, Icon Cloud #9, Globes #57, Macbook Scroll #18, 3D Pin #23, Infinite Moving Cards, Floating Dock, confetti and cursor trails. Licences: Aceternity own licence (no redistribution); React Bits MIT + Commons Clause; create THIRD_PARTY.md before copying (18 "Next steps" item 4).

## 5. What the shipped page used vs ignored
Checked: `apps/website/app/page.tsx`, `components/Day.tsx`, `HeroStage.tsx`, `SiteHeader.tsx`.

Used (so it should not be re-proposed as new):
- Problem-first hero with plain headline and "Tell us the problem" CTA (17 R1, R24). Chips for problems and a promised reply time (17 R24, R25).
- Sense, connect, decide steps with timestamps and an exploded IIoT Bridge (16 §1 item 1; 17 R11; 07 #2) inside Day.tsx moment 10:42.
- Alert shown as a phone message with acknowledgement (17 R16); "Sample" labels on all demo data (19 D2-D5).
- Exceptions panel "3 need attention" with next-action buttons (17 R34; 12 rule 10); daily report (17 §10 item 5, "prove").
- Family cards with job lines (17 R2); utility bar with Support, Log in, phone (17 R7); origin line "designed and assembled in India"; Pilot step in process.
- Reduced-motion-safe default (content visible without script) in Day.tsx (20 §0 item 6).

Ignored or only partly applied (ordered by value):
1. **No assurance / risk-reversal strip.** The "strip" under the hero is a time rail, not Humble-style proof (16 §3.1 step 2, §1 item 3).
2. **No social proof at all**: no quote + three numbers, no arrow-metric chip, no named customer or logos (16 §2.3; 17 R18-R23). Header nav has a "Customers" item (#customers) with no section behind it.
3. **No "which one?" selector, spec-to-consequence lines, datasheet downloads or compare** (17 R13-R15; 16 §2.2). Families list product names, not Best-for.
4. **No sample dashboard / demo path**; Cortex has no map + list preview and no "verdict first" bar (17 R28; 12 rules 1-3, 6; Geotab sample-data state).
5. **No WhatsApp** beside phone and form (17 R26; 16 §2.6 Careem/Salesforce).
6. **No industries section**; footer industries links point at dead anchors (16 §2.4 Giga pain lines; 17 §6 item 9).
7. **Nav is a flat six-anchor list**: no problem-first mega-menu, no Featured nouns, no compliance door, no engineer links (17 R4-R6; 16 §2.7). Nav items point at missing ids (#industries, #cortex, #customers).
8. **No install sentence or device shown as hero object**: the hero shows a chart panel, truck chip and phone, not the box fitted (17 R10, Geotab). IIoT Bridge appears only at moment 3.
9. **No India-native proof block** (rupee, GST, AIS-140/NavIC, Hindi, Indian digit grouping beyond the contact line) (17 §10 item 6); "Built for Indian plants" section has copy but no compliance chips.
10. **No live ticker or running counter, no India map or deployments view** (16 §2.1 Ramp/Stripe; 18 #51, #52).
11. **No performance budget evidence or system-status link in the footer** (17 R32, §8; 20 §6.2); Status exists only as a dead "#status" anchor.
12. **No comparison vs status quo** ("AID vs manual logbook", Superpower 9baa0d2c) and no FAQ (16 §2.2, §3.2).
13. **Motion**: scroll rail with moving "now" mark is custom; no GSAP ScrollTrigger pinned stage, no 3D-family render, no copper hero gradient moment (20 §0 items 1-4; 18 §0 item 5); wide screens may read static compared with the owner's "motion-led, 3D/scroll storytelling" ask.
14. **Generic link text and dead anchors**: many "#..." hrefs with no target; "See all products" goes to #products which does not exist (17 R27, R29).

## 6. Evidence gaps to keep in mind
- Mobbin spacing and motion are estimates from previews; no competitor dashboard was seen logged in; industrial IoT dashboards not on Mobbin (16 §7; 17 §11).
- Claims such as install time, data residency, reply time are placeholders until the CEO confirms (16 §7 and Next steps item 5).
- Samsara, Motive, Verkada, Particle, Tulip were not found on Mobbin (16 §7); their patterns come from live fetches in 17.
