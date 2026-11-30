---
name: aid-iot-brand
description: The single source of truth for the AID IoT brand. Use it to PLAN, BUILD or REVIEW anything AID IoT - the brand website (architecture, pages, sections, copy), product UI and dashboards, components, motion, 3D, imagery, illustration, icons - in any stack (default Next.js + shadcn/ui + Tailwind). Use whenever a task mentions AID IoT, its products (GPS tracker, OBD, vehicle systems, AID Fresh cold chain, IIoT Bridge, connected machines, AID ERP) or asks for on-brand IoT work, a page plan, a brand review or a design-system decision.
license: Proprietary. Internal use only.
metadata:
  status: "v0.4 - web page playbook (§24) from the Home page, 2026-11-30"
  library-version: "0.0.1"
  owner: "AID IoT product/design lead (approves every change; owns versioning)"
---
<!-- audit:ignore-file (this file quotes banned words as examples) -->

# AID IoT brand skill

**One file, one source of truth.** Everything an agent or a person needs to plan, build and review AID IoT work is
in this file. Token *values* live in the brand library's `tokens/` (one change propagates everywhere); this file
holds the *rules*, the reasons, and do/don't examples. When this file and an older draft (`../../DESIGN.md`,
`../../VOICE.md`, `../../STRATEGY.md`) disagree, **this file wins**. When this file and the user's current request
disagree, ask once, then follow the user and log the conflict in `LEARNINGS.md`.

Contents
- §0 How to use this skill (modes, order of work, multi-agent recipe)
- §1 Hard rules (block hand-off)
- §2 The brand in one page (who, promise, audience, personality)
- §3 Voice and copy
- §4 Website architecture (sitemap, URLs, navigation, internal links)
- §5 Page templates and section order
- §6 Planning a page (PLAN mode output)
- §7 Colour and gradients
- §8 Typography
- §9 Space, layout, grid, breakpoints, depth, shape
- §10 Logo
- §11 Icons
- §12 Illustration (signal schematics)
- §13 Imagery and AI image generation
- §14 3D product family
- §15 Motion, scroll storytelling and interaction
- §16 Components (shadcn made AID) and the creative-element catalogue
- §17 Product UI and dashboards
- §18 Performance and responsive
- §19 Anti-slop list
- §20 Stack adaptation
- §21 REVIEW mode: rubric, scoring and report format
- §22 Automation (scripts) and the learning loop
- §23 Evidence, open items, changelog

---

## §0 How to use this skill

### 0.1 Modes
| Mode | When | Output |
|---|---|---|
| **PLAN** | "Plan the home page", "what pages do we need", "how should we show X" | A page plan in the §6 format: purpose, reader, story, sections with copy drafts, visual and motion choices per section, components, data and claims needed, risks |
| **BUILD** | "Build the product page", "make this component" | Working code in the target stack (§20) that passes §1, plus a short note of decisions and placeholders |
| **REVIEW** | "Review this page", "is this on brand", a URL, screenshot or diff | The §21 report: hard-rule pass/fail, taste scores with reasons, ranked fixes, and proposed learnings |
| **LEARN** | The owner corrects an output | An entry in `LEARNINGS.md` (§22), and, once approved, the rule merged into this file |

Default when unclear: PLAN first, then BUILD, then REVIEW your own output before hand-off.

### 0.2 Order of work (every task)
1. Read §1 and §2 fully. Read the sections the task touches (a page touches §3–§9, §15, §16, §18, §19 at least).
2. Identify the reader (§2.3) and the page's one job.
3. Check facts: only claims in the claims register or `[LEADERSHIP: …]` placeholders (§1 H5).
4. Plan (§6) before drawing or coding anything bigger than one component.
5. Build with tokens only (§1 H1), mobile first (§18).
6. Run the automated checks (§22) and self-review (§21). Fix every hard-rule failure before hand-off.
   Then run the **finish gate** (§21.4): deslop, impeccable, Apple design. A result is not done until it passes.
7. End the hand-off with "Next steps" and why each is next.

### 0.3 Multi-agent recipe (large pages or a whole site)
Split work this way; the lead agent owns §1 and the final review, and reviews every helper's output before use.
| Agent | Owns | Reads | Model |
|---|---|---|---|
| Lead / architect | Page plan, sitemap, final review | Whole file | Strongest available (Opus) |
| Copy | Headlines, body, CTAs, alt text, error text | §2, §3, §19 copy tells | Opus for final copy, Sonnet for drafts |
| UI build | Components and layout | §7–§9, §11, §16, §18, §20 | Sonnet |
| Motion and 3D | Scroll stories, 3D stage, reduced-motion states | §14, §15, §18 | Sonnet; Opus to choose which story to tell |
| Imagery | Prompts, selection, rejection | §12, §13 | Sonnet |
| Reviewer | Runs §22 scripts and §21 rubric on the result | §1, §19, §21 | Opus |
Helpers never change §1 or token values. Disagreements go to the lead, then to the owner via `LEARNINGS.md`.

---

## §1 Hard rules (any failure blocks hand-off)

These are binary. The automated checks in §22 test most of them; the reviewer checks the rest by eye.

| # | Rule | How it is checked |
|---|---|---|
| H1 | **Tokens only.** No hex, rgb, px font sizes, raw shadows or radii in components or pages. Use `--aid-*` CSS variables or the Tailwind role utilities generated from them. A value this file proposes that is not yet a token goes once into `aid-pending.css` as an `--aid-*` variable, never inline. | `audit.mjs code` greps for raw values |
| H2 | **Contrast WCAG 2.2 AA.** Text 4.5:1 (large ≥24px or ≥18.66px bold: 3:1); UI parts and focus 3:1. Text over imagery or gradients is checked at the lightest *and* darkest point under it. | Library `npm run check`; `audit.mjs page` samples text |
| H3 | **Mobile responsive at every breakpoint.** No horizontal scroll at 320, 360, 390, 768, 1024, 1280, 1440, 1920 px; nothing clipped; tap targets ≥44×44 px with ≥8 px between; body text ≥16 px on mobile; landscape phones (height <500 px) unpin stories. | `audit.mjs page` at all widths |
| H4 | **Voice check passes** (§3.6) and the copy has no §19 copy tells (em dash, banned words, negative parallelism, triads used as filler). | `audit.mjs copy` + reviewer |
| H5 | **No invented claims.** No customer, logo, number, certification, award, partner, price, SLA or quote that is not in the claims register. Missing facts are written `[LEADERSHIP: what is needed]` and shown visibly as placeholders. Never fake "realistic" numbers. | Reviewer; `audit.mjs copy` flags digits next to %, ×, + |
| H6 | **Reduced motion is designed.** Every animation has a `prefers-reduced-motion: reduce` state that shows the final, complete content (no element left at opacity 0); loops over 5 s have a visible pause control. | `audit.mjs page --reduced-motion` |
| H7 | **Performance budget** (§18.1): LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms on a mid-range Android over slow 4G; first-load JS ≤170 KB; no 3D, GSAP or video in the first load. | Lighthouse mobile; `audit.mjs page` reports bytes |
| H8 | **Light mode only** for now. No dark or night designs ship until the owner reopens them. Tokens keep the modes; components must not hard-code light values (they use tokens, so dark can return later). | Reviewer |
| H9 | **Brand isolation.** AID IoT work never borrows the other brand's visuals, products or claims. Leadership allows one small connection on the website (2.2): a single footer line naming the sister brand, set by the website itself, never in this package. Legal line: "© [year] Inordinate Industrial Innovations Private Limited." | Library isolation check; reviewer |
| H10 | **Accessibility basics.** One H1; headings in order; every image has real alt text (decorative = empty alt); link text says where it goes (no bare "Learn more"); forms have visible labels; focus ring is the protected AID ring; everything works by keyboard. | `audit.mjs page`; reviewer |
| H11 | **Logo integrity.** Only the supplied logo files; never redrawn, recoloured, stretched, outlined, shadowed or placed on a busy area without its clear space (§10). | Reviewer |
| H12 | **Licences.** Only MIT/Apache/permissive or bought code and assets; every copied component recorded in the project's `THIRD_PARTY.md` (source, licence, date). Components with no stated licence are ideas only. | Reviewer |
| H13 | **Nothing from the §19 hard-ban list** (glow, aurora, bento, globe, radar sweep, navy + orange glow, default shadcn look, Lucide at 2 px, emoji in UI, count-up stats). | `audit.mjs page` + reviewer |

---

## §2 The brand in one page

### 2.1 What AID IoT is
AID IoT brings IoT into every step of deep-tech industries so they can analyse and maintain their processes better
(leadership 1.1). It designs its own circuits and assembles every product in India (1.5). Lead offers for the next year
(3.4): **IIoT Bridge** (industrial protocol gateway), **embedded engineering** (custom boards, firmware and assembly;
for example an ultrasonic-cleaner controller), and the **Cortex** platform where clients manage and analyse their
devices. Fleet: a vehicle tracker (to be renamed; NavIC only ever as a technology it uses), an OBD device, and a
battery-powered GNSS tracker in development. Scrapped or not AID IoT products: AidFresh, vending, visitor management,
AID ERP (internal tool), fuel management. Families on the site: **Industrial Connectivity, Fleet & Assets, Embedded
engineering**, all on **Cortex**. Industries: logistics, manufacturing, utilities, smart cities (5.8). The full
structure is `../../IA.md`. AID IoT never does work without IoT in it, such as EdTech or trading (1.4); the store,
courses and PCB milling stay off the AID IoT site.

### 2.2 Purpose, promise, positioning
- **Purpose:** we exist to understand a real problem properly, then build the connected system that solves it.
- **Promise:** **Understood first. Built to fit.**
- **Positioning:** the problem-first partner, for operations leaders whose physical problem off-the-shelf IoT does
  not fit. Reason to believe: one team designs every layer (device, firmware, software, cloud). `[LEADERSHIP:
  confirm which layers are in-house]`
- **Primary CTA:** "Tell us the problem". Contact facts: +91 98701 83306, hi@aid-iot.com, Dwarka, Delhi; replies
  within one working day (stated on the current site). Secondary: "See how it works". Low-commitment: "See a sample dashboard",
  "Download the datasheet".

### 2.3 Readers (in order of priority)
1. **Non-IT decision-maker** (plant or operations head, fleet owner, business head). Needs the problem in their
   words, the outcome, what is fitted where, and who helps. Reads first; give them plain language.
2. **Engineer / evaluator.** Needs specs, protocols, integration, security. One click or one expand down, never missing.
3. **Procurement / finance.** Needs scope, price structure, support terms, compliance (GST, AIS-140 where relevant,
   certificates with scope).
Mobile is the main device for reader 1. Many arrive on a mid-range Android over 4G.

### 2.4 Personality: the empathetic solver
| Trait | This | Not that |
|---|---|---|
| Empathetic | Curious, attentive, asks before answering | Presumptuous, salesy, "we know best" |
| Clear | Plain, specific, honest about limits | Vague, jargon-heavy, or dumbed down |
| Inventive | Practical ingenuity shown as a mechanism | Buzzwords, novelty, "AI-powered everything" |
| Adaptable | "If that doesn't fit, we'll adapt it" | "We do it all", shapeless |
Archetype for prompting: the Caregiver-Creator (helps first, then makes). Leadership's words (7.2): eager to learn,
adapts, hardworking, creative and innovative, easy to approach.

