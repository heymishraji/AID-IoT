# 16 · Design systems, stack and website architecture for AID IoT

_Research report, 2026-11-28. Scope: AID IoT (the AID Defence site will reuse the engine, not the IA).
Status: recommendation, not a decision. Owner decides; nothing here changes tokens yet._

**How to read this.** Section 0 states what already exists in `packages/brand-library/` and the gaps that matter.
Sections 1–4 answer the four questions in the brief. Section 5 is a rule list an LLM agent can follow.
Section 6 is Next steps. Sources are listed at the end. Anything marked **(unverified)** comes from prior
knowledge or a secondary source and was not checked against the primary page during this research.

---

## 0. Starting point: what the brand library already gives us

Read from `packages/brand-library/INDEX.md`, `core/README.md`, the token JSON and `dist/aid-iot/`.

| Area | What exists (placeholder values) | Gap for a website plus product UI |
|---|---|---|
| Spacing | `space.0–24` on a 4px base (0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96) | No step above 96px; no **section rhythm** tokens for marketing pages; nothing fluid |
| Density | `comfortable` (44px controls) and `compact` (32px, pointer-only); `inset/stack/inline` roles | No data-table row heights; no rule for which surfaces may use compact |
| Type | Archivo (text), Atkinson Hyperlegible Next (data), mono; fixed px scale 12–60; roles display → caption | Display tops out at 48px; no fluid `clamp()` sizes; no marketing vs product split; no letter-spacing tokens |
| Radius | primitives 0/2/4/8/16/full; roles `control` (4), `container` (8), `pill` | No nested-radius rule; no "media" or "none on full bleed" guidance |
| Elevation | **None.** Surfaces exist (`canvas`, `default`, `raised`, `sunken`, `inverse`, `brand`) | No shadow tokens, no rule for borders vs shadows vs tonal layers, no z-index scale |
| Layout | 12 columns, 24px gutter and margin, max width 1280px, 44px min target | One container width only; no prose measure, no wide/full-bleed, no breakpoints |
| Motion | durations 0/120/200/320ms; easings standard/enter/exit; roles `feedback`, `transition` | No long/scroll durations, no reduced-motion tokens, no spring values for Motion |
| Focus | Protected two-tone ring (`--aid-focus-ring-color/-halo/-width/-offset`) | Must replace shadcn's ring utilities (see §2) |
| Outputs | `dist/<brand>/css/tokens.css` scoped by `[data-brand][data-mode][data-density]`; `tailwind/theme.css` with `@theme inline` and `--color-*: initial` | shadcn expects `.dark` and names like `--background`, `--primary`; a bridge is needed (§2.3) |

Two consequences shape everything below:

1. The token **contract** is already right for any stack: CSS custom properties prefixed `--aid-*`, switched by
   three `data-*` attributes on `<html>`. Every recommendation keeps that contract and adds tokens to it.
2. The Tailwind theme removes Tailwind's default palette (`--color-*: initial`). That is good (it kills the
   "zinc and slate" look), but it means shadcn components break until we alias shadcn's names to ours.

---

## 1. What to learn from other design systems

### 1.1 Comparison table

Values are from the cited docs where checked; the rest are marked.

| System | Spacing | Type scale | Radius philosophy | Elevation | Density | Best part to adapt for AID |
|---|---|---|---|---|---|---|
| **Radix Themes** | 9 steps: 4, 8, 12, 16, 24, 32, 40, 48, 64 px; global `scaling` 90–110% exposed as `--scaling` | 9 steps, 12→60px (unverified) | `radius` setting none/small/medium/large/full applied to every component through one variable (unverified) | Panel translucency, light shadows | Scaling factor | **One global scaling knob** and a small, named scale. A `--aid-scaling` multiplier is a cheap way to tune product UI on big control-room screens |
| **Vercel Geist** | 4px base (unverified) | Role × size classes: `text-heading-72…14`, `text-label-20…12`, `text-copy-24…13`, `text-button-16…12`, each with `-mono`; "subtle"/"strong" modifiers | Small, consistent radii; materials named by purpose (unverified) | "Materials": base, small, medium, large surfaces, plus menu/modal/fullscreen (unverified) | None formal | **Naming type by role and pixel size** (`heading-48`), which agents read without lookup. Also separate `label` (UI) from `copy` (reading) |
| **Stripe** (public) | Not published as a system for the marketing site | Large, tight display headings over generous body copy; very careful kerning (unverified) | Small radii on cards; pill CTAs on marketing (unverified) | Layered, soft multi-stop shadows on light; hairline borders | Dashboard compact, marketing roomy | **Marketing and product share tokens but not density**; Stripe Apps UI toolkit publishes constrained components for third parties (unverified) |
| **Linear** | 4px base, tight (unverified) | Inter Display for headings, small sizes in UI (unverified) | Small radius (6–8px) (unverified) | Almost no shadows; **tonal layers and 1px borders** in dark UI; LCH-based theme generator (unverified) | Dense by default | **Tonal layering in dark mode** (each layer a few lightness points up) plus hairline borders; motion that is quick and short |
| **IBM Carbon** | 13 tokens: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160px; step down the scale at small breakpoints | Productive vs **expressive** type sets; fluid display styles (unverified for values) | Square by default (0px); 2px on few elements (unverified) | Layers tokens (`layer-01/02/03`) instead of shadows; shadows only for overlays (unverified) | Data table row sizes xs 24, sm 32, md 40, lg 48 (default), xl 64 (unverified) | **Productive vs expressive** split is exactly our product UI vs marketing split. Also the 160px step for section rhythm, and the "2x grid" |
| **Shopify Polaris** | `space-0…3200` in a 4px base; semantic aliases for card padding, table cells (unverified) | `heading-*`/`body-*` with clear role names | Moderate radius, larger on cards | Shadow tokens named by use (`shadow-bevel`, card) (unverified) | Index tables designed for scanning | **Content guidelines** (voice, naming actions with verbs, error messages) and **index table** patterns: bulk actions, filters, empty states |
| **Atlassian** | 8px base with `space.025…space.1000` (unverified) | Heading XXL→XS, body L/M/S | Small (3–4px) | **Surface + shadow pairs**: sunken, default, raised (+shadow), overlay (+shadow); in dark mode higher = lighter surface; "use sparingly, prefer borders or whitespace" | Compact options per component | **Elevation model.** Adopt it almost as is: four levels, surface and shadow always paired, dark mode uses tonal lift |
| **Material 3** | 4dp grid | 15 roles: display/headline/title/body/label × L/M/S | Shape scale none, extra-small 4, small 8, medium 12, large 16, extra-large 28, full (unverified) | Tonal elevation (surface tint) plus shadow levels 0–5 | Density −1 to −3 for desktop (unverified) | **Motion tokens**: durations short 50–200, medium 250–400, long 450–600, extra-long 700–1000ms; easing "emphasized" with decelerate `cubic-bezier(0.05,0.7,0.1,1)` and accelerate `(0.3,0,0.8,0.15)` (unverified) |
| **Apple HIG** | 8pt rhythm (unverified) | Dynamic Type sizes; SF Pro Display/Text optical sizes | Continuous ("squircle") corners | Materials (translucent), depth by blur | One density, scales with Dynamic Type | **44pt minimum target** (already ours) and **optical sizing**: display and text cuts differ. Archivo has no optical axis, so we fake it with tracking |
| **GitHub Primer** | `--base-size-*` 2…128px; stack gap condensed 8, normal 16, spacious 24 | Display, title L/M/S, body, caption (unverified) | 6px default (unverified) | Borders first, shadows for overlays | Control sizes xs 24, sm 28, md 32, lg 40, xl 48; inline padding condensed/normal/spacious; **touch pointers get larger gaps** | **Density by pointer type** (`pointer: coarse` widens gaps), which matches our compact-is-pointer-only rule |
| **Adobe Spectrum** | Platform scale: desktop vs mobile (mobile ~1.25× larger) (unverified) | Type scale per platform scale | Varies by size | Minimal | **Platform scale** medium/large | Scale tokens by **platform** rather than just density: a kiosk or tablet in a cab can use "large" |
| **Uber Base** | 4px/8px grid (unverified) | UberMove display + text (unverified) | Square-ish, bold | Flat, high contrast | Mobile-first | **Overrides API**: every component part is replaceable without forking; good model for our "custom variants" (unverified) |
| **Siemens iX** | 4px/8px grid (unverified) | Siemens Sans; typography utility classes and mixins (`typography-h3`) | Small radii (unverified) | Flat, layered surfaces in dark (unverified) | Dense industrial UI (unverified) | **Industrial default is dark**, classic theme adaptable to another brand; ships an MCP server and `AGENTS.md` for LLM agents; strong patterns for **app shell, event lists, KPI tiles, status** (verify per page) |
| **Samsara / industrial** | Not published as an open system | n/a | n/a | n/a | Dense fleet dashboards | IA only (see §4); dashboards lead with **exceptions** (alerts, unsafe events), not totals (unverified, from product screenshots) |

