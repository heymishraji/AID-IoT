# Research 14: Illustration language for AID (AID IoT + AID Defence)

Date: 27 Nov 2026. Scope: one illustration language for product UI (Lighthouse states, onboarding, errors) and brand (web, datasheets, decks). It has to sit alongside shadcn/ui, Tabler Icons (24px grid, 2px round stroke), Archivo, graphite neutrals plus glacier teal (#1F5F6C / #5191A1 / #9BCEDB), and an AI agent has to be able to draw it by hand in SVG.

Confidence note: several official pages (IBM, Atlassian, Polaris) are only partly readable by machine, or are internal. Where a fact came from a search summary or a secondary source rather than the primary page, it is marked *(secondary)*.

---

## 1. How respected systems make illustration consistent

| System | Style | What keeps it consistent | Open or reusable? |
|---|---|---|---|
| **IBM pictograms (Carbon)** | Line pictograms, straight-on or profile view, no perspective | 32×32 master grid, 1px padding safe zone. Every stroke is 0.72px; expressive pictograms add 1.44px strokes. Corners 2px radius by default, increased in 2px steps. Square arrow tips. 45° where logical, otherwise multiples of 15°. **No perspective or isometric.** "Only essential elements", flat layers for depth, avoid clichés. Default is one solid colour. Gradients only within one colour family, at 45°, never radial, never glow. Contrast 4.5:1. Minimum display size 48px, padding a quarter of the grid. Not a replacement for UI icons. | SVGs in `@carbon/pictograms` (npm/GitHub) under **Apache 2.0**, so they can be modified. The style is IBM's identity, so use it as a reference, not as our base. |
| **IBM line-style illustration** | Larger line illustrations | 4px grid at every canvas size, anchors snapped to grid intersections. At most 4 line weights, clearly different from each other. Gap between lines at least the line weight. Angles 15/30/45/60/75/90°. Quarter, half and full circles in preference to free curves. Opaque lines with no transparency or multiply. Gradients follow the stroke. | Guidance only. |
| **IBM isometric style** | Isometric tech scenes | Isometric 2× grid, anchors on intersections, basic shapes, a single light source, one shadow type per set, IBM palette first, no blend modes. | Guidance only. |
| **Atlassian** | "Spot" illustrations: one concept each, usually no people. Separate "spot heroes" for team narratives at about 600px. | Built from the humanistic shapes of a foundation shape library (shared with Teamoji). Colourful spots for emphasis, neutral spots for routine tasks. | The library is **internal** ("go/illustrations"). Not reusable. |
| **Microsoft Fluent** | Moved from flat vector to soft 3D renders: pastel palette, a "moment of action", shapes that emerge from product surfaces | Anchored to Fluent's elevation system and fixed camera angles *(secondary)* | Product illustrations are not open. Fluent Emoji (flat, high-contrast and 3D) are MIT on GitHub, but emoji are not an illustration system. |
| **Google Material 3** | Four illustration styles reconciled by Oddfellows. Older product icons used a "paper" metaphor with keyline shapes. | One shared colour palette, keyline shapes, and a system designed to be extended | Not a reusable illustration library. |
| **GOV.UK** | Barely uses illustration on purpose | "Use as few visual elements as possible". Use the GOV.UK palette and its tints. No text inside images. GDS retired its icons in 2013 because icons only work when they follow conventions. ONS and the Home Office require one consistent style and ban combining assets. | OGL for GOV.UK content. The lesson is restraint. |
| **Shopify Polaris** | Line-based, flat 2D, "intersecting, continuous lines", whole image carries equal weight. Empty states explain what the merchant can do here. | Single line weight, flat perspective, a restrained palette, about 40px of white space above the art in cards, decorative alt="" | Polaris illustrations are not openly licensed for outside use *(secondary)*. |
| **Stripe** | No single house style. Simple pages, a few showpiece graphics (globe, gradients), precise product diagrams *(secondary)* | Craft and restraint rather than a published spec | Not reusable. |
| **Linear / Vercel** | Monochrome, thin-line, near-UI "technical" graphics. Vercel uses a blueprint grid and uniform thin lines. | Uniform line weight, one or two colours, drawn from the UI itself *(secondary)* | Not reusable. |
| **Notion** | Hand-drawn black ink on white (inverted for dark mode), art-directed by Roman Muradov | One illustrator's hand, monochrome | Not reusable. Widely imitated by stock packs. |
| **Airbnb** | Tactile 3D "toy-like" rendered icons *(secondary)* | Render pipeline | Not reusable. |
| **Intercom** | Moved from an agency's heavy illustration to "thinner lines, more strategic usage". 2024 summit used a stippled style. | Fewer, more deliberate illustrations | Not reusable. |
| **Dropbox** | 2017 (Collins): sketchy pencil drawing plus abstract colour blocks | A defined illustration chapter in its brand site | Not reusable. |
| **Mailchimp** | 2018 (Collins): outsider-art, hand-drawn, many illustrators | Deliberately loose and personal | Not reusable. Unsuitable for us. |

**What the strongest systems have in common:**
1. A grid tied to the icon system.
2. A fixed, small set of stroke weights.
3. A single perspective rule (usually "no perspective").
4. Colour rationed to one family.
5. "Essential elements only".
6. One concept per spot illustration.

Hand-drawn and 3D render systems (Notion, Mailchimp, Fluent, Airbnb) depend on one illustrator or a render pipeline, so an agent writing SVG could not reproduce them.

---

## 2. Open or licensable libraries

| Library | Licence (current) | Modify and extend? | Fit for AID |
|---|---|---|---|
| **IBM Carbon pictograms** | Apache 2.0 (npm `@carbon/pictograms`, GitHub) | Yes. Keep the licence notice. IBM marks and identity are not licensed, so they must not look like IBM. | Strong reference for rules, poor base: the 0.72px-on-32 stroke clashes with Tabler's 2px-on-24. |
| **Tabler Icons** | MIT | Yes | We already use it. Its geometry (24 grid, 2px round caps and joins) is the right base for our own pictograms. |
| **Tabler Illustrations** | Paid: $49 one-off (Pro Bundle $69). Personal and Team (≤10 people) licences. | Modification allowed. Cannot redistribute on its own, cannot be open source, cannot go into a Figma or UI kit or a template. | Fine inside a closed product. It **conflicts with shipping it inside our brand-library package** if that package is ever shared outside the company. It is also a generic SaaS scene style, so not recommended. |
| **Lucide / Phosphor** | ISC / MIT | Yes | Icon sets, not illustration. Useful only as a geometry reference. |
| **Streamline** | Free tier needs attribution, with caps (25 illustrations per project). Paid tier: no attribution, modification allowed, no AI-training use. | Paid: yes | Many styles but generic. Attribution and the "no AI" clause are friction for an agent-built system. |
| **IconScout** | Royalty-free marketplace terms, attribution on free items, no redistribution | Limited | Generic stock. Avoid. |
| **Isometric packs** (Icons8 "3D blueprint", "techny line", others) | Paid or attribution | Varies | Off the shelf they look like stock, and their angles don't match our icons. |
| **Open Doodles / Open Peeps** | CC0 | Yes | Hand-drawn people. Wrong register for defence. |
| **DrawKit** | Free and pro allowed in commercial work. Assets cannot be "the main element" of a product. | Partly | Generic flat-people scenes. Avoid. |
| **Humaaans** | Sources disagree (CC0 vs CC BY-NC) | Check first | Avoid (reasons below). |
| **unDraw** | Free, commercial, no attribution. Bans AI training, redistribution in packs, and competing services. | Colour only in practice | Avoid. |
| **Storyset (Freepik)** | Free tier requires attribution. Premium removes it. No redistribution. | Limited | Avoid. |
| **Blush** | Free tier: personal and commercial use, attribution encouraged. Paid for more. | Mix-and-match only | Avoid. |
| **Absurd.design** | Free requires attribution (the FAQ contradicts itself). Premium membership must stay active or the work must be changed. | No | Avoid. Lapsing membership is a real risk. |

**Why to avoid Humaaans, unDraw, Storyset, Blush and DrawKit:**
- **Ubiquity.** They are on millions of SaaS sites, which is exactly the "generic" signal the owner rejected.
- **The wrong subject.** They show *people at laptops*, not *the system state*. "Satellite link lost" drawn as a sad person tells the operator nothing.
- **They don't fit our UI.** Filled shapes with no stroke don't match Tabler line icons.
- **Licence friction.** Attribution, no redistribution, AI-training bans and membership lapses all conflict with a package that agents read and extend.
- **Wrong tone for defence.** Cartoon people undercut credibility with military buyers.

---

## 3. Four candidate directions

### (a) Line pictograms on the icon grid, with one accent
**Communicates:** single objects and concepts (tracker, satellite, truck, wrench) at a glance. It reads as a natural big sibling of the UI icons.
**Risks:** at large sizes it can look like "a big icon". It shows things, not relationships, so "convoy on route" is weaker.
**Example in use:** IBM Carbon pictograms. Polaris line empty states.
**Rules:**
- **Canvas:** 96×96 viewBox, which is 4× the 24-unit Tabler grid, with a 4-unit padding safe zone.
- **Stroke:** 2px at 1× display (vector-effect non-scaling at UI sizes), round caps and joins, same as Tabler.
- **Palette:** graphite-700 strokes, a single #5191A1 accent stroke or a #9BCEDB fill on *one* element.
- **Perspective:** front or profile only.
- **Detail:** 3–7 primitives.
- **Do:** reuse Tabler glyph geometry, scaled.
- **Don't:** use gradients, shadows or people.

### (b) Technical isometric line drawing (blueprint)
**Communicates:** hardware anatomy, installation and how devices connect. It works well on datasheets.
**Risks:** hard to draw correctly by hand in SVG, because the angles need a 30° isometric grid and every shape has to be projected. It quickly drifts into "isometric stock". It clashes with flat UI icons, reads badly at 96px, and needs real 3D reference.
**Example in use:** IBM isometric style (single light source, isometric 2× grid). Icons8 "3D blueprint" packs (the stock version of the risk).
**Rules:**
- **Canvas:** 2:1 isometric grid (30°), 8-unit module.
- **Stroke:** 1.5px graphite.
- **Faces:** top face white, left face graphite-50, right face graphite-100.
- **Accent:** teal on the active part only.
- **Do:** one light source.
- **Don't:** use isometric for UI states or under 160px.

### (c) Flat geometric duotone spots with soft shapes
**Communicates:** warmth and friendliness in onboarding and success states.
**Risks:** this is the most "generic SaaS" of the four. Soft blobs read consumer, not defence. It is hard to stop it turning into unDraw.
**Example in use:** Atlassian spots (humanistic shapes, colourful vs neutral spots).
**Rules:**
- **Canvas:** 160×120.
- **Shapes:** filled shapes from a fixed library (circle, pill, rounded square at 8 radius), no strokes.
- **Palette:** two tints of teal plus graphite-100.
- **Perspective:** flat.
- **Don't:** use more than five shapes, use people, or use soft blob shapes.

### (d) Monochrome diagrammatic or schematic
**Communicates:** *relationships and state*, which is what an operations product is about. Nodes, routes, links, coverage, signal, broken and expected paths. "Satellite link lost" is a dashed link with a break. "Convoy on route" is a route line with moving nodes. "Maintenance due" is a node with a service marker. It explains instead of decorating, and it looks like the product's own map and topology views.
**Risks:** can feel cold or look like a chart. A single object (a "no devices yet" empty state) needs a pictogram anyway. Dashed lines need care to stay legible at small sizes.
**Example in use:** Vercel and Linear technical graphics *(secondary)*. IBM technical diagrams. Operations consoles (Palantir-style network views).
**Rules:**
- **Canvas:** 4-unit grid.
- **Strokes:** two weights (2 for structure, 1 for context and grid).
- **Lines:** routes as polylines on 45/90°.
- **Nodes:** circles of r=4 or r=6.
- **Links:** solid = live, dashed 4/4 = expected or lost, break symbol = failure.
- **Palette:** graphite only, plus teal for the subject.
- **Don't:** use real map detail, add labels inside the art, or use more than two weights.

---

## 4. Recommendation: "Signal schematic" (d, with object pictograms from a)

**Recommendation:** one language, drawn as **orthographic line schematics on the Tabler grid**. Objects come from direction (a). Relationships and state come from direction (d). Isometric (b) and duotone blobs (c) are excluded.

**Why:**
1. **It explains the state, not a mood.** Every Lighthouse state is about a relationship (tracker ↔ satellite, convoy ↔ route, device ↔ maintenance schedule). Only a schematic can show that instantly.
2. **It is the UI's own grammar.** It uses the same 2px round stroke and 24-unit geometry as Tabler, next to shadcn's quiet surfaces, so illustrations look like part of the product. That is what IBM and Polaris achieve with grid-bound line art.
3. **It suits both brands.** The schematic register is credible for AID Defence (NAVIC, Lighthouse) and clear for AID IoT. Each brand changes only the accent token, never the geometry.
4. **An agent can reproduce it.** Primitives (line, circle, rounded rect, polyline) on a grid with fixed weights can be specified as text and checked by a linter. Isometric projection and freehand curves cannot be checked that way.
5. **No licence risk.** It is drawn in-house on MIT Tabler geometry. Carbon (Apache 2.0) is used only as a rule reference.
6. **It is not generic.** No stock pack ships this. It avoids every pattern the owner rejected.

### Draft spec (v0.1, to be written into the brand library)

**Sizes and grid**
- **Sizes:** `spot` 96×96 (inline states, toasts, table empties), `state` 160×120 (empty, error and onboarding panels), `scene` 480×270 (web, decks, datasheet covers).
- **Grid:** all coordinates in viewBox units on a 4-unit grid. The 24-unit Tabler module = 1 "cell". Safe padding is 8 units.

**Strokes**
- **Weights:** `structure` 2, `context` 1.
- **Caps and joins:** round, matching Tabler.
- **Scaling:** at `spot` and `state` sizes, use `vector-effect="non-scaling-stroke"` so lines match the 2px icons exactly. At `scene` size, strokes scale (expressive), with a maximum of 3.

**Geometry**
- Angles 0/45/90° only.
- Corner radius 2 or 4.
- Arcs: quarter, half or full circles only.
- No free Béziers except a route curve, built from arcs.

**Perspective**
- Orthographic: front, side or top-down (plan) only.
- Hardware is shown as a front elevation, like an engineering drawing.
- No isometric, no vanishing points, no shadows.

**Colour (light mode)**
- Strokes `graphite-700`, context `graphite-300`, ground plane fill `graphite-50`.
- Accent: **one** subject element, stroke `#1F5F6C` with optional `#9BCEDB` fill at 100% (no opacity).
- Status colours (amber, red) appear only in the small status badge, never as the main art.
- Dark mode swaps tokens: strokes `graphite-200`, accent `#5191A1`.

**Semantics (fixed vocabulary)**
- Solid link = live.
- Dashed 4/4 = expected or pending.
- Dashed with a gap and a 45° break mark = lost.
- Concentric arcs = signal (three arcs = strong, one = weak).
- Small circle on a line = asset or vehicle.
- Wrench or clock badge = maintenance.
- Status badge: 24×24 Tabler icon, top-right of the subject.

**Detail**
- 3–9 primitives for `spot`, 15 or fewer for `state`.
- One concept per illustration.
- No people, no text inside the art, no logos.

**Motion**
- Optional: dash-offset travel on links, signal arcs pulsing.
- Static under `prefers-reduced-motion`.

**Accessibility**
- Decorative by default (`aria-hidden`, alt="").
- The message is always in the adjacent text.
- Strokes against the background pass 3:1 (WCAG non-text contrast).

**Do / don't examples**
- *Tracker offline:* tracker front elevation in graphite, dashed link to a faded node, offline badge. **Do.** A sad device face. **Don't.**
- *Satellite link lost:* satellite (plan) and vehicle node, link with a break mark, accent on the satellite. **Do.** A starfield with a gradient sky. **Don't.**
- *Convoy on route:* polyline route at 45/90°, three vehicle nodes, the lead one in accent, destination ring. **Do.** A realistic map or truck. **Don't.**
- *Maintenance due:* device elevation, clock badge, the service-interval arc partly filled in accent. **Do.** A person holding a wrench. **Don't.**

### Keeping it reproducible
1. **Text spec in the brand library**
   - `packages/brand-library/.../illustration.md`: the rules above, with rationale and do/don't pairs, written for agents.
   - Tokens in the existing token source: `illus.stroke.structure`, `illus.accent`, and the others.
2. **SVG templates**
   - One blank template per size, with the grid, safe area, `<defs>` for dash patterns and the break mark, and CSS variables (`stroke="var(--illus-stroke)"`). Brand switching and dark mode then come from tokens alone.
3. **Primitive library**
   - About 30 reusable `<symbol>` parts: tracker, gateway, satellite, vehicle node, route segment, signal arcs, break mark, badge slot. They are composed, never redrawn.
   - New concepts are built from parts first and drawn only when no part fits.
4. **Linter** in `npm run check`, which fails a file if it has:
   - coordinates off the 4-grid
   - a stroke width outside {1, 2}
   - colours that are not tokens
   - more than one accent element
   - `<text>`, gradients, filters or opacity below 1
   - a primitive count above the limit for its size
5. **React component** in `@aid/ui-react`: `<Illustration name="satellite-link-lost" size="state" />`. It renders from the same SVGs so the product never copies values. A gallery page shows every illustration in light and dark.
6. **Seed set first:** draw the 8–10 Lighthouse states, review them with the owner, then freeze v1.0 of the spec.

## Next steps
1. **Owner picks or confirms the direction.** This is next because everything else depends on it, and it is cheap to change now.
2. **Draw 4 seed states (offline, link lost, on route, maintenance due) in light and dark, placed in real Lighthouse screens.** The owner judges options in use, not as swatches.
3. **Write the spec, templates and linter into the brand library.** Agents should only start producing illustrations once the rules can be enforced.

## Sources
- IBM pictograms design rules: https://www.ibm.com/design/language/iconography/pictograms/design/ (mirror read: https://design-language-website.netlify.app/design/language/iconography/pictograms/design)
- Carbon pictogram usage: https://carbondesignsystem.com/elements/pictograms/usage/
- `@carbon/pictograms` (Apache 2.0): https://www.npmjs.com/package/@carbon/pictograms , https://github.com/carbon-design-system/carbon/tree/main/packages/pictograms
- IBM line style: https://www.ibm.com/design/language/illustration/line-style/design/
- IBM isometric style: https://www.ibm.com/design/language/illustration/isometric-style/design
- IBM technical diagrams: https://www.ibm.com/design/language/infographics/technical-diagrams/design/
- Atlassian illustrations: https://atlassian.design/foundations/illustrations , https://atlassian.design/resources/illustration-library/spot/ , https://www.atlassian.com/blog/how-we-build/meet-teamoji-atlassians-custom-emoji-system-built-for-the-future-of-work , https://community.developer.atlassian.com/t/a-visual-refresh-of-our-ui-foundations-is-coming/84949
- Microsoft Fluent illustration: https://microsoft.design/articles/embracing-vibrant-universality-in-fluent-illustrations/ , https://microsoft.design/articles/behind-the-design-fluent-illustration-ux-video/
- Material 3 illustration: https://material.io/blog/interview-oddfellows-m3-art-style
- GOV.UK images: https://design-system.service.gov.uk/styles/images , https://gds.blog.gov.uk/2013/06/18/retiring-our-icons/ , https://service-manual.ons.gov.uk/brand-guidelines/illustration
- Shopify Polaris empty state and illustration: https://polaris.shopify.com/components/layout-and-structure/empty-state , https://polaris.shopify.com/design/illustrations
- Stripe (secondary): https://anthonyhobday.com/blog/20220810
- Vercel blueprint grid (secondary): https://www.setproduct.com/blog/complete-guide-to-blueprint-grid-design
- Notion style (secondary): https://getillustrations.com/blog/notion-style-illustrations-how-to-use-them-in-templates-websites-and-saas-products/ , https://readwildness.com/40/muradov-feature
- Intercom: https://www.intercom.com/blog/how-and-why-we-refreshed-our-brand , https://www.figma.com/blog/intercom-pioneer-ai-summit-branding/
- Dropbox: https://designstandards.dropbox.com/foundation/visual-imagery , https://www.itsnicethat.com/news/dropbox-rebrand-collins-graphic-design-041017
- Mailchimp: https://wearecollins.com/work/mailchimp
- Tabler Illustrations licence and price: https://docs.tabler.io/illustrations/introduction/license , https://tabler.io/pricing
- Streamline licences: https://help.streamlinehq.com/en/articles/5354376-streamline-free-license , https://intercom.help/streamlinehq/en/articles/5354366-streamline-premium-license
- unDraw licence: https://undraw.co/license
- Storyset FAQ: https://storyset.com/faqs
- DrawKit: https://www.drawkit.com/about
- Absurd FAQ: https://absurd.design/faq
- Humaaans / Open Doodles / Blush (secondary, conflicting): https://tinystartups.com/tools/humaaans , https://www.producthunt.com/products/open-doodles , https://sketch.com/blog/blush-sketch-plugin
- Icons8 isometric/blueprint styles (stock reference): https://icons8.com/illustrations/styles/3d-blueprint