### 2.5 What makes AID IoT different on the page (from the competitor audit)
1. **Correct and consistent.** Every number, name, label and link agrees across the site (rare in the Indian
   category). One claims register; one destination per CTA label.
2. **Show the hardware and how it is fitted.** Device in the first screen of a product page with an install sentence.
3. **"Tell us the problem" is a designed flow**, one question first, then three fields, with a promised reply time
   and WhatsApp.
4. **India-native trust details:** ₹, GST-ready invoicing, AIS-140 status where it applies, WhatsApp, Indian sites.
5. **Prove, don't just alert:** show the report or message the customer will get.
6. **Calm and fast:** pages that load on a cheap phone are part of the promise.

---

## §3 Voice and copy

### 3.1 Voice in one line
A capable engineer who listens first, then explains the fix in plain words.

### 3.2 Tone sliders (1–5; owner may tune later)
Formal↔casual **3** · technical↔plain **4** · reserved↔bold **3** · serious↔warm **4** · established↔challenger **3.5**.
By context: website hero and ads plainest and warmest (problem → outcome in under 20 words); datasheets plain
summary then precise specs; errors calm and specific (what happened, why if known, what to do); sales email short
with one ask; social a real problem or a real build moment.

### 3.3 Writing rules
1. British English (colour, organise, programme, licence as noun). Dates "27 October 2026". Times "14:02 IST".
2. Sentences 12–18 words, hard limit 25; vary the rhythm (one longer sentence is fine). Paragraphs 1–3 sentences.
3. **Outcome first**, then how, then specs. First sentence names the reader's problem or outcome, never "we".
4. Plain word first, technical term after or one level down: "It keeps working when the network drops (offline buffering)."
   Define acronyms at first use; avoid them on executive-facing sections.
5. Active voice. More "you" than "we".
6. Headlines in sentence case, specific, no puns. Two-tone headline allowed: problem in ink, answer in secondary
   ink ("Milk spoils between the chiller and the shelf. AID Fresh tells you the minute it starts.").
7. Numbers only from the claims register, always with unit, baseline, time frame and source: "↓18% diesel loss
   in 6 months · 42 trucks · [customer] (2026)". International grouping (1,000,000) on the site; lakh/crore only in
   India-only sales material.
8. Specs become consequences: "IP67: survives a monsoon wash-down." "Clips onto the OBD port in two minutes. Your
   mechanic can still use the port."
9. Say where a box sits: "Sits between your machines and your ERP."
10. Explain mechanisms in three plain verbs when there are three steps (Sense · Tell · Prove), otherwise the real
    number of steps. Never force a triad.
11. Show the output: the exact WhatsApp/SMS alert text, the monthly report, the dashboard line.
12. Honest limits next to the claim, not in a footnote.
13. Product names: title case plus a plain descriptor at first use ("AID Fresh cold-chain monitor").
14. Link and button text says what happens ("See AID Fresh sensors", "Download the datasheet (PDF, 1.2 MB)").
15. No em dashes in brand copy (site, product, collateral, social). Use a full stop, comma, colon or brackets.
16. No emoji, no exclamation marks in UI or site copy.

### 3.4 Vocabulary
| Prefer | Avoid |
|---|---|
| understand, ask, listen, agree, fit, adapt, build, fit (install), alert, log, cut, report | disrupt, revolutionise, transform, unlock, unleash, elevate, empower, supercharge, leverage, harness, streamline, reimagine |
| connected system, device, sensor, gateway, dashboard, reading | ecosystem, smart solution, digital transformation, solutions (as a bare noun) |
| "works when the network drops" | robust, seamless, effortless, frictionless, best-in-class, world-class, cutting-edge, next-gen, state-of-the-art, game-changer |
| your team, your site, your machines | stakeholders, end users (in customer copy) |
| "uses machine learning to [job]" | AI-powered, AI-driven, intelligent (as labels) |
| pilot, trial, first site | journey, landscape, realm, tapestry, delve, testament, pivotal, holistic, synergy |
Openers never used: "In today's fast-paced world", "Imagine a world", "Whether you're…", "Let's dive in".

### 3.5 Microcopy patterns
- Error: "We haven't heard from Gate Sensor 3 since 10:42. It may be offline or out of signal. Data is stored on
  the device and will sync when it reconnects. Check power and signal, or contact support."
- Empty state: one line of what will appear + one action + install-guide link ("Add your first vehicle").
- Confirmation after the contact flow: "We read every message. An engineer will reply within `[LEADERSHIP: real
  reply time]`." plus what happens next in three steps.
- Status words: Moving · Idle · Stopped · Offline; Open · Acknowledged · Resolved. Colour is a second cue.

### 3.6 Voice self-check (all must be yes; H4)
1. Does the first sentence name the reader's problem or outcome?
2. Could a non-IT executive understand the first paragraph unaided?
3. Is every technical term explained first or moved one level down?
4. Every sentence ≤25 words, most ≤18, with some variety?
5. Every customer, number and certification verified or marked `[LEADERSHIP: …]`?
6. Free of §3.4 avoid words and §19 copy tells (em dash, "not X but Y", filler triads, rhetorical Q&A)?
7. Does it say what changes for the reader, not only what the product has?
8. Is each condition or limit stated next to its claim?
9. British English throughout?
10. No mention of the parent company's other brand?
11. Does it end with one clear next step?

---

## §4 Website architecture

The brand website is the single source of truth for what AID IoT says publicly. Pages are built from the §5
templates; an agent may drop sections, never reorder the first three of a template.

### 4.1 Navigation
```
Utility bar:  Log in · Support · Device status · WhatsApp / phone                    (after-sale doors)
Main:   [AID IoT]  Solutions ▾  Industries ▾  Products ▾  Customers  Resources ▾  Company ▾   [Tell us the problem]
```
- **Solutions first** (problem-first brand). Each item is a family written as the problem it solves, with a
  one-line job: "Fleet & Mobility: know where every vehicle is, and why it stopped."
- **Products** opens three columns: Devices (name + one-line job), Software and Platform, and a "Featured" list of
  the 8–10 nouns buyers search for (GPS tracker, fuel sensor, temperature logger, OBD device, gateway…), plus
  "Compare devices".
- Engineer links (supported hardware, API docs, install guides) live inside Products and Resources, not at top level.
- Compliance gets its own door under Resources (by regulation: AIS-140, GST e-invoicing, certifications), and a
  status chip on product cards where it applies.
- Mobile: one full-screen sheet, families first, CTA pinned at the bottom of the sheet, phone and WhatsApp visible.
- At most one featured story card per mega menu. No icon walls.

### 4.2 Sitemap and URLs (lowercase, hyphenated, no trailing slash, one canonical URL)
```
/                                   Home
/solutions                          Families hub
/solutions/<family>                 fleet-mobility · cold-chain · industrial-connectivity · connected-machines · business-software
/products                           Product index (filter: family, hardware/software, industry)
/products/<product>                 Product page (flat: keeps its URL if families change)
/products/<product>/specs           Long spec / web datasheet (optional)
/platform                           Platform (device · network · data · decision)
/platform/<capability>              alerts · integrations · security · apps
/industries · /industries/<industry>  Only where a real case or product fit exists
/customers · /customers/<story>     Stories titled by the problem solved
/resources                          Guides, datasheets, compliance, videos
/resources/compliance               By regulation
/insights/<slug>                    Articles
/support                            Docs, downloads, tickets, returns
/about · /careers · /careers/<role> · /partners · /newsroom/<slug>
/contact                            "Tell us the problem" flow · /contact/thanks
/legal/privacy · /legal/terms · /legal/cookies
Subdomains: docs. (developer and device docs) · status. · app. (product login)
Hindi later at /hi/... with mirrored paths.
```
Family membership shows in breadcrumbs (`Solutions / Cold Chain / AID Fresh`) and `BreadcrumbList` JSON-LD, not in the URL.

### 4.3 Internal linking (no dead ends)
| From | Must link to |
|---|---|
| Product | Its family, the platform, one story, two industries, the datasheet, 2–3 related products |
| Family | All its products, platform, 1–2 stories, 2–3 industries |
| Industry | Relevant families and products, a story |
| Story | Every product and family used, the industry |
| Platform | Every family, hardware overview, docs |
| Article | One family or product inline, contact |
| Every page | Breadcrumbs (not home), footer with all families, products, industries, support, legal line |
Every link into `/contact` passes `?from=<page>&family=<slug>` so the flow pre-selects the problem.

### 4.4 Build order
1 Home · 2 Family · 3 Product (hardware) · 4 Contact flow · 5 Story · 6 Platform · 7 Product (software), Industry ·
8 Resources, Article, About, Careers, legal, 404. Launch set = 1–6 plus legal, 404, thanks.

---

## §5 Page templates and section order

Each template lists default sections. Every section has **one idea per viewport**, at most two CTAs, at most one
expressive visual. A page of 8+ sections uses at least four different layout families (no repeated zig-zag more
than twice in a row).

**Layout grammar: warm, photographic, editorial.** A hero is a full-bleed photograph of a real-feeling Indian site;
the headline sits on a solid raised surface overlapping the photograph's lower edge (never text on a scrim). Offers
are an editorial index (thumbnail, name, one-line job, link) separated by rules, not rows of identical cards. Places
are photographs with a caption (what, where) in an uneven grid: one large beside two small. At most one data card on
a photograph. Product and platform heroes may instead use the copper plate (§7.4) behind the device or real UI.

| Template | Sections in order |
|---|---|
| **Home** | 1 Hero: problem-first two-tone headline, one or two sentences, primary + secondary CTA, real visual (device in place, live reading or the exploded device); optional single live-reading line above the headline · 2 Assurance strip: 3–4 short true risk-reversals (only verified) · 3 Problem framing: one statement, lots of air · 4 How it fits together: scroll chapter device → network → data → decision (the signature story) · 5 Five families: selector with situation sentences (not a card grid of equal tiles) · 6 Proof: one named quote + 2–3 sourced arrow-metric chips, or a placeholder block · 7 Industries: pain-line list · 8 How we work: understand → pilot → scale (only if true) · 9 CTA band: one line, one button, what happens next · Footer |
| **Family** | 1 Outcome hero + key visual · 2 Problems this family solves (in customer words) · 3 How it works (mechanism diagram, three steps) · 4 Products in this family (device + screen + people) · 5 The alert/report you get · 6 Proof · 7 Industries · 8 Integrations · 9 FAQ (buyer questions) · 10 CTA |
| **Product (hardware)** | Sticky sub-nav (Overview · How it works · Specs · Downloads · FAQ) · 1 Hero: name + one-line job + device visible + install sentence + 4–6 key-figure chips · 2 What it does for you (benefits as consequences) · 3 Where it sits (platform diagram, this device highlighted) · 4 Take it apart: exploded view or layer accordion · 5 Which one? selector (Range · Sensors · Best for) when there are variants · 6 The output: alert/report text · 7 Spec table (data face) + downloads column (datasheet, install guide, certificates) · 8 Compliance and certificates (standard, scope, PDF) · 9 Proof · 10 FAQ · 11 CTA; sticky "Talk to an engineer" bar on long pages |
| **Product (software)** | 1 Outcome hero + real screen · 2 Jobs it does · 3 Annotated screen tour (scroll) · 4 Works with (devices, integrations) · 5 Security and data residency · 6 Proof · 7 CTA + "See a sample dashboard" |
| **Platform** | 1 Hero: one platform for every device we make · 2 Layer story (scroll chapters per layer) · 3 Hardware line-up · 4 Integrations and API · 5 Security · 6 For engineers (docs, SDK) · 7 Proof · 8 CTA |
| **Industry** | 1 Pain headline · 2 What goes wrong today vs with AID (status-quo comparison, never named rivals) · 3 Recommended families and products · 4 Installation steps · 5 Story · 6 Compliance for this industry · 7 CTA pre-filled |
| **Story** | 1 Outcome headline ("How a [city] dairy cut spoilage…" only with real data) · 2 Summary card: customer, sector, city, products, result chips with time frame and data basis · 3 Problem · 4 What we built (layer diagram) · 5 Deployment (photos, timeline) · 6 Results · 7 Quote with one bold metric · 8 Related products · 9 CTA "Tell us a similar problem" |
| **Contact flow** | Two columns on desktop. Left: headline "Tell us the problem", three "what you get" lines, one quote, phone + WhatsApp. Right, one question at a time: 1 the problem (chips: "Diesel is going missing", "Stock spoils in transit", "Machines stop without warning", "I don't know where my vehicles are", "Something else" + optional text) · 2 context (industry, scale as ranges, city, timeline; one required) · 3 contact (name, phone +91 default or email, company; preferred channel incl. WhatsApp; plain consent notice) · 4 confirmation with reply promise and next steps. Progress shown; back keeps answers; works without JS as one form; under 90 seconds; separate "Already a customer? Get support" route; never a modal on this page |
| **Article / guide** | Title, summary, reading time · prose 68ch · one inline CTA after ~40% · related · `Article` JSON-LD |
| **About** | Story · what we make · how we work · team · facts (cleared only) · careers teaser · legal parent line |
| **Utility** | 404 with search and families · legal prose · thanks |

Footer: families, products, industries, resources, support (log in, ticket, device returns, status), company,
phone and WhatsApp, legal line. Operational openness is welcome when true (status page, support hours).

---

## §6 Planning a page (PLAN mode output)

Produce this, in this order, before building:
1. **Job of the page** in one sentence, and the reader (§2.3) it serves first.
2. **Story spine**: the 4–8 beats the reader walks through (problem → mechanism → proof → action).
3. **Sections table**: for each section → purpose, headline draft, body draft (≤2 sentences), visual type
   (photo / drawing / 3D / real UI / data / none), motion (none / micro / one story), component(s) from §16,
   section spacing token (§9.2), CTA.
4. **Signature moment**: the one authored interaction on the page and its three states (full, simplified, static).
5. **Facts needed**: every claim with its source or `[LEADERSHIP: …]`.
6. **Assets needed**: images (with prompts per §13), drawings (§12), 3D models (§14), icons (custom ones flagged).
7. **Risks**: anything near a §19 tell, performance risk, licence risk.
8. **Next steps** and why each is next.
Check the plan against §5 (template order), §1 and §19 before building.

---

## §7 Colour and gradients

### 7.1 Decided
- AID IoT UI colour route: **Copper** on warm neutrals. Light mode only.
- The logo keeps its original three colours (orange `#FF9A04`, green `#37A955`, blue `#4586F3`; core tokens
  `color.mark.*`) inside the mark only (§10). They are never UI or text colours (contrast 2.0–3.3:1 on canvas).
  Their **harmonics** (apricot, sage, periwinkle, with clay for copper) carry the brand's familiarity into gradients (§7.4).
