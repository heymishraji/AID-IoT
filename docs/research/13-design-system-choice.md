# Research 12: Design system choice for Lighthouse

Date: 27 Nov 2026. Scope: pick a standard React design system for Lighthouse (convoy tracking dashboard; React + TS + Vite + Tailwind v4; light mode first; multi-brand tokens; offline/air-gapped; WCAG 2.2 AA) that AI coding tools handle well.

**Verdict:** use **shadcn/ui** (Tailwind v4, `new-york` style, CSS variables on), with **Recharts** (through shadcn Chart), **TanStack Table** (through the shadcn Data Table pattern), **react-map-gl + MapLibre GL** with self-hosted tiles, and **lucide-react** icons. Map our brand tokens onto shadcn's semantic variables in one theme file per brand.

## 1. Current facts (npm registry, queried 27 Nov 2026)

GitHub star counts could not be fetched because GitHub API access is blocked in this session. Weekly npm downloads are a better measure of real use anyway.

| Library (package) | Latest | Released | Licence | React peer | Weekly downloads |
|---|---|---|---|---|---|
| shadcn/ui (`shadcn` CLI) | 4.23.1 | 25 Nov 2026 | MIT | n/a (code copied in) | 17.9 M |
| Base UI (`@base-ui/react`) | 1.9.0 | 9 Oct 2026 | MIT | 17/18/19 | 30.0 M |
| Radix (`radix-ui`) | 1.8.1 | 12 Oct 2026 | MIT | 16.8–19 | 27.3 M |
| Tremor (`@tremor/react`) | 3.18.7 | 13 Jan 2025 | Apache-2.0 | **^18 only** | 0.54 M |
| Mantine (`@mantine/core`) | 9.8.2 | 20 Nov 2026 | MIT | **^19.2** | 3.6 M |
| Chakra UI v3 (`@chakra-ui/react`) | 3.38.0 | 3 Nov 2026 | MIT | >=18 | 2.3 M |
| HeroUI v3 (`@heroui/react`) | 3.2.8 | 22 Nov 2026 | Apache-2.0 | >=19 | 1.0 M |
| Radix Themes (`@radix-ui/themes`) | 3.3.0 | 31 Jan 2026 | MIT | 16.8–19 | 1.4 M |
| Ark UI (`@ark-ui/react`) | 5.40.1 | 23 Nov 2026 | MIT | >=18 | 1.4 M |
| Park UI (`@park-ui/panda-preset`) | 0.43.1 | 22 Nov 2024 | MIT | – | 27 k |
| Material UI (`@mui/material`) | 9.6.0 | 23 Nov 2026 | MIT | 17/18/19 | 14.2 M |
| Ant Design (`antd`) | 6.7.2 | 23 Nov 2026 | MIT | >=18 | 5.1 M |
| Untitled UI React | copy-in (no package) | active | MIT (free part), PRO paid | 19 | (icons: 0.5 M) |
| Catalyst (Tailwind Plus) | copy-in | active | Commercial ($149 one-off / Plus $299) | 19 | n/a |

Companions: `recharts` 3.11.2 (66.6 M/wk), `@tanstack/react-table` 9.3.1 (36.4 M/wk), `maplibre-gl` 6.20.0 (BSD-3, 11.0 M/wk), `react-map-gl` 8.1.3 (3.6 M/wk), `lucide-react` 1.82.0 (ISC, 135.8 M/wk), `tailwindcss` 4.3.5, `tw-animate-css` 1.4.0, `cmdk` 1.1.1, `react-day-picker` 10.0.2.

The shadcn figures count CLI runs, not runtime installs. The Base UI and Radix figures are mostly shadcn projects.

## 2. Comparison