### 1.2 Patterns worth adopting, by topic

| Topic | Adopt | From | Why it suits AID |
|---|---|---|---|
| Data tables | Row heights per density (48 comfortable, 40 default compact, 32 dense compact); sticky header; numeric columns right-aligned in the data face with tabular figures; bulk actions bar; column chooser; empty, loading and error states designed | Carbon, Polaris, Primer | Fleet and cold-chain users compare and check numbers; that is the data face's job |
| Dashboards | Exceptions first (alerts, out-of-range temperatures, offline devices), then trends, then totals; KPI tile = label, value, unit, delta, time window, source | Siemens iX, Samsara (unverified), Carbon | Non-IT decision makers need "what needs me now" |
| Status | Protected `status` namespace already exists; always pair colour with icon and word | Carbon, iX | Colour-blind safe and survives night mode |
| Icons | One library, one stroke width, 24px grid with 20 and 16 optical variants; product-family icons drawn custom | Carbon, Material, Primer | Lucide at 16px is a strong shadcn tell (§2.1) |
| Motion | Durations in four bands (micro, UI, page, story) and easings named by intent | Material 3, Carbon productive/expressive | The owner wants motion-led storytelling without slowing product UI |
| Content | Verbs on buttons, sentence case, error = what happened + what to do, numbers with units, no jargon above the fold | Polaris, Atlassian, GOV.UK style | Matches "plain language first, engineering detail one level down" |
| Agents | Machine-readable docs per component and an MCP server | Siemens iX (`AGENTS.md`, MCP), shadcn registry | Our library is meant to be read by agents |

### 1.3 Proposed AID adaptation

All of these are **proposals for new or changed tokens**. They follow the existing tiers: primitives in
`core/tokens/primitives/`, roles in `core/tokens/semantic/`. Values stay placeholders until the owner approves.

#### 1.3.1 Spacing scale (keep 4px base; extend the top)

