# 14 · AI slop, illustration, imagery and icons

_Research report · 28 November 2026 · for AID IoT, AID Defence and Lighthouse (Inordinate Industrial Innovation Pvt Ltd)_
_Scope: what makes a site, a page of copy or an image read as "AI-made"; illustration libraries and a house
illustration spec; where to find or how to generate imagery; one icon set shared by all three products._
_Stack assumed: Next.js + shadcn/ui + Tailwind. Type is decided: Archivo (text) + Atkinson Hyperlegible Next (data)._

**How to read the source labels** (same convention as report 10)
- **[fetched]**: I opened and read the page or file itself.
- **[search]**: from search-result summaries of the named page; not opened. Likely, but check before quoting.
- **[background]**: my prior knowledge, not checked this session. Verify before use.
- **[verified-data]**: counted or measured from the published npm packages, downloaded and unpacked on
  28 Nov 2026 (versions named in section 4).
- **[local]**: a skill or file in this repo.

---

## 0. Summary in twelve lines

1. "AI slop" in design is not one style. It is the set of **defaults a model reaches for when the brief leaves an
   axis free** (Anthropic calls it "distributional convergence"). The fix is a decision, not a filter.
2. The strongest evidence is a deterministic scan of 1,590 Show HN sites (April 2026): 22% hit four or more of
   16 slop patterns. Default shadcn/ui, Inter, centred heroes, purple, gradients and glass top the list.
3. Copy tells are measurable too: em dashes (~10× human rate), "not just X but Y" (~3×), triads (~4×), bold
   and bullet overuse, and a vocabulary of "delve, seamless, unlock, elevate, pivotal, testament".
4. The consolidated checklist in §1.3 has 90+ tells in nine groups, each with why and the fix.
5. People-illustration libraries (unDraw, Humaaans, Open Peeps, Blush, Storyset) are the visual signature of
   2018-2023 SaaS. **Do not use any of them.** unDraw's licence also forbids AI training and pack redistribution.
6. AID IoT needs a **technical drawing** house style ("field drawings"): exploded device views, isometric site
   cut-aways and mechanism diagrams, 1.5px ink line, max five colours, no characters, Archivo labels. Spec in §2.4.
7. For photos, the order is: own photos (with consent) → AI generation to our rules → paid stock with model
   and property releases → free stock only for textures. Mood platforms (Cosmos, Savee, Are.na, Pinterest)
   are reference only, never shipped.
8. AI image prompts need an **India accuracy** block (right-hand-drive vehicles, real site types, PPE, dust,
   light) and a **negative** block (no glowing networks, no holograms, no legible text, no insignia). §3.3.
9. A 20-point reject checklist for generated images is in §3.4.
10. Icons: **Tabler** is the recommended shared base (MIT, 6,563 icons, adjustable stroke, best domain
    coverage of the ten sets checked: radar, satellite, sensor, forklift, factory, temperature, gps, tank).
11. Rules: 24px grid, 2px padding, **1.5px stroke** (not the 2px Lucide/Tabler default), round caps and joins,
    2px corner radius, outline by default, filled only for selected/state. A custom AID device set is drawn to
    the same rules. Lighthouse tactical symbology (MIL-STD-2525 / APP-6 style) stays separate from icons.
12. Next: write `ANTI-SLOP.md` for the library, add copy and DOM lint to `npm run check`, draw 3 test field
    drawings and 12 custom icons, then show them in real screens in both modes.

---

## 1. AI slop: definitions and a consolidated checklist

### 1.1 What people mean by it

| Source | Definition or framing | Label |
|---|---|---|
| Anthropic, "Improving frontend design through Skills" | "Safe design choices, those that work universally and offend no one, dominate web training data … Without direction, Claude samples from this high-probability center … this creates what users call the 'AI slop' aesthetic." Names Inter/Roboto/Open Sans/Lato, purple gradients on white, flat solid backgrounds, minimal or scattered animation. https://claude.com/resources/articles/improving-frontend-design-through-skills | [fetched] |
| Anthropic cookbook, "Prompting for frontend aesthetics" (Oct 2025) | Without guidance output drifts to white and purple; gives a prompt block to append to CLAUDE.md. https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics | [search] |
| Anthropic `frontend-design` skill (local copy) | Five clusters: cream + serif + terracotta; near-black + one acid accent; broadsheet hairlines; the SaaS-card kit; "template chrome" (all-caps eyebrows, `A · B · C` meta strings, `WORD — fragment` labels, mono for small labels, `→` on every link). "Defaults rather than choices." `.claude/skills/frontend-design/SKILL.md` | [local] |
| Paul Bakaus, *impeccable* (Apache-2.0), `craft-floor.md` | "These are the category's defaults, not bans … Reaching for one when the axis is free means you were not deciding." Only one outright ban: an eyebrow/kicker above a heading. 62 deterministic detector rules (`npx impeccable detect`). https://github.com/pbakaus/impeccable · https://raw.githubusercontent.com/pbakaus/impeccable/main/.claude/skills/impeccable/reference/craft-floor.md | [fetched] |
| `design-taste-frontend` (tasteskill, local) | "LLMs default to clichés. Override these defaults proactively." Hard bans incl. em dash, section-number eyebrows, div-built fake screenshots, Lucide by default. `.claude/skills/design-taste-frontend/SKILL.md` §9 | [local] |
| Adrian Krebs, "Scoring Show HN submissions for AI design patterns" (20 Apr 2026) | Playwright + computed-style checks on 1,590 sites, 16 patterns, no LLM judge, ~5-10% false positives. 22% high (4+ patterns), 32% medium, 46% low. https://adriankrebs.ch/blog/design-slop/ | [fetched] |
| Hacker News discussion of the above | Default shadcn on ~23.5% of sites, gradients ~28%, centred titles ~23.5%; "every LLM reasons itself into the same choices"; counterpoint: "slop is not a distinct style, it can be overlaid on top of many others"; Bootstrap did the same in 2013. https://news.ycombinator.com/item?id=49290499 · https://www.gigazine.net/gsc_news/en/20260423-design-slop | [search] |
| Claude Code write-up (dev.to) | The same five icons recur: zap, shield-check, bot, sparkles, rocket. https://dev.to/alexander_mia_9/i-got-sick-of-my-claude-code-ui-slop-so-i-crystallized-it-into-a-go-cli-2hni | [search] |
| "Why every AI-built website looks the same: blame Tailwind's indigo-500" | The purple is Tailwind's old default button colour, learned from code. https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p | [search] |
| Kosta Canatselis, "Spot the slop" | "A typical AI dashboard looks like shadcn with a gradient"; also identical radii, uniform spacing, generic headlines, missing unhappy paths, identical fades. https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c | [fetched] |
| UX Collective, "AI design isn't ugly, it's fluent, and that's the problem" | The output is competent and smooth; sameness, not ugliness, is the failure. https://uxdesign.cc/ai-design-isnt-ugly-it-s-fluent-and-that-s-the-problem-131b2f4eb78c | [search] |
| Wikipedia, "Signs of AI writing" (WikiProject AI Cleanup) | Six categories: inflated significance, AI vocabulary, sentence patterns (copula avoidance, negative parallelism, rule of three), formatting (bold, em dash, markdown), chatbot residue, citations. Explicitly "signals, not proof". https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing | [fetched] |
| Pangram Labs, "9 signs of AI writing, backed by data" | Per 10,000 words, AI vs human: markdown/bold 12×, AI words 12×, em dash ~10×, bullets 9×, triads 4×, "not just X but Y" 3×, odd Unicode (≈) 3×, emoji 2×. https://www.pangram.com/signs-of-ai-writing | [fetched] |
| Laith0003 ux-skill, "Anti AI slop ban list" | 72 items across visual, type, layout, content, interaction, components. https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list | [fetched] |
| Euronews, Fox, Skylum, Digital Camera World on AI images | Poreless skin, uniform "Disney" light, rim light on every portrait, garbled text, fused hair and jewellery, waxy fabric; newer models fake grain, so old cues fade. https://www.euronews.com/2025/02/16/ai-slop-is-flooding-the-internet-this-is-how-can-you-tell-if-an-image-is-artificially-gene · https://blog.skylum.com/how-to-tell-if-a-photo-is-ai-generated/ · https://www.digitalcameraworld.com/features/generative-or-genuine-my-5-surefire-ways-to-spot-an-ai-generated-image | [search] |

