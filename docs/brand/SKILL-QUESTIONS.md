# AID IoT brand skill: questions to finalise first

_Written 2026-11-28. Answers go back into this file (or into DECISIONS.md once decided)._

Goal: one reusable, self-improving **AID IoT brand skill** that any agent loads to produce on-brand pages,
UI and copy, plus a reference set (competitor UX audit, creative-element catalogue) the skill can draw on.

**How to answer:** reply with the question ID and an option letter (e.g. `B3: b`), or write your own answer.
`all recs` accepts every **(rec)** option; then list only the ones you want to change.
Already decided and not asked again: house of brands, "AID Defence", Archivo + Atkinson Hyperlegible Next,
keep and modernise the current mark, light + dark for every visual, WCAG 2.2 AA, British English.

---

## A. What the skill is and how it is used

**A1. What should the skill do?** (pick all that apply)
a) Generate: build pages, components and copy on-brand **(rec)**
b) Review: score an existing page or screen against the brand and return fixes **(rec)**
c) Brief: turn a request into a page plan (sections, story, components) before building **(rec)**
d) Only a reference the other skills read

**A2. One skill or a small set?**
a) One `aid-iot-brand` router skill with sub-files (voice, visual, motion, components, review rubric) loaded only when needed **(rec)**: one entry point, low token cost
b) Separate skills: `aid-iot-voice`, `aid-iot-ui`, `aid-iot-motion`, `aid-iot-review`
c) One large file

**A3. Where does it live?**
a) In the brand library (`packages/brand-library/brands/aid-iot/skills/`), so it ships with the AID IoT export **(rec)**
b) In `.claude/skills/` for this repo only
c) Both: library copy is the source, `.claude/skills/` links to it

**A4. What will call it in your orchestration?** (all that apply)
a) Claude Code sessions in this repo · b) the future website repo · c) product/dashboard repos ·
d) Claude.ai chats and Projects · e) other models (ChatGPT, Codex) via the same Markdown

**A5. Which outputs must it cover in version 1?**
a) Website: home, product, solution/industry, about, contact **(rec)**
b) Product UI: dashboards, device lists, alerts, settings
c) Collateral: datasheet, brochure, deck, social
d) All three now
Rec: a + b now (they share components), c in version 2.

**A6. Target code stack for pages it builds?**
a) Astro + Tailwind v4 + our token CSS, React islands for interactive parts **(rec)**: fast, static-first, works with 21st.dev React components
b) Next.js + Tailwind + shadcn/ui
c) Plain HTML/CSS + GSAP
d) Not decided: write rules stack-neutral, examples in one stack

**A7. How does the skill get better over time?**
a) A `LEARNINGS.md` log: every time you correct an output, the rule and a do/don't example are added; you approve each entry; version bumps in CHANGELOG **(rec)**
b) Automatic: the skill edits itself after each review
c) Only you edit it by hand
Follow-up: may an agent *propose* a rule change in a PR for you to approve? (rec: yes)

**A8. How strict is it?**
a) Hard rules (tokens only, contrast, voice self-check, no invented claims) block hand-off; taste rules are scored and explained **(rec)**
b) Everything advisory
c) Everything blocking

**A9. Placeholder values today.** Colour and mark picks are still open. Should I:
a) Build the skill now against the recommended picks (Copper, Beacon), swap values later in one place **(rec)**
b) Wait until you pick

---

## B. Open brand decisions the skill needs (rec = current recommendation)

