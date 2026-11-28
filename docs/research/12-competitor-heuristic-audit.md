# 12 · Competitor heuristic audit: web, lead flow and dashboard UX

Researched 28 November 2026 for AID IoT. Builds on `07-iot-competitors-and-exemplars.md` (36-brand positioning
scorecard, 27 Oct 2026). Report 07 asked "what do they say and how are they organised?". This report asks
"how well does each site *work* for a non-IT buyer, and what exactly should AID copy, avoid or do better?".

Brand frame used throughout: AID IoT is a problem-first partner ("Understood first. Built to fit."; primary CTA
"Tell us the problem"). Its first reader is a plant or operations head or a fleet owner, not an IT team; engineers
read one level down; procurement reads specs, certificates and terms.

---

## 0. Summary in plain language

- **Nobody in the Indian set is doing the basics well.** Every Indian direct competitor audited (Fleetx, LocoNav,
  iTriangle, Intangles, Tagbox) has at least one severity-3 problem: broken or misdirected links, duplicated
  sections, contradictory numbers, or no clear next step. Being *correct and consistent* is already a
  differentiator in India.
- **Global leaders win on structure, not visuals.** Samsara, Motive and Geotab give a buyer three doors (product,
  need, industry), a short qualifying first question, and pricing or a demo within one click. Their pages are long
  and their menus are heavy, but a buyer never wonders "where do I go next?".
- **Hardware is under-explained almost everywhere.** Only Geotab ("plugs into the OBD II port"), Tive (spec
  table with Range / Sensors / Best for) and Ather (spec numbers turned into benefits) explain the physical
  device well. Fleetx's fuel page, LocoNav's fuel page and Intangles' main product page have no how-it-works
  section at all. AID makes its own hardware: this is the single largest opening.
- **The lowest-friction lead flows are the shortest.** Tive asks for two fields (name, email). Samsara asks one
  question first (fleet size) and then continues. Fleetx asks eight fields on one screen with no response-time
  promise. Verkada offers a 30-day free trial with free shipping both ways and no charge for returned kit.
- **Proof is loud but rarely checkable.** Stat walls are everywhere; sources, baselines and time frames almost
  nowhere. Two sites render broken counters ("0 +", "1,1"). Certifications are claimed ("ISO-certified platform")
  without naming the standard or showing the certificate. Tive's cold-chain page is the exception: named
  standards, a named customer and a specific rupee-equivalent loss avoided ("saved a $90K asparagus load").
- **Dashboards follow one shared grammar**: map plus sortable list, rule-based exceptions, colour by rule, health
  status per device. The best idea found is Geotab's "manage by exception" and its sample-data empty state.
- **AID's opening:** a calm, correct, problem-first site that shows the device, says how it is fitted, shows one
  worked example, answers in Indian terms (₹, GST, AIS-140, WhatsApp), and asks one question to start.

---

## 1. Method

### 1.1 What was audited

15 brands, in two groups, plus one partial (Sensitech):

| Group | Brands | Why in the set |
|---|---|---|
| **Direct (India)** | Fleetx, LocoNav, iTriangle, Intangles, Tagbox | Same buyers, same products (fleet, fuel, OBD, cold chain) |
| **Indirect: fleet and video** | Samsara, Motive, Geotab, Verkada | Global leaders the Indian buyer and AID's own team benchmark against |
| **Indirect: IoT and industrial platforms** | Particle, Tulip, Litmus | Closest to IIoT Bridge and connected machines |
| **Indirect: cold chain** | Tive (+ Sensitech, partial) | Closest to AID Fresh |
| **Indirect: business software** | Zoho (Inventory, Books, ERP India) | Closest to AID's business ERP; the Indian software brand every buyer knows |
| **Indirect: hardware storytelling** | Ather Energy | Indian hardware sold as a system with software, with an ownership funnel |

Not re-audited from report 07: Hologram, Siemens Insights Hub, Ecozen, Blues (their positioning is in 07; time was
spent on deeper page and flow reads instead). Tesla was not audited; Ather covers the same lens with an Indian buyer.

### 1.2 Pages per brand

For each brand: home, one product page, one industry or solution page, and the contact, demo or pricing flow.
Dashboards: public help-centre documentation, marketing descriptions and Mobbin. URLs are listed in each profile.

### 1.3 Scoring

**Nielsen's 10 heuristics, severity 0–4** (the worst problem observed on the audited pages for each heuristic):

| Code | Heuristic | | Severity | Meaning |
|---|---|---|---|---|
| H1 | Visibility of system status | | 0 | Not a problem |
| H2 | Match with the real world (language) | | 1 | Cosmetic; fix if time allows |
| H3 | User control and freedom | | 2 | Minor; slows or confuses some users |
| H4 | Consistency and standards | | 3 | Major; loses trust or blocks a task |
| H5 | Error prevention | | 4 | Catastrophe; must fix before launch |
| H6 | Recognition rather than recall | | – | Not observable on the pages audited |
| H7 | Flexibility and efficiency | | | |
| H8 | Aesthetic and minimalist design | | | |
| H9 | Error recovery | | | |
| H10 | Help and documentation | | | |

**Brand lenses, scored 1–5** (5 = best in set, worth copying):

| Code | Lens |
|---|---|
| a | Information architecture and navigation model (by product, industry, outcome) |
| b | Explaining a complex product simply (progressive disclosure, diagrams, how-it-works, specs placement) |
| c | Proof style (case studies, numbers, logos, certifications) |
| d | CTA clarity and lead-flow friction |
| e | Visual hierarchy, spacing, type, colour, imagery, 3D |
| f | Motion and interaction purpose |
| g | Mobile and performance |
| h | Dashboard UX (maps, alerts, device lists, density, empty states) |

### 1.4 Evidence marks and honesty notes

- **[fetched]** live page read with WebFetch on 28 Nov 2026 (text, links and alt text; not pixels).
- **[measured]** raw homepage HTML downloaded with curl from this cloud machine on 28 Nov 2026 and parsed
  (HTML size, script and image counts, missing alt text, `prefers-reduced-motion` in inline CSS, WhatsApp links).
- **[docs]** the brand's own help centre or support documentation (via search results).
- **[mobbin]** a screen seen on Mobbin. Mobbin has **none** of the audited competitors' dashboards; the Mobbin
  screens are adjacent products (Felt, DoorDash, Vanta, incident.io, Twingate, Okta) used as pattern evidence only.
- **[unverified-visual]** colour, type, motion and 3D cannot be confirmed from text fetches. Where this report
  describes a look, it is inferred from HTML (hex frequency, font names, video/Lottie tags) or from report 07's
  Figma captures, and is marked. **Lenses e and f are therefore the least reliable scores here.**
- Lens h for most brands is scored from documentation and marketing copy, not a logged-in session. Treat it as a
  hypothesis until someone books two demos (see Next steps).
- Timings were taken from a cloud machine that is not in India, so Indian sites' time-to-first-byte includes
  distance. HTML size is the first document only, not total page weight.

---

## 2. Verification flags (what changed or was confirmed since report 07)

| Item | Finding | Mark |
|---|---|---|
| Ather homepage | Now fetchable (report 07 got a 403). Hero is a six-slide carousel; first slide has no headline. | [fetched] |
| Zoho ERP (India) | **Exists** at zoho.com/in/erp: "A new era of ERP software from Zoho", "Start a Free Trial" / "Request a demo", verticals Manufacturing, Distribution, Retail, Non-profits. A direct competitor to AID's business ERP. zoho.com/erp redirects to it for Indian visitors. | [fetched][measured] |
| Verkada | Launched **Verkada Transportation** ("Protect passengers and assets on every route with cloud-managed video security", webinar 8 Dec). Verkada now overlaps fleet video telematics. | [fetched] |
| Particle | Banner: "Particle has been acquired by Digi!" Site still independent. | [fetched] |
| Sensitech | Footer "A Carrier Company", "© 2026 Carrier". | [fetched] |
| Fleetx | Still fleetx.ai; demo links also point at fleetx.io; an ERP link carries `?preview=true`. | [fetched] |
| Samsara hardware overview | `/products/platform/hardware` returns 404; the menu item "Hardware Overview" exists, so the URL differs. | [fetched] |
| Zoho Books India | Mentions GST 25 times and e-invoicing 9 times in the HTML; Zoho ERP and Zoho Inventory pages mention GST 0 times. | [measured] |

---

## 3. Measured homepage signals