**Working definition for the AID library.** A tell is any choice that (a) appears regardless of subject,
(b) could be swapped onto a competitor's page unchanged, and (c) carries no information about AID's products,
customers or sites. Removing it is not enough: replace it with a choice that only AID would make.

### 1.2 Why this matters more for AID than for a SaaS start-up
- The owner already rejected "navy + orange glow + device on a sweep + bento" (CLAUDE.md). That is slop for the
  industrial-IoT category, the same way purple-on-white is slop for SaaS. Every category has its own centre.
- Buyers in plants, fleets and the armed forces read sameness as "reseller" or "start-up that will not be here
  in five years". AID Defence's research (report 08) found every competitor dark and cinematic; that is the
  category centre to avoid there.
- Most of AID's imagery will be AI-generated. Image slop is therefore a daily risk, not an edge case.

### 1.3 Consolidated checklist (de-duplicated)

Source keys: **A** Anthropic blog/skill · **I** impeccable · **T** design-taste-frontend · **R** redesign-existing-projects
· **K** Krebs Show HN scan · **H** HN thread · **C** Canatselis · **W** Wikipedia Signs of AI writing · **P** Pangram
· **L** Laith0003 ban list · **E** AI-image explainers (Euronews, Skylum, DCW). "AID fix" is what our library will say.

#### Layout

| # | Tell | Why it reads as slop | AID fix | Src |
|---|---|---|---|---|
| L1 | Centred hero: badge, H1, sub, two equal buttons, over a gradient or mesh | The single most common landing composition; zero information about the subject | Open with the most characteristic thing in the subject's world: a real site, a device in place, a live reading. Left-aligned type, one primary CTA | A, K, T, L |
| L2 | Pill badge above the H1 ("New", "v2.0", "Now with AI") | Template chrome; version labels are dev-tool fixtures | Delete. Announcements go in a dated news item | K, T |
| L3 | Three equal cards, icon on top, heading, two lines | "Most generic AI layout"; cards used as the page structure | Group by real relationship: a mechanism diagram, a table, a sequence, a single large example | R, T, I, K, L |
| L4 | Bento grid of white-on-white cards | 2024-26 default for "features"; same weight everywhere | Only if cells differ in kind (photo, live data, diagram); otherwise a list | T, I |
| L5 | Hero-metric template: big number, small label, row of stats | Generic proof that proves nothing | A number only when sourced and specific, beside what it measures | A, I, K |
| L6 | Eyebrow/kicker label above every heading, often ALL CAPS and tracked | impeccable's only hard ban; costume of "designed" | Heading carries its own weight. Exception: Defence classification banners (functional) | A, I, T, K |
| L7 | Section numbers 01 / 02 / 03, "Step 1, Step 2" | Implies a sequence that is not there | Numbers only for a real process (install, commission, monitor) and name the step by its verb | A, I, T, L |
| L8 | Same section rhythm repeated; zig-zag image/text three times | Monotony; template stitched from one block | A page of 8 sections uses ≥4 layout families; max two zig-zags in a row | T |
| L9 | Split header: big headline left, small paragraph floating right | Filler right column | Stack, max 65ch, unless the right column carries a visual | T |
| L10 | Identical padding, card heights and radii everywhere | Flattens hierarchy | Spacing reflects weight; more space above a heading than below | C, I, R, L |
| L11 | Nested cards; cards wrapped around everything | Card is the lazy container | Cards only where elevation means grouping or interaction | I, L, R |
| L12 | Decorative hairline grids, crosshairs, rotated vertical text | Agency-portfolio costume | Lines only where they organise real content | T |
| L13 | "Trusted by" logo wall inside the hero; avatar row "Loved by 10,000+" | Borrowed credibility | Below the hero, named customers with permission, or nothing | T |
| L14 | "Scroll" cue, mouse-wheel icon | Adds nothing | Delete | T |
| L15 | Div-built fake dashboard or terminal in the hero | "#1 LLM-design tell" | Real product screen, a real component preview, or a photo | T |
| L16 | Dark-only page with mid-grey body text at borderline contrast | Common vibe-coded combination; fails AA | Light and dark designed together (owner rule), AA checked in `npm run check` | K, L |

#### Colour and gradients

