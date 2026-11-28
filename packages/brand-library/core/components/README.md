# core/components · reference components

`components.css` (structure, every brand) and `components.js` (tabs and toggle-group behaviour). Both use semantic
and protected tokens only, so a brand changes how they look only through its tokens. `npm run check` rejects colour
literals, primitives and brand-layer variables here.

Load order: `core/fonts/fonts.css` → `dist/<brand>/css/tokens.css` → `core/components/components.css`, with
`data-brand`, `data-mode` and `data-density` on `<html>` and `class="aid-surface"` on `<body>`. Add
`components.js` at the end of `<body>` if the page has tabs or toggle groups.

## States every interactive component has

| State | How you set it | What it looks like |
|---|---|---|
| Hover | automatic, pointer devices only (`@media (hover: hover)`) | hover fill or stronger text/border |
| Focus | automatic on keyboard focus (`:focus-visible`) | protected two-tone ring (`focus.ring.*`), per mode |
| Pressed | automatic (`:active`); toggles use `aria-pressed="true"` | hover fill, 1px settle (none with reduced motion) |
| Selected | `aria-selected="true"` (tabs, rows), `aria-current="page"` (nav), `aria-pressed="true"` (toggles, chips) | `surface.selected` and/or a `border.selected` indicator line |
| Disabled | `aria-disabled="true"` (preferred: stays focusable and can explain itself) or `disabled` | `surface/text/border.disabled`, `not-allowed` cursor |
| Error | `aria-invalid="true"` on the field + `.aid-field-message--error` linked by `aria-describedby` | danger border (doubled) + message text; never colour alone |
| Loading | `aria-busy="true"` on the button; change the label to the action in progress | spinning ring before the label; still ring with reduced motion |

## Components

| Class | Use it for | Markup |
|---|---|---|
| `.aid-link` | Text links in running copy | `<a class="aid-link" href="…">Read the datasheet</a>` |
| `.aid-button` + `--primary` / `--secondary` | Actions. One primary per view | `<button class="aid-button aid-button--primary">Request a briefing</button>` |
| `.aid-label`, `.aid-field`, `.aid-field-message` | Text inputs and selects | `<label class="aid-label">Vehicle <input class="aid-field" aria-describedby="m1"></label><p id="m1" class="aid-field-message">…</p>` |
| `.aid-search` | Search with a leading icon | `<div class="aid-search"><svg aria-hidden="true">…</svg><input type="search" class="aid-field" aria-label="Search vehicles"></div>` |
| `.aid-toggle-group` + `.aid-toggle` | 2–5 view or filter options. `data-single` makes it one-of | `<div class="aid-toggle-group" role="group" aria-label="Mode" data-single><button class="aid-toggle" aria-pressed="true">Light</button>…</div>` |
| `.aid-tabs` + `.aid-tab` | Switching panels inside one page | see `components.js` header |
| `.aid-nav`, `.aid-nav__links`, `.aid-nav__link`, `.aid-nav--vertical` | Site bar or app side rail | `<nav class="aid-nav" aria-label="Main"><ul class="aid-nav__links"><li><a class="aid-nav__link" aria-current="page" href="…">Fleet</a></li></ul></nav>` |
| `.aid-card` | A self-contained group on a page. Never inside another card | `<article class="aid-card">…</article>` |
| `.aid-chip` | A short label (site, tag); as `<button>` a filter that toggles | `<span class="aid-chip">Pune depot</span>` |
| `.aid-kpi` | One figure that matters, with its label and context | `<div class="aid-kpi"><span class="aid-kpi__label">On route</span><span class="aid-kpi__value">142 / 150</span><span class="aid-kpi__meta">8 in depot</span></div>` |
| `.aid-table-wrap` + `.aid-table` | Rows a reader compares. Numbers right-aligned with `.aid-table__num`; values in `.aid-data` | `<div class="aid-table-wrap" role="region" aria-label="Vehicles" tabindex="0"><table class="aid-table">…</table></div>` |
| `.aid-status` | Protected six-level status, always with its word | `<span class="aid-status" data-status="caution">Caution</span>` |
| `.aid-classification` | Protected classification banner (brands with the module) | `<div class="aid-classification" data-level="restricted">Restricted</div>` |
| `.aid-data`, `.aid-data--strong`, `.aid-data--wrap` | Values people compare, check or copy. In tables they stay on one line; `--wrap` lets a long specification value wrap | `<span class="aid-data">MH 12 AB 4471</span>` |