| Brand | HTML KB | Stack | Ext. scripts | `<img>` | Images without alt | `<video>` | Lottie | Reduced-motion in inline CSS | WhatsApp link | TTFB s |
|---|---|---|---|---|---|---|---|---|---|---|
| Fleetx | 201 | Next.js | 20 | 54 | 2 | 1 | – | no | no | 1.26 |
| LocoNav | 678 | Webflow | 4 | 231 | **179** | 7 | – | yes | yes | 0.64 |
| iTriangle | 249 | custom | 3 | **279** | 19 | 1 | – | yes | no | 0.81 |
| Intangles | **1,517** | WordPress | 25 | 65 | 1 | 0 | yes | no | yes | 0.40 |
| Tagbox | 38 | PHP | 9 | 31 | **26** | 0 | – | no | no | 0.90 |
| Samsara | 759 | Nuxt | 2 | 43 | 1 | 1 | – | no | yes | 0.16 |
| Motive | 283 | WordPress | 8 | 29 | 1 | **12** | – | no | no | 0.14 |
| Geotab | 438 | custom | **45** | 42 | **34** | 0 | – | yes | no | 0.13 |
| Verkada | 357 | Next.js | 26 | 52 | **51** | 0 | yes | no | no | 0.27 |
| Particle | 509 | Gatsby | 5 | 96 | 32 | 0 | – | yes | no | 0.21 |
| Tulip | 341 | custom | 1 | 44 | 5 | 2 | – | no | no | 0.18 |
| Litmus | 420 | Next.js | 19 | 47 | 0 | 0 | – | no | no | 0.28 |
| Tive | 98 | Webflow | 22 | 44 | 22 | 0 | yes | no | no | 0.17 |
| Zoho | 17 | custom | 7 | 13 | 0 | 0 | – | no | no | 0.20 |
| Ather | 728 | Next.js | **44** | 16 | 4 | 1 | – | no | yes | 0.40 |

What this shows (plain first):
- **Heavy first documents are common.** Five sites ship more than 500 KB of HTML before any image loads;
  Intangles ships 1.5 MB, largely because sections are repeated in the markup. On a mid-range Android phone on
  Indian 4G this is felt as a blank or janky first screen. Zoho (17 KB) and Tive (98 KB) show it is not necessary.
