# 15 — Motion, 3D and performance for the AID IoT site

Status: research, 2026-11-28. Input to the motion and 3D sections of the AID IoT design system and to the
Next.js + shadcn/ui + Tailwind website build. Not yet decided; see "Next steps".

Scope: how AID IoT can tell "what this product does" through scroll-led motion and 3D (GPS trackers,
cold-chain monitors, industrial gateways, fleet systems) while staying light, calm and fast on mid-range
Android phones over Indian 4G, with a designed reduced-motion state for every animated component and
WCAG 2.2 AA throughout. The logo motion (three nodes light in order: sense, connect, decide) is the seed
of the whole choreography system.

How to read the evidence marks:
- **[measured]** — measured in this session (esbuild 0.28, `--bundle --minify`, gzip -9, React and
  react-dom left external), versions as listed. Real-app numbers will differ by a few KB.
- **[source]** — stated by the linked page.
- **[unverified]** — from memory or secondary sources; check before relying on it.

---

## 0. Summary in plain language

1. **Use GSAP + ScrollTrigger for scroll storytelling, Motion (`motion/react`) for UI micro-motion, CSS for
   everything that CSS can do.** GSAP is now free for commercial use including all former Club plugins.
2. **Do not ship Spline or Babylon on the marketing site.** Spline's runtime is about 1 MB gzipped of JS
   before the scene; Babylon's barrel import is 1.6 MB. three.js core is about 130–185 KB gzipped.
3. **Default to pre-rendered media (AVIF stills, short AV1/H.264 video, image sequences) for hero
   "how it works" stories; reserve real-time 3D for one interactive moment per page, loaded on intent.**
4. **One 3D "family" spec** (camera, light rig, materials, background, shadow, exploded spacing,
   timing) so every AID device reads as part of one range, the way Apple, Nothing and Teenage Engineering do.
5. **Budget:** ≤170 KB gzipped JS on first load for a product page, LCP ≤2.5 s on a Moto G Power-class
   phone over slow 4G, no 3D or video bytes before the user scrolls near it.
6. **Reduced motion is a designed state, not "animation off":** stacked steps, cross-fades, static
   exploded diagrams with labels.

---

## 1. Motion libraries for Next.js

### 1.1 Measured bundle sizes

| Library (version) | Import measured | min | gzip | Notes |
|---|---|---|---|---|
| GSAP 3.15.1 | `gsap` core | 69.5 KB | **27.0 KB** | [measured] |
| GSAP + ScrollTrigger | core + plugin | 113.0 KB | **44.2 KB** | [measured] |
| Motion 14.14 | `motion/mini` `animate` (WAAPI only) | 8.4 KB | **3.2 KB** | [measured]; docs say 2.5–3.3 KB [source] |
| Motion | `motion` `animate` + `scroll` (vanilla hybrid) | 77.3 KB | 28.4 KB | [measured]; tree-shaking in a real app is better |
| Motion | `motion/react` full `motion` component | 136.8 KB | **46.6 KB** | [measured] |
| Motion | `LazyMotion` + `domAnimation` + `m` | 85.8 KB | 31.2 KB | [measured]; `domAnimation` can be code-split so first load is ~5 KB [source] |
| Motion | `useScroll` + `useTransform` + `m` | 32.6 KB | 12.7 KB | [measured] |
| Lenis 1.3.29 | default | 21.1 KB | **6.0 KB** | [measured] |
| anime.js 4.5.0 | `animate` only | 31.6 KB | 12.4 KB | [measured] |
| anime.js 4.5.0 | `animate` + `onScroll` | 44.6 KB | 16.7 KB | [measured] |
| anime.js 4.5.0 | everything | 120.1 KB | 41.9 KB | [measured] |
| Theatre.js core 0.7.2 | `getProject` | 104.9 KB | 34.4 KB | [measured]; studio is extra and dev-only |
| lottie-web light | `lottie_light` | 168.2 KB | 47.7 KB | [measured]; SVG renderer, no expressions |
| dotLottie web 0.83.2 | JS wrapper | 57.5 KB | 12.6 KB | [measured] **plus** a WASM player of 1.2 MB raw / ~480 KB gzip [measured] |
| Rive canvas-lite 2.55.1 | JS wrapper | 227.3 KB | 63.9 KB | [measured] **plus** `rive.wasm` 885 KB raw / ~364 KB gzip [measured]; Rive docs say ~261 KB brotli for the full WASM at v2.0 [source] |
| CSS scroll-driven / View Transitions | native | 0 | 0 | browser support below |

