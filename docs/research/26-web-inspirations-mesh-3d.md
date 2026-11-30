# 26 · Web inspirations: mesh gradients, three.js, Magic UI, 21st.dev, navigation and heroes (30 Nov 2026)

Fetched [F] or from general knowledge [K] as marked. Used by the round-3 direction board.

# Web inspirations for the AID IoT home page redesign (research, 2026-11-30)

Evidence tags: [F] = fetched this session; [K] = from general knowledge, not re-verified (open the URL before relying on it).
Many modern sites render with JS, so WebFetch saw text only, not the visual technique. Visual-technique notes are [K] unless stated.

---------------------------------------------------------------
## 1. Magic UI (https://magicui.design) and 21st.dev Magic

Licence: MIT [F] (https://github.com/magicuidesign/magicui, ~23.7k stars). Copy-paste via shadcn CLI, e.g.
`pnpm dlx shadcn@latest add @magicui/aurora-text` [F]. Fits our stack (Next.js + shadcn + Tailwind). Pin motion deps (framer-motion/motion).
Docs root: https://magicui.design/docs/components. Every component below lives at /docs/components/<slug>.

### Backgrounds (https://magicui.design/docs/components/<slug>)
| Component | Slug | Fit / risk for calm industrial brand |
|---|---|---|
| Light Rays | light-rays | Soft beams; good behind hero on light bg if tinted copper/orange. Keep opacity low. |
| Noise Texture | noise-texture | Adds grain over a mesh gradient; cheap and premium-feeling. Low risk. |
| Dot Pattern / Grid Pattern | dot-pattern, grid-pattern | Static engineering-paper feel. Low risk, fits "measurement". |
| Hexagon Pattern | hexagon-pattern | Industrial honeycomb; risk of cliche if overused. |
| Interactive Grid Pattern | interactive-grid-pattern | Cells react to cursor; fine as a section accent, not hero. |
| Animated Grid Pattern | animated-grid-pattern | Cells fade in/out; subtle "sensor array" read. Medium. |
| Dotted Map | dotted-map | India footprint / install base map. Strong fit, replaces globe. |
| Floating 3D Particles | floating-3d-particles | Three.js-style particles; risk of "AI-startup" look. Use sparingly. |
| Dither | dither | Retro-industrial texture; on-brand for hardware if monochrome copper. Check perf. |
| Warp Background, Retro Grid, Flickering Grid, Ripple, Striped Pattern | warp-background, retro-grid, flickering-grid, ripple, striped-pattern | Mostly dark/sci-fi; AVOID for this brief. |
| Aurora Text (text, not bg) | aurora-text | `colors` prop takes string[] so orange/green/blue/copper drop in [F]. Use on one word only. |

### Text effects
Text Animate (text-animate), Blur Fade (blur-fade), Text Reveal (text-reveal; scroll-scrubbed word reveal, great for brand statement), Word Rotate (word-rotate; cycle "machines / vehicles / fleets"), Number Ticker (number-ticker; proof metrics), Animated Gradient Text (animated-gradient-text), Animated Shiny Text, Hyper Text, Morphing Text, Scroll Based Velocity (marquee that reacts to scroll speed), Text Highlighter (highlighter), Line Shadow Text, Typing Animation, Video Text. 
Fit: Text Reveal, Word Rotate, Number Ticker, Blur Fade = safe. Sparkles Text, Comic Text, Cool Mode, Confetti, Meteors = AVOID (playful/gamey).

### Hero / nav / structure
- Dock (dock): macOS magnify dock; risky as primary nav for B2B (accessibility, 44px targets); possible as a floating section switcher.
- Scroll Progress (scroll-progress): thin progress bar; low risk.
- Progressive Blur (progressive-blur): blurred edge under sticky header; nice for light mode.
- Hero Video Dialog (hero-video-dialog): thumbnail opens product film; good for "how it works".
- Shimmer Button, Shiny Button, Interactive Hover Button, Rainbow Button, Pulsating Button: use Interactive Hover Button or Shimmer only; Rainbow = no.
- Safari / iPhone / Android device mocks (safari, iphone, android): frame the cloud dashboard / mobile app. Low risk.

### Content blocks
- Marquee (marquee): customer/partner logos, protocol badges (Modbus, OPC UA, CAN, MQTT). Low risk.
- Number Ticker (number-ticker): machines connected, uptime. Low risk.
- Animated Beam (animated-beam): lines between nodes; ideal "machine -> gateway -> cloud" diagram. Best fit in library; draw our own icons.
- Orbiting Circles (orbiting-circles), Icon Cloud (icon-cloud): integrations; medium, can look generic.
- Bento Grid (bento-grid): CLAUDE.md says bento was rejected as the *whole* direction; use only for a feature section, if at all.
- Globe (globe): cobe-based WebGL globe; for India-only business it is the wrong metaphor; prefer Dotted Map.
- Terminal (terminal), Animated List (animated-list; live event feed like "Machine 14: spindle load 82%"), Code Comparison, File Tree.
- Border Beam, Shine Border, Magic Card, Neon Gradient Card, Glare Hover: card hover/edge effects; Border Beam + Magic Card acceptable, Neon = no.
- Lens (lens), Pointer, Smooth Cursor: magnify product photo; cursor effects optional.
- Pixel Image (pixel-image), Backlight (backlight), Glyph Matrix (glyph-matrix): novelty.

### 21st.dev Magic (the MCP)  [F] https://github.com/21st-dev/magic-mcp
- What it is: an MCP server that connects Cursor / Claude Code / Windsurf / VS Code / Codex to a catalogue of React + Tailwind components from 21st.dev and can generate new UI. It has been renamed "the 21st MCP"; old `@21st-dev/magic` is a compatibility proxy; old keys were reset.
- Install: `npx @21st-dev/cli@latest init --client claude` (or add MCP URL `https://21st.dev/api/mcp` with `x-api-key`); key from https://21st.dev/mcp; env var `API_KEY_21ST`.
- Tools: `search`, `get_component`, `generate`, `iterate_generation`, `get_inspiration`, `search_logo`. With AI generation off you can still search and fetch code. Repo licence listed as ISC; pricing not stated (some code retrieval is paid).
- How we could use it: (a) `search`/`get_component` to pull nav, hero, footer starting points, then restyle with AID tokens; (b) `get_inspiration` for moodboards; (c) NEVER ship generated output unreviewed: must be re-tokenised (no hard-coded colours), checked for 360-1920px, reduced-motion, 44px targets. Per-component licences vary (see 21st.dev below).

---------------------------------------------------------------
## 2. 21st.dev notable components (https://21st.dev/community/components) [F]
Categories include Heroes, Navigation Menus, Backgrounds, Gradients, Shaders, Footers, Features, Timelines, Stats & KPIs, Maps, Marquees, Scroll Areas. Component licences are per author; check each before copying (a Stripe-gradient shader there lists licence unknown).

Popular (scroll-led / hero):
- Scroll Media Expansion Hero, arunachalam: https://21st.dev/@arunachalam/components/scroll-expansion-hero  (media grows to full-bleed on scroll; good "product reveal")
- Container Scroll Animation, manuarora700: https://21st.dev/@manuarora700/components/container-scroll-animation  (3D-tilted dashboard flattens on scroll; classic, pairs with a cloud-dashboard screen)
- Scroll Morph Hero, prashantsom75: https://21st.dev/@prashantsom75/components/scroll-morph-hero
- Parallax Scrolling, osmosupply: https://21st.dev/@osmosupply/components/parallax-scrolling
- Animated Hero, tommyjepsen: https://21st.dev/@tommyjepsen/components/animated-hero
- Spline Scene, serafimcloud: https://21st.dev/@serafimcloud/components/splite  (Spline embed; heavy, avoid unless we export our own)
- Radial Orbital Timeline, jatin-yadav05: https://21st.dev/@jatin-yadav05/components/radial-orbital-timeline
- Motion Footer, jahed: https://21st.dev/@jahed/components/motion-footer
- Spotlight Card, jahed: https://21st.dev/@jahed/components/spotlight-card

Heroes (list https://21st.dev/community/components/s/hero):
- Hardware Hero, Clevision: https://21st.dev/@clevision/components/forge-hardware-hero
- Isometric Card Stack, wrapcoders: https://21st.dev/@wrapcoders/components/isometric-card-stack
- Data Connector Showcase, wrapcoders: https://21st.dev/@wrapcoders/components/data-connector-showcase  (node/connector visual, relevant to "connect machines")
- Hero Modern, brijr: https://21st.dev/@brijr/components/hero-modern/hero-five
- Halo Ring / Halo Arch / Helix Ribbon Hero, Kedhareswer Naidu: https://21st.dev/@kedhareswer/components/halo-ring-hero (and halo-arch-hero, helix-ribbon-hero)
- Sonar Grid, NIMA MZ: https://21st.dev/@n1m4mz/components/sonar-grid

Navbars / mega-menus (list .../s/navbar):
- Mega Menu Navbar, anelkabag: https://21st.dev/@anelkabag/components/navbar2
- Navbar with Dropdowns, Shadcnblocks.com: https://21st.dev/@shadcnblockscom/components/shadcnblocks-com-navbar1
- Resizable Navbar, Manu Arora: https://21st.dev/@manuarora700/components/resizable-navbar  (shrinks on scroll; best for sticky behaviour)
- Morphing Scroll Navbar, Kiki: https://21st.dev/@laziekiki/components/morphing-scroll-navbar
- Navigation Bar, Origin UI: https://21st.dev/@originui/components/navigation-menu-4/navbar1
- Floating Glassmorphic Navbar with Morphing Pill Indicator, themeocean: https://21st.dev/@themeocean/components/floating-glassmorphic-navbar-with-morphing-pill-indicator
- Header with Search, Shaban: https://21st.dev/@shaban/components/header-with-search
- Note: stock shadcn NavigationMenu (Radix) is the accessible base; these are skins.

Backgrounds / mesh / shaders (.../s/shader):
- Paper design shader Background, Jessi: https://21st.dev/@moazamtrade/components/paper-design-shader-background
- Stripe like gradient-shader, Meer bahadin: https://21st.dev/@meerbahadin10/components/stripe-like-gradient-shader  (licence unknown)
- Light Amber Aurora Shader Background, DHxWhy: https://21st.dev/@dhxwhy/components/light-amber-aurora-shader-background  (LIGHT; closest to our palette)
- Background Gradient Glow (peachy-mint), meghtrix: https://21st.dev/@meghtrix/components/background-gradient-glow/peachy-mint-gradient
- Gradient Backgrounds (orange top), meghtrix: https://21st.dev/@meghtrix/components/gradient-backgrounds/gradient-background-orange-top
- Gradient Background 4 / Background snippets, Julien Thibeaut (ibelick): https://21st.dev/@ibelick/components/gradient-background-4
- Gradient Orb, uicapsule: https://21st.dev/@uicapsule/components/gradient-orb
- Dotted Veil, Serafim: https://21st.dev/@serafimcloud/components/dotted-veil
- Full list: https://21st.dev/llms.txt

---------------------------------------------------------------
## 3. Shader / mesh-gradient tools

| Tool | Licence | What / size / notes |
|---|---|---|
| **Paper Shaders** `@paper-design/shaders` (vanilla) and `@paper-design/shaders-react` https://github.com/paper-design/shaders , docs https://shaders.paper.design | Apache-2.0, no visible attribution required [F] | Zero-dependency canvas/WebGL shaders. Effects incl. Mesh gradient, Static mesh gradient, Grain gradient, Dithering, Warp, Swirl, Waves, Neuro noise, Metaballs, God rays, Smoke ring, Color panels, Heatmap, Liquid metal, Paper texture, Fluted glass [F]. MeshGradient takes `colors[]`, `distortion`, `swirl`, `speed` [F]. Versioning 0.0.x: PIN the version (breaking changes shipped) [F]. Bundle size not published; not measured. Best fit: our 4 logo colours + off-white base, Static mesh gradient as reduced-motion fallback, Grain gradient for print-like texture. |
| **shadergradient** `@shadergradient/react` https://github.com/ruucm/shadergradient , editor https://shadergradient.co | MIT [F] | 3D animated gradient surface on three.js + R3F (needs three >=0.158; Next 15 App Router needs R3F v9 + React 19) [F]. Tuning: `pixelDensity` (1.5 in example), `lazyLoad`/`threshold`/`rootMargin`. Heavier than Paper (pulls in three + R3F ~ hundreds of kB, [K]). Good if the hero already uses three.js; otherwise overkill. |
| **whatamesh** https://github.com/jordienr/whatamesh | No licence stated on repo page [F] -> do not ship without asking author | Stripe-style mesh, 4 colours via CSS vars `--gradient-color-1..4` on a canvas [F]. Small, but derived from Stripe's minigl. |
| **Stripe-style minigl gists** (Bram.us write-up https://www.bram.us/2021/10/13/how-to-create-the-stripe-website-gradient-effect , gist https://gist.github.com/jordienr/64bcf75f8b08641f205bd6a1a0d4ce1d) | Derived from Stripe code; provenance unclear [F] | ~12 kB JS standalone [F, HF mirror file size 12,538 B]. Legal grey area: prefer Paper Shaders or own GLSL. |
| **Codrops "Recreate Stripe's Lava Lamp Gradient with Three.js"** https://tympanus.net/codrops/2022/09/26/how-to-recreate-stripes-lava-lamp-gradient-with-three-js | Codrops demos generally MIT [K] | Learning path for our own shader (simplex noise displaced plane, vertex colours blended from 4 hexes). Own code = no licence risk. |
| **Own GLSL / CSS fallback** | ours | 4-5 radial-gradients layered (`radial-gradient` at orange/green/blue/copper, 30-45% opacity on #FAF8F5-ish) + SVG feTurbulence grain. Zero JS; use as no-WebGL/reduced-motion/LCP placeholder. |

Performance notes (apply to all):
- Render the gradient at 0.5-0.75 DPR and upscale; mesh gradients are low-frequency so nobody sees it. Cap fps ~30-45 on mobile.
- Pause when off-screen (IntersectionObserver) and on `prefers-reduced-motion` (show static version).
- One WebGL context per page where possible; do not stack hero shader + 3D device + background on one screen on phones.
- Lenis + GSAP + R3F on mobile: forum reports of jank; common mitigation is disabling Lenis on touch and running the R3F loop only while the canvas is in view [F: https://github.com/darkroomengineering/lenis/discussions/431 , https://discourse.threejs.org/t/how-to-achieve-three-js-55-60-fps-on-mobile-with-great-smooth-experience/78206].
- Light-mode colour: four saturated logo colours on white go muddy where they mix (orange+blue -> grey). Keep one dominant hue per region, blend through warm off-white, keep copper as the low-chroma anchor.

Scroll-storytelling references to learn from (code):
- Codrops, How to Build Cinematic 3D Scroll Experiences with GSAP (Nov 2025): https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/ [F search result]
- Codrops, Scroll-Driven 3D Gallery Using a Blender Camera Path with Three.js and GSAP: https://tympanus.net/codrops/?p=117076
- Codrops, Scroll-Revealed WebGL Gallery (GSAP, Three.js, Astro, Barba): https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/
- Codrops, Architecture Behind Trionn: GSAP, Three.js, Lenis, Web Audio: https://tympanus.net/codrops/?p=117096
- Lenis docs (use package `lenis` + `lenis/react`; `@studio-freight/lenis` is deprecated) [F]: https://github.com/darkroomengineering/lenis ; wiring: `lenis.on('scroll', ScrollTrigger.update)`, add `lenis.raf` to gsap.ticker, `gsap.ticker.lagSmoothing(0)` [F].

---------------------------------------------------------------
## 4. Reference websites (take / do not copy)

| # | Site | What to take | Do not copy |
|---|---|---|---|
| 1 | Stripe https://stripe.com [F text] | Hero "Financial infrastructure to grow your revenue." with the signature light animated mesh gradient (the origin of the minigl look [K]); Products / Solutions (Use cases + Industries) / Developers / Resources mega menu with a header "Contact sales" + "Start now" pair. | Their exact gradient code; the dense 30-item product list (we have ~4 products). |
| 2 | Samsara https://www.samsara.com [F text] | Closest category peer (physical ops, IoT). Hero "Operator grade. Proven in the field."; nav splits Products / Solutions (outcomes: safety, compliance, efficiency) / Industries / Integrations; CTAs "Check our prices" + "Talk to sales". Real field photography. | US fleet language; stock-like photography; heavy mega menu. |
| 3 | Particle https://particle.io [F text] | Hero "Application infrastructure for intelligent devices" + "Ship software to hardware."; Platform grouped Edge / Cloud / Connectivity / Management; "Supported devices" lists gateways; use-case / industry / service solution split. Good model for hardware+cloud story. | Developer-only tone; dense text nav. |
| 4 | Tulip https://www.tulip.co [F text] | Industry + capability framing for shop-floor; outcome numbers as proof ("66% drop in product defects", "65% gain in OTIF"); "Book a Demo / Take a Tour" CTA pair. | Enterprise-compliance heaviness (GxP, FedRAMP). |
| 5 | Linear https://linear.app [F text] | Restraint: huge type, real product screens, numbered "Fig 0.1" captions, sparse cards; shows product in use rather than illustration. | Dark default and "AI agents" copy; light mode is secondary there. |
| 6 | Vercel https://vercel.com [K] | Precision grid + subtle gradient light on near-white, crisp mono accents, sticky nav with mega menu and live-feeling diagrams. | Black/white-only palette (we need our colours). |
| 7 | Formant https://formant.ai [F text] | Robot/fleet operations peer; headline metrics strip (hours, robots managed, datapoints) as proof. Hero "We make physical AI succeed in the real world - beyond the demo." | Current nav is flat and thin; AI-forward positioning. |
| 8 | Lusion https://lusion.co [F text] | Benchmark for WebGL storytelling and "scroll to explore" guided sections; full-screen Menu toggle with "Let's talk". Hero: "We create 3D visual storytelling and interactive web experiences..." | Studio-style full-screen takeover navigation (B2B buyers need visible links); heavy load. |
| 9 | Teenage Engineering https://teenage.engineering [F text] | Hardware as hero: lowercase, tiny spec tags ("varispeed", "line out"), SVG product illustration, sparse grid. Great for a gateway "spec tag" language. | Playful lowercase tone and cryptic nav. |
| 10 | Nothing https://nothing.tech [F text] | Product-first sections, alternating image/text, strong industrial-design personality, dot-matrix type. | Consumer retail nav (Shop, Black Friday banner). |
| 11 | Framework https://frame.work [K, fetch blocked 403] | Modular-hardware storytelling, exploded product views, spec-driven cards on light background. | Verify before borrowing. |
| 12 | Apple iPhone https://www.apple.com/iphone/ [F text] | Sticky local section nav under global nav; pinned scroll-scrubbed product reveals; chapter pacing. | Image-sequence payload size; hero carousel. |
| 13 | Rivian https://rivian.com [K, text not retrievable] | Full-bleed photographic scroll, minimal nav that collapses; one idea per viewport. | Consumer EV copy. |
| 14 | Igloo Inc https://www.igloo.inc [K; page text not retrievable] | WebGL scroll-driven 3D storytelling benchmark (Awwwards-style). | Heaviness; dark theme. |
| 15 | Bruno Simon https://bruno-simon.com [K] | Proof that three.js can carry a whole brand; physics playfulness. | Whole-site 3D game for a B2B buyer. |

Light-mode mesh + hardware gap: no site I could verify combines a Stripe-like light mesh with an industrial-IoT hardware story; that is the open lane for AID.

---------------------------------------------------------------
## 5. Navigation patterns (B2B hardware + software)

1. **Stripe** https://stripe.com [F]: Products | Solutions | Developers | Resources | Pricing, then Sign in + "Contact sales" + "Start now". Solutions panel split into "Use cases" and "Industries". Good: two clearly labelled axes, utility CTAs in header. Borrow: two-column Solutions panel; keep short.
2. **Samsara** https://www.samsara.com [F]: Products | Solutions | Resources | About | Pricing | Contact. Panels group by product line (cameras, telematics, asset tracking) and Industries list. Good: hardware+software unified under Products; "hardware" link inside. Borrow: industry list + outcome list.
3. **Particle** https://particle.io [F]: utility bar (System status, Support, Sign up, Log in) over main nav Platform | Supported devices | Solutions (by use case / industry / service) | Developers | Pricing | Contact sales. Good: dedicated "Supported devices" panel for hardware; three-way Solutions split. Borrow: utility bar + hardware-first panel.
4. **Tulip** https://www.tulip.co [F partial]: nav organised by platform capabilities and industries; "Book a Demo" persistent. Borrow: industry-first entry for manufacturers.
5. **Nothing** https://nothing.tech [F]: short top-level (Audio, Phones, Watches, CMF, Community) with product-image tiles in the panel. Borrow: product thumbnail inside each panel (gateway, tracker, platform screen).
6. **Webstacks / SaaSFrame mega-menu pattern libraries** https://webstacks.com/blog/saas-navigation-menu , https://www.saasframe.io/patterns/mega-menu [F search]: advice: 5-7 top-level items max, use panel to clarify pathways not dump sitemap, badge new items, "see all" links.
Also: Mobbin (tool is available to the main session) can search real nav screens: https://mobbin.com .

Recommended synthesis for AID IoT [my inference, not sourced]: Products (Gateways, Vehicle trackers, Embedded engineering, Platform; each with a product thumbnail) | Solutions (By industry: Manufacturing, Fleet & logistics, Cold chain...; By need) | Resources | Company | Pricing/Contact. Utility strip: Support, Login. Primary CTA button "Talk to an engineer" (single, filled), secondary text link "Contact". Sticky, shrinks on scroll, frosted off-white with 1px border; mobile = full-height sheet with accordion groups, 44px rows.

---------------------------------------------------------------
## 6. Hero patterns (headline + living visual)

| # | Site | Actual headline [F unless marked] | Visual technique |
|---|---|---|---|
| 1 | Stripe | "Financial infrastructure to grow your revenue." | Animated light mesh gradient behind/over hero; product UI cards float on top [K]. |
| 2 | Particle | "Application infrastructure for intelligent devices" / "Ship software to hardware." | Product-diagram and live-demo CTA ("Try the live demo"); hardware+cloud shown together. |
| 3 | Samsara | "Operator grade. Proven in the field." | Field photography/product-in-use plus platform UI; two CTAs. |
| 4 | Linear | "The product development system for teams and agents" | Large product screenshot with realistic data; no illustration. |
| 5 | Formant | "We make physical AI succeed in the real world - beyond the demo." | Metrics strip (robots managed, datapoints) as living proof; long argument paragraph. |
| 6 | Lusion | "We create 3D visual storytelling and interactive web experiences that help brands stand out" | Full-viewport WebGL scene with "scroll to explore" prompt. |
| 7 | Vercel | (page text gave "agentic infrastructure" summary; exact hero unverified) | Grid + gradient light [K]. |
| 8 | Teenage Engineering | "EP/BC" + "broadcast series professional cd player" | Single product, SVG/WebP, lowercase spec tags. |
Pattern to copy for AID: noun-led, concrete one-liner naming the job (machines/vehicles -> data), a verb-led sub-line, 2 CTAs, and a *proof or live element* (ticking counter, live telemetry feed, machine-to-cloud beam) rather than a stock device on a sweep (already rejected in CLAUDE.md).

---------------------------------------------------------------
## Gaps / not verified
- Visual techniques on JS-rendered sites (Stripe gradient, Vercel, Igloo, Rivian, Framework 403) could not be seen by text fetch; open them in a browser.
- No bundle-size figures for Paper Shaders or shadergradient; measure in our build (`next build` analyzer).
- 21st.dev per-component licences not checked; Magic UI licence MIT is verified from the GitHub repo, not from the docs site (docs page states none).
- The "motive.com" fetch returned a telecom company, not the fleet vendor; ignore.