| Token | px | Use |
|---|---|---|
| `space.0` | 0 | Reset |
| `space.0-5` (new) | 2 | Hairline gaps: icon to badge dot, focus offset |
| `space.1` | 4 | Tight inline |
| `space.2` | 8 | Icon to label, chip padding |
| `space.3` | 12 | Compact inset |
| `space.4` | 16 | Default inset, mobile margin |
| `space.5` | 20 | — |
| `space.6` | 24 | Card inset, gutter |
| `space.8` | 32 | Group gap |
| `space.10` | 40 | — |
| `space.12` | 48 | Small section gap |
| `space.16` | 64 | — |
| `space.20` | 80 | — |
| `space.24` | 96 | Section |
| `space.32` (new) | 128 | Large section |
| `space.40` (new) | 160 | Hero and chapter breaks (Carbon's top step) |
| `space.48` (new) | 192 | Scroll-story chapter spacing only |

**Section rhythm (new semantic tokens, marketing only).** Fluid between a 360px and a 1440px viewport, in rem so
browser zoom still works (WCAG 1.4.4).

| Token | Min → max | CSS | Use |
|---|---|---|---|
| `section.space.sm` | 48 → 64px | `clamp(3rem, 2.667rem + 1.481vw, 4rem)` | Between related bands (logo strip after hero) |
| `section.space.md` | 64 → 96px | `clamp(4rem, 3.333rem + 2.963vw, 6rem)` | Default gap between page sections |
| `section.space.lg` | 96 → 160px | `clamp(6rem, 4.667rem + 5.926vw, 10rem)` | Before a new chapter (problem → solution → proof) |
| `section.space.hero` | 96 → 192px | `clamp(6rem, 4rem + 8.889vw, 12rem)` | Hero top padding, final CTA band |
| `section.stack.heading` | 16 → 24px | `clamp(1rem, 0.833rem + 0.741vw, 1.5rem)` | Eyebrow → heading → lead |
| `section.stack.content` | 32 → 64px | `clamp(2rem, 1.333rem + 2.963vw, 4rem)` | Section heading block → section content |

Rule: a page alternates `md` and `lg`; never three `lg` in a row (the page loses its beats). Product UI never uses
section tokens; it uses density tokens.

#### 1.3.2 Type scale: two sets on one family

Carbon's productive vs expressive split, with Geist-style role-and-size names so agents can read them.

**Product UI ("productive"): fixed sizes, ratio about 1.125–1.2.** Stays close to the current primitives.

| Role | Size / line height | Weight | Tracking | Notes |
|---|---|---|---|---|
| `ui.title-lg` | 24 / 32 | 600 | −0.01em | Page title in app |
| `ui.title-md` | 20 / 28 | 600 | −0.005em | Panel title |
| `ui.title-sm` | 16 / 24 | 600 | 0 | Card title |
| `ui.body` | 14 / 20 | 400 | 0 | Default app text (dense) |
| `ui.body-lg` | 16 / 24 | 400 | 0 | Comfortable density, forms |
| `ui.label` | 14 / 20 | 500 | 0 | Buttons, inputs |
| `ui.caption` | 12 / 16 | 400 | +0.01em | Metadata, timestamps |
| `ui.data-*` | match body sizes | 380/560 matched | 0 | Atkinson via `.aid-data`; `font-variant-numeric: tabular-nums` |

**Marketing ("expressive"): fluid `clamp()`, ratio about 1.25 on mobile rising to about 1.333 on desktop.**
Interpolated between 360px and 1440px; rem bounds for zoom.

| Role | Min → max | CSS | Line height | Tracking | Weight |
|---|---|---|---|---|---|
| `display.xl` | 48 → 96px | `clamp(3rem, 2rem + 4.444vw, 6rem)` | 1.0 | −0.03em | 600 |
| `display.lg` | 40 → 72px | `clamp(2.5rem, 1.833rem + 2.963vw, 4.5rem)` | 1.05 | −0.025em | 600 |
| `display.md` | 36 → 60px | `clamp(2.25rem, 1.75rem + 2.222vw, 3.75rem)` | 1.05 | −0.02em | 600 |
| `heading.1` | 30 → 48px | `clamp(1.875rem, 1.5rem + 1.667vw, 3rem)` | 1.1 | −0.015em | 600 |
| `heading.2` | 24 → 38px | `clamp(1.5rem, 1.208rem + 1.296vw, 2.375rem)` | 1.15 | −0.01em | 600 |
| `heading.3` | 20 → 30px | `clamp(1.25rem, 1.042rem + 0.926vw, 1.875rem)` | 1.25 | −0.005em | 600 |
| `lead` | 18 → 22px | `clamp(1.125rem, 1.042rem + 0.370vw, 1.375rem)` | 1.45 | 0 | 400 |
| `body` | 16 → 18px | `clamp(1rem, 0.958rem + 0.185vw, 1.125rem)` | 1.6 | 0 | 400 |
| `eyebrow` | 13 → 14px | `clamp(0.8125rem, 0.792rem + 0.093vw, 0.875rem)` | 1.3 | +0.08em, uppercase | 600 |
| `stat` | 48 → 88px | `clamp(3rem, 2.167rem + 3.704vw, 5.5rem)` | 1.0 | −0.02em | data face, `tabular-nums` |

Distinctiveness levers for Archivo (decide in the type round, not here):
- Tight negative tracking at display sizes, which Archivo tolerates well. The default "Inter at −0.02em" look is
  avoided by the face itself.
- **Width axis.** Archivo on Google Fonts is a width-and-weight variable font (width about 62–125) (unverified).
  The shipped files `core/fonts/files/archivo-*-wght-normal.woff2` are **weight-only**. A semi-expanded display
  cut (for example `font-stretch: 112%`) would be a strong, ownable signature; it needs the wdth file and a test.
- Big numerals in the data face for proof stats, so "the data voice" is visible on marketing pages too.
- Measure: body copy 60–72 characters (`max-inline-size: 68ch`).

#### 1.3.3 Radius scale

Philosophy: **engineered, not friendly.** Small radii read as precise hardware; shadcn's 10px default reads as a
template. Atlassian (3–4px) and Carbon (0–2px) are the right neighbourhood.

| Role (semantic) | Value | Use |
|---|---|---|
| `radius.none` | 0 | Full-bleed sections, tables, images that touch the viewport edge, night-mode consoles |
| `radius.indicator` (new) | 2px | Badges, tags, status pills that are not pills, checkbox |
| `radius.control` | 4px | Buttons, inputs, selects, segmented controls |
| `radius.container` | 8px | Cards, popovers, dialogs, menus |
| `radius.media` (new) | 12px | Large marketing media frames and product renders (optional; decide in the visual round) |
| `radius.pill` | full | Only avatars, toggles and filter chips. Never primary buttons |

Nested rule: inner radius = outer radius − padding, floored at 0. A card (8px) with 8px padding holds media at 0px.

#### 1.3.4 Elevation and depth (borders, tonal layers, shadows)

Adopt Atlassian's four levels; add Linear-style tonal lift in dark; no shadows in night.

| Level (new tokens) | Light mode | Dark mode | Night mode | Use |
|---|---|---|---|---|
| `elevation.sunken` | `surface.sunken`, no shadow | tone −1 step | no shadow | Wells, table toolbars, code |
| `elevation.flat` | `surface.default` + `border.subtle` | `surface.default` + border | border only | Cards on a page: **the default** |
| `elevation.raised` | `surface.raised` + `shadow.raised` (1px y, 2–3px blur, low alpha) | tone +1 step, border, faint shadow | border only | Draggable cards, sticky headers |
| `elevation.overlay` | `surface.raised` + `shadow.overlay` (8–16px y, 24–32px blur, two layers) | tone +2 steps + border + shadow | border + `surface.inverse` scrim | Menus, dialogs, popovers, toasts |

Also add a **z-index scale** (`z.base 0`, `z.sticky 100`, `z.dropdown 200`, `z.overlay 300`, `z.modal 400`,
`z.toast 500`, `z.classification 900` for the AID Defence banner). Rules: cards are flat by default; shadow
means "this floats above other content", never decoration; marketing depth comes from imagery, 3D and parallax,
not from box shadows.

#### 1.3.5 Grid, breakpoints and max widths

| Token (new unless noted) | Value | Use |
|---|---|---|
| `breakpoint.sm/md/lg/xl/2xl` | 640 / 768 / 1024 / 1280 / 1536px | Match Tailwind's defaults so utilities need no remapping |
| `grid.columns` (exists) | 4 (< md), 8 (md), 12 (≥ lg) | Marketing and product |
| `grid.gutter` (exists, make fluid) | `clamp(1rem, 0.833rem + 0.741vw, 1.5rem)` 16 → 24px | |
| `grid.margin` (exists, make fluid) | `clamp(1rem, -0.333rem + 5.926vw, 5rem)` 16 → 80px | Page edge |
| `container.prose` | 68ch (about 720px) | Articles, legal, case-study body |
| `container.content` (= `grid.max-width`) | 1280px | Default marketing content |
| `container.wide` | 1440px | Hero media, comparison tables, 3D stage |
| `container.full` | 100% | Full-bleed bands and scroll stories |
| `app.sidebar` | 256px open, 64px collapsed | Product shell |
| `app.content.max` | none (fluid) with 1600px for forms | Dashboards fill; forms do not |

#### 1.3.6 Density

| Mode | Where | Control height | Table row | Text |
|---|---|---|---|---|
| `comfortable` (exists, default) | Marketing, forms, mobile, tablets in vehicles, any touch | 44px | 48px | `ui.body-lg` |
| `compact` (exists) | Desktop consoles with fine pointer only (fleet dispatch, NOC) | 32px | 36px (40 for multi-line) | `ui.body` |
| Guard | `@media (pointer: coarse)` forces comfortable whatever the attribute says | | | |

Add `size.table.row` to both density files. Do not add a third "spacious" density: marketing space comes from
section tokens, not from density.

#### 1.3.7 Motion tokens (extend)

| Band | Duration | Easing | Use |
|---|---|---|---|
| `micro` | 80–120ms | `standard` | Hover, press, toggle |
| `ui` | 200–240ms | `enter` / `exit` | Menus, popovers, tabs |
| `page` | 320–480ms | emphasised decelerate | Dialogs, route transitions, View Transitions |
| `story` | 600–1200ms or scroll-linked | `linear` when scrubbed; expressive ease otherwise | Hero reveals, 3D device sequences |
| `reduced` | 0ms movement, ≤ 200ms opacity cross-fade | linear | `prefers-reduced-motion: reduce` replaces every band |

---

## 2. Making shadcn/ui not look like shadcn

shadcn/ui is copied source code (Radix or Base UI primitives plus Tailwind classes), not a dependency. That is
why it can be made fully AID: we own every file. It also means the defaults ship into every project that does
not change them, so people recognise them.

### 2.1 The strongest "shadcn tells" (ranked)

| # | Tell | Default | AID replacement |
|---|---|---|---|
| 1 | Font | Geist or Inter, 14px everywhere | Archivo + Atkinson data face; role-based sizes (§1.3.2) |
| 2 | Neutral palette | zinc/slate/neutral oklch greys, near-black primary button | AID semantic colours only; brand primary on actions |
| 3 | Radius | `--radius: 0.625rem` (10px) and `rounded-xl` cards | 4px controls, 8px containers, pills only for chips |
| 4 | Focus ring | `focus-visible:ring-[3px] ring-ring/50` soft halo (unverified exact classes) | Protected two-tone AID ring, outline-based, 2px + offset |
| 5 | Card | `rounded-xl border shadow-sm py-6` with `CardHeader/Title/Description` stack | Flat card, hairline border, no shadow, eyebrow + title + data |
| 6 | Icons | Lucide, 16px, stroke 2 | One chosen library at stroke 1.5 plus custom family icons |
| 7 | Muted text | `text-muted-foreground` grey under every title | Fewer descriptions; use hierarchy, not grey |
| 8 | Tabs | Grey pill track (`bg-muted p-1 rounded-lg`) with white active pill | Underline tabs with a 2px brand indicator, or segmented control with square corners |
| 9 | Buttons | `default/outline/ghost` with `h-9 px-4` and identical shape | AID variants and density-linked sizes (§2.5) |
| 10 | Dialog motion | `fade-in zoom-in-95` from `tw-animate-css` | AID motion tokens; slide-up 8px + fade; reduced-motion fade only |
| 11 | Blocks | Sidebar-07 dashboard, login-03, "bento" hero with gradient blob | Compose from AID templates (§4.5); never ship a block unchanged |
| 12 | Toasts | Sonner bottom-right, rounded, shadowed | Top-centre or inline status; square-ish; status icon + word |
| 13 | Charts | Recharts with `chart-1…5` pastel oklch set | AID data-viz palette, data face labels, direct labelling |

### 2.2 Steps for a Next.js App Router project

Assume `apps/website/` in this repo (a future package that follows the same self-contained contract; until it
exists, the brand library is consumed as an exported copy, see step 1).

1. **Bring in the tokens.** Either run `npm run export -- --brand aid-iot --out apps/website/brand` (keeps the
   app self-contained, which the repo contract requires) or depend on the package by workspace name. Never point
   at `../../packages/...` by relative path.
2. **Load order in `app/globals.css`:**
   ```css
   @import "tailwindcss";
   @import "../brand/css/tokens.css";      /* --aid-* for every mode and density */
   @import "../brand/tailwind/theme.css";  /* @theme inline: AID utilities, default palette removed */
   @import "./shadcn-bridge.css";          /* aliases shadcn names to AID roles (2.3) */
   @import "./aid-overrides.css";          /* focus, motion, reduced-motion (2.4, 2.7) */
   ```
3. **Set the switches on `<html>`** in `app/layout.tsx`: `data-brand="aid-iot" data-mode="light"
   data-density="comfortable"`. Use `next-themes` with `attribute="data-mode"`, `themes={["light","dark","night"]}`,
   `defaultTheme="system"`, `enableSystem`, so there is no flash and night mode is a first-class theme.
4. **Tell Tailwind what "dark" means**, because shadcn classes use `dark:`:
   ```css
   @custom-variant dark (&:where([data-mode="dark"], [data-mode="dark"] *, [data-mode="night"], [data-mode="night"] *));
   ```
5. **Run `npx shadcn@latest init`** with CSS variables on, then **delete** the `:root` and `.dark` colour blocks it
   writes; the bridge replaces them. Set `components.json` `"iconLibrary"` to the chosen set (unverified field name;
   check the current schema).
6. **Fonts:** load Archivo and Atkinson with `next/font/local` from the exported `fonts/files/`, expose them as
   `--aid-font-family-sans/-data` (or let `tokens.css` keep the stacks and just add `@font-face`). Set
   `font-display: swap` and preload only the Latin weight file used above the fold.
7. **Add components one by one** (`npx shadcn add button`), and edit each file the moment it lands (§2.5). Keep
   them in `components/ui/`; keep composed AID components in `components/aid/`.
8. **Guard rails:** a lint step that fails on raw palette or arbitrary values (`bg-zinc-`, `text-slate-`,
   `#[0-9a-f]{3,6}`, `rounded-xl`, `shadow-sm`, `ring-ring`, `[\d+px]`). The library's `npm run check` already
   does this for `components.css`; reuse its approach.
9. **Visual regression:** Storybook or Ladle with a brand × mode × density toolbar, plus Playwright screenshots of
   each template in light, dark and night (the owner requires light and dark for every visual deliverable).

### 2.3 The bridge: shadcn variable names → AID semantic tokens

Because AID's theme sets `--color-*: initial`, shadcn's utilities (`bg-background`, `text-muted-foreground`) only
exist if we declare them. Declare them as aliases, never as values.

```css
/* shadcn-bridge.css · aliases only; values live in the brand library */
:root {
  --radius: var(--aid-radius-container);
}
@theme inline {
  --color-background: var(--aid-color-surface-canvas);
  --color-foreground: var(--aid-color-text-primary);
  --color-card: var(--aid-color-surface-default);
  --color-card-foreground: var(--aid-color-text-primary);
  --color-popover: var(--aid-color-surface-raised);
  --color-popover-foreground: var(--aid-color-text-primary);
  --color-primary: var(--aid-color-action-primary-bg);
  --color-primary-foreground: var(--aid-color-action-primary-fg);
  --color-secondary: var(--aid-color-action-secondary-bg);
  --color-secondary-foreground: var(--aid-color-action-secondary-fg);
  --color-muted: var(--aid-color-surface-sunken);
  --color-muted-foreground: var(--aid-color-text-secondary);
  --color-accent: var(--aid-color-action-secondary-bg-hover);
  --color-accent-foreground: var(--aid-color-text-primary);
  --color-destructive: var(--aid-color-feedback-danger-fg);
  --color-border: var(--aid-color-border-default);
  --color-input: var(--aid-color-border-strong);
  --color-ring: var(--aid-focus-ring-color);
  --color-chart-1: var(--aid-color-data-viz-categorical-1);
  /* … chart-2..5, sidebar-* mapped the same way … */
  --radius-sm: var(--aid-radius-indicator, var(--aid-radius-sm));
  --radius-md: var(--aid-radius-control);
  --radius-lg: var(--aid-radius-container);
  --radius-xl: var(--aid-radius-container);  /* stop rounded-xl cards growing past 8px */
  --shadow-sm: none;                         /* cards are flat by default */
  --shadow-md: var(--aid-shadow-raised, none);
  --shadow-lg: var(--aid-shadow-overlay, none);
}
```

Notes: shadcn's `accent` means "hover background", not brand accent; map it to a hover surface, never to
`action-accent`. Check that every alias exists in all three modes (the library's "same names in every mode" rule
makes this safe). Keep Tailwind's `--spacing: 0.25rem`: it equals `space.1` (4px), so `p-4` = 16px = `space.4` and
numeric utilities stay on the AID scale; prefer the role utilities (`p-inset-md`, `gap-stack-lg`) in components.

### 2.4 Focus, states and accessibility

```css
/* aid-overrides.css */
:where(a, button, input, select, textarea, [tabindex], [role="tab"]):focus-visible {
  outline: var(--aid-focus-ring-width) solid var(--aid-focus-ring-color);
  outline-offset: var(--aid-focus-ring-offset);
  box-shadow: 0 0 0 calc(var(--aid-focus-ring-width) + var(--aid-focus-ring-offset)) var(--aid-focus-ring-halo);
}
```
Then remove `focus-visible:ring-*` and `outline-none` from every copied component (a codemod or a find and
replace on `components/ui`). Outline-based rings survive Windows High Contrast; box-shadow-only rings do not.
States: hover changes surface tone, pressed shifts 1px or darkens, disabled lowers contrast but keeps 3:1 for
borders, and every interactive element is at least 44 × 44px in comfortable density (WCAG 2.5.8 needs 24px; our
rule is stricter by choice).

### 2.5 Custom variants (cva) that carry the brand

| Component | AID variants | Sizes | Brand-carrying detail |
|---|---|---|---|
| Button | `primary`, `secondary`, `quiet` (text-only), `inverse` (on imagery), `danger` | `md` = control height token; `lg` for marketing CTA (52–56px); no `sm` in comfortable density | Arrow or node glyph that moves 2px on hover; label in `ui.label`; 4px corners |
| Link | `inline`, `standalone` (with arrow), `nav` | — | Underline offset 0.2em, thickness 1px → 2px on hover |
| Badge / Status | `status/{ok,warning,danger,info,offline}`, `family/{fleet,cold-chain,…}` | one | Icon + word, never colour alone; 2px corners |
| Card | `flat`, `media`, `stat`, `link` (whole card clickable with one link) | — | Eyebrow + title + data line; corner tick or node motif instead of shadow (visual round decides) |
| Tabs | `underline` (marketing, settings), `segmented` (filters in product) | — | 2px brand indicator that slides (Motion `layoutId`) |
| Table | `default`, `dense` (follows density) | — | Data face for numbers; sticky header; zebra off, row hover on |
| Input | `default`, `inline-edit` | follows density | Label above, help below, error text with icon; no placeholder-as-label |

### 2.6 Icons

- Pick one base set and set its stroke to 1.5px on a 24px grid, square or round caps decided in the visual
  round. Options: Phosphor (six weights, good for a distinctive "light" or "duotone" look), Tabler (huge, 1.5
  stroke friendly), Lucide (only if restyled; it is the default tell), Carbon icons (very engineered, IBM-flavoured).
- Draw **custom icons** for the five families, the platform and key hardware (tracker, gateway, temperature probe,
  edge controller), using the same grid and the triangulated-node motif of the AID mark.
- Sizes: 16 (dense tables only), 20 (UI default), 24 (marketing lists), 32/48 (feature icons). Icons never carry
  meaning alone: pair with text or `aria-label`.

### 2.7 Motion in components

- Replace `tw-animate-css` durations with token-driven ones: `--animate-duration: var(--aid-motion-transition-duration)`.
- Use Motion (`motion/react`) for layout and shared-element transitions (tab indicator, filter chips, accordion
  height) and the View Transitions API for route changes in supporting browsers.
- One global reduced-motion rule: `@media (prefers-reduced-motion: reduce)` sets all `story` and `page` motion to
  a ≤ 200ms opacity fade and stops autoplaying video and 3D rotation, with a visible pause control for anything
  longer than five seconds (WCAG 2.2.2).

---

## 3. Stack guidance that adapts

### 3.1 Recommended stack (AID IoT website + product UI)

| Layer | Recommendation | Why | Watch-outs |
|---|---|---|---|
| Framework | **Next.js App Router** (React Server Components) | Team choice; mixes static marketing pages, ISR for CMS content, and app routes; first-class on Vercel | Keep marketing pages static (`generateStaticParams`); avoid client components by default |
| Styling | **Tailwind CSS v4** with the AID `@theme` | Already generated by the library; CSS-first config; no JS config needed | Ban arbitrary values and raw palette; role utilities only |
| Components | **shadcn/ui** (copied source) on Radix primitives, rewritten per §2 | Accessible primitives, full ownership | Treat every added component as a fork to brand immediately |
| UI motion | **Motion** (formerly Framer Motion, `motion/react`) | Layout animations, gestures, React-native API | Ship only on client components that need it |
| Scroll story | **GSAP + ScrollTrigger** (GSAP plugins are free since 2025 after the Webflow acquisition, unverified) | Best-in-class scrubbing, pinning, SplitText | Load per page; one timeline per section; kill on unmount; reduced-motion branch |
| 3D | **React Three Fiber + drei**, glTF/GLB with Draco/Meshopt compression, KTX2 textures | Product renders of trackers, gateways, probes; scroll-linked exploded views | Lazy-load below the fold, poster image first, cap DPR at 1.5–2, pause off-screen, budget ≤ 1.5MB per model |
| Smooth scroll | Native by default; Lenis only if a story needs it | Native is accessible and cheap | Smooth-scroll libraries can fight assistive tech and anchor links |
| Content (phase 1) | **Keystatic** (git-based, schemas, MDX, local and GitHub modes) | Content lives in the repo, which is already this project's single source of truth; free; editors use a browser UI | Not built for many concurrent editors or heavy workflows (unverified) |
| Content (phase 2 options) | **Sanity** (hosted, real-time, Presentation visual editing) or **Payload 3** (installs inside the Next.js app, Postgres, self-hostable) | When marketing grows, needs drafts, scheduling, roles, localisation | Sanity costs per seat at scale; Payload needs a database and ops |
| MDX only (developer-owned) | Native `@next/mdx`, or **Content Collections** / **Velite** with Zod schemas | Contentlayer is unmaintained; these are its common successors | Engineers become the editors |
| Docs (developer) | Fumadocs (Next.js) or Starlight (Astro) at `docs.aid-iot.com` (unverified best fit) | Search, versioning, API reference | Keep brand tokens; it is still a brand surface |
| Hosting | **Vercel** (Mumbai `bom1` region available, unverified) | Preview URL per pull request, edge cache, image optimisation, analytics | Watch image-optimisation and function costs; set caching headers |
| Images | `next/image` with AVIF/WebP; art-directed `<picture>` for heroes; Cloudinary or Vercel image optimisation | Hardware photography and AI imagery are heavy | Always set `sizes`; LCP image `priority` |
| Video | Mux or Cloudflare Stream (HLS, posters, captions) | Motion-led pages need short loops and demos | Captions mandatory; muted autoplay only for decorative loops |
| Analytics | Vercel Web Analytics + Speed Insights; PostHog (self-host or EU/US cloud) or Plausible for product analytics | Privacy-friendlier, fewer cookies | India DPDP Act 2023: consent notice and purpose limitation (rules status: verify with counsel) |
| Forms | Server Actions + Zod + React Hook Form; Cloudflare Turnstile; Resend for email; push to CRM (Zoho CRM or HubSpot) | "Tell us the problem" is the main conversion | Store a copy of every submission; never lose a lead to a CRM outage |
| i18n readiness | `next-intl` with `[locale]` segment introduced later; all copy in content, not components; logical CSS (`margin-inline`); Devanagari font with taller line height | Hindi is planned | Do not bake text into images; leave 30–40% room for expansion |
| SEO | Metadata API, `sitemap.ts`, `robots.ts`, canonical URLs, JSON-LD (Organization, Product, BreadcrumbList, Article, VideoObject, JobPosting), OG images via `next/og` | Product and job pages benefit most | FAQ rich results are limited by Google since 2023 (unverified); do not rely on them |
| Search (site) | Pagefind (static) or Algolia DocSearch for docs | Cheap and fast | — |
| Monitoring | Sentry; Vercel logs; uptime checks | Forms and CMS webhooks must not fail silently | — |

### 3.2 Alternatives and when each is better

| Stack | Better when | Worse when | Keeps the AID contract? |
|---|---|---|---|
| **Astro** (+ React islands, Starlight for docs) | Marketing site is almost all content; best default performance; MDX and content collections built in; can still render shadcn React components as islands | Shared code with a React product app is harder; app-like interactivity spreads islands everywhere | Yes: import `tokens.css`, use the Tailwind theme |
| **React Router v7 framework mode** (formerly Remix) | Product UI with heavy forms, nested data loading, progressive enhancement, self-hosting on any Node host | Static marketing and image pipeline need more assembly | Yes |
| **SvelteKit** (+ shadcn-svelte) | Team prefers Svelte; very small bundles; great for kiosks and in-cab tablets | React-only libraries (R3F, Motion) need replacements (Threlte, Svelte transitions) | Yes |
| **TanStack Start** | Type-safe routing and data in an app-first product | Young; fewer marketing-site examples (unverified maturity) | Yes |
| **Plain HTML / static (11ty)** | Microsites, campaign pages, email-adjacent pages | Component reuse with the product | Yes |

Suggested split: **Next.js for the website and the product web app** (one component library, one skill),
Astro considered only if the website team is separate and content-only. Decide after the first three templates.

### 3.3 How the skill maps its rules to any stack

The universal contract: **CSS custom properties named `--aid-*`, switched by `data-brand`, `data-mode` and
`data-density` on the root element.** Every stack consumes that; adapters only rename.

| Target | What the agent loads | How a rule like "cards are flat, 8px corners" is expressed |
|---|---|---|
| Next.js / Tailwind v4 / shadcn | `tokens.css`, `theme.css`, bridge | `rounded-container border border-border-subtle bg-surface-default` |
| Astro / SvelteKit / 11ty | `tokens.css` (+ theme.css if Tailwind) | Same utilities, or `.aid-card` from `components.css` |
| Plain CSS / CMS themes | `tokens.css` + `components.css` | `border-radius: var(--aid-radius-container)` |
| React Native / Flutter (later) | `json/<mode>.json` through a small generator | `borderRadius: tokens.radius.container` |
| Figma | `figma/variables.json` | Variable `radius/container` |
| Slides, Canva, print | `DESIGN.md` values table | "8px corners at 1920px width; scale proportionally" |

Rules for the skill:
1. Write every visual rule as **role → token name**, never as a value (values change at rebrand).
2. Each rule has: the role, the token, a sentence of why, one do and one don't, and an adapter line per stack.
3. The skill detects the stack from the repo (`next.config.*`, `astro.config.*`, `svelte.config.*`,
   `tailwind` in `package.json`) and picks the adapter row; with no build system it uses plain CSS.
4. Components are described by **anatomy and states** (parts, sizes, variants, states, motion, a11y), so they can
   be rebuilt in any framework; shadcn source is one implementation, not the spec.

---

## 4. Website architecture for an IoT hardware + software company

### 4.1 What peers do

| Company | Top nav | Product grouping | URL pattern | Worth copying | Avoid |
|---|---|---|---|---|---|
| **Samsara** | Products · Solutions · Resources · About · Pricing; Contact; price CTA | Products mega menu by job (Cameras and Video, Fleet Telematics, Equipment Management, Workforce, Platform), with calculators inside the menu | `/products/<category>/<item>`, `/solutions/<topic>`, `/industries/<segment>`, `/customers/<name>`; subdomains for community, KB, academy | Outcome groups (Safety, Compliance, Efficiency, Sustainability) next to industries; proof stats band; customer stories by name | Same product at two URLs (DVIR under telematics and under apps) |
| **Motive** | Products · Solutions · Resources · Company · Customers; Login; "Get started" + phone | Seven products with one-line descriptions, plus "Platform overview" and "Featured" list | `/products/<slug>/`, `/products/features/<slug>/`, `/solutions/<industry>/`, `/customers/<slug>/`; locale folders `/en-gb/` | Flat product URLs; phone number in header (Indian buyers phone too); demo form on the home page | Inconsistent trailing slashes |
| **Particle** | Platform · Supported devices · Solutions · Developers · Pricing; utility bar for status and support | Platform by layer (edge, connectivity, cloud, management, app dev); devices by form factor; solutions by use case, industry and service | Root slugs plus folders; `docs.`, `store.`, `console.`, `status.` subdomains | Platform explained as layers; homepage walks through the stack in order; status page linked | Developer-first language too early for non-IT buyers |
| **Teltonika** (GPS/Networks) | Products by category; solutions/use cases; support wiki (could not fetch; from prior knowledge, unverified) | Device categories (trackers, routers, gateways) with long spec tables | Category/product slugs; separate wiki | Deep spec pages and a public wiki engineers trust | Catalogue-first, little story |
| **Advantech** | Products (12 categories) · Solutions · Services · Support · Partners · About; Product A–Z | Product taxonomy by technology; solutions by industry | `/en-us/<category>`, `/en-us/products/<slug>/sub_<id>`, `/en-us/solutions/<parent>/<child>`; locale prefix | Product A–Z index; downloads and serial-number lookup in Support | Opaque IDs in URLs; 12 top categories overwhelms |
| **Siemens** | Products · Industries · Services · Company (unverified top level); breadcrumbs | Hub pages per technology (e.g. PROFINET) with anchor CTAs "Explore products" and "Contact us" | `/en-us/products/<hub>/<child>/` | Hub page: benefits → products → services → FAQ → related; breadcrumbs everywhere | Heavy, corporate, slow |
| **Bosch IoT / Bosch Digital** | Solutions by domain; Suite capabilities (could not fetch, unverified) | Platform capabilities and services | — | Platform and services shown separately | — |
| **Tulip** | Platform · Solutions · Resources · Library (inferred from links) | Platform capabilities; industries (pharma, aerospace and defence, industrial, med devices); a separate **Library** of reusable apps | `/platform/<topic>/`, `/case-studies/<slug>/`, `library.tulip.co/<type>/<slug>` | A library of ready-made apps proves "composable"; virtual tour | Library URL inconsistencies |
| **iTriangle** (India) | About Us · Products & Solutions · Support Hub · Contact; region selector | Device tabs (Basic, Advance, OEM, EV, Asset, Dashcam); AIS 140 / IRNSS devices; aQuila platform; use-case hub | `/products/<category>`, `/solutions/<solution>`, `/support/<tool>`; wiki and ticketing subdomains | Indian compliance (AIS 140, IRNSS/NavIC) named on product pages; downloadable catalogues | "Coming soon" placeholders; mixed wiki links |
| **Other Indian players** (Trakmate, MapmyIndia, Lynkit, Roambee) | Not fetched in this round (unverified) | Typically by product and industry | — | Check in the next round for local buyer expectations (GST invoices, AIS 140, WhatsApp contact) | — |

Patterns across all of them:
- Five to six top items; a **Products** (or Platform) menu grouped by job or layer; **Solutions** split into
  outcome/use case and industry; **Resources** with customer stories first; a persistent sales CTA.
- Customer stories have their own folder and are cross-linked from products and industries.
- Docs, support, store and status live on subdomains.
- The failures are always URL inconsistency and products filed in two places.

### 4.2 Proposed AID IoT sitemap

Top navigation (six items plus CTA; **Platform** is the hub everything hangs from):

```
[AID mark]  Solutions ▾   Platform ▾   Industries ▾   Customers   Resources ▾   Company ▾     [Tell us the problem →]
```

Mega menu content:

| Menu | Column 1 | Column 2 | Column 3 / feature slot |
|---|---|---|---|
| **Solutions** | The five families, each with icon, one line in plain language ("Know where every vehicle is, and why it stopped") | Top 2–3 products per family | Featured case study + "Not sure which fits? Tell us the problem" |
| **Platform** | What it is (one line); capabilities: devices and connectivity, data and alerts, dashboards and apps, integrations and API, security | Hardware overview (all devices), software overview | Developer docs link, status page |
| **Industries** | Logistics and transport, cold chain and pharma, manufacturing, energy and utilities, construction and mining, public sector (to confirm against PRODUCT-FACTS) | — | Industry case study |
| **Resources** | Guides, datasheets and brochures, webinars and videos, blog/insights | Support, documentation, downloads, compliance (AIS 140, BIS, etc. as applicable) | Newest guide |
| **Company** | About, leadership, careers, partners, newsroom, contact | — | Parent company line (Inordinate Industrial Innovation Pvt Ltd) |

Full tree and URL scheme (lowercase, hyphenated, no trailing slash, no IDs, one canonical URL per page):

```
/                                         Home
/solutions                                All five families (hub)
/solutions/fleet-mobility                 Family page
/solutions/cold-chain
/solutions/industrial-connectivity
/solutions/connected-machines
/solutions/business-software
/products                                 Product index (filter by family, type: hardware/software, industry)
/products/<product-slug>                  Product page (FLAT: product keeps its URL if families change)
/products/<product-slug>/specs            Optional long spec / datasheet page
/platform                                 Platform page
/platform/<capability>                    e.g. /platform/alerts, /platform/integrations, /platform/security
/platform/hardware                        All devices on one page (Advantech-style A–Z lite)
/industries                               Hub
/industries/<industry-slug>
/customers                                Case-study index (filter by family, industry)
/customers/<customer-or-project-slug>
/resources                                Hub
/resources/guides/<slug>
/resources/datasheets                     All datasheets (PDF + HTML)
/resources/webinars/<slug>
/insights/<slug>                          Blog / articles
/support                                  Support hub (links to docs, downloads, tickets)
/about
/about/leadership
/partners
/careers
/careers/<role-slug>
/newsroom/<slug>
/contact                                  "Tell us the problem" flow (H1 says so; URL stays findable)
/contact/thanks
/legal/privacy  /legal/terms  /legal/cookies  /legal/responsible-disclosure
docs.aid-iot.com                          Developer and device docs
status.aid-iot.com                        Platform status
app.aid-iot.com                           Product login (header "Log in" link)
/hi/...                                   Hindi, later: mirrored paths, English slugs kept
```

Why flat `/products/<slug>`: Samsara files the same product under two paths; Motive's flat products do not have
that problem. Family membership is shown with breadcrumbs (`Solutions / Cold Chain / <Product>`) and a
`BreadcrumbList`, not with the URL.

### 4.3 Page templates and section order

Each section is a component from the template system. Order is the default; an agent may drop sections but not
reorder the first three.

| Template | Sections in order | Primary CTA | Notes |
|---|---|---|---|
| **Home** | 1 Hero: plain-language promise + motion/3D stage · 2 Problem strip: three problems we hear ("We don't know where…") · 3 Five families (interactive selector, not a bento) · 4 Platform story (scroll chapter: device → network → data → decision) · 5 Proof: stats in data face + named customers · 6 Case study feature · 7 Industries row · 8 "How we work" (understand → design → deploy → support) · 9 Resources (2–3) · 10 Final CTA band "Tell us the problem" · footer | Tell us the problem | Phone and WhatsApp in footer and header utility (unverified buyer preference; check) |
| **Family** | 1 Hero: outcome + family icon + key visual · 2 Problems this family solves · 3 How it works (diagram: devices, platform, app) · 4 Products in this family (cards: hardware and software) · 5 Outcomes with numbers · 6 Case study · 7 Industries that use it · 8 Integrations · 9 FAQ (plain) · 10 CTA | Tell us the problem (pre-filled with family) | One per family, five total |
| **Product (hardware)** | 1 Hero: name, one-line job, 3D/turntable, key specs chips · 2 What it does (3 benefits) · 3 Where it fits (platform diagram, highlighted) · 4 Features with close-ups · 5 Specs table (data face) + datasheet download · 6 Certifications and compliance · 7 Accessories and related products · 8 Case study · 9 FAQ · 10 CTA | Tell us the problem; secondary: Download datasheet | `Product` JSON-LD; spec table also as HTML, not only PDF |
| **Product (software)** | 1 Hero: outcome + real UI screen · 2 Jobs it does · 3 Screens tour (scroll, annotated) · 4 Works with (devices, integrations) · 5 Security and data · 6 Case study · 7 CTA | Book a walkthrough / Tell us the problem | Real screens only, light and dark |
| **Platform** | 1 Hero: "One platform for every device we make" · 2 Layer story (scroll chapters per capability) · 3 Hardware lineup · 4 Integrations and API · 5 Security · 6 For engineers (docs, SDK) · 7 Proof · 8 CTA | Tell us the problem; secondary: Read the docs | Engineers' detail one level down via expanders |
| **Industry** | 1 Hero: industry problem · 2 Challenges (3) · 3 Recommended families and products · 4 Case study · 5 Compliance relevant to the industry · 6 CTA | Tell us the problem (pre-filled) | Do not create an industry page without a real case or product fit |
| **Case study** | 1 Summary card (customer, industry, family, products, result numbers) · 2 Problem · 3 What we built · 4 Deployment (photos, timeline) · 5 Results · 6 Quote · 7 Related · 8 CTA | Tell us a similar problem | Results in data face; mark anonymised customers clearly |
| **Resource hub / index** | Filter bar · featured · grid · newsletter | — | Datasheets filterable by family |
| **Article / guide** | Title, summary, reading time · prose (68ch) · inline CTA after 40% · related | Tell us the problem | `Article` JSON-LD |
| **About** | Story · what we make · how we work · leadership · numbers · parent company · careers teaser | — | |
| **Careers / role** | Why join · teams · open roles (filter) · process · role page with `JobPosting` | Apply | |
| **Contact flow** | See §4.4 | Send | |
| **Utility** | 404 (with search and families), legal (prose), thanks | — | |

### 4.4 The "Tell us the problem" flow

| Step | Asks | Design notes |
|---|---|---|
| 1 · The problem | "What's going wrong, in your words?" (textarea, required) + optional family chips ("Sounds like: Cold Chain") | Plain language; examples under the field; chip pre-filled from the referring page |
| 2 · Context | Industry (select), scale (ranges: vehicles/assets/sites), location (state/city), timeline (now, 3 months, exploring) | All optional except one; ranges, not exact numbers |
| 3 · Contact | Name, work email, phone (+91 default, international allowed), company, preferred contact (call, email, WhatsApp) | Consent checkbox with plain DPDP-style notice; Turnstile invisible |
| 4 · Confirmation | "We read every message. An engineer will reply within one working day" (commit only to a real SLA) + what happens next (3 steps) + relevant case study | Email copy of the problem to the sender |

Rules: one column, progress indicator, back keeps answers, draft saved in session storage, total under 90
seconds, errors inline with fixes, every field 44px+, works without JavaScript as a single long form.
Every page passes `?from=<page>&family=<slug>` so sales see the context.

### 4.5 Internal linking

| From | Must link to | Why |
|---|---|---|
| Product | Its family (breadcrumb + card), the platform, 1 case study, 2 industries, datasheet, 2–3 related products | Hub and spoke; no dead ends |
| Family | All its products, platform, 1–2 case studies, 2–3 industries | Family is the hub for buyers |
| Industry | Relevant families and products, case study | Buyers often arrive by industry search |
| Case study | Every product and family used, industry | Proof flows back to sales pages |
| Platform | Every family, hardware overview, docs | The spine |
| Article | 1 family or product inline, contact | Content earns its keep |
| Everywhere | Breadcrumbs (except Home), footer with all families, products index, industries, support | Crawlability and orientation |

Tag every content item with `family`, `industry`, `product` in the CMS schema so related blocks fill themselves.

### 4.6 Which templates first

| Order | Template | Why it is next |
|---|---|---|
| 1 | **Home** | Sets the visual system in use (hero, motion, families, proof); the owner reviews direction here |
| 2 | **Family** | Five pages from one template; carries most buyer journeys |
| 3 | **Product (hardware)** | Specs table, 3D stage and datasheet patterns are the hardest components; proves the data face |
| 4 | **Contact flow** | The only conversion; must exist before launch |
| 5 | **Case study** | Proof; reuses stat and quote components |
| 6 | **Platform** | Scroll-story chapter component reused from Home |
| 7 | Product (software), Industry | Reuse 2, 3 and 5 |
| 8 | Resources, Article, About, Careers, legal, 404 | Mostly prose and grids |

Minimum launch set: 1–6 plus legal, 404 and thanks.

---

## 5. Rules for an LLM agent building AID IoT web surfaces

| # | Rule | Why | Do | Don't |
|---|---|---|---|---|
| 1 | Use semantic AID tokens only | One source of truth; rebrands propagate | `bg-surface-default`, `var(--aid-color-text-primary)` | `bg-zinc-100`, `#1b1f23`, `bg-[#...]` |
| 2 | Set `data-brand`, `data-mode`, `data-density` on `<html>` | That is how tokens switch | `<html data-brand="aid-iot" data-mode="light" data-density="comfortable">` | Toggle a `.dark` class only |
| 3 | Alias shadcn variables to AID roles; never give them values | Keeps shadcn working without a second palette | `--color-primary: var(--aid-color-action-primary-bg)` | Keep shadcn's oklch `:root` block |
| 4 | Brand every shadcn component as soon as it is added | Defaults are recognisable | Edit radius, focus, shadow, sizes in the new file | Ship `components/ui/*` unchanged |
| 5 | Corners: 4px controls, 8px containers, 0 for full bleed and tables | Engineered look; shadcn's 10px is a tell | `rounded-control`, `rounded-container` | `rounded-xl`, pill primary buttons |
| 6 | Cards are flat; shadows only for things that float | Shadows mean "above other content" | Border + surface; `shadow` only on menus, dialogs, toasts | `shadow-sm` on every card |
| 7 | Dark mode uses tonal lift, night mode uses no shadows | Shadows vanish in dark; night protects dark adaptation | Raised = lighter surface + border | Black shadows on dark grey |
| 8 | Use the AID focus ring on every interactive element | WCAG 2.4.7/2.4.11, high contrast support | `outline` with focus tokens on `:focus-visible` | `outline-none`, soft `ring-ring/50` only |
| 9 | 44px minimum targets in comfortable density; compact only for fine pointers | Our accessibility rule; gloves and moving vehicles | `min-h-[var(--aid-size-control-height)]` | 32px buttons on mobile |
| 10 | Marketing headings use fluid display tokens; product UI uses fixed `ui.*` | Expressive vs productive | `text-display-lg` on hero, `text-ui-title-md` in app | Fluid type inside dashboards |
| 11 | Anything compared, checked or copied uses the data face with tabular figures | Readability of numbers, IDs, coordinates | `.aid-data` on specs, stats, IMEIs, temperatures | Archivo for a table of readings |
| 12 | Space sections with section tokens, alternating md and lg | Gives the page beats | `py-section-md` then `py-section-lg` | Arbitrary `py-[137px]`, three lg in a row |
| 13 | Body copy max 68 characters per line | Reading comfort | `max-w-prose` / `container.prose` | Full-width paragraphs at 1440px |
| 14 | One icon library at one stroke; family icons are custom | Consistency, avoids the Lucide default look | Chosen set at 1.5 stroke, 20px UI | Mixing Lucide, Heroicons and emoji |
| 15 | Never convey status by colour alone | Colour-blind users, night mode | Icon + word + colour from `status.*` | A red dot with no label |
| 16 | Every animation has a reduced-motion version | WCAG 2.3.3, owner requirement | Fade ≤ 200ms; stop 3D autorotate | Scroll-jacking with no fallback |
| 17 | Scroll stories: GSAP for scrubbed timelines, Motion for UI, lazy R3F with a poster | Performance and maintainability | Load GSAP per page; poster first, model on intersect | A global 3D canvas on every page |
| 18 | Keep LCP under 2.5s and CLS under 0.1 on 4G mid-range Android | Indian mobile networks | `priority` hero image, sized media, font preload | Hero video or WebGL as the LCP element |
| 19 | One canonical URL per page; products live at `/products/<slug>` | Avoids duplicates (Samsara's DVIR) | Breadcrumbs show family | `/solutions/cold-chain/products/x` and `/products/x` both |
| 20 | Every product page links up to its family and platform and across to a case study | No dead ends; SEO | Use the related blocks from CMS tags | Orphan product pages |
| 21 | The primary CTA is "Tell us the problem" and pre-fills context | Our conversion and positioning | `/contact?from=products/x&family=cold-chain` | "Get a demo", "Contact sales" as the main CTA |
| 22 | Plain language first, engineering detail one level down | Non-IT buyers first | Outcome sentence, then expandable specs | Leading with protocols and acronyms |
| 23 | Copy lives in the CMS or MDX, never in components | i18n (Hindi later), editing by non-developers | Props from content | Hard-coded strings and text in images |
| 24 | Use logical CSS properties | Future scripts and layouts | `ms-*`, `ps-*`, `margin-inline` | `ml-*` assumptions baked in |
| 25 | Structured data on every template that supports it | Rich results, entity clarity | `Organization`, `Product`, `BreadcrumbList`, `JobPosting` | Fake reviews or ratings in JSON-LD |
| 26 | Design and check every template in light and dark (and night for consoles) | Owner requirement; contrast regressions | Screenshot all modes in CI | Testing only light |
| 27 | Do not use bento grids, gradient blobs, navy + orange glow, or devices on a sweep | Owner rejected generic looks | Committed, distinctive layouts from the template set | Copying shadcn blocks or SaaS templates |
| 28 | Use only real screens, real devices and labelled AI imagery | Trust with industrial buyers | Product UI in both modes; renders from CAD | Fake dashboards with lorem numbers |
| 29 | Spell "AID Defence"; British English throughout | House rules | "colour", "optimise", "Defence" | "Defense", "color" in copy |
| 30 | Propose new tokens in the library instead of inventing local values | Keeps one source of truth | Open a library change with role, value, why | A local `--card-radius: 6px` in the app |

---

## Next steps

1. **Owner decision on the token additions in §1.3** (section rhythm, fluid type roles, radius `indicator`/`media`,
   elevation levels, z-index, breakpoints, container widths, table row heights, motion bands). _Why next:_ the
   website templates and the shadcn bridge both depend on these names; adding them later means rework.
2. **Add the approved tokens to `packages/brand-library`** (`core/tokens/semantic/` and density files), extend the
   Tailwind theme output to emit `text-display-*`, `py-section-*`, `shadow-*`, `z-*`, then `npm run build` and
   `npm run check`. _Why next:_ the library is the single source of truth; the app must consume, not define.
3. **Spike `apps/website` with the bridge (§2.2–2.4)**: Next.js App Router, Tailwind v4, five shadcn components
   (button, card, tabs, dialog, table) branded, light/dark/night screenshots. _Why next:_ proves the "not
   generic" claim on real components before any page design, and exposes missing tokens cheaply.
4. **Confirm the IA against `docs/PRODUCT-FACTS.md`** (real product list per family, real industries, real case
   studies) and fetch the Indian peers not covered here (Trakmate, MapmyIndia, Lynkit, Roambee) plus Teltonika and
   Bosch. _Why next:_ the sitemap in §4.2 uses placeholder industries; pages without real content should not exist.
5. **Design the Home and Family templates in Figma in light and dark, with motion notes**, then the Product
   (hardware) template. _Why next:_ these three set the visual system in use, which is how the owner prefers to
   review, and they contain the hardest components (scroll story, 3D stage, specs table).
6. **Choose the content tool (Keystatic first, Sanity or Payload later)** with a one-page trial of a family page
   schema. _Why next:_ the CMS schema fixes the tags (family, industry, product) that drive internal linking.

---

## Sources

Design systems
- Radix Themes spacing: https://www.radix-ui.com/themes/docs/theme/spacing
- Vercel Geist typography: https://vercel.com/geist/typography
- IBM Carbon spacing: https://carbondesignsystem.com/elements/spacing/overview/
- IBM Carbon (type sets, layers, data table, unverified values): https://carbondesignsystem.com/
- Atlassian elevation: https://atlassian.design/foundations/elevation
- GitHub Primer size primitives: https://primer.style/foundations/primitives/size
- Material 3 motion (page did not render; values unverified): https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- Shopify Polaris (moved; values unverified): https://shopify.dev/docs/api/polaris
- Apple HIG: https://developer.apple.com/design/human-interface-guidelines/ (unverified for specifics)
- Adobe Spectrum: https://spectrum.adobe.com/ (unverified for specifics)
- Uber Base: https://base.uber.com/ (unverified for specifics)
- Siemens iX docs: https://ix.siemens.io/docs/home/overview ; theming for designers: https://ix.siemens.io/docs/styles/theming/usage-designers ; iX agent guidelines (AGENTS.md in the MCP package): https://unpkg.com/@siemens/ix-mcp-react@5.2.1-v.1.11.3/AGENTS.md
- shadcn/ui theming: https://ui.shadcn.com/docs/theming

Stack
- Contentlayer alternatives: https://wisp.blog/blog/contentlayer-has-been-abandoned-what-are-the-alternatives ; Content Collections: https://dub.co/blog/content-collections ; Velite: https://github.com/zce/velite
- Keystatic: https://keystatic.com/ (unverified) · Payload: https://payloadcms.com/ (unverified) · Sanity: https://www.sanity.io/ (unverified)
- Motion: https://motion.dev/ (unverified) · GSAP: https://gsap.com/ (unverified licensing note) · React Three Fiber: https://r3f.docs.pmnd.rs/ (unverified)
- next-themes: https://github.com/pacocoursey/next-themes (unverified) · next-intl: https://next-intl.dev/ (unverified)

Website architecture
- Samsara: https://www.samsara.com/
- Motive: https://gomotive.com/
- Particle: https://www.particle.io/
- Advantech: https://www.advantech.com/en
- Siemens PROFINET hub: https://www.siemens.com/global/en/products/automation/industrial-communication.html
- Tulip: https://www.tulip.co/
- iTriangle: https://www.itriangle.net/
- Teltonika: https://teltonika-gps.com/ (page did not render; notes unverified)

Repo inputs
- `packages/brand-library/INDEX.md`, `core/README.md`, `core/tokens/**`, `dist/aid-iot/css/tokens.css`,
  `dist/aid-iot/tailwind/theme.css`, `core/components/components.css`, `core/fonts/files/`.