### shadcn/ui: recommended
- **What it is:** open component source copied into your repo by a CLI. It sits on Base UI (the default since 2 Jul 2026), Radix (still fully supported; pass `-b radix`) or React Aria (first-class since July 2026). Styling uses Tailwind + cva, and theming uses CSS variables. Since Feb 2026 every block ships for both Radix and Base UI. CLI v4 shipped in March 2026, and there are now presets, `shadcn apply`, `eject`, and private GitHub registries (Aug 2026).
- **AI tools:** the best fit by a wide margin. v0 is built around it. Lovable's official FAQ says its default output is "React with TypeScript, Vite, Tailwind CSS, shadcn/ui, and Radix UI". Bolt, Cursor and Claude Code have a huge corpus to draw on. The code sits in the repo, so an agent reads and edits real files instead of guessing a library's API. There is an official MCP server (`shadcn mcp init --client claude`) and an agent skill (`pnpm dlx skills add shadcn/ui`). A private registry in `components.json` lets agents install *our* branded components by name.
- **Dashboard coverage:** Sidebar (with its own `--sidebar-*` tokens), Card, Table and Data Table (TanStack Table), Chart (Recharts wrapper with `ChartConfig` and tooltip/legend), Calendar and Date Picker (react-day-picker), Command palette (cmdk), Sheet, Dialog, Tabs, Badge, Toast/Sonner, Resizable panels, Skeleton. Ready blocks include `dashboard-01` (sidebar, KPI cards, area chart, data table) and about 16 sidebar layouts.
- **Theming depth:** the deepest of all the options. Every colour is a semantic CSS variable, and you own the component source, so there is no override fight.
- **Accessibility:** Base UI, Radix and React Aria each handle focus, ARIA, keyboard and dismissal. We have to own contrast and target size (see pitfalls).
- **Bundle and offline:** only what you add is shipped, and nothing loads from a CDN at runtime. The CLI needs the network at development time only, and the components are then committed. Fully air-gap-safe.

### Tremor
Vercel acquired Tremor in January 2025 and made Tremor Blocks free. The npm package `@tremor/react` has not been released since January 2025 and declares React ^18 only. The active line is "Tremor Raw" copy-paste components, which take the same approach as shadcn. Its charts are good, but it has a thin general UI set and a stalled package. **Use as a source of chart ideas only.**

### Untitled UI React
High-quality copy-in components on React Aria + Tailwind v4.3. Only the open part is MIT; the dashboard-grade pages are PRO. The AI corpus is much smaller, and the theme tokens follow Untitled UI's own naming, not the de-facto shadcn naming that agents expect. **A good visual reference, not the base.**

### HeroUI v3 (formerly NextUI)
Rewritten on Tailwind v4 + React Aria, stable since 21 Mar 2026, with OKLCH CSS variables and an official skill. Needs React >=19. It ships as a package (`@heroui/react`), so we would override its styles instead of owning the code. It has fewer dashboard blocks than shadcn and a smaller agent corpus. **A credible second choice.**

### Mantine v9
The most complete batteries-included kit: dates, charts (`@mantine/charts`, built on Recharts), Spotlight command palette, notifications and forms. Theming goes through its own `createTheme` and CSS-module variables (`--mantine-*`). It does not use Tailwind natively; the two can coexist but style the same things twice. v9 requires React ^19.2. It works offline. AI tools are decent with it but far less fluent than with shadcn. **The best non-Tailwind option.**

### Chakra UI v3
Rebuilt on Ark UI/Zag with a Panda-style token system (`createSystem`) and Emotion runtime CSS-in-JS, which carries a runtime cost and does not fit Tailwind. The v2 to v3 API break means AI tools often produce v2 code. **Not recommended.**

### Radix Themes
A polished styled layer over Radix. Its last release was January 2026, so it is slowing. Theming is limited to accent, gray, radius and scaling tokens, with no data-viz, sidebar or date picker. **Not recommended.**

### Park UI / Ark UI
Ark UI is healthy and offers broad state-machine components. Park UI, the styled layer, has had no preset release since November 2024, and its Tailwind plugin is behind. **Not recommended.**

### Catalyst (Tailwind Plus)
An elegant app kit by the Tailwind team on Headless UI v2 + Tailwind v4 + React 19, sold under a paid commercial licence. Its tokens are mostly utility classes, not a semantic variable layer, so multi-brand theming is weaker. AI tools know Tailwind but not Catalyst's components. **Not recommended as the base.**

### Material UI v9
Mature, with a large AI corpus, and MUI X covers data grids and charts (advanced features are paid). Theming uses its own JS `createTheme`/CSS variables with Emotion. Its visual language reads as Material and is hard to make distinctive. It works offline. **Not recommended** for a branded multi-brand system on Tailwind.

### Ant Design v6
The richest enterprise data components (Table, DatePicker, Tree, Transfer). Theming uses JS design tokens through CSS-in-JS. Its visual language is strong and generic, and it does not fit Tailwind. **Viable only for an internal admin tool, not here.**

### Summary scoring (5 = best)