**B1. Modernised mark:** a) Beacon (rec) · b) Refined · c) other
**B2. Colour route:** a) Copper (rec) · b) Indigo · c) Jamun · d) re-explore
**B3. Imagery:** a) keep all 12 AI images, regenerate iot-3 with the sensor in front (rec) · b) pick a subset · c) re-explore
**B4. Purpose:** a) "Understand a real problem properly, then build the connected system that solves it" (rec) · b) "Technology that fits the work" · c) other
**B5. Positioning lead:** a) Problem-first partner, backed by "one team, every layer" (rec) · b) One team, every layer · c) Shaped to fit
**B6. Promise / tagline:** a) "Understood first. Built to fit." (rec) · b) "We solve the problem you actually have." · c) other
**B7. Primary CTA:** a) "Tell us the problem" + secondary "See how it works" (rec) · b) "Book a demo" · c) other
**B8. Portfolio on the site:** a) one platform + five families: Fleet & Mobility, Cold Chain, Industrial Connectivity, Connected Machines, Business Software (rec) · b) by industry first · c) by product list
**B9. Store, courses, PCB milling, vending:** a) off the AID IoT site (rec) · b) a "Build with AID" section · c) keep as products
**B10. Tone sliders** (formal 3, plain 4, bold 3, warm 4, challenger 3.5–4): a) approve (rec) · b) change (say which)
**B11. Numbers:** a) international (1,000,000) on the site, lakh/crore only in India-only sales material (rec) · b) Indian everywhere · c) international everywhere
**B12. Product name style:** a) Title case with descriptor ("AID Fresh cold-chain monitor") (rec) · b) capitals (VMS-O) · c) names change in the rebrand anyway: skip
**B13. Words that are ours / banned:** list any beyond VOICE.md §6 (banned: seamless, leverage, cutting-edge, AI-powered…).
**B14. Proof we may publish:** name any customers, numbers, certifications, years, team size, locations that are cleared. Until then the skill writes `[LEADERSHIP: …]`.

---

## C. Audience and page priorities

**C1. First audience to win:** a) operations/plant heads in manufacturing · b) fleet and logistics operators · c) OEMs/businesses with a custom need · d) rank all three
**C2. Who reads first on a product page?** a) non-IT decision-maker, engineer one click down (rec) · b) engineer first
**C3. First five pages the skill must be able to build** (rec): home, one product family page, one product page, one industry/solution page, "tell us the problem" contact flow. Change?
**C4. Does product UI (dashboard) share the website's look?** a) same tokens and components, calmer and denser (rec) · b) fully separate product style

---

## D. Visual system

**D1. Density:** a) website comfortable, product UI compact, both from one scale (rec) · b) one density everywhere
**D2. Spacing feel:** a) generous: large section gaps, few elements per screen, Apple-like air (rec) · b) medium · c) tight, information-rich
**D3. Corners:** a) small (4–8px), engineered, precise (rec) · b) soft (12–20px), friendly · c) mixed: soft for marketing cards, small for UI
**D4. Depth:** a) flat with borders and tonal layers; shadows only for things that float (rec) · b) soft shadows on cards · c) glass/blur
**D5. Colour amount:** a) mostly neutral; brand colour ≤10% of a screen, for action and emphasis only (rec) · b) brand colour as large fields/sections · c) bold colour blocks
**D6. Default mode for the website:** a) light by default, dark follows the device (rec) · b) dark by default · c) dark hero, light body
**D7. Iconography:** a) one outline icon set (Lucide or Phosphor), 1.5px stroke, plus custom icons for our devices (rec) · b) custom set only · c) filled icons
**D8. Illustration:** a) technical line drawings and exploded diagrams that explain how a system works (rec) · b) no illustration, imagery only · c) friendly flat illustration
**D9. Imagery rules:** a) real-looking AI scenes of Indian sites, people at work, the device in context; never glowing meshes (rec) · b) product renders on neutral backgrounds only · c) both, by page type
**D10. Product shots:** do we have 3D models (STEP/CAD) or photos of the devices? a) yes, CAD available · b) photos only · c) neither: AI renders for now
**D11. Data visualisation style:** a) calm, few colours, one highlight series, Atkinson for values (rec) · b) colourful, dashboard-style
**D12. Type scale feel:** a) large confident headlines (56–80px on desktop), short lines (rec) · b) moderate (40–48px)

---

## E. Motion, 3D and interaction