- Few colours: copper is the only brand hue in everyday UI. Status colours are protected core tokens.

### 7.2 Roles and values (in `tokens/` since 2026-11-29; reference by role, never by value)
| Role (token) | Value | Use | Contrast on canvas |
|---|---|---|---|
| `--aid-color-surface-canvas` (neutral-50) | `#FAF6F1` | Page background (warm paper) | — |
| `--aid-color-surface-default` (neutral-0) | near-white (neutral-0) | Cards, panels, inputs | — |
| `--aid-color-surface-sunken` (neutral-100) | `#F2EEE9` | Wells, table toolbars, alternate bands | — |
| `--aid-color-border-subtle` (neutral-200) | `#E4E1DC` | Hairlines, dividers | decorative |
| `--aid-color-border-strong` (neutral-500) | `#83807B` | Input borders, meaningful outlines | 3.7:1 |
| `--aid-color-text-primary` (neutral-900) | `#24211D` | Body and headings | 14.9:1 |
| `--aid-color-text-secondary` (neutral-700) | `#4D4A46` | Secondary text, the answer half of a two-tone headline | 8.2:1 |
| `--aid-color-text-muted` (neutral-600) | `#66635E` | Captions, metadata (minimum for text) | 5.6:1 |
| `--aid-brand-color-primary-base` | `#A74F21` | Primary button, links, the one active element | 5.2:1 (white on it 5.5:1) |
| `--aid-brand-color-primary-hover` | `#8A3908` | Hover/pressed | white on it 7.7:1 |
| `--aid-brand-color-primary-subtle` | `#FEEAE0` | Tinted surface (selected row, active layer) | copper on it 4.8:1 |
| `--aid-brand-color-accent-base` (deep copper) | `#6A2901` | Emphasis text, chapter numerals, deep fills | 10.1:1 |
| Copper scale `palette.copper.50–950` | 100 `#FEEAE0` · 300 `#FDAF8B` · 700 `#A74F21` · 900 `#6A2901` | Data scales, illustration accent, the sheen gradient | never white text on 300 or lighter |
| Harmonics `palette.harmonic.*` | apricot `#F9D0A8` · clay `#F1C3AA` · sage `#C8E0CC` · periwinkle `#C9D5F4` · sand `#FBF4EA` | Gradient stops only | decorative: no text depends on them |
Neutrals 0–1000 of the Copper route: `neutral-0 (near-white) #FAF6F1 #F2EEE9 #E4E1DC #D1CDC8 #A8A49F #83807B #66635E #4D4A46
#35322E #24211D #181612 #0B0906`. Never use neutral-400 or lighter for text.

### 7.3 Colour rules
1. **Copper ≤10% of any viewport**, as action, line and material, not as a flood. At most one copper-filled element per viewport.
2. No copper section backgrounds; no copper body text (deep copper is for short emphasis only).
3. One grey family (warm) only; never mix in cool greys or Tailwind's zinc/slate.
4. Status colours (`--aid-color-status-*`, `--aid-color-feedback-*`) are protected: never restyle, never use as
   decoration, always paired with an icon shape and a word.
5. Theme the browser surfaces from tokens: selection, caret, scrollbar, focus ring.
6. Data visualisation: one highlighted series in copper, the rest in neutrals; sequential data uses the stepped
   copper ramp with a legend and values; never rainbow.

### 7.4 Gradients: soft harmonic fields (Stripe-grade, used where they help)
The owner's direction: soothing, light and interesting, using colours that echo all three logo hues, never harsh or
dark. Gradients are built from **harmonic tints** (not the exact logo hexes) as two or three soft radial fields that
**always resolve into the canvas**. Tokens: `--aid-brand-gradient-<name>-<1..3>`; recipes in the website's
`globals.css` (`.g-dawn`, `.g-field`, `.g-horizon`, `.g-signal`, `.g-sheen-text`).
| Gradient | Stops (harmonics) | Feels | Where |
|---|---|---|---|
| `dawn` | apricot → clay → sand | Warm sunrise | Home CTA band, contact flow, warm closing moments |
| `field` | sage → periwinkle → pale sage | Cool, calm, technical | Story stages, platform, data and connectivity sections |
| `horizon` | periwinkle sky → pale apricot → clay ground | Open, optimistic | Proof bands, story chapters, product plates |
| `signal` | apricot + sage + periwinkle as three soft regions | The brand, all three hues | Brand moments: a footer edge, about, launches; at most once per page |
| `sheen` | copper 300 → 700 → 900 | Copper as metal | One active edge or a thin rule. **Never as gradient text** (a template tell, impeccable craft floor) and never behind text |
Rules:
1. **Up to three soft fields per page, never two adjacent**, plus at most one `signal`. Most sections stay flat paper.
2. **Light and low-contrast:** tints at the 100–200 level only; no stop darker than the clay harmonic in a field;
   no dark or saturated washes. If it reads as "colourful" rather than "light", it is too strong.
3. **Always resolves into canvas** (each field fades to transparent over the canvas colour); no hard-edged boxes.
4. **Text sits on the calm area** and stays ink on light: contrast is checked at the darkest point under the text.
5. **No glow, ever:** no blur halos, bloom, coloured shadows or a radial "light source" behind a device.
6. Gradients sit behind containers (stage, band, plate) with a hairline border and media radius, or as a thin edge;
   never on buttons, icons, grid cards or headlines; never purple, violet or navy.
7. Static CSS first. If a field ever moves: one loop ≥20 s, drift only, pauses off-screen, still under reduced motion.
   A shader (Paper Shaders `MeshGradient`, Apache-2.0) only on capable desktops after first paint; never Stripe's code.
8. Print and slides use a baked still of the same recipe.

---

## §8 Typography

### 8.1 Faces (decided; shared core)
- **Archivo** (text face): headlines, body, labels, captions, numbers inside sentences.
- **Atkinson Hyperlegible Next** (data face): anything a reader compares, checks or copies: table values, IDs,
  registration numbers, coordinates, times, specs, prices, stat figures. Use `.aid-data` (or `.aid-data--strong`
  in bold text) so size and weight match Archivo on the same line; always `tabular-nums` in tables.
- Monospace only for code. No other faces. Never Inter, Geist, Space Grotesk, Manrope, Poppins, Roboto.

### 8.2 Marketing scale (fluid, 360 → 1440 px; pending tokens)
| Role | Size | Line height | Tracking | Weight |
|---|---|---|---|---|
| `display.xl` (home hero) | `clamp(3rem, 2rem + 4.444vw, 6rem)` 48→96 | 1.0 | −0.03em | 600 |
| `display.lg` (product/industry hero) | `clamp(2.5rem, 1.833rem + 2.963vw, 4.5rem)` 40→72 | 1.05 | −0.025em | 600 |
| `heading.1` | `clamp(1.875rem, 1.5rem + 1.667vw, 3rem)` 30→48 | 1.1 | −0.015em | 600 |
| `heading.2` | `clamp(1.5rem, 1.208rem + 1.296vw, 2.375rem)` 24→38 | 1.15 | −0.01em | 600 |
| `heading.3` | `clamp(1.25rem, 1.042rem + 0.926vw, 1.875rem)` 20→30 | 1.25 | −0.005em | 600 |
| `lead` | `clamp(1.125rem, 1.042rem + 0.370vw, 1.375rem)` 18→22 | 1.45 | 0 | 400 |
| `body` | `clamp(1rem, 0.958rem + 0.185vw, 1.125rem)` 16→18 | 1.6 | 0 | 400 |
| `stat` (data face) | `clamp(3rem, 2.167rem + 3.704vw, 5.5rem)` 48→88 | 1.0 | −0.02em | 560 matched |
Hierarchy: hero headline 4–5× body on the home page, about 3× on product and industry pages; H2 about 2.2–3× body.
Body measure 60–72 characters (`max-inline-size: 68ch`). `text-wrap: balance` on headings, `pretty` on body.