Sources: Motion bundle docs https://motion.dev/docs/react-reduce-bundle-size ,
https://motion.dev/docs/feature-comparison ; Rive sizes https://rive.app/docs/runtimes/runtime-sizes ;
bundlephobia (https://bundlephobia.com) is the usual check but was not used for these numbers.

Takeaway: the WASM runtimes (dotLottie, Rive) look small in npm listings but each pulls 350–500 KB of
compressed WASM on first use. On slow 4G that is 1–2 s of transfer for one animation. Use them only where
an interactive, state-driven animation earns it, and load them on interaction or in view.

### 1.2 Library by library

**GSAP + ScrollTrigger** (https://gsap.com)
- Licence: since 30 April 2025 the standard "No Charge" licence covers all of GSAP, including formerly
  members-only plugins (SplitText, MorphSVG, DrawSVG, ScrollSmoother, Flip, etc.), for commercial use
  [source: https://webflow.com/blog/gsap-becomes-free , https://gsap.com/community/standard-license/].
  Caveat: the licence excludes use in "Competitive Products" (visual animation builders that compete with
  Webflow) and Webflow can change the terms. A marketing site and product UI are fine. Record the licence
  in the brand library's dependency notes.
- Strengths: the best scrub/pin engine (pinning with spacer management, `scrub: true|number` smoothing,
  `snap`, `matchMedia()` for breakpoint- and preference-specific timelines, `gsap.context()` / `useGSAP()`
  for React clean-up). `ScrollTrigger.matchMedia` / `gsap.matchMedia()` lets one component declare a full
  desktop timeline, a simplified mobile timeline and a reduced-motion state in one place.
- SSR/RSC: client-only. Put timelines in `"use client"` leaf components using `@gsap/react`'s `useGSAP`
  (https://gsap.com/resources/React). Never register plugins in a Server Component. Call
  `ScrollTrigger.refresh()` after fonts and images that change layout have loaded.
- Mobile: pinning on iOS Safari is reliable with `pinType: "transform"` inside custom scrollers, but the
  dynamic toolbar changes `100vh`; use `svh`/`lvh` units and `ScrollTrigger.config({ ignoreMobileResize: true })`
  [unverified default; check docs].
- Cost: 44 KB gzip for core + ScrollTrigger. Load it only in route segments that use scroll stories
  (dynamic import), not in the root layout.

**Motion (formerly Framer Motion)** (https://motion.dev)
- Best for component-level motion in React: enter/exit (`AnimatePresence`), layout animations (shared
  element, reordering, accordions), gestures, springs. `useScroll` + `useTransform` give scroll-linked
  values; Motion hands scroll progress to the browser's `ScrollTimeline` where supported (hardware
  accelerated) [source: feature comparison page].
- Size discipline: use `LazyMotion` with `m` components and load `domAnimation` (or `domMax` only if
  layout/drag is needed) asynchronously; `motion/mini` for one-off WAAPI tweens.
- SSR/RSC: `motion/react` components are client components; import from `motion/react-client` in RSC files
  to keep the parent server-rendered [source: motion.dev docs; verify current export name]. Initial
  styles render on the server, so avoid `initial={{opacity:0}}` on LCP content (it hides the LCP element
  until hydration — a common LCP regression).
- Weakness for this brief: pinning and long scrubbed choreographies are more work than in GSAP.
- `useReducedMotion()` and `<MotionConfig reducedMotion="user">` give a global switch.

**Lenis smooth scroll** (https://github.com/darkroomengineering/lenis) — 6 KB.
- Pros: makes scrubbed sequences feel less jittery on desktop trackpads and wheels; works with
  ScrollTrigger; keeps native scroll (it does not fake the scroll container, unlike older libraries).
- Cons: changes how scrolling feels, which some users with vestibular or motor conditions find hard;
  Thoughtworks Radar flags accessibility concerns (https://www.thoughtworks.com/radar/languages-and-frameworks/lenis);
  forum reports say keyboard and scrollbar drags are not smoothed, so behaviour is inconsistent between
  input methods (https://greensock.com/forums/topic/34032-scrollsmoother-accessibility/); interferes with
  find-in-page jumps and anchor links unless configured. `respectReducedMotion` defaults to true from
  1.3.26 [source: README; https://motion.dev/docs/lenis].
- Recommendation: **do not use Lenis by default.** If a single flagship story feels rough, enable it only
  on desktop pointer devices (`(pointer: fine)`), never on touch, never with reduced motion, and test
  with keyboard, VoiceOver and NVDA.

**CSS scroll-driven animations** (`animation-timeline: scroll() | view()`)
- Support (late 2026): Chrome/Edge 115+, Safari 26+, **Firefox 159 enables it by default; Baseline Newly
  available as of October 2026** [source: https://web.dev/blog/web-platform-10-2026 ; WebKit guide
  https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/]. Older Firefox and
  Samsung Internet versions still in the wild need a fallback.
- Runs off the main thread for compositor-friendly properties (transform, opacity, clip-path in some
  engines), zero JS, works before hydration — ideal for slow phones.
- Use for: reveal-on-enter, progress bars, parallax depth on layers, sticky step highlighting, header
  shrink. Wrap in `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`;
  the unsupported state is simply the final, static state.
- Not for: choreographies that need pinning with exact spacing, callbacks, or synchronising a WebGL scene
  (use GSAP for those).

**View Transitions API**
- Same-document (SPA) transitions are Baseline Newly available since October 2025 (Firefox 144)
  [source: https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available].
  Cross-document (MPA, `@view-transition { navigation: auto }`) is Chrome 126+/Safari 18.2+ and only
  partial in Firefox [source: https://caniuse.com/cross-document-view-transitions ; unverified for the latest Firefox].
- Next.js App Router has experimental `viewTransition` support and React has `<ViewTransition>` in canary
  [unverified; check the current Next.js docs before use].
- Use for: product list to product page (device image morphs into the hero), tab/filter changes,
  light/dark switch. Always progressive: without support, the navigation is instant. Respect reduced
  motion with `@media (prefers-reduced-motion: reduce) { ::view-transition-group(*) { animation: none } }`.

**Rive** (https://rive.app) — state machines, small vector files, runtime-interactive.
- Good for: interactive device status illustrations (tracker "searching → locked → reporting", cold-chain
  "in range → excursion → alert"), the logo sting with hover states, onboarding in product UI.
- Cost: ~64 KB JS + ~260–365 KB WASM. One shared runtime pays off only if Rive is used in several places.
- Rule: at most one Rive runtime per page, lazy-loaded in view, static SVG poster first.

**Lottie / dotLottie** (https://lottiefiles.com, https://github.com/LottieFiles/dotlottie-web)
- After Effects pipeline; `.lottie` is a zipped, smaller container. dotLottie web uses a WASM renderer
  (~480 KB gzip measured); lottie-web light is 48 KB gzip JS and SVG-based but slow with many layers.
- Use only if a motion designer already works in After Effects. For AID, Rive or plain SVG + CSS/GSAP
  covers the same ground with less weight. Lottie files must be audited: designers often export 500 KB+
  JSON with hidden layers.

**Theatre.js** (https://www.theatrejs.com) — visual timeline editor for three.js/R3F.
- Latest public release 0.7 (2023); public repo inactive since 2024 with 1.0 "around the corner"
  [source: https://github.com/theatre-js/theatre]. Treat as **not production-safe for a long-lived
  system**. GSAP timelines driving R3F values do the same job with a maintained library.

**anime.js v4** (https://animejs.com) — modern, modular ESM, MIT, has `onScroll` and timelines.
- 12–17 KB gzip for animate + scroll [measured]. A viable lighter alternative to GSAP for simple sites,
  but smaller ecosystem, weaker pinning and fewer React integrations. Not recommended as the main engine
  when GSAP is free.

### 1.3 Recommended stack

| Job | Tool | Load strategy |
|---|---|---|
| Enter/reveal, progress, parallax layers, sticky highlights | CSS scroll-driven animations + transitions | inline CSS, zero JS |
| Component micro-motion (menus, accordions, tabs, toasts, cards) | Motion `LazyMotion` + `m`, or CSS | async `domAnimation` |
| Pinned, scrubbed product stories; logo sting; SVG diagrams | GSAP + ScrollTrigger (+ DrawSVG/SplitText sparingly) | dynamic import per route, in view |
| Page and list→detail transitions | View Transitions API | progressive, native |
| Interactive 3D moment | three.js via React Three Fiber (no drei barrel imports) | on intent / in view, poster first |
| Stateful illustrations (optional) | Rive | in view, one per page |
| Smooth scroll | none (native); Lenis only by exception | — |

---

## 2. 3D on the web

### 2.1 Runtimes

| Runtime | Measured gzip JS | Verdict for AID |
|---|---|---|
| three.js 0.187 core subset (renderer, scene, camera, mesh, standard material) | **129 KB** [measured] | Base for everything |
| three.js + GLTF/Draco/KTX2 loaders + Meshopt decoder | **185 KB** [measured] (+ decoder WASM on demand: Draco ~61 KB gzip, Basis/KTX2 transcoder ~239 KB gzip [measured]) | Typical real scene |
| React Three Fiber 9 (excl. three, React) | **58 KB** [measured] | Use: declarative, fits Next.js |
| drei (`useGLTF`, `Environment`, `ContactShadows`) | **90 KB** [measured] (excl. three) | Import helpers by path; check each import's cost |
| `<model-viewer>` 4.4 (bundles three) | **296 KB** [measured] | Good for a simple "spin the device / AR on phone" block or datasheet pages; one web component, poster, lazy loading, AR built-in (https://modelviewer.dev) |
| Spline runtime (`@splinetool/runtime`) | **~1,072 KB** [measured] + optional WASM modules (physics 1.5 MB raw, UI 3.4 MB raw) | **Do not use on the public site.** Fine as a design and prototyping tool; export to glTF and render with three.js |
| Babylon.js (`@babylonjs/core` barrel import) | **~1,614 KB** [measured] | Excellent engine but heavy; deep imports cut it a lot. Not needed for product viewing |

A scroll story with one GLB and R3F costs roughly 185 + 58 + selected drei (20–40) ≈ **270 KB gzip** of JS,
plus the model and environment map. That is more than the whole first-load JS budget, which is why 3D is
loaded after LCP, only on capable devices, and only where it explains something a picture cannot.

Spline note: canvas content is not an LCP candidate, so Lighthouse can look fine while the user stares at
an empty box [source: https://webdesign.tutsplus.com/how-to-optimize-spline-3d-scenes-for-speed-and-core-web-vitals--cms-108749a].

### 2.2 glTF/GLB pipeline

Source CAD (STEP from mechanical team) → clean-up in Blender (decimate, merge, UV, bake) → glTF 2.0 →
optimise with **glTF Transform** (https://gltf-transform.dev/cli):

```
gltf-transform optimize in.glb out.glb \
  --compress meshopt \          # or draco; meshopt decodes faster and compresses animation too
  --texture-compress ktx2 \     # KTX2/Basis Universal, GPU-native, small VRAM; webp as fallback
  --texture-size 2048           # cap; most AID devices need 1024
gltf-transform inspect out.glb  # check vertices, draw calls, texture memory
```
(flags from memory of the CLI [unverified exact spelling]; run `gltf-transform optimize --help`.)

- **Meshopt vs Draco**: Draco gives slightly smaller geometry; Meshopt decodes much faster, has a tiny
  decoder (~5 KB JS, measured inside the 185 KB bundle) and also compresses animation and morph targets.
  Default to Meshopt; use Draco only for very dense static meshes.
- **KTX2 (Basis Universal)**: textures stay compressed on the GPU (big VRAM saving on phones). UASTC for
  normal maps and hero surfaces, ETC1S for albedo/roughness. Needs the transcoder (~239 KB gzip) — cache
  it with a long `immutable` header and share it across pages.
- Self-host decoders (Draco/Basis) under `/vendor/` rather than Google's gstatic CDN, so that the site
  works behind corporate proxies and keeps one origin.
- Separate meshes by part name (`shell_top`, `pcb`, `battery`, `gasket`, `antenna`) with pivots at each
  part's assembly origin — this is what makes exploded views trivial.
- Keep a `poster.avif` (rendered from the same camera) and a `turntable.mp4` next to each GLB.

### 2.3 Budgets for web models (per product)

| Item | Hero (desktop/tier A) | Mobile (tier B) | Notes |
|---|---|---|---|
| Triangles | ≤100k | ≤40k | Small devices rarely need more than 30–60k |
| Draw calls | ≤50 | ≤25 | Merge by material |
| Materials | ≤8 | ≤6 | Shared library (§3) |
| Textures | 1024² (2048² for hero shell only) | 512–1024² | KTX2; AO baked into a single map |
| GLB transfer | ≤800 KB | ≤400 KB | after Meshopt + KTX2 |
| Environment map | 256–512 px HDR/KTX2, ≤150 KB | same or baked lighting | One shared file for the whole family |
| Target frame rate | 60 fps | 30–60 fps; cap DPR at 1.5 | `dpr={[1, 1.5]}` in R3F |

These are working targets drawn from common three.js practice [unverified as a standard]; prove them on a
real mid-range Android (see §6).

### 2.4 Loading and fallbacks

1. Server-render a **poster** (`next/image`, AVIF, same camera as the 3D) as the LCP element.
2. Load the 3D component with `next/dynamic(() => import(...), { ssr: false })` from a `"use client"`
   wrapper; three.js touches `window` and loaders fail during SSR.
3. Trigger the import on **intent** (IntersectionObserver with ~1 viewport of rootMargin, or a "Explore
   in 3D" tap on mobile), never at page load.
4. Cross-fade poster → canvas only once the first frame has rendered (R3F `onCreated` + one `useFrame`).
   The canvas must match the poster exactly, so the switch is invisible.
5. Pause rendering offscreen (`frameloop="demand"` plus invalidation on scroll, or stop the loop when
   not intersecting). A running WebGL loop drains batteries and heats phones.
6. On tier C (see §6), on Save-Data, on reduced motion, or on WebGL failure: keep the poster plus a
   static labelled exploded diagram. No error banners.

### 2.5 When not to use real-time 3D

Use **pre-rendered media** when the story is linear (the user only scrolls; no rotate/zoom):

| Technique | Good for | Cost | Notes |
|---|---|---|---|
| Image sequence on `<canvas>` scrubbed by scroll (Apple AirPods Pro style) | Exploded assembly, rotation, lid opening | 60–120 frames × 20–60 KB AVIF/WebP ≈ 2–5 MB | Load a low set first (every 4th frame), fill in; serve 2 sizes; preload on intent only |
| Short video scrubbed or played in view | Product "doing its job" (truck moving, temperature curve) | 0.5–2 MB AV1/H.264 for 6–10 s | Scrubbing `currentTime` is janky unless encoded all-keyframe (`-g 1`), which grows the file; prefer play-on-enter with a poster |
| Layered stills + CSS parallax | Depth with almost no bytes | <300 KB | Works on every device; best default for mobile |
| SVG diagram + GSAP | Data flow: sense → connect → decide | <30 KB | Sharpest, accessible (text stays text), themable in light/dark |

Apple's AirPods page technique is well documented in CSS-Tricks' walkthrough
(https://css-tricks.com/lets-make-one-of-those-fancy-scrolling-animations-used-on-apple-product-pages/).
Real-time 3D wins only when the user **controls** the view (rotate a gateway to see ports, toggle
exploded/assembled, pick a mounting option) or when many variants share one model.

### 2.6 Exploded-view techniques

- **Axis explode**: each part moves along one assembly axis (usually Z, the stack direction) by a fixed
  step; the clearest for PCB stacks (lid, gasket, PCB, battery, base).
- **Radial explode**: parts move out from the centroid along their own centre vector; good for round
  devices but harder to label.
- **Staged explode**: shell lifts first, then internals separate, then labels appear — three beats that
  mirror sense → connect → decide.
- Implementation: in Blender, store each part's exploded offset as a custom property or as a second
  glTF animation clip ("explode", 0→1); in three.js lerp positions by scroll progress. With image
  sequences, render the same clip.
- Labels: HTML overlays (drei `<Html>` or absolutely positioned DOM projected from 3D points), not
  textures — they stay crisp, translatable and readable by screen readers. Leader lines 1 px, ending in a
  4 px dot on the part.
- Always offer a static exploded diagram (SVG/AVIF with real text labels) as the reduced-motion and
  no-WebGL state, and in datasheets and brochures — one source render serves web and print.

---

## 3. The AID "3D family" spec

Goal: a tracker, a cold-chain logger and a DIN-rail gateway, rendered months apart by different people,
look like siblings. How the reference brands do it:

| Brand | What makes the family read as one | URL |
|---|---|---|
| Apple | Same three-quarter hero angle, soft studio light, one seamless background per product line, consistent reflections; exploded views on a single axis with generous spacing | https://www.apple.com/airpods-pro/ , https://www.apple.com/iphone/ |
| Nothing | Transparent shells showing internals; monochrome background; dot-matrix labels; parts as the hero | https://nothing.tech |
| Teenage Engineering | Flat orthographic-feeling front and top views, hard even light, product on plain colour, tiny technical labels | https://teenage.engineering/products |
| Ather | Scroll-led feature reveals of one hero model; dark studio; callouts tied to parts | https://www.atherenergy.com |
| Rivian | Calm, natural-light renders; consistent camera height; restrained motion | https://rivian.com |
| Framework | Exploded laptop views on white, numbered parts, repairability as the story | https://frame.work |
| Particle | Dev boards shown top-down on dark with consistent lighting; diagrams over glamour | https://www.particle.io |
| Sonos | Every speaker on the same warm, soft-shadow background; same lens; scale shown against a room | https://www.sonos.com |

(Observations from memory of these sites [unverified for current pages]; re-check before quoting.)

### 3.1 Spec (draft values to prove in a first render test)

**Camera**
- Hero: 50 mm equivalent (vertical FOV ≈ 27° in three.js for a 16:9 frame; avoid wide lenses that
  distort small devices). Detail: 85 mm (FOV ≈ 16°).
- Hero angle: 30° azimuth (product's front-left), 20° elevation, product centred slightly below the
  optical centre. Top-down technical view: 90° elevation, orthographic.
- Framing: product occupies 55–65% of frame width on desktop, 70–80% on mobile portrait.

**Lighting rig** (one shared file, `aid-studio.hdr`/`.ktx2`, used for every model)
- Environment: neutral studio HDRI, low contrast, 256–512 px; intensity 1.0.
- Key: large soft area light at 45° left, 35° above, colour temperature ~5600 K.
- Fill: ~0.35× key, opposite side, slightly cooler.
- Rim: ~0.6× key, behind and above, to separate dark polymer from dark backgrounds (critical in dark mode).
- No coloured gels; brand colour comes from materials and UI, not light.

**Material library** (shared names, shared values; PBR metallic-roughness)
- `aid/polymer-matte` — base colour per brand palette, metalness 0, roughness 0.6–0.7, subtle clearcoat 0.
- `aid/polymer-soft-touch` — roughness 0.8, for grips and gaskets.
- `aid/aluminium-anodised` — metalness 1, roughness 0.35, slight anisotropy if supported; colour from palette.
- `aid/copper-accent` — metalness 1, roughness 0.25, warm base (~#B87333, tune to brand token); for
  antennas, contacts, the "connect" moment. Use sparingly: one accent per product.
- `aid/pcb` — green or black solder mask, roughness 0.4, baked detail map; components as one merged mesh.
- `aid/glass-window` — transmission only for desktop tier A; mobile fallback is a tinted opaque material.
- `aid/label-print` — decals for logo and regulatory marks; never bake text that must be legible.

**Background and shadow**
- Light mode: background token `surface-raised` (near-white, very slightly warm); dark mode: `surface-0`
  (near-black, not pure black). The canvas is transparent; the page colour shows through, so one render
  works in both themes.
- Shadow: one soft contact shadow (drei `ContactShadows` or a baked shadow plane PNG), opacity 0.35
  light / 0.6 dark, no hard cast shadows, no floor reflections.

**Scale conventions**
- Model units: 1 unit = 1 mm in source, exported in metres (glTF standard). Never rescale per page.
- When products appear together, show true relative scale on one baseline; add a hand or a familiar
  object (credit card, A4) only on dedicated "size" sections.

**Exploded views**
- Gap between neighbouring parts = 0.25 × the device's height along the explode axis (min 8 mm in model
  space), so all products explode with the same rhythm.
- Order: outer shell → seal → electronics → power → base. Max 7 labelled parts; group the rest.
- Labels: sentence case, product typeface, 14 px min on mobile, leader lines in `border-strong` token,
  numbered markers matching the datasheet.

**Animation timing (3D)**
- Turntable: 12 s per revolution, linear, only when idle and in view; stop on interaction.
- Explode: 3 beats in one scroll segment (shell lift 0–0.35, internals 0.35–0.7, labels 0.7–1.0); in
  time-based playback 1,200 ms total with `emphasised-decelerate`.
- Camera moves: ≤15° orbit per scroll step, eased; never spin the camera through 180°.

**Deliverables per product**: `model.glb` (tier A), `model-lite.glb` (tier B), `poster-{light,dark}.avif`
(1600 w and 800 w), `exploded.svg` with live text, `turntable.mp4` (6 s), `sequence/` (optional).

---

## 4. Scroll storytelling patterns

### 4.1 Patterns

| Pattern | What it is | Good for AID | Mobile treatment |
|---|---|---|---|
| Pinned stage + steps | Visual pinned; text steps scroll past; each step changes the visual | "How a cold-chain logger works" in 3–5 steps | Unpin; stack step text + its own still/short loop vertically |
| Sticky media, scrolling copy | CSS `position: sticky` image beside copy; image swaps with active step | Feature tours, industries | Image above each step, no sticky |
| Scrubbed sequence | Progress through a video/image sequence/3D clip tied to scroll | Exploded assembly, product "turning on" | Shorter sequence (fewer frames) or play-on-enter loop |
| Step reveal / progressive disclosure | Elements appear as they enter | Data flow diagrams, spec lists | Same, with smaller distances |
| Horizontal scroll inside vertical | Pinned row that moves sideways | Product range | **Avoid**; use a native swipe carousel with snap |
| Progress indicator | Step dots or a thin bar showing where you are in the story | Any pinned section > 2 screens | Keep; also lets keyboard users jump to steps |
| Counter/data reveal | Numbers or charts animate in | Outcomes ("−30% spoilage") | Show final numbers immediately; animate only the chart line |

### 4.2 Exemplars (check current versions; sites change)

- Apple AirPods Pro, iPhone, MacBook Pro product pages — scrubbed sequences, pinned feature chapters:
  https://www.apple.com/airpods-pro/ , https://www.apple.com/macbook-pro/
- Stripe Sessions / Stripe home — calm, precise reveals, gradients that never block content: https://stripe.com
- Linear — short, purposeful motion; product UI as hero: https://linear.app
- Vercel Ship pages — scroll-linked diagrams: https://vercel.com
- Framework — exploded laptop and modularity story: https://frame.work
- Ather 450 / Rizta — Indian benchmark for scroll-led product features: https://www.atherenergy.com
- Samsara — IoT/fleet; plain sensor → cloud → dashboard storytelling (benchmark for clarity, not motion):
  https://www.samsara.com
- GSAP showcase for technique references: https://gsap.com/showcase/
(Which specific sections are currently live is [unverified].)

### 4.3 Clean vs gimmicky

Clean:
- Every motion answers "what does it do / how does it work / why should I care"; text carries the
  meaning, motion illustrates it.
- Scroll speed ≈ reading speed: one idea per ~0.75–1 viewport of scroll; pinned sections ≤ 3 viewports.
- The user can stop anywhere and the frame still makes sense (every scroll position is a valid layout).
- Motion is reversible and scrub-correct (scrolling up rewinds; no one-way triggers that leave states
  broken).
- Content is in the DOM in reading order and readable without JS.

Gimmicky (do not):
- Scroll-jacking (changing scroll speed, snapping whole pages), hijacked wheel events.
- Text that animates letter by letter before it can be read; headlines that arrive last.
- Long pins with nothing changing; horizontal scroll sections; "scroll to explore" with no content.
- 3D that spins without explaining anything; glows, particles and parallax on every section (the
  rejected "navy + orange glow + device on a sweep + bento" look).

### 4.4 Making it work on mobile

- Decide per section at three tiers: **full** (desktop, tier A), **simplified** (tablet/mobile tier B:
  no pin, play-on-enter, fewer frames), **static** (reduced motion / tier C / Save-Data: stacked steps,
  stills, cross-fades ≤ 200 ms).
- Pins on phones: only if the visual fits in ≤ 50% of `100svh` with text below; otherwise unpin.
- Use `svh` for pinned heights to avoid the URL-bar jump on iOS/Android.
- Touch: never require precise scrubbing to reveal information; every step must also be reachable via
  the progress indicator (buttons ≥ 44×44 px).

---

## 5. Timing system

### 5.1 What the big systems specify

| System | Durations | Easing | Source |
|---|---|---|---|
| Material 3 | Tokens short1 50 ms … extra-long4 1000 ms in 50/100/150 ms steps; typical UI 200–500 ms | standard `cubic-bezier(0.2,0,0,1)`; emphasised decelerate `(0.05,0.7,0.1,1)`; emphasised accelerate `(0.3,0,0.8,0.15)` | https://m3.material.io/styles/motion/easing-and-duration/tokens-specs , https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md |
| IBM Carbon | fast-01 70, fast-02 110, moderate-01 150, moderate-02 240, slow-01 400, slow-02 700 ms | productive (efficient UI) vs expressive (moments of significance); standard productive `cubic-bezier(0.2,0,0.38,0.9)`, expressive `(0.4,0.14,0.3,1)` [values from memory, unverified] | https://carbondesignsystem.com/elements/motion/overview/ |
| Fluent 2 | ultraFast 50 … ultraSlow 500 ms (50, 100, 150, 200, 250, 300, 400, 500) | easyEase `(0.33,0,0.67,1)`, decelerate, accelerate families [unverified] | https://fluent2.microsoft.design/motion |
| Apple HIG | No public numeric tokens; principles: purposeful, brief, realistic, optional; respect Reduce Motion | spring-based in native APIs | https://developer.apple.com/design/human-interface-guidelines/motion |

Shared principles across all four: motion explains spatial relationships and state changes; smaller
elements and shorter distances get shorter durations; exits are faster than entrances; easing
decelerates on enter and accelerates on exit; motion must never block the user.

### 5.2 Proposed AID tokens (one source of truth in the brand library)

| Token | Value | Use |
|---|---|---|
| `motion.duration.instant` | 0 ms | Reduced-motion substitute for movement |
| `motion.duration.fast` | 120 ms | Hover, press, focus ring, toggles, colour/opacity only |
| `motion.duration.base` | 200 ms | Menus, tooltips, tabs, small panels, cross-fades (also the reduced-motion cross-fade) |
| `motion.duration.moderate` | 320 ms | Drawers, dialogs, cards expanding, list→detail |
| `motion.duration.slow` | 500 ms | Section reveals, diagram steps, the logo sting per node |
| `motion.duration.story` | 1,200 ms | Time-based explode or multi-beat sequence (never for UI) |
| `motion.ease.standard` | `cubic-bezier(0.2, 0, 0, 1)` | On-screen changes (M3 standard) |
| `motion.ease.enter` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | Entering elements (emphasised decelerate) |
| `motion.ease.exit` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | Leaving elements; pair with ~70% of the enter duration |
| `motion.ease.linear` | `linear` | Scroll-scrubbed progress, turntables, progress bars |
| `motion.stagger.tight` | 40 ms | Icons, chips, list items (cap 6 items, then all at once) |
| `motion.stagger.loose` | 80 ms | Cards, steps, the three logo nodes |
| `motion.distance.sm` / `md` / `lg` | 8 / 16 / 32 px | Translate on enter; mobile uses the next size down |

Export as CSS custom properties (`--motion-duration-base`), a Tailwind theme extension
(`transitionDuration`, `transitionTimingFunction`), GSAP named eases (`CustomEase` or `gsap.parseEase`
of the same beziers) and a JSON file for agents — all generated from one token file.

Choreography rules derived from the logo (**sense → connect → decide**):
1. Sense: the subject appears (device, sensor reading) — `enter`, `slow`.
2. Connect: the link draws (line, signal, packet) — `standard`, `moderate`, starts after 80 ms stagger.
3. Decide: the outcome resolves (alert, dashboard number, action) — `enter`, `base`.
One lead element per beat; secondary elements follow with `stagger.tight`. Never more than three beats in
one viewport.

### 5.3 What to animate and what not

Animate: opacity, transform (translate/scale/rotate), clip-path, `stroke-dashoffset` on SVG, CSS custom
properties driving those, WebGL uniforms.
Do not animate: width/height/top/left/margin (layout thrash; use FLIP or Motion layout instead), box-shadow
and filter blur on large areas (expensive on phones), font size, background images, anything on the LCP
element before it has painted.
Never animate: body text into place after load; focus indicators away; content that the user must read to
proceed; anything that flashes more than 3 times per second (WCAG 2.3.1).

### 5.4 Accessibility requirements

- `prefers-reduced-motion: reduce` → replace movement with cross-fade (`base`) or instant change; no
  parallax, no scrubbed sequences (show the end-state or the step stack), no autoplay video, no turntable.
- Any motion that lasts more than 5 s or loops (turntable, ambient loops, video) needs a visible
  pause/stop control (WCAG 2.2.2).
- Motion triggered by interaction can be disabled (WCAG 2.3.3, AAA, but adopt it via the reduced-motion
  state).
- Targets ≥ 44×44 px (stricter than WCAG 2.5.8's 24 px minimum, as the project requires).
- Pinned sections must not trap focus; tab order follows the DOM; step content is real text.
- Give a site-level "Reduce motion" toggle in the footer/settings that overrides OS preference both ways
  (stored per viewer).

---

## 6. Performance budget for slow networks

### 6.1 Targets

Core Web Vitals "good" thresholds at the 75th percentile: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**
(https://web.dev/articles/vitals). AID's targets, measured on a Moto G Power-class device over "Slow 4G"
throttling (Lighthouse mobile default), and on real-user data from India via CrUX / Vercel Speed Insights:

| Metric | Target | Stretch |
|---|---|---|
| LCP | ≤ 2.5 s | ≤ 1.8 s |
| INP | ≤ 200 ms | ≤ 100 ms |
| CLS | ≤ 0.1 | ≤ 0.05 |
| TTFB | ≤ 0.8 s (edge-cached, Mumbai/Chennai/Hyderabad PoPs) | ≤ 0.4 s |
| Total Blocking Time (lab) | ≤ 200 ms | ≤ 100 ms |

### 6.2 Byte budgets (compressed, per route, first load before any scroll)

| Resource | Home / product page | Notes |
|---|---|---|
| JS total | ≤ 170 KB | React + Next runtime is roughly 90–110 KB of this [unverified; measure the real build] — leaves ~60 KB for UI |
| CSS | ≤ 50 KB | Tailwind purged; critical CSS inlined by Next |
| Fonts | ≤ 100 KB, ≤ 2 files | WOFF2, subset to Latin + needed Indic scripts, `font-display: swap`, size-adjusted fallback (next/font does this) |
| Images above the fold | ≤ 200 KB | LCP image AVIF, `priority`, correct `sizes` |
| Whole page initial | ≤ 600 KB | everything else lazy |
| Deferred, on intent | GSAP+ST 44 KB; R3F stack ~270 KB; GLB ≤ 400–800 KB; sequences ≤ 3 MB desktop / ≤ 1.2 MB mobile | Only after LCP and near the section |

Enforce budgets in CI: `@next/bundle-analyzer`, `size-limit`, and Lighthouse CI budgets
(https://github.com/GoogleChrome/lighthouse-ci) on every pull request.

### 6.3 Device tiers and adaptive loading

| Tier | Detection (all client-side, after hydration) | Experience |
|---|---|---|
| A — capable | `deviceMemory ≥ 4`, `hardwareConcurrency ≥ 4`, `effectiveType === '4g'`, no Save-Data, WebGL2 available, `(pointer: fine)` or large tablet | Full stories, real-time 3D on intent, image sequences |
| B — mid | Anything not A or C (most Indian Android phones) | Simplified stories: no pin on phones, poster + play-on-enter video, 3D only on tap "Explore in 3D", `model-lite.glb`, DPR ≤ 1.5 |
| C — constrained | `saveData === true`, `effectiveType` in `slow-2g`/`2g`/`3g`, `deviceMemory ≤ 2`, or WebGL unavailable | Static: stills, SVG diagrams, no video autoplay, no 3D download |
| Reduced motion | `prefers-reduced-motion: reduce` (any tier) | Designed static/cross-fade state; can still load 3D on explicit tap but never auto-animates |

Caveats: `navigator.connection` and `navigator.deviceMemory` are **Chromium-only** (not Safari or
Firefox) [source: MDN https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory ,
https://developer.mozilla.org/en-US/docs/Web/API/Network_Information_API]; treat missing values as
tier B, not A. `Save-Data` is also sent as a request header (Client Hints, Chromium), so the server can
choose lighter HTML. Detect once, store in a React context, expose `useMotionTier()`. Re-check when the
`connection` `change` event fires. Reference: Google's adaptive loading talk and library
(https://github.com/GoogleChromeLabs/react-adaptive-hooks — archived but still a good model [unverified status]).

### 6.4 Images and video

- `next/image` with `formats: ['image/avif', 'image/webp']` in `next.config`; correct `sizes`; `priority`
  only on the LCP image; `placeholder="blur"` for product stills.
- Product stills: 3 widths (640, 1080, 1600). AVIF quality ~50–60 is usually indistinguishable on
  product renders.
- Video: AV1 + H.264 fallback, muted, `playsinline`, `preload="none"`, poster, ≤ 1 MB for 6 s at 720p
  on mobile; start only when in view; pause when out of view and under reduced motion.
- Never use GIFs; use video or Rive/SVG.

### 6.5 Fonts

- `next/font` (self-hosted, automatic `size-adjust` fallback, no layout shift), WOFF2, variable font
  if the chosen family has one, subset. Preload only the weight used by the LCP text.

### 6.6 Testing

- Lab: Lighthouse (mobile preset), Chrome DevTools Performance with 4× CPU throttle and "Slow 4G".
- WebPageTest (https://www.webpagetest.org): test location in India (Mumbai) where available, device
  "Moto G4" or "Moto G Power" emulation, "4G" or "3G Fast" profile; record filmstrips for every story
  section. Exact device/location list varies by plan [unverified].
- Real devices: keep two reference phones in the studio (e.g. a ₹10–15k Redmi/Samsung A-series and a
  4–5-year-old Android) plus an iPad in landscape; test every scroll story on them before release.
- Field: Vercel Speed Insights or `web-vitals` library posting to analytics; CrUX for India once the site
  has traffic.
- 3D: `stats-gl` / `r3f-perf` in development; watch draw calls, triangles and texture memory.

---

## 7. Responsive rules

Tailwind defaults (https://tailwindcss.com/docs/responsive-design): `sm` 640, `md` 768, `lg` 1024,
`xl` 1280, `2xl` 1536 px (min-width).

| Range | Typical device | Scroll stories | 3D | Layout |
|---|---|---|---|---|
| < 640 | Phones portrait | Stacked steps; no pin unless visual ≤ 50svh; play-on-enter loops | Poster; "Explore in 3D" button (tier A/B) | 1 column, 16 px gutters |
| 640–767 | Large phones, phones landscape | As above; landscape: visual and text side by side only if height ≥ 400 px | Poster or tap-to-load | 1–2 columns |
| 768–1023 | Tablets portrait | Pins allowed for ≤ 2 viewports; sticky media beside copy | Tier A: in-view load; B: tap | 2 columns, 24 px gutters |
| 1024–1279 | Tablets landscape, small laptops | Full stories; touch-first (no hover-only reveals) | In-view load | 12-col grid |
| 1280–1535 | Laptops/desktops | Full stories | In-view load, interactive | 12-col, max content ~1200 px |
| ≥ 1536 | Large desktops | Same as xl; scale media, not text line length | Same | Max width container; extra space is margin |

Rules:
- Use container queries (`@container`, Tailwind `@container` variants) for components that appear in
  different column widths — a story block decides its own layout from its width, not the viewport.
- Height matters for pinned sections: add `@media (max-height: 500px)` (phones landscape, iPad split view)
  → unpin.
- Landscape tablets (iPad 1024–1366 px wide, touch): treat as desktop for layout but as touch for
  interaction — no hover-only content, 44 px targets, no cursor effects, check `(hover: hover)` and
  `(pointer: fine)` rather than width.
- Touch targets ≥ 44×44 px including step dots, 3D controls (rotate, explode toggle, reset) and video
  pause buttons; 8 px minimum spacing between targets.
- Text never scales with scroll; minimum 16 px body on mobile.

---

## 8. Rules for LLM agents

Each rule: **Rule** — why. Do / Don't.

1. **Motion explains, never decorates.** — Owner wants storytelling, not effects. Do: tie every
   animation to a "what it does" step. Don't: add glows, particles or parallax for atmosphere.
2. **Use the motion tokens, never raw numbers.** — One source of truth. Do: `var(--motion-duration-base)`,
   `motion.ease.enter`. Don't: `transition: all 0.3s ease`.
3. **Animate transform and opacity only.** — Compositor-only properties stay smooth on cheap phones. Do:
   translate/scale/opacity/clip-path. Don't: animate width, height, top, margin, box-shadow, blur.
4. **Every animated component ships three states: full, simplified, static.** — Tiers and reduced motion.
   Do: implement with `gsap.matchMedia()` or a `useMotionTier()` switch. Don't: write only the desktop
   version.
5. **Reduced motion is designed, not deleted.** — WCAG and comfort. Do: cross-fade 200 ms or show the
   end-state and stacked steps. Don't: leave elements at `opacity: 0` when animation is off.
6. **Never hide the LCP element behind an entrance animation.** — It delays LCP until hydration. Do:
   render hero text and poster visible. Don't: `initial={{opacity:0}}` on the H1 or hero image.
7. **CSS first, then Motion, then GSAP.** — Weight and robustness. Do: CSS scroll-driven animations for
   reveals and progress (with `@supports`). Don't: import GSAP for a fade-in.
8. **GSAP only in client leaf components, loaded per route.** — Keeps 44 KB out of every page. Do:
   `useGSAP` in a `"use client"` story component imported with `next/dynamic`. Don't: register plugins
   in the root layout.
9. **No smooth-scroll library by default.** — Accessibility and input consistency. Do: native scroll.
   Don't: add Lenis, Locomotive or ScrollSmoother without owner approval and keyboard/screen-reader tests.
10. **No scroll-jacking or horizontal scroll sections.** — Users lose control. Do: native vertical scroll,
    swipe carousels with snap. Don't: intercept wheel/touch events or snap whole pages.
11. **Pins are short.** — Long pins feel stuck. Do: ≤ 3 viewports desktop, ≤ 2 tablet, none on phones
    unless the visual fits in half the screen. Don't: pin for 6 screens of slow change.
12. **Every scroll position is a valid frame and scrolling up rewinds.** — Users stop and reverse. Do:
    scrub-correct timelines. Don't: one-way triggers that leave half-finished states.
13. **Pre-rendered first, real-time 3D only when the user controls the view.** — Bytes and battery. Do:
    poster, video or image sequence for linear stories. Don't: load three.js to play a fixed animation.
14. **Never ship Spline or Babylon runtimes on the public site.** — ~1–1.6 MB gzip JS. Do: prototype in
    Spline, export glTF, render with three.js/R3F. Don't: embed `<spline-viewer>`.
15. **3D loads after LCP, on intent, poster first.** — Protects LCP and data plans. Do: `ssr:false`
    dynamic import triggered by IntersectionObserver or a tap; poster matches first frame. Don't: load
    a GLB in the initial HTML.
16. **Every GLB goes through the pipeline and budget.** — Consistency and size. Do: Meshopt + KTX2 via
    glTF Transform, ≤ 400 KB mobile / ≤ 800 KB desktop, named parts. Don't: ship raw CAD exports or 4K
    textures.
17. **Use the 3D family spec for every product.** — Products must read as one range. Do: shared
    camera (50 mm, 30°/20°), `aid-studio` environment, `aid/*` materials, contact shadow. Don't: invent a
    new light set-up or background per product.
18. **Exploded views follow the family rhythm.** — Recognisable and printable. Do: 0.25× height gaps,
    shell → seal → electronics → power → base, ≤ 7 labels, HTML labels. Don't: bake text into textures or
    radially scatter parts for drama.
19. **Stop rendering offscreen.** — Battery and heat. Do: `frameloop="demand"` or pause when not
    intersecting; pause videos out of view. Don't: run a WebGL loop or turntable forever.
20. **Respect Save-Data and constrained devices.** — Indian mobile data costs. Do: tier C gets stills
    and SVG. Don't: autoplay video or fetch 3D when `saveData` is true or the connection is 2G/3G.
21. **Unknown capability means tier B, not A.** — Safari/Firefox do not expose `deviceMemory`. Do:
    default to simplified. Don't: assume a fast device because an API is missing.
22. **Loops and long motion need a pause control.** — WCAG 2.2.2. Do: visible 44 px pause/play on
    turntables, ambient loops, video. Don't: autoplay anything longer than 5 s without one.
23. **Text stays text.** — Accessibility, SEO, translation. Do: real DOM text for steps, labels and
    numbers; SVG text in diagrams. Don't: put copy in images, canvases or video.
24. **Choreograph in three beats: sense → connect → decide.** — Extends the logo motion into a system.
    Do: one lead element per beat, `stagger.loose` between beats. Don't: animate more than three groups
    in one viewport.
25. **Exits are faster than entrances.** — Feels responsive. Do: exit ≈ 70% of enter duration with
    `ease.exit`. Don't: slow fade-outs that block the next action.
26. **Stay inside the byte budget, checked in CI.** — Slow networks. Do: ≤ 170 KB JS first load, size-limit
    and Lighthouse CI budgets. Don't: merge a PR that breaks the budget "for now".
27. **Test on a real mid-range Android over slow 4G and an iPad in landscape.** — Lab scores lie for
    canvas/WebGL. Do: WebPageTest Moto G profile plus device checks. Don't: sign off from a MacBook.
28. **Light and dark are both designed.** — Owner requirement. Do: transparent canvas over theme tokens,
    rim light for dark mode, posters in both themes. Don't: bake a white background into renders.
29. **Touch is not hover.** — Tablets and phones. Do: decide by `(hover: hover)`/`(pointer: fine)`, 44 px
    targets, progress dots as buttons. Don't: hide information behind hover or cursor effects.
30. **Prefer maintained libraries with clear licences.** — Long-lived system. Do: GSAP (licence noted),
    Motion, three.js/R3F. Don't: adopt Theatre.js or unmaintained scroll libraries for production.

---

## 9. Open questions (for DECISIONS.md "Open")

- Confirm GSAP's licence terms are acceptable to legal (competitive-products clause, Webflow ownership).
- Who produces 3D: in-house Blender from STEP files, or an agency? This sets the pipeline owner.
- Is Rive worth one shared runtime (status illustrations + logo), or do SVG + GSAP cover it?
- Will product UI (dashboards) share the same motion tokens? (Recommended: yes, productive subset only.)
- Hosting/CDN choice for Indian PoPs (affects TTFB target).

## Next steps

1. **Write the motion tokens into the brand library** (`packages/brand-library/`) as one token file that
   generates CSS variables, a Tailwind extension, GSAP eases and agent-readable JSON — next because every
   later component and story depends on these values, and they are cheap to change now.
2. **Run a 3D family render test on two real products** (e.g. a GPS tracker and a DIN-rail gateway) with
   the §3 camera, light rig and materials, output posters (light/dark), an exploded SVG and an optimised
   GLB — next because the family spec is a hypothesis until two products sit side by side, and the GLB
   sizes will confirm or correct the §2.3 budgets.
3. **Build one reference scroll story ("How a cold-chain logger works") in Next.js in all three states**
   (full, simplified, static) and measure it on a mid-range Android over slow 4G with WebPageTest —
   next because it proves the stack, the budget and the reduced-motion design in one artefact that later
   stories copy, and the owner wants options shown in use rather than as specs.