- **Alt text is a reliable proxy for care.** Verkada (51 of 52), LocoNav (179 of 231), Tagbox (26 of 31) and
  Geotab (34 of 42) leave most images without useful alt text. Some will be decorative, but customer logos and
  award badges are not decorative (Fleetx's logos are "Trusted customer 2…9").
- **Reduced motion is rarely designed.** Only four sites declare `prefers-reduced-motion` in inline CSS (it may
  exist in external stylesheets; not checked). None of the five motion-heavy pages describes a reduced state.
- **Motion is mostly video and Lottie, not 3D.** No page loads three.js, Spline or WebGL in its first document,
  and none loads GSAP in it. "3D" in this category is pre-rendered video or images **[unverified-visual]**.
- **Colour fingerprints** (most frequent hex in HTML, a rough proxy **[unverified-visual]**): Samsara is built on
  one amber (#feae0f, 146 uses) on warm stone (#1c1917, #f5f4f1); Geotab on two blues (#25477b, #0078d3); Fleetx on
  blue + violet (#155dfc, #9810fa) on near-black; iTriangle on teal (#2292a4); LocoNav on slate + coral + gold;
  Particle on cyan (#00d2e6) on navy. Samsara is the only one with a single, owned accent.
- **Fonts found:** Intangles (Lateral Standard, IBM Plex), LocoNav (Proxima Nova), Motive (Maison Neue), Particle
  (Graphik), Geotab (Roboto), iTriangle (Poppins, Inter). Two of these are on AID's "avoid" list (Poppins, Roboto,
  Inter), which supports that choice: they read as category default.

---

## 4. Brand profiles

Each profile: URLs · heuristic findings (worst severity per heuristic in the matrix, section 5) · lens scores ·
strengths · failures · one "steal this nuance".

### 4.1 Fleetx (India, direct) · fleetx.ai

URLs [fetched]: https://www.fleetx.ai/ · https://www.fleetx.ai/fuel-management-system · https://www.fleetx.ai/demo
(no industry pages are linked from the homepage).

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 3 | 2 | 3 | 3 | 3 | 3 | 3 | – |

Key heuristic findings:
- **H4 (3)** Two domains in use (fleetx.ai and fleetx.io/demo); FlixBus case study says "290+ buses" while its URL
  says "200-buses"; the same "90% Issue Resolution Rate" appears on two different customers; fuel page savings are
  "15-30%" in one FAQ answer, "10-30%" in another and "11%" in the stat band.
- **H5 (2)** The ERP card links to `lp/erp/erp-page?preview=true` (a staging-looking URL).
- **H2 (2)** Hero "The Intelligence Layer For The Physical Operations" plus an "Explore Fleetx MCP" banner: two
  abstractions before a fleet owner sees a truck.
- **H10 (2)** The fuel page has no how-it-works, no sensor specs, no installation section; the sensor is described
  only in the FAQ ("installing fuel level sensors in vehicle tanks that transmit data to a central platform").

Strengths:
- The fuel page hero is the best problem-first headline in the Indian set: "Your Biggest Cost Is Also Your Biggest
  Blind Spot." / "Fleetx catches every drop that shouldn't be lost, before it hits your bottom line."
- Testimonial block titled "Fleets that caught the thieves.": proof framed as a story outcome.
- The demo FAQ sets expectations well: "30 to 45 minutes", "a proposal with pricing based on your fleet size",
  "There is no obligation to purchase, and no sales pressure."
- Five products, each with a verb-first line (from report 07) and a clean primary/secondary CTA pair.

Failures:
- Eight-field demo form on one screen (name, email, phone, country, city, company, fleet size, product), no
  response-time promise, no phone or WhatsApp alternative.
- Five identical "Explore →" links; nine logos with generic alt text.
- Animated counters capture as masked digits **[fetched]**: if JavaScript fails, proof disappears.

**Steal this nuance:** the problem-first product hero that names the *cost* ("Your biggest cost is also your
biggest blind spot") followed by a section of *alert types* ("Immediate Detection for Every Fuel Irregularity",
8 cards). Showing the alerts a buyer will receive is a concrete way to explain an invisible product.

### 4.2 LocoNav (India, direct) · loconav.com

URLs [fetched]: https://loconav.com/ · https://loconav.com/fuel-monitoring-system · industry pages
`/industries/transportation` etc. (linked) · `/contact-us`.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 4 | 2 | 2 | 2 | 2 | 2 | 2 | – |

Key heuristic findings:
- **H4 (3)** "See All Industries" goes to Emergency Services; "Training Videos" goes to In the Press;
  "Consumer Goods" tile goes to Transportation; "Mining" to Construction.
- **H5 (3)** Seven industry tiles use `javascript:void(0)` (dead ends that look clickable).
- **H1 (2)** "Sorry, your browser doesn't support videos." appears repeatedly in the page text: video fallbacks
  exposed instead of a poster image.
- **H8 (2)** "100,000+ Happy Customers Across 25+ Industries" used as the heading of two consecutive sections.

Strengths:
- The best navigation model in the Indian set: Products (with **Supported Hardware** and **APIs for Developers**
  inside it), Solutions by industry (8 named), Resources, Company. Hardware is a first-class menu item.
- Fuel page has a "Fuel Sensors For All Vehicles" section and "Choose the Perfect Sensor for Your Fleet"
  comparison: the right idea (sensor picker by vehicle type).
- Separate emails for business, support and press.

Failures:
- Technical terms ("IP-69K", "capacitance-based") are not explained where they first appear; the only mechanism
  explanation is in the FAQ: "After detecting the fuel level, the sensor turns the observed data into electronic signals."
- 179 of 231 homepage images lack alt text **[measured]**; testimonials repeated in markup.
- "Join the World's Fastest Growing Fleet-Tech Company" superlative.

**Steal this nuance:** "Supported Hardware" and "APIs for Developers" *inside* the Products menu, so an engineer or
integrator finds them in one click without the buyer's view being cluttered.

### 4.3 iTriangle (India, direct; incumbent) · itriangle.net

URLs [fetched]: https://www.itriangle.net/ · https://www.itriangle.net/products/basic · `/contact-us` · `/support/hub`.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 2 | 1 | 3 | 1 | 1 | 1 | 2 | – |

Key heuristic findings:
- **H4 (3)** Six "GET STARTED" buttons with identical labels lead to six different destinations, one of them
  `/coming-soon`. Device names use three formats ("TS101BASIC 4G", "TS101 BASIC EV CAN", "BHARAT101 - WITH IRNSS").
- **H5 (3)** "Download certificate" links to `#`; the enquiry form has a Subject dropdown but no product field,
  so an enquiry cannot be tied to the device the buyer was looking at.
- **H6 (3)** Product cards offer only "Compare"; specs live in bullets that differ by card (IP65 on one, IP67 on
  another, battery backup on a third); no filters or spec table.
- **H8 (3)** 21 homepage sections, each rendered twice in the source; 90+ client logos, many repeated.
- **H2 (3)** Hero "The Largest Global Transportation Telematics Company From India": a superlative, in uppercase.

Strengths:
- **Support Hub**: device configuration tool, ticketing, wiki, Config 360, device management server, OEM tool,
  debugging tool. No other site in the set gives installers and OEMs this much.
- "AIS 140 Certified" badge on the Bharat101 card; a connectivity tag ("4G"/"2G") above each name, which scans well.
- Strong logo proof (Uber, Volvo, Tata Motors, Royal Enfield, Indian Air Force) and testimonials with numbers
  ("more than 7000 cabs" across "8 cities").

Failures: no demo or self-serve path, only "CONTACT US" and named sales people with phone numbers; no industry
pages; uppercase everywhere; Poppins + Inter.

**Steal this nuance:** a **compliance badge on the product card itself** ("AIS 140 Certified") plus a connectivity
tag above the name. For Indian fleet buyers, compliance status is a filter, not a footnote. Do it on every card,
consistently (iTriangle does it on one).

### 4.4 Intangles (India, direct) · intangles.ai

URLs [fetched]: https://www.intangles.ai/ · https://www.intangles.ai/predictive-health-monitoring/ ·
`/trucking/` (linked) · `/book-a-demo/`.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 3 | 3 | 3 | 2 | 2 | 2 | **1** | – |

Key heuristic findings:
- **H4 (3)** Hero says breakdowns are predicted "days before they happen"; a news item says "about a month in
  advance"; the product FAQ says "weeks before a code would trigger". Three time frames for one claim.
- **H8 (3)** On the product page the feature grid appears three times and system cards twice; on the homepage the
  Technology and Case Studies sections appear twice. HTML is 1.5 MB **[measured]**.
- **H1 (2)** Product page images (Predictive, DPF, Insight Device) have empty sources: the device is never shown.
- **H2 (2)** Demo form asks the buyer to choose between "InCert, InSight, InGenious, InVision+, Not sure yet":
  product names that appear nowhere else on the page.

Strengths:
- The clearest *mechanism* explainer in the Indian set: three numbered steps ("Intangles' AI detects a vehicle
  issue" → "A predictive alert is generated" → "Vehicle is repaired"), with the key insight that no fault code
  has fired yet.
- Case studies titled by the problem ("Intangles Solves the Mystery Behind Tanker Fire", "Preventing Engine
  Overheating"). System cards named by vehicle part (Engine Coolant Temperature, Battery & Alternator, Air Intake, DPF).
- Honest footnote: "*Results may vary from fleet to fleet"; stats shown as ranges ("2%–10%").
- OEM compatibility list (Ashok Leyland, Tata Motors, Eicher, Mahindra…): answers "will it work on my trucks?".
- "Not sure yet" as a form option: a small, kind piece of error prevention.

**Steal this nuance:** **case studies titled by the fault, not the customer** ("Preventing Engine Overheating").
A plant head searches by the problem they have; AID's "Tell us the problem" positioning should title every story
this way.

### 4.5 Tagbox (India, direct; cold chain) · tagbox.in

URLs [fetched]: https://www.tagbox.in/ · `pharma-casestudy.php` · `contact.php`.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 3 | 2 | 1 | 1 | 1 | 1 | 3 | – |

Key heuristic findings:
- **H1 (3)** "Copyright © Tagbox 2019": the site signals it is not maintained. A buyer reads "is this company alive?".
- **H10 (3)** No primary CTA anywhere on the homepage (only carousel Previous/Next); AssetLens and BoxLens have
  names and images but no description and no link.
- **H2 (2)** Five uppercase rotating headlines, one with a typo ("COMPETETIVE").

Strengths:
- "Problems we solve" as a top-level menu entry (report 07's best Indian example of problem-first IA).
- A three-layer system map: Sensing (Tag360, TagHub, TagLink) → Monitoring → Insight & Foresight.
- Light page (38 KB).

**Steal this nuance:** the **three-layer system map** (sense → monitor → foresee) as a navigable diagram. AID's
logo story (three nodes: sense, connect, decide; see report 15) is the same idea and can own it visually.

### 4.6 Samsara (global, indirect) · samsara.com

URLs [fetched]: https://www.samsara.com/ · `/products/telematics/gps-fleet-tracking` · `/industries/logistics` ·
`/pricing` · help centre [docs]: kb.samsara.com Dashboard Overview, Fleet Overview map.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 4 | 3 | 4 | 4 | 4 | 3 | 4 | 4 |

Key heuristic findings:
- **H4 (2)** Closing CTA "Talk to sales" links to `/pricing`, the same place as "Check our prices"; "Developer
  Portal", "Contact Us", "Support Center" repeat across three menus.
- **H8 (2)** Homepage has 14 sections and repeats the "Fleet intelligence" block; the Products mega-menu holds
  about 30 items in five groups.
- **H10 (1)** Installation explained only in a product-page FAQ ("no additional tools or partners needed",
  "The process takes only a few minutes", "Built-in self-validation to ensure proper installation").

Strengths:
- Three doors: Products (5 families), Solutions by need (Safety & Risk, Security, Compliance, Efficiency,
  Sustainability), Industries (6). Calculators inside the menu (Safety ROI, Fuel Savings).
- **Pricing flow asks one question first**: "How many vehicles or assets do you have?" (1-5, 6-29, 30-499,
  500-4,999, 5,000+) with a progress indicator. Easy first step, qualifies the lead.
- Proof is specific and named: "City of El Paso recovers $1.3M in assets and reduces accidents by 29%",
  "DHL consolidates 7 separate point solutions". Industry page stats each link to the case study.
- A useful utility banner: "Current Flood Conditions: A free map of roads in flood-hit cities." (helpful content
  as brand, not an ad).
- One owned accent colour (amber) on warm neutrals **[measured hex, unverified-visual]**.
- Dashboard [docs]: Fleet Overview map + list "sorted by In Motion status by default", add columns (fuel, Hours of
  Service, device issues), overlays (idling heat maps, weather, construction), colour markers by tag, clustering
  that switches to individual markers when few vehicles are in view.

**Steal this nuance:** **one easy question before any form** (fleet size bands with a progress bar). For AID:
"What are you trying to fix?" with 4–6 plain-language options, then contact details.

### 4.7 Motive (global, indirect) · gomotive.com

URLs [fetched]: https://gomotive.com/ · `/products/driver-safety/` (linked) · `/solutions/trucking-logistics/` ·
`/get-in-touch/`.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 4 | 2 | 3 | 3 | 3 | 3 | 4 | – |

Key heuristic findings:
- **H3 (2)** `/get-in-touch/` opens with a region modal ("Welcome from Motive!" / "Yes, continue" / "No, stay on
  this site") before any form: an interruption at the moment of intent.
- **H4 (2)** Industry page shows two different customers (Reliable Carriers and Intermountain Express) with the
  *identical* quote "We were quoted about $10,000 less per month…".
- **H2 (2)** "AI that makes your operations safer and more efficient." (AI in the first words) and the triplet
  "Safety, Productivity and Profitability".

Strengths:
- Products menu split into categories plus a "Featured" list of the most-searched nouns (AI Dashcam, ELD, GPS Fleet
  Tracking, Reefer Monitoring): recognition over recall for buyers who arrive with a noun.
- Utility bar includes a **sales phone line**; header CTAs "Get started" and "Watch demo" (low and high commitment).
- Industry page has a plain four-pillar strip: "All-in-one, Easy to use, Quick setup, Dedicated support" and the
  most concrete number in the set: "lower our insurance rates by 12% to save more than $25,000 in one year".
- "24/7 support available in five languages".

**Steal this nuance:** the **"Featured" noun list in the products menu**: the 8–10 words buyers actually type
(GPS tracker, fuel sensor, dashcam, temperature logger), shown beside the structured families.

### 4.8 Geotab (global, indirect) · geotab.com

URLs [fetched]: https://www.geotab.com/ · `/vehicle-tracking-device/` · `/industries/construction-fleet/` (linked) ·
`/software-packages/` · `/contact-us/` · [docs] MyGeotab Product Guide, Exceptions.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 3 | 4 | 3 | 3 | 2 | 2 | 3 | **5** |

Key heuristic findings:
- **H4 (2)** One device, three names on one page ("GO device", "Next Gen GO", "GO 10"); anchor "Models" goes nowhere.
- **H5 (2)** An editor-only note says the demo form section is hidden by CSS; "Get a demo" and "Contact sales"
  and "Contact us to learn more" and "Schedule a demo" all compete.
- **H8 (2)** Nine top-level items, about 70 sub-items (Solutions alone has 30 industries).

Strengths:
- **Hardware explained by installation**, with an in-page anchor bar (Features · Models · Installation · Resources ·
  Marketplace · FAQs) and a "View installation sheet" link. Keeps "your vehicle's diagnostic port accessible for
  mechanics during routine maintenance": answers the mechanic's objection.
- "Already have a vehicle tracking device or platform?" section: speaks to the buyer who is switching.
- Support claim as proof: "average call wait-time of 26 seconds or less".
- Dashboard [docs]: **manage by exception**. Rules define thresholds; breaking one creates an Exception; exceptions
  show on the live map as triangles in the rule's colour; dashboards show **preloaded charts with sample data
  until assets are added** (a designed empty state).

**Steal this nuance:** **"rules → exceptions → colour on the map"**. A non-IT manager does not want to watch 200
dots; they want the five that broke a rule they understand. This is "clarity, not noise" made into a data model.

### 4.9 Verkada (global, indirect) · verkada.com

URLs [fetched]: https://www.verkada.com/ · `/security-cameras/` · `/command/` · `/solutions/k-12/` (linked) ·
`/try/` · `/demo/`.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 4 | 3 | 3 | **5** | 4 | 3 | 3 | 3 |

Key heuristic findings:
- **H4 (2)** Camera page repeats sections 1–5 as a second block; Command page repeats "Respond to threats in real time".
- **H6 (2)** Eight camera types (Dome, Mini, Bullet, Fisheye, Multisensor, PTZ, Remote, Thermal) with one line
  each and no comparison or chooser.
- 51 of 52 homepage images lack alt text **[measured]**.

Strengths:
- **Trial as the CTA**: "Our 30-day trial includes one device and full access to the Command management platform";
  "Free shipping both ways"; "you won't be charged for any products that you return". Removes hardware risk.
- Footer links that build trust by being operational: "Platform SLA", "Trust", "Real-Time Support Stats",
  "Find Local Installers", "Product Updates", "Brand Guidelines", "Patents".
- Hardware and software told as one: "Eliminate NVRs and servers…"; "Bridge Command to existing cameras, alarm
  sensors, and door hardware" (works with what you already own).
- Device onboarding [fetched]: add by serial number, QR code or bulk CSV; "See the health and status of every
  device"; offline devices flagged; scales "from five devices at one location or thousands… across hundreds".
- Sourced proof: "#1 in cloud video security" attributed to a named Omdia 2025 report with a detailed note.

**Steal this nuance:** **"Try one device, free, for 30 days; we ship it and take it back."** For AID: a paid or
free pilot kit (one tracker or one AID Fresh logger, a login, two weeks) is the hardware equivalent of a free trial
and is far stronger than "Request a demo".

### 4.10 Particle (global, indirect) · particle.io

URLs [fetched]: https://www.particle.io/ · `/devices/monitor-one/` (linked) · `/use-cases/iot-asset-tracking/`
(linked) · `/pricing/` · `/sales/` · `/demo/`.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 4 | 3 | 2 | 4 | 3 | 2 | 3 | 3 |

Key heuristic findings:
- **H4 (2)** "Configuration" and "Insights" are "NEW" in the menu and "COMING SOON" in the body; Insights is unlinked.
- **H2 (2)** Hero "Application infrastructure for intelligent devices" has no subhead.

Strengths:
- The platform menu *is* the architecture diagram: five layers (Application development · Edge infrastructure ·
  Cloud infrastructure · Network and connectivity · Management and oversight) and devices by form factor
  (single-board computers, SoMs, dev boards, gateways).
- "System status" in the utility bar; "Try the live demo" as a primary CTA; plain section titles
  ("Wireless connectivity that just works", "Hardware abstraction, not hardware ignorance").
- Proof as platform scale: "60 Billion messages delivered per month", "12 Million OTA software updates per month".

**Steal this nuance:** a **"System status" link in the top utility bar**. For a company that sells monitoring,
publicly showing its own uptime is proof by behaviour.

### 4.11 Tulip (global, indirect; frontline operations) · tulip.co

URLs [fetched]: https://tulip.co/ · `/platform/app-editor/` (redirects to `/platform/authoring`) · `/contact-sales/`.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 2 | 2 | **5** | 2 | 3 | 3 | 3 | – |

Key heuristic findings:
- **H2 (2)** Section headings are abstract ("Continuously Transform with a Composable Platform", "AI That Speaks the
  Language of Operations"); the authoring page leads with features "coming early 2027".
- **H10 (2)** The no-code editor is explained with text and one screenshot; no video, steps or template walkthrough.
- **H4 (2)** "See What You Can Build" and "Map my plant" lead to the same library.

Strengths:
- **The best proof format in the set**: each customer has a direction arrow and a metric ("DMG MORI ↓66% Product
  Defects", "Tiffany & Co. ↓80% Training Time", "AstraZeneca ↓29% Changeover Time · 120+ Lines Deployed",
  "Smith + Nephew 0 Non-Conformances"). Short, scannable, specific.
- Industry use cases first (Pharmaceutical, Aerospace & Defence, Industrial Manufacturing, Medical Devices), each
  ending in "Build your Production System".
- Certifications named in plain words: "Tulip is GxP-ready and FedRAMP Moderate equivalent."

**Steal this nuance:** **the arrow-metric proof chip** (↓66% defects, ↑2× production). Pair a named customer with
one direction and one number; link to the story. It reads in a second and resists stat-wall fatigue.

### 4.12 Litmus (global, indirect; industrial edge) · litmus.io

URLs [fetched]: https://litmus.io/ · `/litmus-edge` · `/get-started` · `/litmus-edge-developer-edition` (linked).

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 3 | 3 | 3 | 3 | 3 | 2 | 3 | – |

Key heuristic findings:
- **H2 (2)** "The Modern Industrial Data Platform for AI", "Industrial DataOps", "MCP Server": vocabulary aimed at
  IT/OT architects, not plant heads.
- **H6 (2)** No connector or protocol count ("Native connectors", "Multi-protocol data collection"); customer and
  technology-partner logos mixed in one bar.
- **H10 (2)** "Try Litmus Edge for free" never says what is included or what happens after sign-up.

Strengths:
- Problem section before product: "AI doesn't scale without the right data foundation"; product page says where
  it sits: "at the operational boundary between machines and enterprise systems" (the clearest one-line placement
  of an edge gateway found).
- Deployment proof as speed: "95 sites deployed in 18 weeks"; "Assets discovered and deployed in under 30 minutes".
- A free developer edition as a self-serve path.

**Steal this nuance:** **say where the box sits** in one sentence ("between your machines and your business
systems"). IIoT Bridge's page should open with that sentence and a simple left-to-right diagram.

### 4.13 Tive (global, indirect; cold chain) · tive.com (+ Sensitech)

URLs [fetched]: https://www.tive.com/ · `/products/real-time-trackers` · `/solutions/cold-chain-monitoring` ·
`/platform-features` · `/get-started`. Sensitech: https://www.sensitech.com/.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | **5** | 4 | 4 | **5** | 3 | 3 | **5** | 3 |

Key heuristic findings:
- **H1 (3)** Homepage counters render as "1,1" (Trackers sold) and "0 +" (Real-time alerts delivered) in the
  fetched text: a broken counter reads as "zero alerts".
- **H4 (2)** "Get Started" and "Contact Sales" go to the same URL; "Transmission interval" vs "Communication
  interval" on the spec tables; "Motion" listed four times for one device.
- **H6 (2)** "Which Tive tracker should I use?" sits in the FAQ *below* the spec tables.

Strengths:
- **The clearest menu in the set**: four product parts, each with a one-line job: Tive Tracking ("Track shipment
  location and condition in real-time"), Tive Platform ("Monitor, protect and resolve every shipment in one
  platform"), Tive Intelligence ("Smart alerts and AI that catch risk early"), Tive Monitoring ("Enable early
  intervention with expert monitoring and support"). Hardware, software, intelligence and *people* as four parts.
- Cold-chain page structure is a model: Problem ("Temperature-sensitive freight fails in the gaps you can't see",
  "You find out too late") → three steps "01 Monitor, 02 Catch, 03 Prove" → built for (Food, Pharma) → **device
  selector by temperature profile** (Range · Sensors · Best for) → named stories ("saved a $90K asparagus load",
  "~115 organs recovered and tracked monthly") → FAQ. Certifications named: ISO 9001, SOC 2 Type 2, ISO/IEC 27001,
  GxP/GAMP 5; regulations named: FSMA, 21 CFR Part 11, Annex 11.
- **Two-field lead form** (name, email) for "a short discovery call"; phone number in the header.
- "Check our prices" as a secondary hero CTA; "Return Trackers" and "Track my Tive" in the utility bar (the
  physical life of a device is designed for). 98 KB HTML.
- Sensitech (Carrier) by contrast: hero is a product SKU ("Introducing the TempTale® GEO APX Global"), three
  "Learn more" CTAs on a carousel, but a good "Find a supply chain visibility expert near you" location finder
  and "Device Takeback" in the top nav.

**Steal this nuance:** **"01 Monitor · 02 Catch · 03 Prove"**. The third verb is the one competitors miss: for
cold chain the buyer's real job is proving to an auditor or customer that the load stayed in range. AID Fresh
should end its story with the report, not the alert.

### 4.14 Zoho (India, indirect; business software) · zoho.com

URLs [fetched][measured]: https://www.zoho.com/ · https://www.zoho.com/inventory/ · https://www.zoho.com/in/erp/ ·
https://www.zoho.com/in/books/.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 3 | 3 | 3 | **5** | 3 | 2 | **5** | – |

Key heuristic findings:
- **H5 (2)** Zoho One price renders as "starting at /user/month" (value missing); "50+ applications" vs "60+ products".
- **H2 (2)** ERP hero "A new era of ERP software from Zoho" / "keeps pace with your technological transformation"
  says nothing about what it does; GST is not mentioned on the ERP or Inventory pages (it is on Books: 25 mentions).
- **H4 (2)** ERP module labels drift between nav and page ("People and payroll operations" vs "Payroll and People
  operations").

Strengths:
- **Self-serve everywhere**: "Get Started For Free", "EXPLORE DEMO ACCOUNT" (a pre-filled sandbox), "14-day free
  trial. No credit card required.", pricing tiers on the product page ("Simple pricing. No surprises.").
- Values as proof: "We do not own or sell your data, and we most certainly do not bank on advertising-based
  business models." and "Made in India. Made for the World."
- Localisation that matters: Hindi demo-language option, an 1800 toll-free number, Indian integrations (Razorpay,
  Paytm, Shiprocket, Delhivery).
- 17 KB homepage HTML: the lightest serious site audited.

**Steal this nuance:** the **demo account** ("Explore demo account"): a live, pre-filled product the buyer can
click without talking to anyone. For AID: a public read-only dashboard with a sample fleet or a sample cold room.

### 4.15 Ather Energy (India, indirect; hardware storytelling) · atherenergy.com

URLs [fetched]: https://www.atherenergy.com/ · https://www.atherenergy.com/450 · `/testride/` · `/flexipay`.

| Lens | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Score | 4 | **5** | 3 | 4 | 4 | 4 | 2 | – |

Key heuristic findings:
- **H3 (2)** Homepage hero is a six-slide carousel and the first slide has no headline; slides mix scooters,
  helmets and offers.
- **H8 (1)** 44 external scripts and 728 KB HTML for a page with five sections **[measured]**.

Strengths:
- **Spec as benefit**: "6.4 kW power, 26 Nm instant torque" → "So you can take off in a blink."; "Bumps. Potholes.
  Bad roads." → "breeze through them all." Number first, then what it means for the rider.
- Hero stats are three numbers a buyer cares about (90 km/h, 161 km range, "30 km charged in 10 minutes").
- **Quick Actions** row on the homepage: Test Ride · Compare Models · Check Finance Options · Find a Dealer: the four
  real next steps, not "Learn more".
- Software shown as scripted dialogue ("Set Traction Control to Rain", "Incoming call from Jacob"): a conversation
  explains a voice feature better than a feature list.
- Inline two-model comparison table (price, range, acceleration, top speed, battery warranty), then "Full
  Specifications", "Compare Models", "See detailed prices" one level down.
- Home test ride, EMI shown next to price ("₹ 2 671/m"), "Loved by 4,00,000+ families" (Indian numbering).

**Steal this nuance:** **number → "so you can…" sentence**. Every AID spec that matters to a buyer gets a plain
consequence ("IP67 → survives a monsoon wash-down", "10-year battery → fit it once and forget it").

---

## 5. Cross-brand matrix

### 5.1 Nielsen severities (worst observed, 0–4; – = not observed)

| Brand | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 | Count of 3s |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Fleetx | 2 | 2 | 2 | **3** | 2 | 2 | 1 | 2 | – | 2 | 1 |
| LocoNav | 2 | 1 | 1 | **3** | **3** | 2 | 1 | 2 | – | 2 | 2 |
| iTriangle | 1 | **3** | 1 | **3** | **3** | **3** | 1 | **3** | 2 | 1 | 5 |
| Intangles | 2 | 2 | 1 | **3** | 2 | 2 | 1 | **3** | – | 2 | 2 |
| Tagbox | **3** | 2 | 2 | 2 | – | 2 | 1 | 2 | – | **3** | 2 |
| Samsara | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 2 | – | 1 | 0 |
| Motive | 1 | 2 | 2 | 2 | 1 | 1 | 1 | 1 | – | 1 | 0 |
| Geotab | 1 | 1 | 1 | 2 | 2 | 1 | 1 | 2 | – | 1 | 0 |
| Verkada | 1 | 1 | 1 | 2 | 1 | 2 | 1 | 2 | – | 1 | 0 |
| Particle | 1 | 2 | 1 | 2 | 1 | 1 | 1 | 2 | – | 1 | 0 |
| Tulip | 1 | 2 | 1 | 2 | 1 | 2 | 1 | 2 | – | 2 | 0 |
| Litmus | 1 | 2 | 1 | 1 | 1 | 2 | 1 | 2 | – | 2 | 0 |
| Tive | **3** | 1 | 1 | 2 | 1 | 2 | 1 | 1 | – | 1 | 1 |
| Zoho | 1 | 2 | 1 | 2 | 2 | 1 | 1 | 2 | – | 1 | 0 |
| Ather | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 1 | – | 1 | 0 |

Reading it:
- **H4 (consistency) is the category's weakest heuristic**: every brand scores 2 or worse except Litmus and Ather.
  The usual causes are content, not design: the same number stated three ways, the same CTA label going to two
  places, one product with three names, sections duplicated by the CMS. A design system that ships *content rules*
  (one claims register, one CTA map, one name per product) fixes most of it.
- **Indian sites fail on H5 (error prevention) through dead links**: `javascript:void(0)`, `#` certificate links,
  `/coming-soon` destinations. A link checker in the build would catch all of them.
- **H9 was not observable** on marketing pages without submitting forms (not done, to avoid creating leads).

### 5.2 Brand-lens scores (1–5)

| Brand | a IA | b Explain | c Proof | d CTA/flow | e Visual* | f Motion* | g Mobile/perf | h Dashboard† | Mean |
|---|---|---|---|---|---|---|---|---|---|
| Fleetx | 3 | 2 | 3 | 3 | 3 | 3 | 3 | – | 2.9 |
| LocoNav | 4 | 2 | 2 | 2 | 2 | 2 | 2 | – | 2.3 |
| iTriangle | 2 | 1 | 3 | 1 | 1 | 1 | 2 | – | 1.6 |
| Intangles | 3 | 3 | 3 | 2 | 2 | 2 | 1 | – | 2.3 |
| Tagbox | 3 | 2 | 1 | 1 | 1 | 1 | 3 | – | 1.7 |
| Samsara | 4 | 3 | 4 | 4 | 4 | 3 | 4 | 4 | 3.8 |
| Motive | 4 | 2 | 3 | 3 | 3 | 3 | 4 | – | 3.1 |
| Geotab | 3 | 4 | 3 | 3 | 2 | 2 | 3 | 5 | 3.1 |
| Verkada | 4 | 3 | 3 | 5 | 4 | 3 | 3 | 3 | 3.5 |
| Particle | 4 | 3 | 2 | 4 | 3 | 2 | 3 | 3 | 3.0 |
| Tulip | 2 | 2 | 5 | 2 | 3 | 3 | 3 | – | 2.9 |
| Litmus | 3 | 3 | 3 | 3 | 3 | 2 | 3 | – | 2.9 |
| Tive | 5 | 4 | 4 | 5 | 3 | 3 | 5 | 3 | 4.0 |
| Zoho | 3 | 3 | 3 | 5 | 3 | 2 | 5 | – | 3.4 |
| Ather | 4 | 5 | 3 | 4 | 4 | 4 | 2 | – | 3.7 |

\* e and f are inferred from text, HTML and report 07 captures **[unverified-visual]**.
† h is scored from documentation only; "–" where nothing public was found.

**Best in set per lens:** a Tive · b Ather (consumer) and Geotab (B2B hardware) · c Tulip · d Verkada, Tive, Zoho
· e Samsara · f Ather **[unverified-visual]** · g Tive, Zoho · h Geotab.
**Indian direct competitors average 2.2; the indirect set averages 3.3.** The gap is the opportunity.

### 5.3 Lead-flow comparison (lens d in detail)

| Brand | First action offered | Fields / steps seen | Price signal | Human alternative | Risk reducer |
|---|---|---|---|---|---|
| Tive | Get Started / Check our prices | **2 fields** (name, email) | Prices CTA | Phone in header | "short discovery call" |
| Samsara | Check our prices | **1 question first** (fleet size bands), multi-step | Pricing in nav; no figures | Contact page only | Free hardware with most licences [fetched FAQ] |
| Verkada | Get demo / Try free | Not captured (phone implied) | Footer "Pricing" | Phone (US) | **30-day trial, free shipping both ways, returns not charged** |
| Zoho | Get Started For Free | Self-serve sign-up | **Tiers on page** | 1800 number (ERP) | 14-day trial, no card, demo account |
| Motive | Get started / Watch demo | Region modal first, then 4 steps (hidden variants) | None | **Sales phone in utility bar** | – |
| Geotab | Get pricing / Platform overview | 3-page demo form ("Page 1 of 3") | Subscription plans page | Contact us | 26-second support wait claim |
| Fleetx | Request a demo / Watch product demo | **8 fields, one screen** | Proposal after demo | None visible | "No obligation… no sales pressure" |
| Intangles | Start a conversation / Book a demo | Form with product picker incl. "Not sure yet" | "custom pricing" | Two phones, four emails | – |
| LocoNav | Request a Demo | Not captured | None | Emails by purpose | – |
| iTriangle | CONTACT US | Subject dropdown, no product field | None | Named sales staff + phones | – |
| Tagbox | none | – | None | contact.php | – |

---

## 6. Nuances of information structure

1. **Three doors are table stakes, but the *first* door decides the voice.** Samsara, Motive, Geotab and LocoNav
   all offer product, need and industry. Samsara leads with Products; Tagbox leads with "Problems we solve". For a
   problem-first brand the order should be **Problems → Industries → Products**, with products still reachable in
   one click for buyers who arrive with a noun.
2. **Name the parts of the offer as jobs, not product names.** Tive's four menu parts (Tracking, Platform,
   Intelligence, Monitoring) each carry a one-line job. AID's equivalent is *device · platform · people*: "the box
   we fit", "the screen you watch", "the team that helps when it matters". Product names sit inside.
3. **Put engineers' links inside the buyer's menu, not beside it.** LocoNav's "Supported Hardware" and "APIs for
   Developers" inside Products; Particle's developer menu; iTriangle's Support Hub. The buyer's top level stays short.
4. **A "Featured" noun list catches searchers.** Motive's products menu shows the 10 nouns people search for. It
   is recognition over recall for buyers who know the word "fuel sensor" but not the family name.
5. **Utility bar = the physical life of the device.** Tive: "Return Trackers", "Track my Tive". Sensitech:
   "Device Takeback". Particle: "System status". Verkada: "Find Local Installers", "Real-Time Support Stats".
   Hardware companies need doors for after the sale: login, support ticket, device return, status.
6. **One page skeleton per product type.** The best product pages share an order: problem → how it works (steps)
   → what you get (device + screen) → which one (selector) → proof (named story) → FAQ → next step. Tive's cold-chain
   page is closest. Most Indian pages skip "how it works" and "which one".
7. **Anchor bars on long hardware pages.** Geotab: Features · Models · Installation · Resources · Marketplace ·
   FAQs. On a long page this is the table of contents a procurement reader needs. It must not break (Geotab's
   "Models" anchor goes nowhere).
8. **Calculators live in the menu, not only in Resources.** Samsara puts "Safety ROI Calculator" and "Fuel Savings
   Calculator" next to the products they justify.
9. **Industry pages are product maps.** Samsara's logistics page maps each industry pain to a product section
   (dash cams → risk, qualifications → fines). Its weakness, a hero promise (fuel) with no section, shows the
   rule: every pain named in the hero needs a section below.
10. **Compliance deserves its own entry in India.** AIS-140, IRNSS/NavIC, VLTD and GST e-invoicing are buying
    filters. iTriangle puts AIS-140 on a card; Watsoo (report 07) gives compliance a menu item; Zoho Books names
    GST 25 times. A "Compliance" door (by regulation) is cheap and rare.

---

## 7. How unique elements are presented simply

| Technique | Best example | How it works | AID application |
|---|---|---|---|
| **Install sentence** | Geotab GO: "plugs into a vehicle's OBD II port"; keeps "your vehicle's diagnostic port accessible for mechanics" | One verb, one place, one objection answered | "Clips onto the OBD port in two minutes. Your mechanic can still use the port." |
| **Where it sits** | Litmus: "sits at the operational boundary between machines and enterprise systems" | Locates an abstract box between two things the buyer knows | IIoT Bridge: "Sits between your machines and your ERP. Reads Modbus so you don't have to." |
| **Numbered mechanism** | Intangles: detect → alert → repair; Tive: 01 Monitor · 02 Catch · 03 Prove | Three verbs, each with one sentence | Every product page: Sense · Tell · Prove (or the logo's sense · connect · decide) |
| **Alert cards** | Fleetx fuel: "Immediate Detection for Every Fuel Irregularity" (8 alert types) | Shows the *output* of an invisible product | Show the 6 alerts AID Fresh will send, in the words of the SMS/WhatsApp message |
| **Selector by need** | Tive: "The Right Device for Your Temperature Profile" (Range · Sensors · Best for) | Same three fields per device; "Best for" in plain words | AID Fresh, tracker range: "Best for: a reefer truck / a cold room / a pharmacy fridge" |
| **Spec → consequence** | Ather: "26 Nm instant torque. So you can take off in a blink." | Number, then why it matters | "IP67. Survives a monsoon and a pressure wash." |
| **Dialogue as demo** | Ather voice: "Set Traction Control to Rain" | Shows software as a conversation | Show an alert as the WhatsApp message a manager receives, then the reply |
| **Layer menu** | Particle: five platform layers as the menu | The menu is the architecture diagram | One "How AID fits together" diagram reused in menu, page and datasheet |
| **Arrow-metric chip** | Tulip: "↓66% Product Defects" | Direction + number + named customer | "↓18% diesel loss · Sharma Logistics, 42 trucks" (sample) |
| **Sample-data empty state** | Geotab: preloaded charts with sample data until assets are added | The empty product teaches itself | New AID dashboards open with a labelled sample fleet |
| **Demo account** | Zoho: "Explore demo account" | A live product without a salesperson | Public read-only AID demo fleet and demo cold room |
| **Works with what you have** | Verkada: "Bridge Command to existing cameras"; Geotab: "Already have a vehicle tracking device?" | Removes switching fear | "Already have trackers? We can read most of them." (only if true; see PRODUCT-FACTS) |

---

## 8. Creative aspects worth learning

- **Helpful content as brand** (Samsara's free flood-conditions road map in the top banner). An Indian version:
  a monsoon cold-chain checklist or a "diesel theft patterns by month" note. Useful first, branded second.
- **Single owned accent on warm neutrals** (Samsara amber on stone) **[unverified-visual]**. Distinct from the
  blue/teal/violet the Indian set uses (Fleetx, iTriangle, Geotab, Particle).
- **Proof as direction arrows** (Tulip): typographic, not pictorial, so it works in print, slides and UI.
- **Hardware life-cycle doors** (Tive "Return Trackers", Sensitech "Device Takeback"): a sustainability and
  ownership story told through navigation, not an ESG page.
- **Operational openness in the footer** (Verkada: "Real-Time Support Stats", "Platform SLA", "Patents",
  "Brand Guidelines"). Shows confidence without adjectives.
- **Hinglish and Indian number formats** used naturally (Ather "4,00,000+ families", EMI per month next to price).
- **Conversational software demo** (Ather voice dialogue). Motion that shows a *sequence* (message arrives →
  action) earns its place; motion that decorates (Fleetx's animated hero truck) does not.
- **Motion budget lesson**: Motive uses 12 `<video>` elements on its homepage; LocoNav uses 7 and exposes the
  fallback text. If video is used, it needs posters, captions and a still for reduced motion (report 15 covers the
  build side).

---

## 9. Category clichés (updated with this audit's evidence)

| Cliché | Seen at | Why it fails the AID buyer |
|---|---|---|
| "AI" / "Intelligence" / "for AI" in the first line | Motive, Fleetx, Litmus, Tulip, Intangles | Says nothing a plant head can picture; every rival says it |
| "One platform" / "all-in-one" | Geotab, Motive, Fleetx, Tive, Zoho One | True of everyone, so it differentiates no one |
| Stat walls without sources | Fleetx, LocoNav, Intangles, Zoho, Sensitech | Unsourced, and two sites render them broken ("0 +") |
| Animated counters | Fleetx, Tive | Show zero when JS is slow or fails; motion with no meaning |
| Identical "Learn more" / "Explore →" / "GET STARTED" links | Fleetx, iTriangle, Sensitech, Samsara | Fails accessibility (link purpose) and gives no scent |
| Hero carousels | Tagbox, Sensitech, Ather, iTriangle | Hides 4 of 5 messages; the first slide often has no headline |
| Certification claimed, not shown | Fleetx ("ISO-Certified Platform"), Verkada ("validated by third-party certifications") | Procurement needs the standard, scope and certificate |
| Duplicated sections from the CMS | Intangles, Samsara, Verkada, iTriangle, LocoNav, Tive | Longer pages, heavier HTML, lower trust |
| Logo walls with generic alt text | Fleetx ("Trusted customer 2"), Verkada, Tive | Proof invisible to screen readers and search |
| Superlatives | iTriangle "Largest Global…", LocoNav "World's Fastest Growing" | Unprovable; reads as insecure |
| Hardware hidden behind "Request a demo" | Fleetx fuel, LocoNav fuel, Intangles | The buyer cannot see what will be bolted to their truck |
| Demo as the only door | Tulip, Fleetx, Intangles, iTriangle | No path for the buyer who wants to understand first |
| Dark dashboard hero / HUD | Report 07 (Tractian, Samsara map UI) **[unverified-visual]** | Owner rejected "navy + orange glow + device on a sweep + bento" |

---

## 10. Whitespace and opportunities for AID IoT

1. **Be the correct one.** No Indian competitor passes H4. A site where every number, name and link agrees,
   with a claims register behind it (report 06 already proposes one), is a visible difference.
2. **Show the hardware, and how it is fitted.** No Indian rival shows the device with an install sentence, a
   selector and a spec table. AID builds its own hardware; this is believable proof nobody else can copy quickly.
3. **"Tell us the problem" as a designed flow, not a form.** One question first (Samsara pattern), plain problem
   options ("Diesel is going missing", "Stock spoils in transit", "Machines stop without warning", "I don't know
   where my vehicles are", "Something else"), then two or three fields (Tive pattern), then a promised reply time
   and a WhatsApp option. No one in India offers this.
4. **A pilot kit as the trial.** Verkada proves hardware trials work. A two-week pilot (one device, one login, a
   named engineer) turns "customisable" from a claim into an experience.
5. **Prove, don't just alert.** For AID Fresh: lead with the compliance report (Tive's "Prove"); for fleet: the
   monthly diesel reconciliation. Outcomes a manager can forward to their boss.
6. **India-native details as trust**: ₹ prices or ranges, GST-ready invoices, AIS-140/NavIC status on every card,
   Indian number format, Hindi option for the demo, WhatsApp. Zoho does some; no IoT rival does all.
7. **Public sample dashboard.** Zoho's demo account plus Geotab's sample-data empty state: a read-only AID demo
   fleet and demo cold room, linked from every product page.
8. **Calm, fast pages.** The Indian set averages ~540 KB of first HTML; Tive and Zoho show a premium site can be
   under 100 KB. "Fast on a mid-range Android on 4G" is a brand promise in itself.
9. **Exception-first dashboards.** "Clarity, not noise" (report 07) made concrete: open on what broke a rule, in
   plain words, with the next action; the full map one click away.
10. **Stories titled by the problem.** Intangles does it for vehicles; nobody does it for cold chain or factories.

---

## 11. Dashboard UX (lens h) in more detail

Evidence is from documentation [docs], marketing [fetched] and adjacent products on Mobbin [mobbin]. **No
competitor dashboard was seen in a logged-in session.**

### 11.1 The shared grammar

| Element | Pattern found | Source |
|---|---|---|
| Landing view | Fleet overview: map + left list; left nav for everything else | Samsara KB [docs] |
| List | Sorted by "In Motion" by default; re-sortable; user-added columns (fuel level, hours of service, device issues) | Samsara KB [docs] |
| Map density | Clusters at fleet scale, individual markers when few are in view; overlays (idling heat map, weather, construction) | Samsara KB [docs] |
| Colour | Markers coloured by tag (Samsara); exceptions coloured by rule (Geotab) | [docs] |
| Alerts | Rules → exceptions; filter by group, rule, date, dismissed; comment or attach a document to an exception | Geotab support [docs] |
| Alert types (cold chain) | Delays, condition, route deviation, location-based (inbound, long-stopped), **device connectivity and battery** | Tive [fetched] |
| Device health | "See the health and status of every device"; offline flagged immediately | Verkada Command [fetched] |
| Onboarding | Add by serial number, QR code, bulk CSV | Verkada Command [fetched] |
| Empty state | Preloaded charts with sample data until assets are added | Geotab [docs] |
| Mobile | Safety Inbox: review, mark read, archive alerts; push notifications | Samsara Fleet App [docs] |

### 11.2 Adjacent patterns worth borrowing (Mobbin, not IoT products)

- **Felt** (web map): a left panel with **Legend | List** tabs and a selected-item card on the map showing ID,
  zone, street, status chip ("INACTIVE") and coordinates. The legend explains colour before the user has to ask.
  https://mobbin.com/screens/58a17ddb-ae85-48cf-96d8-aa8c632517d7
- **DoorDash** (order tracking): map plus a side panel with a **step tracker** (four icons), "Updated time 8:18 –
  8:32 AM" and contact buttons. The right model for a single shipment or trip view.
  https://mobbin.com/screens/7dd1a9a3-3e80-4ee0-8c05-a56fb85bd5d0
- **Vanta** (device list): table with status icons per check and a **"Last check" relative time** column
  ("5 days", "38 minutes"), filters by status and owner, "Send bulk reminder" and "Export". The right model for an
  AID device list (last seen, battery, signal, firmware).
  https://mobbin.com/screens/3a576fae-5de1-4241-97bd-420225181c90
- **incident.io** (alerts): table of alert, created, status ("Firing"), source, priority ("Urgent"), team, with a
  saved filter "past 30 days". Model for an AID alerts inbox.
  https://mobbin.com/screens/17cf085a-f013-4461-832f-b1c914b0d153
- **Twingate** (overview): counts with state in one line ("2 Resources · 2 Online • 0 Disconnected") and "All
  Systems Operational" in the footer. Model for a fleet or plant summary strip.
  https://mobbin.com/screens/32b62405-88c7-451d-9cab-637b12682553
- **Okta** (overview): "Updated at Jun 12, 2025, 7:00:00 PM" next to the overview title (system status, H1).
  https://mobbin.com/screens/72c7a956-c9ec-45ef-872e-c3ec74d672df

### 11.3 Gaps in the category dashboards (as documented)

- Alerts are configured as engineering rules (thresholds, groups); none of the docs show **plain-language
  alerts with a suggested next action**.
- Device health (battery, signal, last seen) is a separate concern from operational alerts in most products;
  for small Indian fleets the two get confused ("the tracker is offline" vs "the truck is stopped").
- No evidence of designed **night/low-light modes** or **Hindi** in the fleet dashboards audited [unverified].

---

## 12. Rules for an LLM agent (34 rules)

Format: **Rule** · Why · Do · Don't · Source. Apply to AID IoT web pages, product UI and collateral.

### Structure and navigation

**R1. Order the top-level doors Problems → Industries → Products.**
Why: AID's first reader knows their problem, not our product names. · Do: "Problems we solve" first; products one
click away. · Don't: lead with a product mega-menu. · Source: Tagbox, Samsara (§4.5, §4.6).

**R2. Describe every product family by its job in one line under its name.**
Why: names mean nothing on first visit. · Do: "AID Fresh: keeps cold stock in range and proves it." · Don't: a
bare list of product names or model numbers. · Source: Tive menu (§4.13).

**R3. Describe the offer as device · platform · people.**
Why: AID sells hardware, software and a team; buyers need to see all three. · Do: show the box, the screen and
the named support in every product page. · Don't: present software alone with hardware hidden. · Source: Tive
(Tracking, Platform, Intelligence, Monitoring).

**R4. Put engineer and installer links inside the relevant menu, not at the top level.**
Why: keeps the buyer's view short while giving engineers one-click access. · Do: "Supported hardware",
"API docs", "Install guides" inside Products/Support. · Don't: a top-level "Developers" item on a buyer site.
· Source: LocoNav, Particle (§4.2, §4.10).

**R5. Add a "Featured" list of the 8–10 nouns buyers search for.**
Why: recognition over recall (H6). · Do: GPS tracker, fuel sensor, temperature logger, OBD device, gateway. ·
Don't: only family names the buyer has never heard. · Source: Motive (§4.7).

**R6. Give compliance its own door.**
Why: AIS-140, NavIC/IRNSS, GST e-invoicing are buying filters in India. · Do: a Compliance page by regulation,
and the status chip on every product card. · Don't: mention certification only in a testimonial. · Source:
iTriangle, Zoho Books (§4.3, §4.14).

**R7. Design the after-sale doors in the utility bar.**
Why: hardware has a life after purchase. · Do: Login · Support ticket · Device status · Return/repair. · Don't:
force existing customers through the marketing menu. · Source: Tive, Sensitech, Particle (§6.5).

**R8. Use one product-page skeleton for every product.**
Why: consistency (H4) and agent-buildable pages. · Do: Problem → How it works (3 steps) → What you get → Which one
→ Proof → FAQ → Next step. · Don't: invent a new order per product. · Source: Tive cold chain (§4.13).

**R9. Every pain named in a hero must have a section below it.**
Why: broken promises lose trust. · Do: check hero claims against section headings. · Don't: promise "fuel" in the
hero with no fuel section. · Source: Samsara logistics page (§4.6).

### Explaining the product

**R10. Show the device in the first screen of a hardware page, with an install sentence.**
Why: a buyer will not book a call to learn what gets bolted to their truck. · Do: photo or render + "Clips onto
the OBD port in two minutes." · Don't: an animated decorative truck instead of the product. · Source: Geotab
(good), Fleetx fuel (bad) (§4.8, §4.1).

**R11. Explain the mechanism in three numbered verbs.**
Why: three steps are easy to remember and to draw. · Do: "1 Sense · 2 Tell · 3 Prove" with one sentence each. ·
Don't: paragraphs about "physics-based AI" or "digital twins". · Source: Intangles, Tive (§7).

**R12. Say where a box sits in one sentence.**
Why: gateways are abstract. · Do: "Sits between your machines and your ERP." with a left-to-right diagram. ·
Don't: open with protocol lists. · Source: Litmus (§4.12).

**R13. Turn every buyer-relevant spec into a consequence.**
Why: numbers without meaning are noise to non-IT readers. · Do: "IP67: survives a monsoon wash-down." · Don't: a
spec table with no plain line above it. · Source: Ather (§4.15).

**R14. Put specs one level down, in a consistent table.**
Why: procurement needs comparable data; buyers don't. · Do: same fields in the same order for every device;
datasheet link. · Don't: specs scattered across bullets that differ per card. · Source: Tive (good), iTriangle (bad).

**R15. Offer a "which one?" selector before the spec tables.**
Why: choosing is the buyer's real task. · Do: Range · Sensors · Best for (plain words). · Don't: hide "Which
should I use?" in the FAQ. · Source: Tive (§4.13).

**R16. Show the output: the alert or report the customer will receive.**
Why: IoT is invisible; its messages are not. · Do: show the WhatsApp/SMS alert text and the monthly report. ·
Don't: describe "smart notifications" in the abstract. · Source: Fleetx alert cards, Ather dialogue (§7).

**R17. Explain technical terms where they first appear.**
Why: H2, match with the real world. · Do: "Capacitive sensor (measures fuel level without moving parts)". · Don't:
"capacitance-based" unexplained, with the gloss in a FAQ. · Source: LocoNav (§4.2).

### Proof

**R18. Every number gets a source, a baseline and a time frame, kept in one claims register.**
Why: unsourced and contradictory numbers are the category's main trust leak. · Do (illustrative): "↓18% diesel loss in 6 months,
42 trucks, Sharma Logistics (2026)". · Don't: state the same claim three ways ("days", "weeks", "a month"). ·
Source: Intangles, Fleetx (§4.4, §4.1).

**R19. Use the arrow-metric chip for proof.**
Why: scannable, typographic, works in every medium. · Do: direction + number + named customer + link. · Don't: a
wall of six unsourced counters. · Source: Tulip (§4.11).

**R20. Never animate proof numbers from zero.**
Why: counters show "0 +" when JS is slow, and fail reduced motion. · Do: render the final number in HTML. ·
Don't: count-up animations on stats. · Source: Tive, Fleetx (§4.13, §4.1).

**R21. Name the standard, the scope and link the certificate.**
Why: procurement checks. · Do: "ISO 27001:2022, cloud platform, certificate (PDF)". · Don't: "ISO-certified
platform". · Source: Tive (good), Fleetx (bad).

**R22. Title stories by the problem solved.**
Why: buyers search by pain. · Do: "Stopping diesel theft in a 40-truck fleet". · Don't: "Customer story:
ABC Ltd". · Source: Intangles (§4.4).

**R23. Give every customer logo a real alt text and, where possible, a link to its story.**
Why: accessibility and proof. · Do: alt="Tata Motors". · Don't: alt="Trusted customer 2". · Source: Fleetx (§4.1).

### CTAs and lead flow

**R24. Start "Tell us the problem" with one question, not a form.**
Why: a single easy choice lowers friction and qualifies the lead. · Do: 4–6 plain problem options + "Something
else", progress shown. · Don't: eight fields on one screen. · Source: Samsara pricing, Fleetx demo (§5.3).

**R25. Ask for at most three contact fields, and promise a reply time.**
Why: Tive converts with two fields; uncertainty after submit costs trust. · Do: name, phone or email, company; "An
engineer replies within one working day." · Don't: ask country, city and product before any value. · Source: Tive.

**R26. Always offer a human alternative beside the form, including WhatsApp.**
Why: Indian buyers expect it; some will never fill a form. · Do: phone and WhatsApp in the header and beside every
form. · Don't: form-only contact. · Source: Motive phone, Trak N Tell (07), Fleetx gap.

**R27. Give each CTA label exactly one destination, and each destination one label.**
Why: H4. · Do: "Tell us the problem" always opens the problem flow; "See prices" always opens pricing. · Don't:
"Talk to sales" linking to pricing. · Source: Samsara, Tive, iTriangle (§5.1).

**R28. Offer a low-commitment path beside the main CTA.**
Why: some buyers want to understand first. · Do: "See a sample dashboard" or "Download the datasheet". · Don't:
demo as the only door. · Source: Zoho demo account, Verkada trial, Motive "Watch demo".

**R29. Write link text that says where it goes.**
Why: WCAG 2.4.4 link purpose and scent. · Do: "See AID Fresh sensors". · Don't: "Learn more", "Explore →",
"GET STARTED" repeated. · Source: Fleetx, iTriangle, Sensitech.

**R30. Never interrupt a contact page with a modal.**
Why: the moment of intent is the worst time to ask about region or cookies. · Do: detect locale silently; offer a
switch link. · Don't: "Welcome from…" modal before the form. · Source: Motive (§4.7).

### Visual, motion, performance

**R31. No hero carousels.**
Why: hidden messages, no headline on slide one, motion without purpose. · Do: one message, one image, one CTA
pair. · Don't: rotating five claims. · Source: Tagbox, Ather, Sensitech (§9).

**R32. Keep the first HTML document under 150 KB and never duplicate sections in markup.**
Why: Indian 4G, mid-range Android; duplicated CMS blocks are the category's main weight problem. · Do: one
component per section; lazy-load below the fold. · Don't: render mobile and desktop copies of the same block. ·
Source: Intangles 1.5 MB vs Tive 98 KB, Zoho 17 KB (§3).

**R33. Every motion must explain a sequence, and has a designed still state.**
Why: owner wants motion-led storytelling; buyers need meaning; WCAG 2.2 needs reduced motion. · Do: animate the
path sensor → alert → action; provide the final frame as the reduced-motion state. · Don't: decorative trucks,
glow sweeps, counters. · Source: Ather dialogue (good), Fleetx hero (bad); report 15.

**R34. Dashboards open on exceptions, in plain words, with the next action.**
Why: "clarity, not noise". · Do: "3 vehicles idled over 30 min today · Call driver" above the map; full map one
click away; sample data when empty; "last seen" on every device. · Don't: a map of 200 identical dots as the
landing view. · Source: Geotab exceptions, Samsara list sort, Vanta last check (§11).

---

## 13. Limits of this audit

- Pixels were not captured in this round. Visual and motion scores lean on HTML signals and report 07's Figma
  references. Confirm against live captures before using them to choose a direction.
- Forms were not submitted, so post-submit behaviour (H9 error recovery, thank-you pages, reply speed) is unknown.
- Dashboards were not used; lens h is documentation-based.
- Severity ratings are one evaluator's judgement. Nielsen recommends 3–5 evaluators; treat these as a first pass.
- Competitor claims (customers, savings, uptime) are their own statements and are quoted, not endorsed.

---

## Next steps (and why each is next)

1. **Turn rules R1–R34 into a "web and product UX" section of the brand library** (`packages/brand-library`,
   as LLM-readable rules with do/don't), using Opus for the final wording. Why next: the rules are the reusable
   output; until they live in the library, agents building pages cannot follow them.
2. **Design the "Tell us the problem" flow end to end** (problem options, three fields, reply promise, WhatsApp,
   thank-you state) in light and dark, as a real screen. Why next: it is AID's primary CTA and the clearest gap in
   the Indian set; it also tests the voice on a real interaction.
3. **Draft the product-page skeleton (R8) for AID Fresh and one tracker**, including the selector (R15) and
   the alert/report output (R16). Why next: hardware explanation is the largest whitespace, and these two products
   cover both the "move" and "keep" rooms from report 07.
4. **Capture pixels for the five benchmark pages** (Tive cold chain, Samsara GPS tracking + pricing step, Geotab GO,
   Verkada trial, Ather 450) and two Indian pages (Fleetx fuel, LocoNav fuel) into the Figma reference board. Why
   next: visual and motion scores here are inferred; a direction decision needs pixels.
5. **Book two dashboard demos (one fleet, one cold chain) or request trial logins** and score lens h properly.
   Why next: the dashboard rules (R34, §11) rest on documentation and adjacent products; product UI work should not
   start on a hypothesis.
6. **Start a claims register** (every number with source, baseline, date) before any page copy is written. Why
   next: R18–R21 depend on it, and it is the cheapest way to beat every Indian competitor on H4.