### 8.3 Product UI scale (fixed)
`ui.title-lg` 24/32 600 · `ui.title-md` 20/28 600 · `ui.title-sm` 16/24 600 · `ui.body-lg` 16/24 · `ui.body` 14/20 ·
`ui.label` 14/20 500 · `ui.caption` 12/16. Data values in the data face at matching sizes.

### 8.4 Type rules
- Sentence case everywhere. No ALL CAPS headings or labels (exception: unit symbols and standard codes).
- **No eyebrow/kicker labels** above headings. Allowed above a hero headline only when it carries data (a live
  reading: "4.2 °C · Cold room 2 · updated 1 min ago") in the data face.
- Chapter numerals only for a real sequence (install, a scroll story's steps), in the data face, deep copper.
- Emphasis by weight or size, never a single coloured, italic or serif word.
- Weights used: 400, 500, 600 (700 rare). No `<br>`-split dramatic headlines.

---

## §9 Space, layout, grid, breakpoints, depth, shape

### 9.1 Spacing scale (4 px base)
`0 2 4 8 12 16 20 24 32 40 48 64 80 96 128 160 192` px (`space.0`, `0-5`, `1`…`48`). Component spacing uses
inset/stack/inline roles from the density tokens; marketing sections use §9.2.

### 9.2 Section rhythm (marketing only; pending tokens)
| Token | Min → max | Use |
|---|---|---|
| `section.space.sm` | 48 → 64 | Between related bands (assurance strip after hero) |
| `section.space.md` | 64 → 96 | Default gap between sections |
| `section.space.lg` | 96 → 160 | Before a new chapter (problem → solution → proof) |
| `section.space.hero` | 96 → 192 | Hero top padding and the final CTA band |
| `section.stack.heading` | 16 → 24 | Heading → lead |
| `section.stack.content` | 32 → 64 | Heading block → content |
Rules: **generous negative space is the brand**; alternate `md` and `lg`, never three `lg` in a row; more space
above a heading than below it; max one idea per viewport; max 6 tiles in any grid.

### 9.3 Grid and widths
4 columns <768, 8 at 768–1023, 12 at ≥1024. Gutter 16→24 px fluid; page margin 16→80 px fluid (16 px on phones).
Containers: `prose` 68ch · `content` 1200–1280 px · `wide` 1440 px (hero media, comparison tables, 3D stage) ·
`full` (bands, scroll stories). Above 1536 px, extra width becomes margin; text never grows past its measure.
Left-aligned type by default; centred only for a single-line CTA band.

### 9.4 Breakpoints
`sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536` (Tailwind defaults). Components that live in different column
widths use container queries. Decide hover by `(hover: hover) and (pointer: fine)`, never by width.

### 9.5 Depth and hierarchy (without glow)
Depth comes from, in this order: **layering of real objects** (device over its floor, UI over a copper plate),
**tonal surfaces** (canvas → default → sunken), **hairlines**, **scale contrast**, and only then shadow.
| Level | Treatment | Use |
|---|---|---|
| sunken | `surface-sunken`, no shadow | Wells, toolbars |
| flat (default) | `surface-default` + 1 px `border-subtle` | Cards on a page |
| raised | `surface-default` + `shadow.raised` (1 px y, 2–3 px blur, low alpha, warm) | Sticky header, draggable cards |
| overlay | `surface-default` + `shadow.overlay` (two layers, 8–16 px y, 24–32 px blur) | Menus, dialogs, popovers, toasts |
Shadow means "this floats above other content", never decoration. Product renders sit on one soft contact shadow.
Hairlines (1 px warm grey) and small copper corner ticks on stat and spec cards carry structure (Stripe/Rivian
style). Optional page guides: faint vertical grid lines on the 12-column grid, never animated.
Z-index scale: base 0 · sticky 100 · dropdown 200 · overlay 300 · modal 400 · toast 500.

### 9.6 Shape (radius) — engineered, not friendly
| Role | Value | Use |
|---|---|---|
| `radius.none` | 0 | Full-bleed sections, tables, edge-touching images |
| `radius.indicator` | 2 px | Badges, tags, checkbox |
| `radius.control` | 4 px | Buttons, inputs, selects, segmented controls |
| `radius.container` | 8 px | Cards, popovers, dialogs, menus |
| `radius.media` | 12 px | Large marketing media frames, product renders on plates |
| `radius.pill` | full | Avatars, toggles, filter chips only. Never primary buttons |
Nested rule: inner radius = outer radius − padding (floor 0).

---

## §10 Logo

- **Mark:** the original AID drawing (three nodes, three links, triangle) in the founders' **original three
  colours**, optically corrected the way a logo designer would, with **round link ends** (the cut-end sibling belongs
  to the parent company's other brand). One construction generates every file: equilateral skeleton, constant
  node–link gap, base link 6% thinner than the diagonals, a separate small master for 16–23 px. Files in
  `../../assets/logo/`: `aid-iot-mark.svg` (colour), `-small`, `-mono`, `-mono-small`, `-reverse`, `-reverse-small`,
  and `aid-iot-mark-original.svg` (the pre-polish reference). Never draw, trace or recolour a mark; regenerate it from
  the construction script in the AID workspace. `[OWNER: final approval of the polished files]`
- **Story (guidelines, not the drawing):** three references, one fix. Reading order and motion order:
  sense (left) → connect (right) → decide (apex).
- **Use:** horizontal lockup in the header (mark + "AID IoT" wordmark in Archivo outlines). Clear space = one node
  diameter on every side. Minimum: 16 px mark (small master), 24 px lockup height.
- **Backgrounds:** canvas, default or sunken surfaces, or the calm (paper) end of the copper mesh. Never on busy
  imagery without a plate; never on copper fills.
- **Never:** recolour, use one colour of the three alone, outline, add shadow or glow, rotate, animate except the
  approved node sequence, place the logo colours in UI.
- **Motion sting (optional, once):** nodes light in order sense → connect → decide, links draw between them,
  `slow` duration per node, `stagger.loose`; static mark under reduced motion.

---

## §11 Icons (one system for every brand of the parent company)

- **Base set: Tabler** (MIT), shared by every brand on the core; only colour tokens differ. Not Lucide (the shadcn
  default and the most recognisable AI icon set).
- Use the `Icon` component and `aidGlyphs` from `@aid/ui-react` (icons by meaning, one place to change them).
- 24 px grid, 2 px padding, **2 px stroke everywhere** (decided 2026-11-29 for one consistent system across every
  brand and surface), round caps and joins, 2 px corner radius on shapes ≥8 px.
- Sizes: 16 (dense tables), 20 (UI default), 24 (navigation, site lists), 32 (features, print). Touch target 44 px
  whatever the glyph size.
- Outline by default; filled only for selected, active and status. `currentColor` only. Never colour alone.
- Icons name objects, not virtues: gateway, sensor, truck, route. **Banned metaphors:** zap, rocket, sparkles,
  bot, shield-check for "security", lightbulb for "ideas". No tinted rounded-square tiles behind icons; no icon above
  every heading; no emoji.
- **Custom AID glyphs** (drawn by a designer, never improvised by an agent): gateway, temperature sensor,
  humidity sensor, door sensor, vehicle tracker, fuel sensor, energy meter, asset tag, cold room, reefer truck,
  reading, threshold breach, calibration, install/mount, platform mark. Name `aid-<object>[-<modifier>]`, keep a
  manifest entry (tags, meaning, do/don't). Agents use only published icons.

---

## §12 Illustration: isometric line drawings and signal schematics

Use illustration only for what a photo cannot show: inside a device, signal paths, how pieces connect, a process over
time. No people-illustration libraries (unDraw, Humaaans, Open Peeps, Blush, Storyset): they are the 2018–2023 SaaS
signature and some licences forbid our use. AI image models never make final illustration (they invent parts).

### 12.1 Hardware: isometric line drawings (decided by the owner 2026-11-29)
Service-manual line art of the real device: assembled, exploded (parts separated along the assembly axis) and
contracted. **Generated, never hand-drawn:** one CAD model, exact hidden-line removal, every view projected.
- **Pipeline:** the AID workspace's `apps/website/scripts/iso/draw.py` (build123d + OpenCascade, Apache-2.0; `pip install build123d
  shapely`; runs headless in about 3 s per view). Prefer the hardware team's STEP files; without them, model the
  device from measured dimensions (about 30 lines). With no measurements, make no drawing.
- **Camera:** true isometric (azimuth 45°, elevation 35.264°), the same for every product, `look_at` the origin.
- **Lines:** outline 2 px and interior 1 px in ink (`text-primary`); tangent seams dropped; hidden lines off
  (dashed `border-strong` only in "what's inside" views). Faces paper (`surface-default`).
- **Colour:** at most one copper part (`primary-base` line, `primary-subtle` face): the part the story is about.
- **Exploded views:** parts move along the assembly axis in assembly order, even gaps ≥0.25 × the part's shorter
  side, at most 6 groups; an isometric explode is a pure vertical move on screen, so it animates with a transform.
- **Labels:** live SVG text, Archivo 12–14 px, sentence case, 0.75 px leader from the part's right-hand corner
  ending in a dot; values in the data face with units.
- **Output:** JSON of paths (`assembled` drawing + per-part layers with paper fills) consumed by a React component;
  the assembled view is the exact drawing, the layered view is used while parts are apart.
- **Motion:** step changes cross-fade between assembled and exploded (320 ms, standard easing); reduced motion
  changes state without movement; without script the complete final state shows. For video, the HyperFrames
  `depth-scatter-assemble` rule and the flat-to-isometric camera tilt (`logo-assemble-lockup` blueprint) give the
  same language.

### 12.2 States and UI: signal schematics
Flat line pictograms on the Tabler grid for empty, error, offline and onboarding states and simple mechanisms
(reading → gateway → platform → alert): one object plus one signal state, one concept per drawing, 2 px ink line,
copper accent ≤20% and only on what the reader should look at first, wired links solid, radio links dashed, never
glowing arcs. Use the `Illustration` component in `@aid/ui-react` where it fits. People: hands or a simple
silhouette only when needed; no faces, characters or mascots.

---

## §13 Imagery and AI image generation

Every image must answer "what is happening here, and where is the AID part?" in one sentence.

### 13.1 Direction (updated 2026-11-29)
Premium, editorial, documentary photographs, unlike ordinary stock: natural light, real texture, calm compositions
with room for type, warm tones that sit on the paper canvas; India where it matters (roads, depots, mills, dairies,
coasts), placeless detail elsewhere (copper wire, boards, terminals, frost). The owner judged the round-1 AI images
not good enough for the website: AI images are for mood and composition sketches only, not shipped heroes.
Curated set in use: AID workspace `assets/imagery/stock/aid-iot/` (with `CREDITS.md`).

### 13.2 Source order
1. **Own photography:** a short commissioned shoot of real installs (reefer at dawn, frosted cold-room door, our
   devices fitted, a dairy chilling centre, a pharma store), with releases. The real fix for what libraries lack.
2. **Premium libraries** with releases and distinctive looks: Stocksy, Offset, Getty Creative (India), Images
   Bazaar (Indian people), Moment; Unsplash+ for exclusives.
3. **Curated free photos** (Unsplash licence, Pexels licence) chosen to the bar above: no legible brands, plates or
   signs (crop or retouch), no prominent faces without a release, one shared grade per page, credits recorded.
4. **AI generation** (§13.3) only for sketches, moodboards and backgrounds nobody inspects.
5. Inspiration only, never shipped: Cosmos, Savee, Are.na, Pinterest, Mobbin.
Every photo ships as AVIF + WebP at 640/1080/1600 px (the AID workspace's `apps/website/scripts/images.py`), lazy below the fold.

### 13.3 Prompt structure
`[shot type] of [real place, named Indian city or region] · [one action] · [the AID mechanism in frame: device,
cable, screen] · [people: role, PPE, face in or out of frame] · [light: one motivated source, time, weather] ·
[lens and depth] · [colour and grade] · [negatives]`
- Shot: "documentary photograph", 35 or 50 mm, eye or chest height, slightly imperfect framing; details 85–100 mm macro.
- Light: "soft daylight from a high window", "overcast afternoon", "fluorescent tube light in a shed". Never
  "cinematic", "dramatic", "volumetric".
- India accuracy: right-hand-drive unbranded trucks, plain reefer boxes, left-hand traffic; PEB steel sheds, PUF
  cold stores, dairy chilling centres, DIN-rail panels, cable trays; Indian workers of varied age, build and skin
  tone, women supervisors and technicians; places such as Pune, Chakan, Manesar, Hosur, Bhiwandi; real weather (haze,
  monsoon, northern winter fog).
- Grade: natural colours, neutral grade, true whites.
- **Negative block (always):** no text, no logos, no watermarks, no insignia, no glowing lines or network
  overlays, no holograms, no floating interface, no robots, no lens flare, no neon, no extra limbs.
- A generated device is a stand-in: never caption it as an AID product; composite real renders for product pages.
- Save every generated image with a sidecar `.md` (prompt, tool, model, date, review verdict).
Aspect ratios: 16:9 hero, 3:2 brochure, 4:5 social, 1:1 cards.

### 13.4 Reject checklist (any fail = regenerate)
Hands · faces (waxy, identical) · any legible or pseudo-text · logos or badges · left-hand drive or wrong road side ·
invented device parts or a competitor-looking device · cables going nowhere · impossible shadows · even "Disney"
light or rim light on everyone · teal-and-orange or HDR grade · any glow or overlay · not recognisably Indian (or
cliché India) · missing or wrong PPE · posed smiling at camera · duplicated or melted objects · no clear story ·
subject under where text will sit · under 2× display resolution.

---

## §14 3D product family

Goal: every AID device, rendered by different people months apart, looks like one family.
- **When:** real-time 3D only where the user controls the view (rotate, explode on tap). Linear stories use
  pre-rendered stills, short video or image sequences. 3D loads after LCP, on intent, poster first.
- **Camera:** hero 50 mm equivalent (three.js vertical FOV ≈27° at 16:9), 30° azimuth front-left, 20° elevation,
  product slightly below centre, 55–65% of frame width on desktop and 70–80% on mobile. Detail 85 mm. Technical
  view: top-down orthographic.
- **Light:** one shared studio environment (`aid-studio`), soft key 45° left 35° up ~5600 K, fill 0.35× opposite,
  rim 0.6× behind. No coloured light; brand colour comes from materials and UI.
- **Materials (shared names):** `aid/polymer-matte` (roughness 0.6–0.7), `aid/polymer-soft-touch`,
  `aid/aluminium-anodised` (metal 1, roughness 0.35), `aid/copper-accent` (metal 1, roughness 0.25, one accent per
  product: antenna, contacts, the "connect" part), `aid/pcb`, `aid/label-print` (decals; legible text stays in HTML).
- **Background:** transparent canvas over the page surface; one soft contact shadow, no reflections, no glow.
- **Scale:** 1 unit = 1 mm in source, metres in glTF; true relative scale when shown together.
- **Exploded views:** gap = 0.25 × device height along the explode axis; order shell → seal → electronics → power
  → base; ≤7 labelled parts as HTML labels with leader lines; numbered to match the datasheet.
- **Timing:** turntable 12 s per turn, only when idle and in view, with a pause control; explode in three beats
  (shell 0–0.35, internals 0.35–0.7, labels 0.7–1.0) or 1,200 ms time-based; camera ≤15° per scroll step.
- **Pipeline and budget:** CAD/STEP → Blender (named parts) → glTF Transform with Meshopt geometry and KTX2
  textures, self-hosted decoders. ≤40k triangles and ≤400 KB on mobile, ≤100k and ≤800 KB on desktop.
- **Deliverables per product:** `model.glb`, `model-lite.glb`, `poster.avif` (1600 and 800 w), `exploded.svg` with
  live text, `turntable.mp4` (6 s), optional image sequence.
- **Runtime:** three.js / React Three Fiber + drei, dynamic import with SSR off. Never ship Spline or Babylon runtimes
  (≈1–1.6 MB). Stop rendering off-screen (`frameloop="demand"`). DPR cap 1.5 on mobile.

---

## §15 Motion, scroll storytelling and interaction

### 15.1 Principles
- **Motion explains a mechanism or a change; never decorates.** Every animation answers "what does it do, how does
  it work, or what changed?". Text carries the meaning; motion illustrates it.
- **One authored signature moment per page** (e.g. the device assembling, a route drawing across India, a reading
  becoming an alert). Everything else is quiet micro-interaction. No default fade-up on every section.
- **Clean, sleek, on time:** short for UI, longer only for stories; exits faster than entrances; nothing waits for
  an animation to finish before the user can act.
- **The signature story: "three nodes, one fix".** In the how-it-works section the mark assembles as the reader
  scrolls: the first node lights with Sense, an edge draws to the second node with Connect, the remaining edges close
  the mark with Decide, while each step's photograph comes into colour. Scrubbed by scroll, once per page; reduced
  motion and no-script show the completed mark and every step in full.
- **Choreography in three beats, from the logo:** sense (the subject appears, `enter`, `slow`) → connect (the link
  draws, `standard`, `moderate`, after 80 ms) → decide (the outcome resolves, `enter`, `base`). One lead element per
  beat; never more than three beats in one viewport.

### 15.2 Tokens (pending in the library)
| Token | Value | Use |
|---|---|---|
| `motion.duration.fast` | 120 ms | Hover, press, focus, toggles (colour/opacity) |
| `motion.duration.base` | 200 ms | Menus, tooltips, tabs, cross-fades, reduced-motion fade |
| `motion.duration.moderate` | 320 ms | Drawers, dialogs, list → detail |
| `motion.duration.slow` | 500 ms | Section reveals, diagram steps, logo nodes |
| `motion.duration.story` | 1,200 ms | Time-based multi-beat sequences (never UI) |
| `motion.ease.standard` | `cubic-bezier(0.2, 0, 0, 1)` | On-screen changes |
| `motion.ease.enter` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | Entering |
| `motion.ease.exit` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | Leaving, at ~70% of the enter duration |
| `motion.ease.linear` | `linear` | Scrubbed progress, turntables |
| `motion.stagger.tight` / `loose` | 40 / 80 ms | List items (cap 6) / cards, steps, logo nodes |
| `motion.distance.sm/md/lg` | 8 / 16 / 32 px | Translate on enter; mobile uses the next size down |
Animate only transform, opacity, clip-path, SVG stroke-dashoffset and shader uniforms. Never width/height/top/margin,
large blurs or box-shadows, or the LCP element before it paints. Never more than 3 flashes per second.

### 15.3 Libraries (lightest that does the job)
1. **CSS** (transitions, scroll-driven animations with `@supports`, View Transitions as enhancement) for reveals and progress.
2. **Motion** (`motion/react`, use `LazyMotion` + `m`) for component state, layout and shared-element transitions.
3. **GSAP + ScrollTrigger** (free incl. plugins; ~44 KB) only for pinned and scrubbed stories, loaded per route in
   a client leaf component, with `gsap.matchMedia()` for the three states. DrawSVG and MotionPath for route maps.
4. **three.js / R3F** only per §14.
Not used: Lenis or any smooth-scroll library (without owner approval and accessibility tests), Spline/Babylon
runtimes, Theatre.js, Lottie/Rive for small things (360–480 KB WASM).

### 15.4 Scroll storytelling
| Pattern | AID use | Mobile |
|---|---|---|
| Pinned stage + steps | "How a cold-chain logger works" in 3–5 steps; device → network → data → decision on Home | Unpin; each step stacks text + its own still or short loop |
| Sticky media, scrolling copy | Feature tours, screen tours | Image above each step |
| Scrubbed sequence / exploded view | Device taking itself apart, product turning on | Fewer frames or play-on-enter loop |
| Route drawing on an SVG India map | Fleet and cold-chain stories (plant → DC → city, events along the route) | Shorter route, static end-state option |
| Progress indicator | Any pin longer than 2 viewports | Keep, as 44 px buttons |
Rules: one idea per 0.75–1 viewport of scroll; pins ≤3 viewports desktop, ≤2 tablet, none on phones unless the
visual fits in half of `100svh`; every scroll position is a valid frame and scrolling up rewinds; text is real DOM
text in reading order and readable without JS; no scroll-jacking, wheel hijacking or horizontal scroll sections;
numbered chapters only for real sequences.

### 15.5 Three states for every animated component (H6)
| State | When | What |
|---|---|---|
| Full | Tier A (capable desktop/tablet), motion allowed | Pins, scrubs, 3D on intent |
| Simplified | Tier B (most phones; unknown capability defaults here) | No pins on phones, play-on-enter, poster + tap for 3D, lite models |
| Static | Tier C (Save-Data, 2G/3G, ≤2 GB memory, no WebGL) and reduced motion | Final frames, stacked steps, SVG diagrams, ≤200 ms cross-fades |
Detect once after hydration (`useMotionTier()`); respect a site-level "Reduce motion" setting in the footer.

### 15.6 Interaction details
- Hover changes surface tone; press shifts 1 px or darkens; buttons may nudge a trailing arrow 2 px.
- Touch is not hover: nothing important lives behind hover; tap equivalents for every hover reveal.
- Live numbers change only the digits that change (sliding number); throttled `aria-live="polite"`.
- **Stats render their final value in HTML; no count-up from zero.**
- Loops only for real live state; anything over 5 s gets a 44 px pause control.
- Loading: the "Fix" loader (the mark builds like a position fix) only for full-view loads over 1 s (owner approval
  pending); skeletons shaped like the result everywhere else; never a generic spinner in content.

---

## §16 Components (shadcn made AID) and the creative-element catalogue

### 16.1 shadcn is plumbing, not identity
**Start from `@aid/ui-react`** (shadcn/ui on Radix and Tailwind v4, already themed by AID tokens through its
`theme.css`, with Tabler icons and operations patterns: `StatCard`, `StatusBar`, `StatusDot`, `StateBadge`,
`Freshness`, `MilestoneTrack`, `Timeline`, and `formatAge`/`formatClock`/`formatQty`). In this repo an app consumes it
by package name; elsewhere, copy the package with its licence notes. Add marketing components (hero, story chapter,
spec table, contact flow) in the website app, built from the same tokens. Without the package, the steps are:
1. Consume the exported brand package (`npm run export -- --brand aid-iot --out <app>/brand`), never a relative path
   into the library.
2. `globals.css` order: tailwindcss → `brand/css/tokens.css` → `brand/tailwind/theme.css` → `shadcn-bridge.css`
   (aliases only, below) → `aid-overrides.css` (focus ring, motion, reduced motion) → `aid-pending.css`.
3. `<html data-brand="aid-iot" data-mode="light" data-density="comfortable">` (always `light`, not `auto`, while H8 holds).
4. Run `shadcn init`, then delete its `:root`/`.dark` colour blocks; set the icon library to Tabler.
5. Add components one at a time into `components/ui/`; compose brand components in `components/aid/`.
6. Lint fails on `bg-zinc-`, `text-slate-`, `rounded-xl`, `shadow-sm`, `ring-ring`, arbitrary `[..px]`, raw hex.
Bridge (aliases, never values): `--color-background → surface-canvas`, `card → surface-default`, `popover →
surface-raised`, `primary → action-primary-bg`, `muted → surface-sunken`, `muted-foreground → text-secondary`,
`accent → action-secondary-bg-hover` (shadcn "accent" means hover, not brand accent), `border → border-default`,
`input → border-strong`, `ring → focus-ring-color`, `--radius-md → control`, `--radius-lg/xl → container`,
`--shadow-sm: none`. Focus: outline-based protected AID ring on `:focus-visible`; remove `ring-*`/`outline-none`.

### 16.2 The shadcn tells to remove
Default font · zinc greys and near-black primary · 10 px radius and `rounded-xl` cards · soft focus halo · card =
border + `shadow-sm` + title + grey description · Lucide 16 px stroke 2 · grey pill tab track · identical
default/outline/ghost buttons · `zoom-in-95` dialogs · stock blocks (sidebar-07, login-03, bento hero) · Sonner
bottom-right toasts · pastel default charts.

### 16.3 AID component variants
| Component | Variants | Brand detail |
|---|---|---|
| Button | primary, secondary, quiet (text), inverse (on imagery), danger | 4 px corners; 44 px (md), 52–56 px marketing CTA; one primary per view; optional trailing arrow nudges 2 px |
| Link | inline, standalone (with arrow), nav | Underline offset 0.2em, 1 → 2 px on hover |
| Badge / status | status (ok, warning, danger, info, offline), family | Icon + word; 2 px corners |
| Card | flat, media, stat, link (one link per card) | Hairline border, no shadow; copper corner tick on stat/spec cards |
| Tabs | underline (marketing, settings), segmented (product filters) | 2 px copper indicator that slides |
| Table | default, dense | Data face for values, sticky header, no zebra, row hover; collapses to cards on mobile |
| Input | default, inline-edit | Label above, help below, error with icon and fix; no placeholder-as-label |
| Toast | status | Top-centre or inline; icon + word |
Every component ships its empty, loading (skeleton shaped like the result, never a spinner), error, disabled and
success states.

### 16.4 Creative-element catalogue (use, adapt, avoid)
Selection test: an element must (1) carry information a still image cannot, and (2) survive re-skinning to copper,
warm neutrals, small radii and no glow. It should also degrade to a meaningful still, have a clear licence, not be
an AI-site cliché, and work without hover. Weight: L = CSS/small React, M = GSAP/canvas, H = WebGL.
| Communicates | Element (source, licence) | AID use | Verdict, weight |
|---|---|---|---|
| Data flow | Animated Beam (Magic UI, MIT) | sensor → gateway → cloud → app; 1 px stone path, 2 px copper pulse at real cadence, protocol labels | Use, L |
| Routing | Gateway Route illustration (Cult UI, MIT) | Gateway page: Modbus/CAN in, MQTT/HTTPS out | Adapt, L–M |
| Layers | Exploded layer stack (Codrops 3DStackMotion, MIT) | Platform: device → connectivity → platform → apps → integrations | Adapt, M |
| How it works | Sticky scroll reveal / Feature Sticky Section (Aceternity licence / Cult UI MIT; prefer Cult) | Every product "how it works" | Use, L–M |
| Assembly | Exploding 3D objects, scroll-folding box pattern (Codrops) | Flagship product hero only, with video/still fallback | Adapt, H |
| Inspect detail | Lens (Magic UI, MIT) | Connectors, seals, labels; tap-to-zoom on touch | Adapt, L |
| Before/after | Image Comparison (Motion Primitives, MIT) | Paper logbook vs live dashboard; keyboard arrows, 44 px handle | Use, L |
| Compare specs | Spec table (shadcn / Origin UI MIT folders) | Family comparison; sticky first column; cards on mobile | Use, L |
| Variants | Transition Panel / direction-aware tabs (MIT) | Pharma / food / chemicals variants | Use, L |
| Sequence | Stepper, Timeline (Origin UI, MIT) | Onboarding wizard; shipment event log | Use, L |
| Custody | Filling rail (Kokonut Currency Transfer, MIT) | Picked up → in transit → delivered with proof reference | Adapt, L |
| Long read | Scroll Index, Scroll Progress (MIT) | Long product pages, stories | Use, L |
| Live value | Sliding Number (Motion Primitives, MIT) | Hero live reading; telemetry | Use, L |
| What changed | Boarding-pass roll with struck-through old value (Kokonut, MIT) | ETA 16:40 → ~~16:10~~; dock reassigned | Adapt, L |
| Events arriving | Animated List (Magic UI, MIT) | Alert feed with real event copy, max 4 visible, pauses on focus | Use, L |
| Reliability | Uptime Card (Kokonut, MIT) | Platform availability; device connectivity history | Use, L |
| KPI + trend | Metric Card (Kokonut, MIT) | Dashboards, story results | Use, L |
| Level | Liquid Gauge (Kokonut, MIT), damped, number beside | Fuel and tank level | Adapt, M |
| Percentage | Circular progress (Magic UI, MIT) | Battery, data use | Use, L |
| Intensity over time | Heatmap (Cult UI, MIT) with stepped copper ramp | Cold-chain season of temperatures | Use 2D, L |
| Route | Scroll-driven SVG map route (Codrops 2026, GSAP DrawSVG + MotionPath) | **AID signature:** India map, plant → DC → city, stop events along the route | Adapt, M |
| Presence | Dotted Map (Magic UI, MIT), India-centred | Deployments by city, top five labelled | Use, L |
| Number row | Gradient statistic row (Stripe technique, CSS) | Home/about facts, only sourced | Adapt, L |
| Structure | Hairline page guides (Cult UI, MIT) | Marketing grid, never animated | Use, L |
| Emphasis | Text reveal on scroll (MIT), stone → ink | One statement line per page at most | Adapt, L |
| Detail view | Morphing Dialog (Motion Primitives, MIT) | Catalogue card → spec sheet, 240 ms, focus trapped | Adapt, L |
| Proof band | Infinite Slider (MIT), slow, pauses, static grid under reduced motion | Customer logos (with permission) | Use quietly, L |
| Developer | Terminal, File Tree (Magic UI, MIT) on paper, real commands | Docs, MQTT topic trees | Adapt/Use, L |
**Avoid always (AI-site tells; the effect is the whole component):** aurora backgrounds and text; meteors,
sparkles, particles, galaxies; background beams, light rays, lamp, spotlight, hyperspeed; bento grids; border
beams, shine and glowing borders, neon cards; shimmer, rainbow, pulsating and gradient buttons; retro grid, warp,
vortex, wavy backgrounds; scrambled, hacker or glitch text; Evervault, wobble, glare and holo cards; floating docks;
confetti, cursor trails, click sparks; orbiting circles, icon clouds; globes; radar sweeps; Macbook scroll; 3D pins;
focus cards; infinite moving testimonial cards; radial orbital timelines; scroll-velocity text; count-up stats.
Record every copied component in `THIRD_PARTY.md`. Aceternity's licence allows use on our own sites, not
redistribution; React Bits is MIT + Commons Clause (no resale); 21st.dev items without a stated licence are ideas only.

### 16.5 Reference sources for new elements (inspiration, not code by default)
21st.dev, Magic UI, Aceternity UI, shadcn/ui blocks, Origin UI (coss.com/origin), Kokonut UI, Motion Primitives,
Cult UI, React Bits, Codrops (tympanus.net/codrops), Paper Shaders, GSAP showcase, Mobbin (the owner's collection
"AID IoT — brand skill references"), Awwwards, Godly/recent.design, Land-book, SaaS Landing Page.
Admired structure (copy the structure, not the look): Stripe, Linear, Apple product pages, Rivian specs, Humble
(manufacturing tone), Tive (cold-chain clarity, short forms), Geotab (install sentence, exceptions), Ather (spec →
consequence), Tulip (arrow-metric proof), Zoho (demo account, India details), Verkada (hardware trial).
Any new element passes the §16.4 selection test and is added to the catalogue via `LEARNINGS.md`.

---

## §17 Product UI and dashboards

Same tokens and components as the website, calmer and denser (compact density only with a fine pointer; touch
forces comfortable). Light mode only for now.
1. **Open on exceptions, in plain words, with the next action:** "3 vehicles idled over 30 min today · Call driver".
   The full map is one click away. A summary strip says state in one line ("42 vehicles · 38 moving · 3 idle · 1 offline").
2. **Status in words first, colour second:** Moving · Idle · Stopped · Offline; Open · Acknowledged · Resolved.
   Never error codes or colour-only dots.
3. **Every live number shows freshness:** "Updated 2 min ago (IST)" plus a live dot; say when data is delayed.
   Keep device health (battery, signal, last seen) visibly separate from operational state ("tracker offline" ≠
   "truck stopped").
4. **Fleet overview:** KPIs left, map right, alerts floating over the map; desaturated basemap; vehicles as status
   shapes; a floating vehicle card (plate chip in data face, driver, speed, last update, call and WhatsApp).
5. **Alert rules read as a sentence:** "If [Cold room 2] goes above [8 °C] for [10 minutes], tell [Ravi] by [SMS]"
   with a Test button; an "Advanced" view for engineers.
6. **Alert lists end in a human action** (Call driver, Assign, Acknowledge), show since when and where.
7. **Empty states preview the finished screen** (faded sample, one action, install-guide link); new accounts open
   on a labelled sample fleet or cold room. A public read-only demo is linked from product pages.
8. **Onboarding shows the outcome while setting up:** steps left, resulting cards right; add devices by serial,
   QR or CSV; one required step at a time.
9. **Device lists:** last seen (relative time), battery, signal, firmware, filters by status and owner, bulk actions, export.
10. Tables: 48 px rows comfortable, 36–40 px compact; numbers right-aligned in the data face; sticky header.
11. Charts: units, source and period on every chart; direct labels; one copper highlight; hairline grid.
12. Motion: functional only (state changes, live value ticks); no decoration.

---

## §18 Performance and responsive

### 18.1 Budgets (H7)
LCP ≤2.5 s (stretch 1.8), INP ≤200 ms, CLS ≤0.1, TTFB ≤0.8 s, TBT ≤200 ms on a Moto G Power-class device over slow 4G.
Per route, compressed, first load: JS ≤170 KB · CSS ≤50 KB · fonts ≤100 KB in ≤2 files · above-the-fold images
≤200 KB · whole initial page ≤600 KB · first HTML ≤150 KB with no duplicated sections in markup. Deferred on intent:
GSAP + ScrollTrigger 44 KB, R3F stack ≈270 KB, GLB 400–800 KB, sequences ≤1.2 MB mobile / ≤3 MB desktop.
Enforce in CI (size-limit, Lighthouse CI budgets). Static generation for marketing pages; client components only
where needed.

### 18.2 Media
`next/image` (AVIF/WebP, correct `sizes`, `priority` only on the LCP image); three widths (640, 1080, 1600);
video AV1 + H.264, muted, `playsinline`, `preload="none"`, poster, ≤1 MB per 6 s at 720p on mobile, plays only in
view, captions where there is speech. No GIFs. Fonts via `next/font/local`, WOFF2, subset, preload only the LCP weight.

### 18.3 Responsive behaviour by range
| Range | Layout | Stories | 3D |
|---|---|---|---|
| <640 | 1 column, 16 px margins, CTA full width | Stacked steps; pin only if visual ≤50svh | Poster; "Explore in 3D" button |
| 640–767 | 1–2 columns | As above; side by side only if height ≥400 px | Poster or tap |
| 768–1023 | 2 columns (8-col grid), 24 px gutters | Pins ≤2 viewports | Tier A in view; B tap |
| 1024–1279 | 12-col; touch-first on tablets | Full | In view |
| 1280–1535 | 12-col, content ≤1280 | Full | Interactive |
| ≥1536 | Max container; extra is margin | Full | Same |
Also: `@media (max-height: 500px)` unpins; landscape tablets get desktop layout with touch interaction; mega menus
become a full-screen sheet below 1024; tables become cards below 768; nothing relies on hover.
Test on a real ₹10–15k Android over slow 4G, an older Android, and an iPad in landscape before release.

---

## §19 Anti-slop list

**Working definition.** A tell is a choice that appears regardless of subject, could be swapped onto a competitor's
page unchanged, and carries no information about AID's products, customers or sites. Removing it is not enough:
replace it with a choice only AID would make.

**Hard bans (H13).** Navy + orange glow · device on a radial sweep · bento grids · glow, halos, bloom, neon · aurora
and mesh-everywhere backgrounds · purple/indigo anything · globes and orbiting icons · glassmorphism as decoration ·
default shadcn look · Lucide at 2 px · emoji in UI and copy · count-up stats · hero carousels · div-built fake
dashboards or terminals · glowing network meshes over cities · robots, handshakes, holograms · people-illustration
libraries.

**Layout tells → fix.** Centred badge-H1-sub-two-buttons hero → left-aligned problem-first headline with a real
visual · pill badge above H1 → delete · three equal icon cards → mechanism diagram, table, sequence or one large
example · eyebrow above every heading → none · fake 01/02/03 → numbers only for real steps · same section rhythm
repeated → ≥4 layout families per page · identical padding and radii everywhere → spacing reflects weight · nested
cards → cards only for grouping or interaction · "Trusted by" wall in the hero → below the hero, captioned, with
permission · "scroll" cue → delete.

**Colour and type tells → fix.** Gradient text in headlines · gradients at 45° on everything · coloured shadows ·
grey text on colour · several competing accents · status dots as ornament · untouched selection/scrollbar/focus ·
Inter/Geist/Space Grotesk · one italic or coloured word in a headline · ALL CAPS labels · Title Case headings ·
mono for "technical" labels · `A · B · C · D` meta strings → follow §7 and §8.

**Component and icon tells → fix.** Border + soft shadow cards · filled + ghost button pair everywhere · accordion
FAQ, three-tier pricing and testimonial carousel by default · coloured bar down one side of a box · spinners ·
sun/moon toggle · default chart colours · modal for everything · missing states · zap/shield/bot/sparkles/rocket ·
tinted icon tiles · mixed icon sets → follow §11 and §16.

**Imagery tells → fix.** Poreless skin, uniform light, rim light · garbled text · teal-and-orange grade, flare,
bokeh · decorative image with no information · the same stock photo as competitors · fake device that looks like
ours → follow §13.

**Motion tells → fix.** Fade-and-slide-up on every section · hover lift on every card · infinite pulse, shimmer,
float · parallax everywhere · linear/default easing · no reduced-motion state · "motion-led" page with half-built
motion → follow §15.

**Copy tells → fix (H4).** Em dashes · "not just X but Y", "it's not X, it's Y" · filler triads ("Faster, smarter,
safer") · rhetorical question then answer ("The result? …") · trailing "-ing" analysis clauses ("…, highlighting
our commitment") · "Whether you're a X or a Y" · uniform sentence lengths · scattered bold · bullets where a sentence
would do · formulaic closers · exclamation marks · hype and LLM vocabulary (§3.4) · "serves as", "boasts" for "is",
"has" · vague authority ("experts say").

**Data tells → fix (H5).** Round "99.9%", "10×", "50%" · invented messy numbers · John Doe, Acme, the same avatar
twice · fake logos and "Trusted by 500+" · fake version or sync strings on marketing pages · invented spec tables ·
charts with no unit, source or date.

---

## §20 Stack adaptation

**Universal contract:** CSS custom properties `--aid-*`, switched by `data-brand`, `data-mode` and `data-density`
on the root element. Every stack consumes it; only adapters change. Every visual rule here is a role → token, so it
survives a rebrand.

Detect the stack from the repo (`next.config.*`, `astro.config.*`, `svelte.config.*`, `tailwind` in package.json);
with no build system use plain CSS.
| Target | Loads | "Cards are flat with 8 px corners" becomes |
|---|---|---|
| **Next.js App Router + Tailwind v4 + shadcn (default)** | `tokens.css`, `theme.css`, bridge, overrides | `rounded-container border border-border-subtle bg-surface-default` |
| Astro / SvelteKit / 11ty | `tokens.css` (+ `theme.css` with Tailwind) | Same utilities, or `.aid-card` from `components.css` |
| Plain CSS / CMS themes | `tokens.css` + `components.css` | `border-radius: var(--aid-radius-container)` |
| Native apps (later) | `json/<mode>.json` via a generator | `borderRadius: tokens.radius.container` |
| Figma | `figma/variables.json` | Variable `radius/container` |
| Slides, Canva, print | This file's value tables | "8 px corners at 1920 px width; scale proportionally" |

**Recommended stack** (suggest it when a team asks; respect what they have): Next.js App Router (static marketing
pages, RSC) · Tailwind v4 with the AID theme · shadcn/ui restyled per §16 · Motion for UI · GSAP + ScrollTrigger for
stories · R3F + drei on intent · Keystatic (git-based) for content first, Sanity or Payload later; Velite or Content
Collections instead of the unmaintained Contentlayer · Vercel hosting (verify the Mumbai region) · Server Actions + Zod
+ React Hook Form + Cloudflare Turnstile + a CRM for "Tell us the problem", storing every submission · `next-intl`
ready for Hindi (no text in images, logical CSS, Devanagari font later) · Metadata API, sitemap, robots, JSON-LD
(Organization, Product, BreadcrumbList, Article, JobPosting) · Vercel Analytics + Speed Insights; consent per India's
DPDP Act · Sentry. Better alternatives when they fit: **Astro** for a content-only marketing team (best default
performance), React Router v7 for form-heavy apps, SvelteKit for kiosks and in-cab tablets.
Components are specified by anatomy and states (parts, sizes, variants, states, motion, accessibility); shadcn
source is one implementation, not the spec.

---

## §21 REVIEW mode

### 21.1 Steps
1. Run §22 automation (copy, code, page at all widths, reduced motion).
2. Check every hard rule H1–H13 (pass/fail, with evidence).
3. Score taste T1–T10 (1–5) with a one-line reason each.
4. Run a heuristic pass (Nielsen's 10) for flows and dashboards, severity 0–4.
5. Rank fixes: hard-rule failures first, then severity 3–4 heuristics, then lowest taste scores.
6. Propose learnings for anything this file did not cover.

### 21.2 Taste rubric (1 = generic, 3 = acceptable, 5 = only AID could have made this)
| # | Criterion | 5 looks like |
|---|---|---|
| T1 | Problem-first message | The first screen names the reader's problem in their words and the outcome |
| T2 | Hierarchy and negative space | One idea per viewport, clear reading order, generous `md`/`lg` rhythm, nothing competing |
| T3 | Depth without glow | Layered real objects, tonal surfaces and hairlines create depth; shadows only where things float |
| T4 | Colour discipline | Copper ≤10%, one expressive gradient at most, warm neutrals only |
| T5 | Type craft | Fluid scale, data face for data, sentence case, balanced headings, good measure |
| T6 | Explains the mechanism | Device shown, install sentence, where it sits, three steps, the output the customer receives |
| T7 | Motion purpose and timing | One signature moment that explains; tokens; three states; exits faster; nothing blocks |
| T8 | Proof quality | Named, sourced, time-framed, consistent; placeholders visible where missing |
| T9 | Distinctiveness | Zero §19 tells; nothing swappable onto a competitor's page |
| T10 | Mobile and speed feel | Calm and complete at 360 px; light on bytes; no layout shift |
Pass for hand-off: all hard rules pass, no taste score below 3, average ≥3.8. Home and flagship product pages
target average ≥4.3.

### 21.4 Finish gate: deslop, impeccable, Apple design (owner, 2026-11-30: "every time we complete a result")
Every finished result (a page, a section, a component, a visual, a deck) passes three companion skills **in this
order**, after §22 and §21.1–21.3, before it is shown to the owner. Each runs as its own pass, preferably by a
separate reviewer agent on Opus, against real screenshots at 390 and 1440 px (plus the motion frames).
| Pass | Skill (in `.claude/skills/`) | What it checks | Blocks hand-off when |
|---|---|---|---|
| 1 Deslop | `frontend-design-deslop` (`references/slop-checklist.md`, `divergence.md`) | The AI-default look: reflex cream/beige, centred-column reflex, hero + three cards, icon tiles, decorative glows, gradient text, timid evenly spread colour, a structure that matches the category default | Any checklist tell is present, or the result has no named signature move |
| 2 impeccable | `impeccable` (critique / audit / polish; finish reviewer for builds) | Craft floor, hierarchy, first viewport, detector, the direction contract | Disposition is not "ship" |
| 3 Apple design | `apple-design` (always-load set + `branding.md`, `design-principles.md`, `motion.md`) | Clarity, deference, depth, consistency, accessibility, motion with purpose | Any severity-high finding |
Rules: the AID brand skill outranks the companions where they disagree (e.g. deslop's discovery questions are
answered by §2 and PRODUCT.md, never put to the CEO; Apple's platform conventions translate to the web, they are
not copied). Record each pass's verdict in the §21.3 report under "Finish gate". Fix, recapture, re-run the pass
that failed. Findings the brand skill does not cover become proposed learnings (§22.2).

### 21.3 Report format
```
REVIEW · <page or component> · <date> · skill v<version>
Hard rules: H1 pass · H2 FAIL (secondary text on sunken band 4.1:1, /products/aid-fresh §3) · …
Taste: T1 4 (two-tone headline names the spoilage problem) · T2 3 (proof and industries compete in one viewport) · …  avg 3.7
Heuristics (severity ≥2 only): H4 consistency 3 ("Talk to sales" opens pricing) · …
Fixes (ranked): 1 … 2 … 3 …
Finish gate: deslop pass · impeccable ship · Apple design pass (no high findings)
Proposed learnings: L-<date>-1 …
Next steps: …
```

---

## §22 Automation and the learning loop

### 22.1 Scripts (in this skill folder, `scripts/audit.mjs`; Node 20+)
| Command | Checks |
|---|---|
| `node scripts/audit.mjs copy <files or dirs>` | Banned words (§3.4), em/en dashes as separators, "not just … but", "it's not … it's", rhetorical Q&A, exclamation marks, emoji, Title Case headings in Markdown/MDX, sentences >25 words, US spellings, unsourced percentages and multipliers (flags for H5) |
| `node scripts/audit.mjs code <dirs>` | Raw hex/rgb/hsl, px font sizes, Tailwind palette classes (zinc, slate, gray, indigo, purple, violet), `rounded-xl/2xl/3xl`, `shadow-*` other than tokens, `ring-ring`, `outline-none` without replacement, `lucide-react` imports, banned components (aurora, meteors, spotlight, bento, globe, beams, sparkles, confetti), Spline/Babylon imports, Lenis |
| `node scripts/audit.mjs page <url> [--out dir]` | Needs Playwright. At 320/360/390/768/1024/1280/1440/1920: horizontal overflow, small tap targets, fonts in use, H1 count and heading order, images without alt, vague link text, ALL CAPS headings, gradient text, text contrast samples, page bytes by type; then with reduced motion: elements still at opacity 0; writes screenshots and `audit.json` |
Exit code is non-zero when a hard rule fails, so the scripts can run in CI and in agent loops. They report; they
never auto-fix. Run the brand library's `npm run check` for tokens, contrast and isolation.

### 22.2 The learning loop (owner-approved, then merged)
1. Every owner correction, review finding or better pattern becomes an entry in `LEARNINGS.md` (this folder):
   id, date, source (owner feedback / review / research), what happened, proposed rule, do/don't, section it changes.
2. Agents may **propose** entries; only the owner approves (status `approved` or `rejected`).
3. When approved, the rule is **merged into this file** in the right section (rewrite the section, do not append a
   patch list), the entry is marked `merged in v<version>`, and §23.3 gets a changelog line.
4. Version: patch for wording, minor for a new or changed rule, major when a hard rule changes. The skill version
   follows the library's release in `CHANGELOG.md`.
5. Contradictions are resolved, not stacked: one rule per question.

---

## §23 Evidence, open items, changelog

### 23.1 Evidence (in the AID workspace repo, not shipped with this package)
Research reports in the AID workspace: `docs/research/07-iot-competitors-and-exemplars.md` (36-brand scan);
in the AID workspace `docs/research/16-mobbin-reference-study.md` (58 Mobbin references, page patterns, spacing);
in the AID workspace `docs/research/17-competitor-heuristic-audit.md` (15 brands, Nielsen + brand lenses, 34 rules);
in the AID workspace `docs/research/18-creative-elements-and-gradients.md` (66 elements, Stripe gradient study);
in the AID workspace `docs/research/19-ai-slop-illustration-imagery-icons.md` (90+ tells, field drawings, Tabler);
in the AID workspace `docs/research/20-motion-3d-performance.md` (libraries measured, 3D spec, budgets);
in the AID workspace `docs/research/21-design-systems-stack-architecture.md` (tokens, shadcn bridge, sitemap).
Also in the AID workspace: `docs/research/12-dashboard-references.md`, `docs/research/13-design-system-choice.md`,
`docs/research/14-illustration-styles.md`; the design-system documentation site (`apps/design-system`).
Decisions log in the AID workspace: `docs/DECISIONS.md`.

### 23.2 Open items (owner or leadership)
- `[LEADERSHIP]` Proof: customers, numbers, certifications, locations, team size, reply-time SLA, pilot kit terms.
- `[LEADERSHIP]` Which layers are in-house; final product names (Cortex rename); industries with real case fit.
- `[OWNER]` Corrected logo master files (Refined construction, original colours).
- `[OWNER]` Layout grammar, loader and polished marks: open in the decision tracker.
- `[OWNER]` Custom AID glyphs to be drawn and reviewed. `[LEADERSHIP]` STEP files for each device.
- `[BUILD]` Move section rhythm, fluid type, story motion and elevation tokens from the website's `aid-pending.css`
  into the library.
- `[BUILD]` Mobbin has no IoT dashboards; capture pixels of real competitor dashboards when demos are available.

### 23.3 Changelog
- v0.3 · 2026-11-30 · Finish gate (§21.4): every result passes frontend-design-deslop, impeccable and apple-design
  before hand-off. Colour and gradient rules (§7) under review after the owner judged the Home page pale
  (LEARNINGS L-2026-11-30-1).
- v0.2 · 2026-11-29 · Owner approved the six v0.1 choices (corners, 2 px icons, no eyebrows, Solutions-first navigation,
  logo colours only in the mark); harmonic gradients; isometric line drawings for hardware from CAD; premium imagery
  sources; Copper in tokens; reference implementation in the AID workspace, `apps/website` (Home).
- v0.1.1 · 2026-11-28 · Aligned with the 27 November work: `@aid/ui-react` as the component base, 2 px Tabler stroke,
  signal-schematic illustration, logo files from the construction script, editorial photo grammar, the "three nodes,
  one fix" story and the "Fix" loader.
- v0.1 · 2026-11-28 · First full skill: replaces the stub. Built from owner decisions (Copper, light only, original
  mark optically corrected, Next.js + shadcn, one icon system) and research 16–21.

## §24 Web page playbook (from the Home page, v0.4, 2026-11-30)
The brand-neutral version of this playbook is `../../../../core/web/WEB-PLAYBOOK.md` (shared with the sister brand,
which inherits it and changes only its own nuances). This section is the same playbook with AID IoT's values filled in.
The Home page is the reference build. Every further web page (solution, product, industry, company, contact) is built
from the same parts in the same order of work. Owner decisions behind this section: LEARNINGS L-2026-11-30-1 to -10.

### 24.1 Order of work (do not skip)
1. Plan: the page's one job, its visitor, its one primary action; pick blocks from 24.3 before inventing new ones.
2. Content: real facts only (current site, founders, datasheets). Open questions and stand-ins go to
   `docs/plans/<page>-content-notes.md`, never onto the page (L-9).
3. Imagery: own photos first; then licensed stock; then AI images (never of our products: products are photos or CAD
   renders). Every photo gets the photo finish (24.4).
4. Build with `@aid/ui-react` (components) and `@aid/ui-react/web` (pattern, shaders, partner logos); house roles in
   `house.css` (`--h-*`) map to brand tokens. No raw colours (audit H1).
5. Check every width 360 to 1920 px: no sideways scroll; 16 px phone text; 44 px targets; reduced motion.
6. Finish gate (§21.4): `audit.mjs page|code|copy` at zero fails, then deslop, impeccable and Apple design reviews on
   real screenshots at 390 and 1440 px; fix, recapture, re-run what failed.
7. Document: new rules go to LEARNINGS.md; the design system's Home blocks page gets new captures.

### 24.2 Page frame (every page)
Header with mega menus (Remote pattern) · the page's sections · "Tell us the problem" lead block (Zaro form + pixel
game) · footer. One primary action per view, always "Tell us the problem" unless the page's job is narrower.

### 24.3 Blocks (code: apps/website/components/home; captures: design system › Home page blocks)
| Block | Job | Use on |
|---|---|---|
| Hero (photo card + trust row + partner reel) | Say what we are, with one real photo, two actions, proof | Every top-level page; product pages use the product render instead |
| Problem list | The jobs we take off the client's hands | Solution and industry pages |
| Solution explorer (tabs on a stage) | Compare options without leaving the page | Home, solution hubs |
| Products grid | Each product with its key spec, plus "ask us to adapt" | Home, family pages |
| Isometric stack (scroll build) | The layers one team designs | Home, engineering services |
| Splits (text + honest diagram) | Three reasons, each shown | Any page needing proof of how |
| Use-case grid (pattern flow) | Where it already works | Product pages |
| Capability grid (one per page at most) | What a platform does | Cortex, platform pages (L-5 awaiting owner) |
| Industries (the one dark band) | Pick your industry | Home, solution hubs |
| Customer story (numbers) | One real outcome | Home, industry pages |
| Resources | Learn before you buy | Any page |
| CTA (Signal Orange band, two doors) | Ready solution or engineering | Every page, before the FAQ |
| FAQ | The questions that stop an enquiry | Every page |

### 24.4 Visual layer (one source: `@aid/ui-react/web` + `web.css`)
- Photo finish: wrap every photograph in `.aid-photo` (grade, static grain, edge shade). Text on a photo gets its own
  scrim; text sits above the grain (L-8).
- Shaders: use `presetsFor('aid-iot')` (roles cta, darkBand, stage, tile) or `SHADER_PRESETS` only (`signalMesh` light CTA, `blackMetal` dark band on ink 1000 at .42 with a scrim,
  `stageWaves(family)`, `tileMesh`). Retired: multi-hue strips and waves behind text (finish pass, L-11). Calm but rich, one hue family per surface; never orange blended with green or
  blue; ink text on light presets, white text plus scrim on dark (L-7). New preset = owner approval + add it there.
- Pattern: `<Pattern>` (node lattice), tinted per section, faded, at most one per viewport; `flow` once per page.
- Partner logos: `<PartnerLogoReel>`; one tint, equal optical weight, clean vectors (`scripts/trace-logo.py`); never a
  sibling brand's logo (L-10).
- Colour per page: white page; Signal Orange for the one action; the page's family colour (green connectivity, orange
  fleet, blue Cortex, ink services) tints its pattern, stage waves and keys. One dark band per page.
- Shape: concentric radii (media 12, card 8, control 4; inner = outer minus padding). Section padding 5 to 10 rem.

- Accessibility details the finish pass caught (L-11): every focusable element shows a solid 2 px outline in the link
  colour (white on dark surfaces); text on a moving shader keeps 4.5:1 at the shader's brightest point; contact links
  are 44 px targets; a row of cards shares rows (CSS subgrid) so their links line up; product renders are contained.

### 24.5 Motion
`data-reveal` once per element as it enters; the scroll-built stack on desktop only; beams on diagrams; pattern flow
once per page; the partner reel; shaders at speed 0.06 to 0.12. Reduced motion: everything visible at rest, loops
paused, shaders as a still frame, the reel as a wrapping row.

### 24.6 Done means
Audits at zero fails · three finish passes recorded (§21.3 "Finish gate") · no internal notes on the page · content
notes file updated · design system blocks recaptured · LEARNINGS updated · committed and pushed.