| | AI fluency | Dashboard cover | Theme to our tokens | a11y base | Tailwind v4 fit | Offline |
|---|---|---|---|---|---|---|
| **shadcn/ui** | **5** | **5** (blocks) | **5** | 5 | **5** | 5 |
| HeroUI v3 | 3 | 3 | 4 | 5 | 5 | 5 |
| Mantine v9 | 3 | 5 | 3 | 4 | 2 | 5 |
| MUI v9 | 4 | 5 (MUI X) | 3 | 4 | 1 | 5 |
| Ant Design v6 | 3 | 5 | 3 | 3 | 1 | 5 |
| Untitled UI | 2 | 3 (free) | 3 | 5 | 5 | 5 |
| Catalyst | 2 | 3 | 2 | 4 | 5 | 5 |
| Chakra v3 | 2 | 3 | 4 | 4 | 1 | 5 |
| Tremor | 3 | 3 | 3 | 4 | 4 | 5 |
| Radix Themes | 3 | 2 | 2 | 5 | 2 | 5 |
| Park UI | 1 | 3 | 4 | 4 | 2 | 5 |

## 3. Recommendation

**Primary: shadcn/ui, style `new-york`, `cssVariables: true`, base colour `neutral`.** We overwrite the colours anyway.

**Choice of primitives:** for release 1, use **Radix** (`shadcn init -b radix`). It has the largest AI corpus, Lovable and older v0 output use it so pasted code drops in, and it is mature. Base UI is now the default and both bases are supported. If we want Base UI-only components, such as the new Base UI Toast, we can switch later one component at a time with the official migration skill. If the owner prefers to stay on the default path, Base UI is equally valid; choose once and record it in DECISIONS.md.

**Companions:**
- **Charts:** Recharts 3 through `shadcn add chart`, with colours from `--chart-1..5`. For dense time series such as telemetry and speed traces, use uPlot or ECharts only if Recharts' SVG becomes slow beyond about 5–10k points.
- **Tables:** TanStack Table through the shadcn Data Table guide, for sorting, filtering, column visibility and pagination. Add `@tanstack/react-virtual` for long device and alert lists.
- **Maps:** `maplibre-gl` + `react-map-gl` (`import Map from "react-map-gl/maplibre"`). For air-gapped use, self-host everything the style needs: vector tiles (PMTiles via the `pmtiles` protocol, or a local tile server), glyph PBFs, sprites and the style JSON. Never point at a MapTiler or Carto demo style. Theme the style JSON from the same tokens.
- **Icons:** lucide-react, the shadcn default, tree-shaken and bundled. Set `iconLibrary: "lucide"`.
- **Dates:** `react-day-picker` through shadcn Calendar, plus `date-fns`. Display IST, store UTC.
- **Command palette:** cmdk through shadcn Command, to search vehicles, convoys and alerts.
- **Toasts:** Sonner on Radix, or the Base UI Toast on Base UI.
- **Fonts:** self-host with `@fontsource-variable/*` or the brand library's font files. No Google Fonts link.

## 4. Theming shadcn from our token system

### Variables the current shadcn version expects
All of these go on `:root` (light). Values can be any CSS colour; shadcn's defaults are oklch.

- **Surfaces and text:** `--background`, `--foreground`, `--card`, `--card-foreground`, `--popover`, `--popover-foreground`
- **Actions:** `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--accent`, `--accent-foreground`, `--destructive`. The current theme has no `--destructive-foreground`; destructive buttons use white text from the component.
- **Quiet states:** `--muted`, `--muted-foreground`
- **Lines and focus:** `--border`, `--input`, `--ring`
- **Charts:** `--chart-1`, `--chart-2`, `--chart-3`, `--chart-4`, `--chart-5`
- **Sidebar:** `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-primary-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border`, `--sidebar-ring`
- **Shape:** `--radius` (default `0.625rem`). This derives `--radius-sm` (×0.6), `-md` (×0.8), `-lg` (×1), `-xl` (×1.4), `-2xl` (×1.8), `-3xl` (×2.2) and `-4xl` (×2.6).

`@theme inline` then maps each one to a Tailwind colour, as `--color-<name>: var(--<name>)`. That mapping is what makes `bg-primary`, `text-muted-foreground`, `border-sidebar-border`, `fill-chart-1` and so on exist.

### Mapping pattern (one source of truth)
Our brand library already emits primitives such as `--aid-graphite-50..950` and `--aid-glacier-50..950`, plus a Tailwind v4 theme. Do not duplicate values. Write a thin **adapter file per brand** that only *aliases* primitives into shadcn's semantic names:

```css
/* theme-defence.css: generated by the brand library, not hand-edited */
:root, [data-brand="defence"] {
  --background: var(--aid-graphite-0);
  --foreground: var(--aid-graphite-900);
  --card: var(--aid-graphite-0);         --card-foreground: var(--aid-graphite-900);
  --popover: var(--aid-graphite-0);      --popover-foreground: var(--aid-graphite-900);
  --primary: var(--aid-glacier-700);     --primary-foreground: var(--aid-graphite-0);
  --secondary: var(--aid-graphite-100);  --secondary-foreground: var(--aid-graphite-900);
  --muted: var(--aid-graphite-100);      --muted-foreground: var(--aid-graphite-600);
  --accent: var(--aid-glacier-50);       --accent-foreground: var(--aid-glacier-900);
  --destructive: var(--aid-status-critical);
  --border: var(--aid-graphite-200);     --input: var(--aid-graphite-300);
  --ring: var(--aid-glacier-600);
  --chart-1: …; /* … --chart-5: a validated categorical set */
  --sidebar: var(--aid-graphite-50);     --sidebar-foreground: var(--aid-graphite-900);
  --sidebar-primary: var(--aid-glacier-700); --sidebar-primary-foreground: var(--aid-graphite-0);
  --sidebar-accent: var(--aid-graphite-100); --sidebar-accent-foreground: var(--aid-graphite-900);
  --sidebar-border: var(--aid-graphite-200); --sidebar-ring: var(--aid-glacier-600);
  --radius: var(--aid-radius-md);
}
```

AID IoT gets `theme-iot.css` with the same names, and switching brand means switching the file or the `data-brand` attribute. Keep domain tokens that shadcn lacks (`--status-ok/warn/critical/offline`, `--convoy-route`, `--map-*`) as **extra** variables. Add them to `@theme inline` too (`--color-status-critical: var(--status-critical);`) so that `bg-status-critical` works.

### Setup steps (Vite + React + Tailwind v4)
1. `npm create vite@latest`, choosing React + TypeScript.
2. `npm i tailwindcss @tailwindcss/vite`. In `src/index.css`, use `@import "tailwindcss";`. There is no `tailwind.config.js` and no PostCSS config.
3. Set up path aliases. In **both** `tsconfig.json` and `tsconfig.app.json`, under `compilerOptions`, add `"baseUrl": "."` and `"paths": { "@/*": ["./src/*"] }`.
4. `npm i -D @types/node`. In `vite.config.ts`, use `plugins: [react(), tailwindcss()]` and `resolve.alias: { "@": path.resolve(__dirname, "./src") }`.
5. `npx shadcn@latest init -b radix`. This writes `components.json`, `src/lib/utils.ts` and the theme block in `index.css`, and adds `tw-animate-css`.
6. Check that `components.json` reads:
   ```json
   { "$schema": "https://ui.shadcn.com/schema.json", "style": "new-york",
     "rsc": false, "tsx": true,
     "tailwind": { "config": "", "css": "src/index.css", "baseColor": "neutral", "cssVariables": true, "prefix": "" },
     "aliases": { "components": "@/components", "ui": "@/components/ui", "utils": "@/lib/utils", "lib": "@/lib", "hooks": "@/hooks" },
     "iconLibrary": "lucide",
     "registries": { "@aid": "https://<internal-host>/r/{name}.json" } }
   ```
   `rsc: false` is right for Vite. `style`, `baseColor` and `cssVariables` cannot be changed after init. `tailwind.config` stays empty on v4.
7. Arrange `index.css` in this order: `@import "tailwindcss"; @import "tw-animate-css"; @import "@aid/brand-library/…/theme-defence.css";` then `@custom-variant dark (&:is(.dark *));` then the `@theme inline { --color-…: var(--…); --radius-…; }` block. Delete shadcn's generated `:root` values once the adapter supplies them. Keep `@layer base { * { @apply border-border outline-ring/50; } body { @apply bg-background text-foreground; } }`.
8. **`cn` utility:** since September 2026, `src/lib/utils.ts` is a one-line re-export, `export { cn } from "cn"`. The `cn` package replaces `clsx` + `tailwind-merge`. Older projects keep the `twMerge(clsx(...))` form, and `shadcn migrate cn` converts them. Agents trained earlier will write the old form; both work.
9. `npx shadcn@latest add sidebar card table chart calendar popover command dialog sheet tabs badge sonner skeleton tooltip`. Then `npx shadcn@latest add dashboard-01` as a scaffold to tear apart.
10. Optional AI wiring: `npx shadcn@latest mcp init --client claude` and the shadcn skill. Put a short `AGENTS.md` rule in place: "use semantic classes (`bg-primary`, `text-muted-foreground`), never raw palette classes or hex".

## 5. Pitfalls