**E1. How much motion on marketing pages?**
a) Motion-led: scroll storytelling on hero and "how it works", calm elsewhere (rec) · b) subtle micro-interactions only · c) heavy, every section
**E2. 3D:** a) real-time 3D of our devices (Three.js / React Three Fiber) on product pages, poster image fallback (rec, needs D10 models) · b) pre-rendered video/image sequences scrubbed on scroll · c) no 3D
**E3. Motion library:** a) GSAP + ScrollTrigger for web, Motion (Framer Motion) inside React components (rec) · b) GSAP only · c) CSS only
**E4. Motion character:** a) precise and mechanical: short, eased, things connect and assemble (rec) · b) soft and floaty · c) springy, playful
**E5. Performance budget:** a) LCP < 2.5s on mid-range Android over 4G, JS < 200 KB before 3D loads (rec) · b) looser for showcase pages
**E6. Product UI motion:** a) functional only: state changes, live data ticks, no decoration (rec) · b) same as website

---

## F. Creative element library (21st.dev and similar)

**F1. Sources to mine** (all that apply): a) 21st.dev (rec) · b) Aceternity UI · c) Magic UI · d) shadcn/ui blocks · e) Codrops demos · f) Awwwards / Godly / Land-book for page-level ideas · g) others you like (name them)
**F2. What to collect:** a) components that explain information: device exploded views, data-flow diagrams, timelines, comparison sliders, live map/route reveals, stat count-ups, before/after, scroll-pinned stories (rec) · b) everything visually striking
**F3. How to store each reference:** a) catalogue entry: what it communicates, when to use, our tokenised adaptation notes, licence, link; code only after licence check (rec) · b) copy code into the repo · c) links only
**F4. Licences:** a) only MIT/free-to-use code may be copied; everything else is idea-only (rec) · b) we may buy paid packs (which?)
**F5. Avoid list:** besides navy + orange glow, device on a sweep and bento: any looks you already dislike (e.g. aurora gradients, glassmorphism, spotlight cursors)?

---

## G. Competitor UX audit (heuristic evaluation)

The repo has a web-based competitor report (36 brands, research 07), but **no Mobbin study is committed**. I can
run it now with the Mobbin connector.

**G1. Which competitors?** a) the research 07 set, narrowed to ~10: Indian direct (e.g. Trakzee-type fleet players, Indian IIoT firms) + global leaders (Samsara, Motive, Particle, Tulip, Siemens Insights Hub, Hologram) + design standouts (rec) · b) give me your list · c) Mobbin-only (whatever has screens there)
**G2. Surfaces:** a) website + dashboard/app (rec) · b) website only · c) also onboarding and alert flows
**G3. Framework:** a) Nielsen's 10 heuristics + brand-fit lenses (information structure, explaining complex products simply, proof, CTA clarity, motion purpose) with severity 0–4 (rec) · b) Nielsen only · c) free-form
**G4. Output:** a) a detailed report in `docs/research/11-competitor-ux-audit.md` plus a page you can read and share, and the lessons turned into skill rules with do/don't examples (rec) · b) report only
**G5. Defence competitors too?** a) not now, AID IoT only (rec) · b) both brands

---

## H. Other skills (Apple design, impeccable)

`apple-design` was left out of `.claude/skills/` for lack of a licence; `impeccable` is not installed here.

**H1. How should they relate to the brand skill?**
a) Kept separate; the brand skill says "after building, run apple-design / impeccable / ux-heuristic review if available", and brand rules win when they conflict (rec) · b) fold their rules into our skill · c) ignore them
**H2. Can you share where to get them** (repo URL or files with their licence), so a cloud session can install them? a) yes, I'll send · b) skip for now

---

## I. Governance

**I1. Who approves a skill change?** a) you only (rec) · b) you + CEO for brand-level rules
**I2. Version scheme:** a) the skill follows the library's version (0.x until colour and mark are set) (rec) · b) its own version
**I3. Review cadence:** a) after every real page built, log learnings; monthly tidy into rules (rec) · b) only when something breaks

## Next steps
1. **You answer (or `all recs` + overrides).** Why: research scope and skill structure depend on A, F and G.
2. **Research round:** Mobbin + web heuristic audit, creative-element catalogue. Why: the skill's rules must come from evidence.
3. **Write the skill, test it on one real page in light and dark, show it to you.** Why: a rule is only proven when it produces a good page.