| # | Tell | Why | AID fix | Src |
|---|---|---|---|---|
| C1 | Purple/indigo-to-blue gradient, "VibeCode purple" | Tailwind indigo-500 learned from code; most-recognised fingerprint | Brand colours from tokens only; no gradient as decoration | A, R, T, K, C |
| C2 | Gradients on everything, all at 45° | Decoration without meaning | At most one purposeful gradient (e.g. a real heat map, light falloff) | K, L |
| C3 | Gradient text in headlines | Emphasis faked with colour | Weight or size for emphasis | I, T, L |
| C4 | Glows, coloured box-shadows, zero-offset halos | Decoration posing as depth | Shadows have offset and blur, tinted from the surface; or no shadow | I, K, T, L |
| C5 | Glassmorphism on every panel | Translucency without a reason | Only where content really sits over imagery (e.g. a map overlay) | I, K, L |
| C6 | Navy + orange glow (industrial IoT centre), black + acid green, cream + terracotta (#D97757) | Category and model defaults | Colour routes chosen per brand from research; reject any that matches a cluster | A, CLAUDE.md |
| C7 | Grey text on a coloured surface | Muddy, often fails contrast | Tint secondary text from the surface hue | I |
| C8 | Several accents competing; warm and cool greys mixed | No system | One accent per brand, one grey family per mode | R |
| C9 | Status dots on every row, nav item and badge | Colour as ornament | Status colour only for real state, paired with shape and text (Astro pattern, report 03) | T |
| C10 | Untouched browser surfaces: selection, caret, scrollbar, focus ring | "Cheapest signal a page was built, not assembled" | Theme them from tokens | I |

#### Type

| # | Tell | Why | AID fix | Src |
|---|---|---|---|---|
| T1 | Inter (or Roboto, Open Sans, Lato, system) for everything | Highest-probability font | Already solved: Archivo + Atkinson Hyperlegible Next | A, I, K, R, T |
| T2 | LLM-favourite display faces: Space Grotesk, Geist, Instrument Serif, Fraunces | Second-order defaults | Not used (CONTEXT also rules out Manrope, Poppins) | K, T |
| T3 | One italic or serif word accented in a sans headline; one word in brand colour | "Commonest tell of a generated page" | Headline reads plainly; emphasis from the sentence | A, K, T |
| T4 | ALL CAPS labels and section headings | Template chrome | Sentence case. Caps only for classification banners and unit symbols where standard | A, K, R |
| T5 | Title Case On Every Heading | Generated or US-template feel | Sentence case (also British practice) | R, L |
| T6 | Monospace for small "technical" labels | Costume for "technical" | Mono only for code. Data uses Atkinson Hyperlegible Next with tabular figures | A, I |
| T7 | Only 400 and 700 weights; giant H1 that only screams | No hierarchy | A defined scale using 400/500/600/700 and size steps | R, T |
| T8 | `<br>`-split italic headline ("for thirty / *years.*") | Default "design move" | Natural line breaks with `text-wrap: balance` | T |
| T9 | Meta strings joined by middle dots, `A · B · C · D` | Template chrome | One separator per line at most; prefer columns | A, T |

#### Components (shadcn/ui defaults)

| # | Tell | Why | AID fix | Src |
|---|---|---|---|---|
| S1 | shadcn in its default state (zinc, 0.5rem radius, default ring, default Card) | ~23.5% of Show HN sites ship it uncustomised; instantly recognisable | Our tokens drive radius, colour, focus ring, shadow, type; components restyled before first use | K, H, T |
| S2 | Every Card = border + soft grey shadow `rgba(0,0,0,.1)` + white | The SaaS-card kit | Surface tint or spacing alone; border only when needed | A, R |
| S3 | One filled + one ghost button pair everywhere | Equal-weight choices | One primary; secondary as a text link | R, L |
| S4 | Accordion FAQ; three-tower pricing; 3-card testimonial carousel with dots | Copy-paste blocks | Only when the content needs it; prefer one strong quote with a name and role | R |
| S5 | Coloured bar down one side of a rounded box (callouts, alerts) | Krebs and impeccable both flag it | Full border, tint, or a leading icon and label | I, K, C |
| S6 | Spinners; sparklines and progress rings as filler | Placeholder for content | Skeletons shaped like the result; charts only with real data | I, R, L |
| S7 | Sun/moon toggle | Default affordance | System preference + a setting; Lighthouse needs a real night mode | R |
| S8 | Default chart library styling (Recharts grey grid, rainbow series) | Unbranded | Chart tokens from the library's dataviz rules | L |
| S9 | Modal for everything | Interruption without need | Inline edit, sheet, or page | I, R |
| S10 | Missing empty, error, loading, disabled states | "The demo always has data" | Every component ships its states | C, I, R |

#### Icons and emoji

| # | Tell | Why | AID fix | Src |
|---|---|---|---|---|
| I1 | Lucide, unchanged, at 2px | shadcn default; "the default AI icon choice" | Tabler at 1.5px + custom AID set (§4) | R, T |
| I2 | The five: zap, shield-check, bot, sparkles, rocket; shield = security, rocket = launch | Clichéd metaphors | Icons name the actual object: gateway, sensor, truck, route | H, R |
| I3 | Rounded-square tinted tile behind an icon above every heading | impeccable names it | Icon inline with the label, or none | I |
| I4 | Emoji as UI icons, in headings, ✅ checklists | ✅ is 167× more frequent in AI text | No emoji in product, site or collateral | P, T, L |
| I5 | Mixed icon sets and stroke weights | No system | One set, one stroke rule, lint it | R, L |
| I6 | Icons mixed with a clashing illustration system | Two visual languages | Icons and field drawings share stroke, caps and corners (§2.4, §4.4) | L |

#### Imagery

| # | Tell | Why | AID fix | Src |
|---|---|---|---|---|
| M1 | Glowing network mesh, nodes and lines over a city or globe; holograms; floating UI over a hand | The IoT category's stock cliché, and an AI default | Show the mechanism: the device, its cable, the place, the person using the reading | CLAUDE.md, [background] |
| M2 | Poreless skin, waxy fabric, uniform "Disney" light, rim light on every portrait | Classic generated look | Documentary light, real texture, imperfect framing | E |
| M3 | Garbled or fake text on signs, screens, labels | Generator artefact | Prompt "no text"; add real text later in layout | E |
| M4 | Robots, handshakes, "diverse team pointing at a screen" | Stock and AI cliché | People at work on a real task; faces optional | R |
| M5 | Teal-and-orange grade, lens flare, bokeh dots | Over-processed "cinematic" default | Natural colour, one light source, neutral grade | [background] |
| M6 | Decorative hero image that carries no information | Fills space | Every image answers "what is happening here?" | L |
| M7 | Same Unsplash photo competitors use | Recognisable stock | Generated or owned imagery; free stock for texture only | [background] |
| M8 | Geometric masks pretending to be cut-outs | Cheap version of the effect | A real alpha matte or no cut-out | I |
| M9 | Fake device that looks like ours | Misleading | A generated device is never presented as an AID product; real renders are composited in | CLAUDE.md |

#### Motion

| # | Tell | Why | AID fix | Src |
|---|---|---|---|---|
| N1 | Fade-and-slide-up on every section | "Read as AI-generated" | One authored moment per page (e.g. the device assembling on scroll) | A, I, L |
| N2 | Hover lift on every card | Scattered micro-interaction | Motion answers an action and shows what changed | A |
| N3 | Infinite loops: pulse, shimmer, float, marquee | Motion with nothing changing | Loops only for real live state (a receiving gateway) | T, L |
| N4 | Parallax on every section | Effect without meaning | At most one depth effect per page | L |
| N5 | Linear or default easing; long transitions for small actions | Mechanical | Token easing curves; short for UI, longer only for storytelling | I, L |
| N6 | No reduced-motion state | Accessibility failure | Designed reduced-motion state (owner rule) | T |
| N7 | Static page that claims to be "motion-led" | Half-built motion | Ship working motion or none | T |

#### Copy: words

Flag when used; block in lint when two or more appear in one paragraph. All from W, P, R, T, L unless noted.

| Group | Words and phrases | Fix |
|---|---|---|
| Hype verbs | unlock, unleash, elevate, empower, supercharge, revolutionise, transform, streamline, harness, leverage, reimagine, redefine | Concrete verb: "alerts", "logs", "cuts", "reports" |
| Smoothness | seamless(ly), effortless(ly), frictionless, intuitive, robust, cutting-edge, next-gen, state-of-the-art, world-class, best-in-class, game-changer | Say what is easy or fast and by how much |
| LLM vocabulary | delve, tapestry, testament, pivotal, crucial, intricate, meticulous, vibrant, enduring, landscape, realm, garner, bolster, foster, underscore, showcase, multifaceted, holistic, synergy, journey, navigate (figurative), quietly | Plain word or delete |
| Copula avoidance | serves as, stands as, boasts, features (for "has") | "is", "has" |
| Openers | In today's fast-paced world, In the world of, In an era of, Imagine a world, Whether you're … or …, Let's dive in, Certainly! | Start with the fact |
| Puffery | stands as a testament, plays a pivotal role, setting the stage, leaves an indelible mark, reflects broader | Delete the sentence or give the evidence |
| Vague authority | experts say, industry reports suggest, widely regarded | Name the source or cut |
| Fake-craft labels | "Quietly in use at", "Field notes", "From the field", "On our desks" (T) | Plain label ("Customers", "Writing") |

#### Copy: sentence patterns

| # | Pattern | Example | Why | Fix | Src |
|---|---|---|---|---|---|
| P1 | Negative parallelism | "It's not just a tracker, it's a fleet brain." "Not X, but Y." "Y rather than X." | ~3× human rate; sets up a straw man | State Y. Mention X only if a buyer really believes X | W, P |
| P2 | Triads | "Faster, smarter, safer." "Monitor, analyse, act." | ~4× human rate; feigns completeness | Use the number of items that exist; two or four is fine | W, P |
| P3 | Em dash as all-purpose joint | "Built for the field — and beyond." | ~10× human rate; the most-noticed tell | Brand copy: no em dashes. Use a full stop, comma, colon or brackets | P, T, W |
| P4 | Trailing "-ing" analysis clause | "…, highlighting our commitment to quality." | Pseudo-insight | Delete the clause | W |
| P5 | Rhetorical question then answer | "The result? Zero spoilage." | Formula | Say the result with its number and source | [background] |
| P6 | Uniform 8-20 word sentences in a row | Monotone rhythm | Recent-model fingerprint | Vary length; let one sentence be long | W |
| P7 | Bold scattered through prose; bullets where a sentence would do | Markdown residue (12×, 9×) | Prose for reasoning, lists for real lists, bold for one key term at most | P, W |
| P8 | "Whether you're a X or a Y" | Fake breadth | Name the one reader this page is for | [background] |
| P9 | Formulaic closers: "Future outlook", "Despite these challenges", "The bottom line" | Essay template | End with the action ("Tell us the problem") | W |
| P10 | Exclamation marks, "Oops!" errors, apologetic errors | Wrong tone | Errors say what happened and how to recover | A, R |
| P11 | Slogan with no explanation | Interchangeable | Every line passes the "would our CEO say this aloud?" test | C, L |

#### Data and claims

| # | Tell | Why | AID fix | Src |
|---|---|---|---|---|
| D1 | Round or perfect numbers: 99.9% uptime, 10x faster, 50% savings | Look invented | Only claims in the claims register (report 06) with test report and date | R, T, L |
| D2 | Invented "messy" numbers (47.2%) to look real | The opposite slop: still made up. Note: T and R recommend this for placeholders; never ship it | Placeholders are visibly placeholders (`[value]`) until replaced by a sourced figure | T, R |
| D3 | John Doe, Acme, Nexus, SmartFlow; same avatar twice | Placeholder residue | Real customers with permission, or realistic Indian names clearly marked as sample in demos | R, T, L |
| D4 | Fake logos, fake testimonials, "Trusted by 500+ companies" | Unverifiable | Named, permissioned, dated | L |
| D5 | Fake version and sync strings ("v0.6.2", "last sync 4s ago") on marketing pages | Dev-tool costume | Delete; in product UI use real values | T |
| D6 | Fake precision spec tables for hardware | Invented engineering | Specs from `docs/PRODUCT-FACTS.md` only | T |
| D7 | Charts with no units, no source, no date | Decoration | Every chart: unit, source, period | [background] |

### 1.4 Where the sources disagree, and the AID position

| Question | Disagreement | AID position |
|---|---|---|
| Em dash | T bans it outright; W and P say it is a signal, not proof; it is legitimate typography | Ban in brand copy (site, product, collateral, social) because a binary rule is easy for agents to follow and the cost is low. Long-form research docs are exempt |
| Hand-drawn icons and SVG | T bans hand-rolled SVG icons; I requires "a real library or authored SVG" | LLMs must not improvise icon paths. A designer draws custom AID icons to the §4.4 spec; agents only use the published set |
| Lucide | R and T: avoid; shadcn default | Not used (see §4) |
| Grain, glass, mesh gradients | R suggests grain, "true glassmorphism", mesh gradients as upgrades; I and L call glass and gradients tells | No decorative glass or mesh. Grain only as part of a photographic look, never as a fix for flat design |
| "Messy" data | T and R suggest fake organic numbers | Never in shipped work (D2) |
| Eyebrows | I: hard ban; A: avoid; T: plain-language eyebrows allowed | No eyebrows. Defence classification banner is a functional element, not an eyebrow |
| Inter | T allows it for public-sector/accessibility briefs | Moot: Archivo is decided |
| Staggered entry | R recommends staggered reveals; A and I say identical entrances read as AI | One orchestrated moment per page; no per-section default entrance |

### 1.5 Making it enforceable (proposal)
1. **Copy lint** in `npm run check` for brand files and templates: regexes for the word list above, `—` and
   `–` (as separators), `!` in UI strings, `not (just|only) .* but`, `it'?s not .*, it'?s`, emoji ranges, Title Case
   headings. Report, do not auto-fix.
2. **DOM lint** for site builds, modelled on Krebs's 16 checks and impeccable's detector: font-family Inter,
   gradient text (`background-clip: text`), one-sided coloured borders on rounded boxes, uniform radius,
   badge above H1, emoji in nav, ALL CAPS headings, body contrast. impeccable's CLI could be run directly
   (Apache-2.0) [search: `npx impeccable detect --list-rules`; not run here].
3. **LLM judge** last, with this checklist as its rubric (report 04's three-layer QA).

---

## 2. Illustration libraries and a house style

### 2.1 When AID uses illustration at all
- **Photography (AI-generated or owned)**: the place and the people (a cold store, a depot, a plant floor).
- **Illustration ("field drawings")**: what a photo cannot show: inside a device, signal paths, how the
  pieces connect, a whole site at once, a process over time.
- **Data visualisation**: real or sample readings. Never illustration pretending to be data.
- **Icons**: navigation and labels only (§4).

### 2.2 Survey

| Library / style | Licence (summary) | Style | AI use of the assets | Fit for AID IoT | Label |
|---|---|---|---|---|---|
| unDraw (Katerina Limpitsouni) | Free, commercial, no attribution. Forbids compiling a competing service, distributing packs, scraping; **AI training, fine-tuning, testing or adding to datasets prohibited** without written permission. https://undraw.co/license | Flat people + one accent colour, rounded, friendly | Prohibited | **No.** The default 2019-23 SaaS illustration; the licence also blocks using it as a style reference set for a model | [fetched] |
| Humaaans (Pablo Stanley) | CC0. https://www.humaaans.com/ | Mix-and-match flat people, "Corporate Memphis" adjacent | Allowed (CC0) | **No.** Characters are the cliché | [fetched] |
| Open Peeps (Pablo Stanley) | CC0; 584,688 combinations; B/W hand-drawn. https://www.openpeeps.com/ | Sketchy hand-drawn people | Allowed | **No.** Playful, consumer; wrong for defence and industrial buyers | [fetched] |
| Blush (Pablo Stanley et al.) | Free use incl. commercial, no credit required; no resale or redistribution, no merchandise, no competing service; artist keeps ownership. https://blush.design/license | Many artists' collections, mostly characters | Not stated | **No** for brand style; artist ownership makes "house style" impossible | [fetched] |
| Storyset (Freepik) | Free **with attribution**, or attribution-free with Flaticon Premium; no resale, no use in logos, no databases/collections. https://storyset.com/terms | Flat scene illustrations, animated | Not stated | **No.** Widely recognised Freepik look; attribution on a premium site is a tell in itself | [fetched] |
| IRA Design (Creative Tim) | MIT per Creative Tim and Product Hunt (LICENSE.md not opened). https://creative-tim.com/tools/ira-design | Gradient characters, 11 characters, 16 objects, 15 backgrounds | Allowed if MIT | **No.** Gradient illustration is itself a tell (C1, C2) | [search] |
| Lukasz Adam | "CC0 license (MIT license)", no attribution; ~118+ items; stated aim: designs that do not look "like pure AI". https://lukaszadam.com/illustrations | Mixed: flat, outline, retro | Allowed | **No** as a system (no single style); fine for internal decks | [fetched] |
| 3dicons (realvjy) | CC0, 1,440+ 3D icons with .blend/.fbx sources. https://3dicons.co | Soft clay 3D icons | Allowed | **No.** The soft-3D emoji look is the 2022-24 web default | [search] |
| Spline community | Per-file; Spline's page does not state one licence; one secondary source says MIT. https://spline.design/solutions/3d-icons | Real-time 3D scenes, glassy | Varies | **Tool yes, community assets no.** Use Spline to build our own device scenes from CAD | [search] |
| IBM Design Language, isometric style | Reference only (IBM's brand). "The most spatial and realistic type of illustration at IBM", used for human-technology relationships. https://www.ibm.com/design/language/illustration/isometric-style/usage | Isometric, 30°, precise, cool palette | Not a library | **Learn from it.** Closest public precedent for technical explanation at enterprise scale | [search] |
| ZEISS brand portal, isometric design | Reference only. For "how things work", how components fit, processes. https://brand.zeiss.com/en/brand-design-elements/illustrations/isometric-design | Isometric technical | Not a library | **Learn from it** | [fetched] |
| Technical line / blueprint (patent drawings, service manuals, Teenage Engineering manuals, iFixit exploded views) | Reference; patents are public documents; manuals are copyrighted | Black line, hatching, callout numbers, leader lines | Do not train on copyrighted manuals | **Yes, as the model for our style** | [background] |
| Exploded-view technical illustration | Technique, not a library | Parts separated along one axis, alignment lines dashed | n/a | **Yes.** Shows AID's hardware honestly; animates well on scroll (owner wants 3D/scroll storytelling) | [background] |
| Stripe / Linear-style abstract diagram illustration | Their own brand work; not licensable | Stripe: precise isometric product diagrams, thin lines, restrained gradients; Linear: dark, glassy abstract 3D | n/a | **Learn the discipline, not the look.** Copying Linear's dark glass is now a tell | [background, not verified: search found no primary source on either company's illustration process] |
| Icons8 Ouch!, DrawKit, Absurd Design, Manypixels | Each has its own terms; several require attribution on the free tier | Mostly character-led | Check each | **No** for the same reasons as unDraw | [background, unverified] |

**Verdict.** No off-the-shelf illustration library fits. Every character library is a recognisable "startup"
signature (often called "Corporate Memphis" or "Alegria", after Facebook's 2017 system [background]), and the
technical styles that fit AID are not sold as libraries. AID needs its own small, rule-based style that a
designer and an AI tool can both produce. The libraries are useful only for what they teach.

### 2.3 What to learn from the references

| Attribute | What the references do | AID choice |
|---|---|---|
| Stroke weight | Character libraries: no stroke or 2-3px; IBM isometric and patent drawings: thin uniform line; exploded views: heavier outer contour, thinner inner detail | Two weights only: **1.5px** contour and detail; **0.75px** for hatching, dimension and leader lines (at 1× on a 1200px-wide artboard) |
| Corners | unDraw/Humaaans: very round; technical: sharp or small radii | Same as icons: **2px** on shapes ≥8px, 1px below; sharp where three lines meet |
| Caps and joins | Mixed | **Round** caps and joins, to match the Tabler icon base |
| Palette count | unDraw: 1 accent + greys; IRA: 5-stop gradients; IBM: restricted cool set | **Five maximum**: ink, paper, one neutral tint, one brand accent, one signal colour reserved for data/alerts |
| Fills | Flat or gradient | **Flat tints only**, 10-20% of ink or accent. No gradients, no drop shadows, no glow |
| Perspective | Flat, isometric, or loose 3D | **Three** allowed: orthographic front/side (devices), true isometric 30° (sites, systems), exploded along one axis (hardware). Never free perspective in drawings |
| Detail level | Characters: low; manuals: high | **Medium**: enough to recognise the real device (ports, antenna, mounting), never invented detail. Draw from CAD or photos of real products |
| People | Central in libraries | **No characters.** A hand or a silhouette only when the action needs it (installing, reading a screen). No faces |
| Text | Libraries: none; manuals: numbered callouts | **Labels in Archivo**, values in Atkinson Hyperlegible Next |
| Motion | Lottie loops | Draw-on strokes, explode/assemble on scroll, one moment per page; reduced motion = final assembled state |

### 2.4 Proposed AID IoT illustration spec: "Field drawings" (draft for owner review)

**Purpose.** Explain how AID hardware and software work in a real place. A field drawing should look like it
came out of a good service manual, not a marketing kit.

**Four drawing types**

| Type | Use | Perspective | Example |
|---|---|---|---|
| F1 Device | Datasheets, product pages | Orthographic front, side, or ¾ only if from a CAD render | Gateway front with ports labelled |
| F2 Exploded | Product story, scroll sequence | Exploded along the device's own axis, parts aligned by dashed 0.75px lines | Sensor: housing, PCB, battery, gasket, mount |
| F3 Site cut-away | Solution pages, brochures | True isometric (30°), cut-away roof or wall | Cold store with three sensors, a gateway, and the signal path to the cloud |
| F4 Mechanism | "How it works" | Flat 2D diagram on the same grid | Reading → gateway → platform → alert on a phone |

**Construction**
- Grid: 8px base on artboards of 1200, 1600 or 2400px width; isometric grid at 30° for F3.
- Line: 1.5px contour and detail, 0.75px secondary; scale both with the artboard (2400px = 3px / 1.5px).
- Caps and joins round; corner radius 2px (≥8px shapes), 1px (smaller).
- Fills: flat tints from tokens (`illustration.fill.neutral`, `illustration.fill.accent`); max 20% coverage of
  accent per drawing.
- Signal colour (from the status token family) only where the drawing shows data or an alert, and paired with a
  shape or label, never colour alone.
- Connections and signal paths: solid 1.5px for wired, dashed 1.5px (4/4) for radio, never glowing, never
  curved "network" arcs across a sky.
- Light and dark: ink and paper swap via tokens; tints recalculated per mode; checked in both modes.
- Export: SVG with `currentColor` and CSS variables; a PNG fallback only for Slides and Canva.

**Labels**
- Archivo 500, 12-14px at 1×, sentence case, ink colour; leader lines 0.75px ending in a 3px dot on the part.
- Values (temperatures, distances, battery) in Atkinson Hyperlegible Next with tabular figures and units
  (`4.2 °C`, `12 km`).
- Numbered callouts only for a real assembly or process sequence (L7).
- Labels are live text in the SVG so they can be translated (Hindi later) and read by screen readers.

**People**
- AID IoT: hands or a simplified silhouette when needed; no faces, no characters, no mascots.
- AID Defence: no people at all, no real units, no weapons; schematic level only for public pages (three-tier
  disclosure, report 08).

**AID Defence and Lighthouse variant.** Same construction and line weights (shared core), colder palette
from the Defence tokens, more white space, and tactical symbology instead of drawn vehicles where a map is
shown. Night-mode drawings use the Lighthouse night palette.

**Do and don't**

| Do | Don't |
|---|---|
| Draw from a real CAD model, photo or site plan | Invent ports, antennas or screens |
| Show one mechanism per drawing | Put the whole platform in one hero |
| Keep the accent to what the reader should look at first | Colour every part |
| Let the drawing explain without the caption | Add sparkles, glows, floating particles, isometric "data cubes" |

**Generating field drawings with AI.** Raster models are poor at consistent line weight and exact geometry.
Use them only for composition sketches; the final art is drawn in Figma (or traced from CAD) to this spec.
Prompt for a sketch:

> Technical isometric line drawing, 30-degree true isometric projection, uniform thin black ink lines of one
> weight, round line ends, flat pale grey fills, one muted accent colour on [the sensor], white background,
> service-manual style, no shading, no gradients, no glow, no people, no text, no logos. Subject: [a
> cold-storage room for produce in Pune with three wall-mounted temperature sensors and one gateway near the door].

Reject a sketch if it shows: perspective that is not isometric, varying line weights, invented lettering,
glowing lines, extra devices, or decorative particles.

---

## 3. Imagery reference platforms and generation rules

### 3.1 Platforms

| Platform | What it is | Licence summary | AI notes | India coverage | Use when | Label |
|---|---|---|---|---|---|---|
| Unsplash | Free photos | Free commercial and non-commercial use, no permission, credit appreciated; cannot sell without significant modification; cannot compile a competing service. https://unsplash.com/license | Licence page does not mention AI training | Moderate, lifestyle-heavy | Textures, skies, abstract material; never a hero | [fetched] |
| Pexels | Free photos, video | Free, credit optional, edit freely; no negative depiction of identifiable people, no selling unaltered copies, no implied endorsement, no redistribution on stock sites, not as a trademark. https://www.pexels.com/license/ | Not stated on summary page | Moderate | As Unsplash; video b-roll textures | [fetched] |
| Pixabay | Free photos, vectors, video | Free, no attribution; no standalone resale; **no commercial use of content with recognisable trademarks**; check other rights (privacy, moral). https://pixabay.com/service/license-summary/ | Contains AI-generated uploads [background] | Moderate | Last resort; check every image for logos | [fetched] |
| Adobe Stock | Paid stock + Firefly | Standard/extended licences; Firefly trained on Adobe Stock and open data, Adobe offers IP indemnity for Firefly output (enterprise) | GenAI content is labelled in search [background] | Good | Licensed people and sites with releases; Firefly edits | [search] |
| Getty Images / iStock | Paid stock | Royalty-free and rights-managed; editorial images have no model/property release and cannot be used commercially. https://www.gettyimages.in/faq/basics | "Generative AI by Getty Images" trained on licensed content, with indemnity (terms differ by product) | Strong editorial India; India site in INR | Licensed hero people shots when generation fails; never editorial in ads | [search] |
| Shutterstock | Paid stock + AI generator | Standard/enhanced licences | Offers an AI generator with indemnity on enterprise plans [background, unverified] | Good | Bulk industrial and logistics scenes | [background] |
| Dreamstime | Paid + free section | Royalty-free; free section has own terms [background] | Unknown | Large Indian contributor base [background, unverified] | Budget alternative to Adobe/Getty | [background] |
| ImagesBazaar | Indian stock agency (Mapsofindia group) | Paid, INR pricing; one third-party source lists from ₹500/image; release status not confirmed. https://licenseorg.com/guide/regional/imagesbazaar | Unknown | "Largest collection of Indian stock images" (self-description) | Indian people, offices, festivals; check release per image | [search] |
| Pond5 | Mostly stock video, also photos | Royalty-free, per-clip | Unknown | Some Indian footage; **"Pond5 India" as a separate source not found** | Real-world b-roll when generated video looks fake | [background, unverified] |
| Alamy | Large stock incl. editorial | Licences by use. https://www.alamy.com/licenses-and-pricing.aspx | Unknown | Strong Indian editorial | Reference for real locations; editorial only | [search] |
| Wikimedia Commons | Free-licence media | Per-file CC licences; attribution usually required | n/a | Good for real Indian places, vehicles, infrastructure | **Reference for accuracy** (what an Ashok Leyland cab, a PEB shed, a toll plaza look like) | [background] |
| PIB, Ministry of Defence, ISRO media | Government photo releases | Government copyright; reuse terms vary; implies endorsement risk | n/a | Authoritative | Reference only for Defence accuracy; **never** on AID Defence pages | [background] |
| Cosmos | Curated visual inspiration (Pinterest-like, designer-focused) | You save others' work; no reuse rights | n/a | n/a | Mood boards for the team | [search] https://www.cosmos.so |
| Savee | Curated designer moodboards | No reuse rights | n/a | n/a | High-quality reference boards | [search] |
| Are.na | Research boards mixing images, links, text, PDFs | No reuse rights | n/a | n/a | Collecting evidence with notes (good for agents too) | [search] |
| Pinterest | Mass inspiration | No reuse rights; heavy AI-image contamination [background] | n/a | Large | Broad first pass only; verify any "real" image elsewhere | [background] |
| Own photography | Phone photos from AID sites and demos | Owned; needs consent and site permission | n/a | Exact | **First choice** whenever a customer allows it; even unusable photos are the best reference for generation | n/a |

Sources for the mood-platform comparison: https://www.creativebloq.com/creative-inspiration/the-best-pinterest-alternatives-in-2026 ·
https://savedelete.com/article/best-pinterest-alternatives/ [search]. Getty/Adobe AI indemnity:
https://www.axios.com/2023/09/25/getty-images-ai-creation-tool · https://techcrunch.com/2023/06/26/adobe-indemnity-clause-designed-to-ease-enterprise-fears-about-ai-generated-art/ [search; 2023 coverage, terms may have changed].

### 3.2 Decision order
1. **Own photo** of a real AID install, with written customer consent and faces and plates removed.
2. **AI generation** to the rules in §3.3, with the prompt sidecar file already used in `assets/imagery/generated/`.
3. **Paid stock with model and property releases** (Adobe Stock, Getty/iStock, ImagesBazaar), when people
   must be recognisable and generation keeps failing. Never editorial images in marketing.
4. **Free stock** only for textures, skies, materials, backgrounds. Never people at work in a hero.
5. **Reference platforms** never ship. They inform prompts and art direction.

### 3.3 Prompt rules for AI image generation in the AID style

Build every prompt in this order (the existing iot-1 and def-1 prompts already follow it):

`[shot type] of [real place, named city or region] · [what is happening, one action] · [the AID mechanism in
frame: device, cable, screen] · [people: role, PPE, face in or out of frame] · [light: source, time, weather] ·
[lens and depth] · [colour and grade] · [negatives]`

**Shot and lens**
- AID IoT: "documentary photograph", 35mm or 50mm, eye level or chest height, shallow but not extreme depth
  of field, slightly imperfect framing. Detail shots: 85-100mm macro of the device in place.
- AID Defence: "minimal studio render" or "wide documentary photograph, placeless terrain", 50-85mm,
  people obscured or absent (stance in `STRATEGY-CONTRAST.md`).

**Light**
- One named, motivated source: "soft daylight from a high window", "overcast afternoon", "sodium street light
  at night", "fluorescent tube light in a shed". Never "cinematic lighting", "dramatic lighting", "volumetric".
- Allow real conditions: haze, dust, monsoon wet, glare on a windscreen.

**India context accuracy**

| Topic | Write in the prompt | Avoid |
|---|---|---|
| Vehicles | Right-hand-drive Indian trucks and buses, boxy cab, unbranded, plates blank or out of focus; reefer trucks with plain white boxes | Left-hand drive, US semis, branded cabs (Tata/Ashok Leyland logos), readable plates |
| Roads and depots | Left-hand traffic, NH-style dual carriageway, dhaba or fuel stop, depot yard with dust | Freeway signage, snow |
| Sites | Pre-engineered steel sheds, cold stores with PUF panels, pharma clean rooms, textile mills, dairy chilling centres, solar fields | Glossy European factories, robot arms everywhere |
| Electrical | Grey DIN-rail panels, three-phase distribution boards, cable trays, conduit | Glowing wires, server racks in a plant |
| People | Indian workers of varied skin tone, age and build, hi-vis vest, hard hat, safety shoes, gloves; women supervisors and technicians; ordinary clothes under PPE | Stereotyped costume, everyone smiling at camera, identical faces, "diverse team pointing at a screen" |
| Place names | Pune, Chakan, Manesar, Sriperumbudur, Hosur, Bhiwandi, Vizag port | Generic "Indian city" with cliché temples behind a factory |
| Weather | Hot, humid, monsoon grey, winter fog in the north | Uniform blue sky in every image |
| Text | No text at all; signage blurred or absent; add real text later in layout (Devanagari or regional script only by a designer) | Generated Hindi or English text (always garbled) |

**The AID mechanism**
- Put the device, its cable or its screen in frame (owner review of iot-3: "regenerate with the sensor in
  front"). A generated device is a stand-in; never caption it as an AID product. For product pages, composite
  a real render into the generated scene.

**Colour and grade**
- "Natural colours, neutral grade, true whites." No teal-and-orange, no heavy contrast, no lens flare.

**Negative block (append to every prompt)**
- "No text, no logos, no watermarks, no insignia, no glowing lines or network overlays, no holograms, no floating
  interface, no robots, no lens flare, no neon, no extra limbs." Defence adds: "no weapons, no uniforms with
  insignia, no flags, no real units, no identifiable faces."

**Consistency**
- Fix aspect ratios per use (16:9 hero, 4:5 social, 3:2 brochure).
- Keep a seed or a reference image per series where the tool allows; record tool, model, date and review in the
  sidecar `.md` (current practice in `assets/imagery/generated/README.md`).
- Keep provenance: retain C2PA/Content Credentials metadata where the tool adds it [background], and disclose
  AI generation in the image credit or site footer if the owner decides to (open question).

### 3.4 Reject checklist for a generated image (any "fail" = regenerate)

| # | Check | Fail if |
|---|---|---|
| 1 | Hands and fingers | Extra, fused, bent wrongly, holding nothing |
| 2 | Faces | Waxy, poreless, identical across people, uncanny eyes |
| 3 | Text | Any legible or pseudo-text on signs, screens, labels, plates |
| 4 | Logos and insignia | Any brand, flag, unit badge, real vehicle badge |
| 5 | Vehicle side | Left-hand drive, wrong side of road |
| 6 | Device | Invented ports, impossible antennas, screens floating in air, looks like a competitor's product |
| 7 | Cables and mounting | Cables that go nowhere; sensor not attached to anything |
| 8 | Physics | Shadows from more than one sun, reflections that do not match |
| 9 | Light | "Disney" even light, rim light on every subject, volumetric god-rays indoors |
| 10 | Grade | Teal-and-orange, over-saturated, HDR halos |
| 11 | Glow | Any network lines, particles, holograms, data overlays |
| 12 | Place | Not recognisably Indian when the prompt named an Indian site, or cliché India (temples, rickshaws as decoration) |
| 13 | PPE | Workers without PPE on an industrial site; PPE worn wrongly |
| 14 | People | Posed smiling at camera; stereotyped clothing |
| 15 | Clutter | Duplicated objects, melted crates, repeating textures |
| 16 | Story | Cannot answer "what is happening here and where is the AID part?" in one sentence |
| 17 | Crop | Key subject in the area the layout will cover with text |
| 18 | Both modes | Image does not hold on a dark surface or on a light one where it will be used |
| 19 | Defence | Any weapon, uniform insignia, identifiable face, real place |
| 20 | Resolution | Under 2× the display size; visible upscaling artefacts |

---

## 4. Icons across AID IoT, AID Defence and Lighthouse

### 4.1 Comparison

Package versions inspected on 28 Nov 2026: `lucide-static` 1.83.0, `@phosphor-icons/core` 2.1.1,
`@tabler/icons` 3.53.0, `heroicons` 2.2.0, `iconoir` 7.12.2, `@radix-ui/react-icons` 1.3.2, `@carbon/icons`
11.92.0, `@hugeicons/core-free-icons` 4.4.0, `@material-symbols/svg-400` 0.49.0 (licence only).

| Set | Grid | Stroke / construction | Icons | Weights / styles | Licence | Notes | Label |
|---|---|---|---|---|---|---|---|
| Lucide | 24 | 2px stroke, round caps and joins, 2px radius, 1px min padding (design guide) | ~2,140 (tags.json) | 1 outline; stroke adjustable, `absoluteStrokeWidth` option | ISC | shadcn default; Feather descendant | [verified-data] + [fetched] https://lucide.dev/guide/design/icon-design-guide |
| Phosphor | 256 viewBox (designed for 16px legibility) | Expanded fills per weight; stroke not adjustable beyond the 6 weights | 1,512 per weight | Thin, Light, Regular, Bold, Fill, Duotone | MIT | Best family of weights; fewer domain glyphs | [verified-data] |
| Tabler | 24 | 2px default stroke, round caps and joins, `stroke-width` adjustable in CSS/props | 6,563 total: 5,509 outline + 1,054 filled | Outline + Filled | MIT | Largest open set with domain depth | [verified-data] |
| Heroicons (Tailwind Labs) | 24 outline/solid, 20 solid, 16 solid | 1.5px stroke (24 outline) | 324 | Outline, Solid, Mini, Micro | MIT | Too small a set for AID domains | [verified-data] |
| Iconoir | 24 | 1.5px stroke | 1,383 (288 also solid) | Regular, Solid | MIT | Good drone family; gaps in industrial | [verified-data] |
| Radix Icons | 15 | Filled 1px-look on 15px | 318 | 1 | MIT | UI chrome only | [verified-data] |
| Material Symbols | 24 (opsz 20-48) | Variable font: fill, weight 100-700, grade, optical size | ~3,000+ [background] | Outlined, Rounded, Sharp × axes | Apache-2.0 | Very recognisable as Google | [verified-data licence], [background count] |
| IBM Carbon | 32 (16, 20, 24 derived) | Filled outlines; 2px lines at 32, **square ends, sharper corners** | 2,644 at 32 (68 extra 16px-only) | 1 | Apache-2.0 | Strong industrial, weather, IoT, military navaid; looks like IBM | [verified-data] |
| Hugeicons (free) | 24 | 1.5px stroke rounded | ~5,400 exports (free "stroke rounded" only) | 1 free; Pro has more styles [background] | MIT (free) | Large, but free tier is one style; Pro paid | [verified-data] |
| Streamline | Varies by family | Varies | Very large (tens of thousands) [background] | Many families | Free tiers often need attribution; Pro paid [background, unverified] | Good for a one-off glyph, not a base | [background] |

### 4.2 Domain coverage (exact-name check on the unpacked packages)

"Yes" = an icon with that meaning exists by name; variants in brackets. Substring false positives removed by hand.

| Concept | Lucide | Phosphor | Tabler | Iconoir | Carbon | Hugeicons free |
|---|---|---|---|---|---|---|
| Truck / bus | yes | yes | yes (8 truck variants) | yes | yes | yes (incl. tanker-truck) |
| Tractor / forklift | yes / yes | yes / no | yes / yes | no / no | no / no | no / yes |
| Drone | yes | yes | yes | yes (6 status variants) | yes (4) | no |
| Thermometer / temperature °C | yes / no | yes / no | yes / yes (celsius, plus, minus, snow) | no / yes | no / yes (celsius, soil) | yes / yes |
| Humidity / droplet | no / yes | no / yes | no / yes (28 droplet variants) | no / yes | yes / no | yes / yes |
| Gauge | yes | yes | yes | no | no | yes |
| Signal / Wi-Fi / antenna | yes | yes / no antenna | yes (antenna-bars) | yes | yes | yes |
| Cell tower / radio tower | radio-tower | cell-tower | building-broadcast-tower | tower | cell-tower | electric-tower |
| Battery levels | yes | yes (17) | yes (23) | yes | yes | yes |
| Map / pin / route / gps | yes / yes / yes / no | yes / yes / no / yes | yes / yes / yes / yes | yes / yes / no / yes | yes / yes / yes / no | yes / yes / yes / yes |
| Satellite | yes | no | yes | no | yes (6) | yes |
| Radar | yes | no | yes | no | yes (incl. satellite-radar) | yes |
| Factory / warehouse | yes / yes | yes / yes | yes / yes | no / no | no / yes | yes / no |
| Sensor | no | no | photo-sensor only | no | yes | no |
| Cpu / chip | yes | yes | yes | yes | yes | yes |
| Crosshair / target | yes | yes | yes | no | yes | yes |
| Tank (armoured) | no | no | yes | no (gas-tank only) | yes | no |
| Military | no | medal only | military-rank, military-award | no | military-camp, navaid-military, user-military | no |
| Binoculars | yes | yes | yes | no | yes | no |

[verified-data]. Read: Tabler and Carbon cover the most of AID's three domains; Phosphor and Iconoir have clear
gaps in radar, satellite, sensor and military. No set has AID's own devices, so a custom set is needed in any case.

### 4.3 How to make icons look non-generic
1. **Change the stroke.** 2px round-cap outline at 24px is the Feather/Lucide/Tabler signature. 1.5px reads finer
   and more "instrument". Do it once, in the wrapper component, never per icon.
2. **Name objects, not virtues.** No shield for security, rocket for launch, sparkles for AI, zap for speed (I2).
   The icon is the thing: a gateway, a reefer truck, a route.
3. **Draw the domain set yourself.** AID's devices, sensor types, NAVIC receiver, convoy, cold room: 20-40 custom
   glyphs that no competitor has, in the base set's construction.
4. **Use icons less.** No icon above every heading (I3); icons for navigation, status and dense UI, not decoration.
5. **Pair state with shape.** Filled variant for selected or active; status icons carry shape as well as colour
   (Astro pattern, report 03).
6. **Theme the surroundings.** Icon colour from `currentColor` and tokens; icon-to-text gap and alignment fixed
   in the component.

### 4.4 Recommendation: Tabler as the one shared base

**Why Tabler**
- Widest domain coverage of the ten sets for IoT (sensors, temperature, droplets, forklift, factory, gauge),
  fleet (truck, bus, route, gps) and defence (radar, satellite, tank, crosshair, binoculars, drone).
- Stroke is a real SVG stroke, so the AID 1.5px weight is one prop (`stroke={1.5}` in `@tabler/icons-react`) or
  one CSS rule, and custom icons can be drawn as editable strokes in Figma.
- MIT, tree-shakable React package, outline + filled pairs for state.
- shadcn supports it as an `iconLibrary` choice in `components.json` (with Lucide, Phosphor, Hugeicons,
  Remix) [search: https://shadcnstudio.com/blog/shadcn-components-json-explained/ ; confirm against
  https://ui.shadcn.com/docs/components-json before relying on it].

**Why not the others**
- Lucide: the shadcn default and the most recognisable AI icon set (I1).
- Phosphor: beautiful weights, but missing radar, satellite, sensor and °C; strokes are expanded so custom
  weights are harder. Runner-up for AID IoT marketing only; rejected for the shared core.
- Carbon: best for Lighthouse (square ends suit a tactical UI, military navaid icons), but filled-outline
  construction and a strong IBM identity. Use it as **a source of metaphors** for custom Lighthouse icons, not
  as a dependency.
- Hugeicons free: one style; the Pro set is paid. Heroicons and Radix: too small. Material Symbols: reads as Google.

**Rules (shared by all three products)**

| Rule | Value | Note |
|---|---|---|
| Grid | 24 × 24 | Tabler native |
| Live area | 20 × 20 (2px padding) | Keylines: circle Ø20, square 18, landscape 20 × 16, portrait 16 × 20 [background; check against Tabler's Figma template] |
| Stroke | 1.5 at 24px | AID house weight; Tabler default is 2 |
| Rendered stroke by size | 16px → stroke 2 (renders ~1.33px); 20px → 1.75 (~1.46px); 24px → 1.5; 32px → 1.25 (~1.67px) | Keeps rendered weight within 1.3-1.7px so small icons do not vanish and large ones do not go heavy. Tokenise as `icon.stroke.<size>` |
| Caps and joins | Round | Tabler native; matches field drawings |
| Corner radius | 2px on shapes ≥8px, 1px below, sharp where three lines meet | Same rule as Lucide's guide, so it is well documented |
| Gaps | ≥2px between separate elements | Legibility at 16px |
| Style per state | Outline default; Filled for selected, active, and status badges | Never mix outline and filled in one row unless it marks state |
| Colour | `currentColor` only; status colours from tokens, always with shape or text | No two-tone icons in product UI |
| Sizes | 16 (dense tables), 20 (UI default), 24 (navigation, site), 32 (feature, print) | 44px touch target regardless of glyph size (WCAG 2.2 AA, owner rule) |
| Alignment | Icon centred on the first line's cap height of adjacent Archivo text | Set once in the Icon component |
| Brands | Same glyphs and rules for AID IoT, AID Defence and Lighthouse; only colour tokens differ | One engine, separate identities |
| Lighthouse night mode | Same icons, stroke +0.25 at every size, night palette | Low-luminance legibility [background; test on device] |
| Tactical symbology | Not icons. Unit, equipment and route symbols follow a MIL-STD-2525 / APP-6 style standard in their own namespace | Keeps map symbology rule-bound and separate |
| Packaging | Icon wrapper + custom SVGs in `packages/brand-library/core/icons/`, MIT notice for Tabler kept, manifest with name, tags, meaning, do/don't | Agents read the manifest, never draw paths |

**Custom AID icons: what to draw first (proposal)**

| Family | Glyphs |
|---|---|
| AID devices | gateway, temperature sensor, humidity sensor, door sensor, vehicle tracker, fuel sensor, energy meter, asset tag |
| IoT concepts | cold room, reefer truck, reading (value + unit frame), threshold breach, calibration, install/mount |
| Defence and Lighthouse | NAVIC receiver, convoy, waypoint, checkpoint, rally point, voice net, briefing, classification level |
| Platform | AID platform mark in icon form (from the modernised AID mark, not a new logo) |

**How to draw a custom icon to match**
1. Start from a Tabler outline SVG (keep the `<path stroke="none" d="M0 0h24v24H0z" fill="none"/>` frame) or
   the Tabler Figma template; set stroke 2 while drawing on the 24 grid so it matches Tabler geometry, then the
   wrapper applies AID's size-based stroke.
2. Pick the keyline shape, place on whole or half pixels, round caps and joins, 2px radius.
3. Reuse Tabler parts for shared ideas (a signal arc, a pin, a battery) so the family stays consistent.
4. Draw the real object from a photo or CAD, simplified to ≤6 strokes where possible.
5. Tests before merge: blur test next to Tabler `circle` and `square` (optical weight), 16px legibility test,
   side by side with six neighbouring Tabler icons, light and dark mode, and outline + filled pair if it can be
   selected.
6. Name `aid-<object>[-<modifier>]` (e.g. `aid-sensor-temperature`), add tags and a one-line meaning to the
   manifest, and a do/don't line ("Use for AID's wall-mounted temperature sensor. Don't use for weather.").

---

## 5. What this changes in the library (proposals, not yet decided)

| Item | Where | Status |
|---|---|---|
| Anti-slop rules as text with do/don't | `packages/brand-library/docs/ANTI-SLOP.md` (new), linked from `AGENTS.md` | Proposed |
| Copy lint and DOM lint | `npm run check` | Proposed |
| Field drawings spec | `packages/brand-library/core/illustration/README.md` + tokens `illustration.*` | Proposed, needs owner review |
| Imagery prompt template and reject checklist | Each brand's `DESIGN.md` imagery section and `assets/imagery/generated/README.md` | Proposed |
| Icon base Tabler + stroke tokens + custom set | `packages/brand-library/core/icons/`, tokens `icon.*`, `components.json` `iconLibrary: "tabler"` | Proposed, decision needed |
| Em-dash ban in brand copy | `VOICE.md` per brand | Proposed |

---

## Next steps

1. **Log the icon and illustration choices as open decisions** in `docs/DECISIONS.md` (Tabler base at 1.5px;
   "field drawings" style; no character illustration). Next because the owner decides these, and every later
   mock-up depends on them.
2. **Write `ANTI-SLOP.md` in the brand library** from §1.3 and §1.4, as agent-readable rules with do/don't.
   Next because agents are already producing copy and imagery; the rules are cheap to write and stop rework.
3. **Add the copy lint to `npm run check`** (word list, em dash, negative parallelism, emoji, Title Case). Next
   because it is deterministic, quick, and protects VOICE.md before the website build starts. DOM lint follows
   once there is a site build to scan.
4. **Draw three test field drawings** (F2 exploded sensor, F3 cold-store cut-away, F4 mechanism) and **twelve
   custom icons**, then show them inside real screens and a datasheet in light and dark mode. Next because the
   owner judges options in use, not as specs (CLAUDE.md), and the spec in §2.4 is untested.
5. **Regenerate the round-1 imagery against §3.3 and §3.4** (starting with iot-3, sensor in front), recording
   pass/fail per checklist item in each sidecar. Next because it tests the prompt rules on images the owner has
   already reviewed.
6. **Verify the [background] and [search] items** marked above before any of them go into the library: shadcn
   `iconLibrary` options, Tabler keylines, Shutterstock/Getty indemnity terms, ImagesBazaar releases, IRA licence
   file. Next because library rules must not rest on unchecked claims.