- **`@theme inline` is required, not optional.** The values are `var()` references to variables that change per brand or scope. `inline` makes each utility emit `var(--primary)` directly, so a `[data-brand]` override on a subtree works. A plain `@theme` resolves the variable where it is defined and breaks scoped overrides.
- **Don't wrap values.** Since v4, tokens hold complete colours, so `hsl(var(--x))` is gone. In chart configs use `color: "var(--chart-1)"`. Our tokens can stay hex or oklch. Opacity modifiers (`bg-primary/20`) use `color-mix()` and work with any format.
- **oklch:** shadcn defaults are oklch, and Tailwind v4's palette is oklch. That is fine if our brand library emits hex. If we emit oklch, make sure the contrast checks in the brand library compute in sRGB after gamut mapping.
- **Dark mode we are not shipping:** keep `@custom-variant dark (&:is(.dark *));` and simply never add a `.dark` class or a `.dark {}` block. If you **delete** that line, Tailwind v4 falls back to `prefers-color-scheme`, and every `dark:` class inside the shadcn components fires on operators' dark-mode OS settings. The result is a half-dark UI.
- **Monorepo scanning:** if components live in `packages/ui-react`, Tailwind v4 in the app will not see their classes. Add `@source "../../packages/ui-react/src";` (adjust the path) to the app's CSS.
- **Targets and contrast:** default shadcn controls are `h-9` (36px) and smaller. That passes WCAG 2.2 SC 2.5.8 (24px) but not our 44px rule, so raise the cva `size` variants once, in the component source. Check `--muted-foreground` on `--muted` and `--card` at 4.5:1, check `--ring` against every surface at 3:1, and check chart colours against the card at 3:1 for non-text marks.
- **Reduced motion:** `tw-animate-css` animations (dialogs, sheets, accordions) need `motion-reduce:` variants or a global `@media (prefers-reduced-motion: reduce)` rule.
- **Browser floor:** Tailwind v4 needs Safari 16.4+, Chrome 111+ and Firefox 128+ (`@property`, `color-mix`, cascade layers). Air-gapped defence workstations often run old or locked browsers, so confirm the target browser before committing.
- **Re-adding overwrites:** `shadcn add --overwrite` replaces our edits. Keep brand changes in tokens and cva variants, and commit before updating.
- **`forwardRef` is gone** in the React 19 component versions, which use `React.ComponentProps` and `data-slot`. Don't let agents reintroduce `forwardRef`.
- **Offline:** remove any `<link>` to Google Fonts. Pin the CLI version (`shadcn@4.23.1`) in scripts. Vendor map tiles, glyphs and sprites. Do not use `npx shadcn` at build time.

## Next steps
1. **Confirm the target browser and OS on deployed workstations.** This comes first because Tailwind v4's browser floor is the only finding that could rule out the whole stack.
2. **Decide Radix or Base UI and record it in DECISIONS.md.** This comes next because `init` cannot change some settings afterwards and the choice affects every component.
3. **Add a shadcn adapter output (`theme-defence.css`, `theme-iot.css` plus the `@theme inline` block) to the brand library build, with contrast checks for every pair above.** This keeps one source of truth before any screen is built.
4. **Scaffold `apps/lighthouse` from `dashboard-01` and a sidebar block, with a MapLibre view on self-hosted PMTiles.** This proves offline map rendering early, because it is the riskiest dependency.

## Sources
- shadcn theming: https://ui.shadcn.com/docs/theming
- shadcn Vite install: https://ui.shadcn.com/docs/installation/vite
- components.json: https://ui.shadcn.com/docs/components-json
- Tailwind v4 notes: https://ui.shadcn.com/docs/tailwind-v4
- Changelog: https://ui.shadcn.com/docs/changelog ; Base UI default: https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default ; cn package: https://ui.shadcn.com/docs/changelog/2026-09-cn ; Toast: https://ui.shadcn.com/docs/changelog/2026-07-toast ; React Aria: https://ui.shadcn.com/docs/changelog/2026-07-react-aria ; CLI v4: https://ui.shadcn.com/docs/changelog/2026-03-cli-v4
- shadcn MCP: https://ui.shadcn.com/docs/mcp
- Lovable stack: https://lovable.dev/faq/capabilities/tech-stack/lovable-tech-stack
- Vercel acquires Tremor: https://vercel.com/blog/vercel-acquires-tremor
- Untitled UI React: https://www.untitledui.com/react/docs/introduction ; https://github.com/untitleduico/react
- HeroUI v3: https://heroui.com/docs/react/releases/v3-0-0 ; https://infoq.com/news/2026/07/heroui-v3-rewrite
- Catalyst: https://tailwindcss.com/plus/templates/catalyst
- Park UI: https://park-ui.com/docs ; https://github.com/chakra-ui/park-ui
- npm registry and api.npmjs.org download counts (queried 27 Nov 2026)