## Do and don't

- **Do** put the word on every status pill and classification banner. **Don't** use colour as the only signal: night
  mode deliberately dims and red-shifts status hues, so the word is what stays readable.
- **Do** use `aria-disabled="true"` and say why nearby. **Don't** silently disable a primary action.
- **Do** keep tables in `.aid-table-wrap` so a narrow screen scrolls the table, not the page. **Don't** let data
  cells wrap: plates and IDs stay on one line.
- **Do** give a KPI tile a label and a context line. **Don't** add an accent bar, sparkline or icon to make it look
  important.
- **Do** use tabs for panels of one page, toggles for view options, nav for places. **Don't** use tabs as site
  navigation.
- **Don't** nest `.aid-card` in `.aid-card`, and don't add a coloured stripe down one side of a rounded box.

## Application components (`app.css`)

For product UI (Lighthouse, Signal, admin). Load after `components.css`. React wrappers with types and behaviour:
`@aid/ui-react` (AID workspace: `packages/ui-react/`).

| Class | Use it for | Markup |
|---|---|---|
| `.aid-app` | The shell: classification bars top and bottom, rail, app bar, main | `<div class="aid-app"><div class="aid-classification">…</div><nav class="aid-rail">…</nav><header class="aid-appbar">…</header><main class="aid-app__main">…</main><div class="aid-classification">…</div></div>` |
| `.aid-rail`, `__group`, `__label`, `__link`, `[data-collapsed]` | Places, grouped by job, on the chrome surface. Icons only up to 1200 px wide | `<a class="aid-rail__link" aria-current="page"><svg class="aid-icon">…</svg><span>Picture</span></a>` |
| `.aid-appbar`, `__title`, `__status`, `__item` | Where you are, live system state (clock, data age, links), your controls | see the Lighthouse app |
| `.aid-icon`, `--sm`, `--lg` | An icon at 16 / 20 / 24 px in the text colour | Tabler or AID glyph SVG |
| `.aid-icon-button` | An icon-only action, 44 px, always with `aria-label` | `<button class="aid-icon-button" aria-label="Zoom in">…</button>` |
| `.aid-switch` + `__track` | An on/off setting that applies at once | `<button role="switch" aria-checked="true" class="aid-switch"><span class="aid-switch__track"></span>Show call signs</button>` |
| `.aid-badge[data-tone]` | A count; `danger` only for things needing action now | `<span class="aid-badge" data-tone="danger">3</span>` |
| `.aid-banner[data-tone]` | A system-wide state: alarms muted, link lost, read-only | `<div class="aid-banner" data-tone="warning" role="status">…</div>` |
| `.aid-panel`, `__header`, `__title`, `__meta`, `__actions`, `__body` | One work area of a screen. Regions, not cards; never nested | `<section class="aid-panel">…</section>` |
| `.aid-kv` | Facts about one thing | `<dl class="aid-kv"><div><dt>Speed</dt><dd>38 km/h</dd></div></dl>` |
| `.aid-progress[data-tone]` | How far along (route, fuel) | `<div class="aid-progress" role="progressbar" aria-valuenow="62"><span style="--value:62%"></span></div>` |
| `.aid-freshness[data-state]` | Age of a reading: `fresh` (quiet), `stale`, `lost` (words and shape) | `<span class="aid-freshness" data-state="stale">Old position, 3 min</span>` |
| `.aid-alert-item` | One alert: severity word, what, where, when, one action | see the Lighthouse app |
| `.aid-empty`, `.aid-skeleton`, `.aid-legend`, `.aid-link-button` | Empty states with a next step; loading placeholders; map and chart keys; a button that reads as a link | |

Do and don't:
- **Do** say a reading's age in words when it is old or lost. **Don't** show a stale value as if it were live.
- **Do** keep a badge neutral unless the count needs action now. **Don't** make "0 alarms" red.
- **Do** use the chrome roles for the frame only. **Don't** put work content on the chrome surface.
