# Changelog

All notable changes to the AID brand + design-system library. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versions follow [SemVer](https://semver.org/) as defined in `docs/LIBRARY.md` § Releases. The brand owner cuts every release.

## [Unreleased]
### Added
- **AID Defence palette: Graphite & Glacier** (owner decision 2026-11-27), replacing the placeholder blue and sand.
  OKLCH-generated `palette.glacier` and `palette.graphite`; brand roles mapped as in the identity-round-1 study.
- **`brand.neutral` role**: light and dark modes now read neutrals through the brand, defaulting to core neutrals.
  AID Defence tints them graphite. Night mode stays brand-immune. Closes the "brand-tinted neutrals" open item.
- **Application chrome tokens** `color.chrome.bg|raised|selected|text|text-muted|border|accent` in every mode, with
  contrast pairs and night-suitability rules in `npm run check` (531 pairs, all passing).
- **`core/components/app.css`**: application components for product UI: app shell, rail (collapsible), app bar,
  icon, icon button, switch, badge, banner, panel, key-value list, progress, freshness, alert item, empty state,
  skeleton, legend, link button. Tokens only; same state rules as components.css.
- **Typed token export** `dist/<brand>/js/tokens.js` + `tokens.d.ts`: `cssVar` (name → var(--aid-…)), `values`
  (mode → name → value) and the `TokenName` type, for TypeScript and canvas libraries (maps, charts, symbols).
- Night mode for the protected namespaces: `core/tokens/protected/night/` gives status, focus, classification and
  symbology their own night values (fills under 0.05 luminance, red-shifted status and focus ring, black focus halo).
  `core/tokens/protected/dark/focus` gives dark mode a lighter ring (#0b5fff was 2.56:1 on dark raised surfaces).
  Mode overrides load through `sourceSets()` (base file in `include`, override in `source`).
- `npm run check`: contrast now covers every pair components draw (status, classification, symbology frames, focus
  ring on surfaces and halo, control borders, text on raised surfaces; 396 pairs), plus a night-suitability test
  (dim fills, nothing brighter than the brightest night text, red-shifted status and focus, no reused bright values).
- Components: link, search, toggle group, tabs, nav (bar and vertical rail), chip, KPI tile and table join button,
  field, card, status, classification and data text, extracted from the identity-round-1 previews. Every interactive
  component has hover (pointer only), focus, pressed, selected, disabled, error (fields) and loading (buttons) states;
  reduced motion keeps the state and drops the movement. `components.js` adds the tabs keyboard pattern and
  single-choice toggle groups. `components/README.md`: markup, states and do/don't rules.
- Semantic tokens for those states: `color.text.placeholder|disabled|link-hover`, `color.surface.disabled|selected`,
  `color.border.disabled|selected`, `radius.inner`, `motion.loading.duration`; all in the contrast check.
- `.aid-data--wrap` lets a long specification value wrap inside a table (IDs, plates, times and numbers never wrap).
- `data-mode="auto"` (or no `data-mode`): tokens follow the OS colour scheme, light by default and dark under
  `prefers-color-scheme: dark`. The sample card uses it.
- `examples/token-preview.html` is now the library's front door: follows the OS colour mode by default, keeps
  brand/mode/density in the URL, hides the fixture brand (`?fixture=1` shows it), shows a state matrix for every
  interactive component plus a working sample, and keeps raw brand values behind a disclosure. Plain wording.
- `.is-hover`, `.is-focus`, `.is-active` force a state for documentation only.
- KPI values scale with a narrow tile; tab focus ring is drawn inside the tab (the strip scrolls).
### Changed
- `core/fonts/fonts.css` now self-hosts both faces from `files/` (no third-party request; works air-gapped);
  the Google Fonts loader moved to `fonts-google.css` for pages that need italics or Archivo widths.
- Secondary button border and night `border.strong` raised to 3:1 (were 1.56:1 light, 2.95:1 dark, 1.26:1 night).
  New primitive `color.night.600`.
- Type: Archivo as the shared text face, Atkinson Hyperlegible Next as the shared data face (replaces the
  system-stack placeholder). `font.family.data`, `font.match.*` (measured size and weight match), semantic
  `type.data` and `type.data-strong`, `.aid-data` component class, `core/fonts/` (loading + README).

## [0.0.1] - 2026-10-27
### Added
- Library skeleton: shared `core/` (DTCG 2025.10 tokens: primitives, semantic, light/dark/night modes,
  comfortable/compact density, protected `status`/`focus`/`symbology`/`classification`), reference component CSS.
- Brand folders `aid-iot`, `aid-defence`, `inordinate` (legal parent) and `_fixture-brand` (test only), each with
  tokens, DRAFT DESIGN.md (Google DESIGN.md format), AGENTS.md, assets/templates READMEs and a stub skill.
- Style Dictionary v5 build → CSS variables, Tailwind v4 theme, flat JSON, Figma-variables JSON per brand.
- `npm run export` (single-brand self-contained package) and `npm run check` (governance + isolation tests).
- `examples/token-preview.html` brand/mode/density switcher.
### Notes
- Every colour, type and spacing value is a PLACEHOLDER. No visual decisions have been made.
