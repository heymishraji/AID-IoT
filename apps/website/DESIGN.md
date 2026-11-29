---
name: AID IoT Website
description: The aid-iot.com surface system as built on the home page, "one day at one operation", on the @aid/brand-library tokens.
colors:
  copper: "#a74f21"
  copper-hover: "#8a3908"
  copper-deep: "#6a2901"
  copper-tint: "#feeae0"
  on-copper: "#fefdfc"
  canvas: "#faf6f1"
  surface: "#fefdfc"
  sunken: "#f2eee9"
  ink: "#24211d"
  ink-secondary: "#4d4a46"
  ink-muted: "#66635e"
  hairline: "#f2eee9"
  rule: "#e4e1dc"
  rule-strong: "#83807b"
  field-sage: "#c8e0cc"
  field-sage-pale: "#e3efe4"
  field-periwinkle: "#c9d5f4"
  dawn-apricot: "#f9d0a8"
  dawn-apricot-pale: "#fce6cf"
  dawn-clay: "#f1c3aa"
  dawn-sand: "#fbf4ea"
  danger: "#a8261b"
  danger-border: "#d12f22"
  danger-bg: "#fdecea"
  success: "#16683a"
  success-border: "#1e8a4c"
  success-bg: "#e4f4ea"
  warning: "#8a5a00"
  warning-bg: "#fdf3dc"
  focus-ring: "#0b5fff"
typography:
  display:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(2.25rem, 1.65rem + 2.8vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.875rem, 1.5rem + 1.667vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.5rem, 1.208rem + 1.296vw, 2.375rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.012em"
  title-small:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.25rem, 1.042rem + 0.926vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.25
  lead:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.125rem, 1.042rem + 0.37vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(1rem, 0.958rem + 0.185vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  data:
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1.045em"
    fontWeight: 400
    fontFeature: "tnum"
rounded:
  indicator: "2px"
  control: "4px"
  container: "8px"
  media: "12px"
  pill: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  stack-heading: "clamp(1rem, 0.833rem + 0.741vw, 1.5rem)"
  stack-content: "clamp(2rem, 1.333rem + 2.963vw, 4rem)"
  section-sm: "clamp(3rem, 2.667rem + 1.481vw, 4rem)"
  section-md: "clamp(4rem, 3.333rem + 2.963vw, 6rem)"
  section-lg: "clamp(6rem, 4.667rem + 5.926vw, 10rem)"
  page-margin: "clamp(1rem, -0.333rem + 5.926vw, 5rem)"
components:
  button-primary:
    backgroundColor: "{colors.copper}"
    textColor: "{colors.on-copper}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.copper-hover}"
    textColor: "{colors.on-copper}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "52px"
  button-quiet-hover:
    backgroundColor: "{colors.sunken}"
  button-mini:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 12px"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.container}"
    padding: "20px"
  stage:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.media}"
  sample-tag:
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.indicator}"
    padding: "2px 8px"
  pill-alert:
    backgroundColor: "{colors.danger-bg}"
    textColor: "{colors.danger}"
    rounded: "{rounded.indicator}"
    padding: "2px 8px"
  problem-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "44px"
  problem-chip-hover:
    backgroundColor: "{colors.copper-tint}"
  rail-now:
    backgroundColor: "{colors.copper}"
    textColor: "{colors.on-copper}"
    typography: "{typography.data}"
    rounded: "{rounded.control}"
    padding: "2px 8px"
---

# Design System: AID IoT Website

This file records the website's surface system as shipped in `app/page.tsx`, `app/globals.css`, `app/home.css` and
`app/aid-pending.css`. It sits on top of the brand, and does not restate it:

- Brand rules (voice, logo, hard rules H1–H13, colour, gradient, type, shape, illustration and motion doctrine):
  `@aid/brand-library`, skill `aid-iot-brand` (`packages/brand-library/brands/aid-iot/skills/aid-iot-brand/SKILL.md`).
  Where this file and the skill disagree, the skill wins and this file is out of date.
- Token values: `@aid/brand-library/dist/aid-iot/css/tokens.css` (light mode, comfortable density). Components use
  the `--aid-*` variables only; the hex values in the front matter are the resolved light-mode values, recorded so
  tools can render swatches.
- Tokens the brand defines but the library does not ship yet (fluid type, section rhythm, page margin, containers,
  media and indicator radii, shadows): `app/aid-pending.css`, one place, until each moves into the library.

## Overview

**Creative North Star: "One day on site"**

The page is a working day at one Indian operation, read from 06:00 to 18:00. Everything visual serves that reading:
warm paper, ink type, a vertical time rail with hour marks, and product surfaces (a dashboard panel, a phone with an
alert, a route log, a daily report) laid on soft harmonic fields so the reader sees the system at work rather than
being told about it. Copper is the one signal colour: the action, the "now" on the time rail, and the single
highlighted data series.

Density is calm and editorial at section level and dense inside product surfaces: large type and generous section
rhythm outside, real-looking UI inside the panels, always labelled as sample. Depth comes from layering real objects
(panel over field, phone over panel, card over photograph), tonal surfaces and hairlines, with soft warm shadows only
on things that float. Illustration is generated isometric line art of the actual devices; photography is
documentary, Indian, with media radius.

**Key Characteristics:**
- Warm paper canvas, ink text, one warm grey family.
- Copper reserved for action, "now" and the highlighted reading.
- Archivo for words, Atkinson Hyperlegible Next with tabular figures for every time, reading and number.
- Layered product surfaces on soft harmonic fields that resolve into canvas.
- A vertical time rail that threads the day, with a copper "now" mark that follows the scroll.
- CAD-generated isometric line drawings in ink with one copper part.
- Every demonstration labelled "Sample"; every unconfirmed fact a visible dashed placeholder.

## Colors

Warm paper and ink, one copper signal, and pale harmonic tints that only ever appear as fields behind containers.

### Primary
- **Copper** (`--aid-brand-color-primary-base`): primary button fill, link text, the "now" strip segment and rail
  marker, filled rail nodes once a moment is reached, the chart trace, the active route stop ring, small list bullets
  and product icons inside panels (truck, report).
- **Copper Hover** (`--aid-brand-color-primary-hover`): primary button and link hover only.
- **Deep Copper** (`--aid-brand-color-accent-base`): short emphasis in the data face: the "now" time in the strip,
  moment times on the rail, the "how we work" step numerals. Never body text, never status.
- **Copper Tint** (`--aid-brand-color-primary-subtle`): the outgoing reply bubble, problem-chip hover, text
  selection, the copper part's face in drawings.

### Secondary: harmonic fields
- **Sage / Pale Sage / Periwinkle** (`--aid-brand-gradient-field-*`): cool, technical fields behind the hero stage and
  the 10:42 exploded view; periwinkle also tints the chart's area fill.
- **Apricot / Clay / Sand** (`--aid-brand-gradient-dawn-*`): warm fields behind the closing call to action and the
  daily report.
- **Horizon and Signal** (`--aid-brand-gradient-horizon-*`, `--aid-brand-gradient-signal-*`): horizon behind the route
  log; signal only as the 6 px footer edge.
- Family thumbnails use the same harmonics mixed 55% into surface as flat tints, one per row.

### Neutral
- **Canvas** (`--aid-color-surface-canvas`): page background and the base every field resolves into.
- **Surface** (`--aid-color-surface-default`): panels, cards, phone, route log, report, chips.
- **Sunken** (`--aid-color-surface-sunken`): quiet-button hover, incoming message bubble, untinted thumbnails.
- **Ink / Secondary / Muted** (`--aid-color-text-primary` / `-secondary` / `-muted`): headings and body; leads, panel
  sub-lines and list text; captions, legal, chart ticks.
- **Hairline / Rule / Strong rule** (`--aid-color-border-subtle` / `-default` / `-strong`): container borders and
  dividers; list rules (families, steps, strip); quiet-button and chip borders, dashed tags and placeholders, rail hour
  ticks.

### Status
Danger, success and warning (`--aid-color-feedback-*`) appear only inside sample product UI: the above-limit pill and
reading, the limit line, the acknowledged status, the completed step, exception icons. Each is paired with a word.

### Named Rules
**The One Signal Rule.** Copper means "act here" or "this is the moment". It never fills a section, a card or a
headline, and the hero shows one copper reading line, not a copper palette.

**The Fields Behind Glass Rule.** Harmonic tints appear only as soft radial fields inside a bordered container with
media radius (stage, moment visual, call-to-action band) or as the footer edge, always resolving into canvas. Text on
them sits on a surface card, not on the tint.

## Typography

**Display Font:** Archivo (with system-ui fallback)
**Body Font:** Archivo
**Data Font:** Atkinson Hyperlegible Next (with system-ui fallback), tabular figures, scaled ×1.045 to match Archivo

**Character:** An engineered grotesque at 600 for headings, set tight and large, against an unambiguous data face
for every clock time, temperature, phone number and count. The two faces separate words from readings at a glance.

### Hierarchy
- **Display** (600, 36–72 px fluid, 1.02, −0.028em): the hero headline only.
- **Headline** (600, 30–48 px fluid, 1.1, −0.012em): section headings (`.h1`).
- **Title** (600, 24–38 px fluid, 1.15): moment titles on the rail, the field-card heading (`.h2`).
- **Title small** (600, 20–30 px fluid, 1.25): family names, "how we work" step names.
- **Lead** (400, 18–22 px fluid, 1.5, secondary ink, max 68ch): the line under each heading.
- **Body** (400, 16–18 px fluid, 1.6): running text; moment body copy capped at 32rem.
- **Label** (500 or 400, 14 px): panel sub-lines, captions, chips, utility bar, legal.
- **Data** (Atkinson, tabular): every time, reading, phone number and count, in any size around it.

### Named Rules
**The Readings Wear Atkinson Rule.** A number a person might act on (a time, a temperature, a voltage, a count, a
phone number) is set in the data face with tabular figures, wherever it appears.

**The Sentence Case Rule.** Headings, labels, tags and buttons are sentence case; emphasis is by weight, never by a
coloured or italic word.

## Layout

- **Containers:** content 80rem and wide 90rem (hero and strip), each plus the fluid page margin (16–80 px).
- **Hero:** single column on phones; from 1024 px a 5/12 copy column beside a 7/12 stage, 64 px apart.
- **Day strip:** six moments under the hero, 3 columns on phones and 6 from 1024 px, each a 2 px top rule.
- **Time rail:** one vertical rail at every width, 2 px, with a faint hour tick every 48 px. Below 1024 px it sits
  at 2rem from the left in a 4.25rem gutter and each moment's time is a pill centred on the rail; from 1024 px it
  moves to 3.25rem, the time stacks over a ring node, and moments alternate copy and visual in a 4/6 split (`flip`
  swaps sides). The 10:42 moment runs full width with its visual below the copy.
- **Split sections:** "what we make" is 4/8 with a sticky heading; "how we work" is 5/6 photo and steps; the closing
  call to action is 1/1. All collapse to one column below 1024 px.
- **Rhythm:** section padding `section-md` by default, `section-lg` for the two editorial sections; 4 px spacing
  base; heading-to-lead gap `stack-heading`, heading block to content `stack-content`.
- **Breakpoints observed:** 480, 640, 768, 1024 px. Phone fixes are explicit: steps and exceptions restack, the
  hero note hides below 768 px, chart ticks and exploded-view labels enlarge on small screens so they stay legible
  after the SVG scales down.

**The No Sideways Scroll Rule.** Every row restacks rather than scrolls: the strip wraps to three columns, step rows
drop to one column below 640 px, exception rows move their action under the text below 480 px.

## Elevation & Depth

Hybrid: depth is built from layering real objects and tonal surfaces first, hairlines second, and two soft warm
shadows only for things that float. There is no glow, no coloured shadow and no blur halo.

### Shadow Vocabulary
- **Raised** (`--aid-shadow-raised`): the route log card resting on its field.
- **Overlay** (`--aid-shadow-overlay`): every floating product surface: hero panels, phone, float cards on
  photographs, the field card over the full-bleed photo, the exceptions panel, the report, the call-to-action start
  card.

### Named Rules
**The Real Objects Rule.** Something earns a shadow only if it is a physical or UI object lying over something else
(a panel over a field, a card over a photograph, a phone over a dashboard). Section blocks, family rows and step rows
stay flat on hairlines.

## Shapes

Engineered, not friendly. Indicator 2 px for sample tags and status pills; control 4 px for buttons, chips, mini
buttons, step rows and thumbnails; container 8 px for panels, cards and the report; media 12 px for photographs, the
stage, moment visuals and the call-to-action band. Pill radius is used only for the phone notch and the scrollbar
thumb. The phone is the one deliberate exception (28 px outer radius, 1.5 px ink border) because it depicts a device.
Borders are 1 px hairlines; dashed lines carry one meaning: provisional (sample tags, placeholders, route connectors,
the threshold line).

## Components

### Buttons
- **Shape:** control radius (4 px), 52 px tall, 24 px side padding, label 500, optional trailing arrow icon at 18 px.
- **Primary:** copper fill, light text; hover deepens to copper hover and the arrow nudges 2 px right. Label is always
  "Tell us the problem".
- **Quiet:** transparent with a strong-rule border and ink text; hover fills sunken.
- **Mini (inside product UI):** surface with strong-rule border, 14 px label, at least 44 px tall.
- **Link:** copper text, 1 px underline at 0.2em offset thickening to 2 px on hover, 44 px tall hit area.

### Chips
- **Problem chips** (closing call to action): 44 px tall, control radius, strong-rule border on surface; hover fills
  copper tint with a copper border. They are actions, not filters.
- **Sample tag:** 12 px secondary text on 80% surface, 1 px dashed strong-rule border, indicator radius. Absolute in
  the top-left of a stage or visual, or inline under a card's title.
- **Status pill:** indicator radius, feedback bg/fg/border, a word ("Above limit").

### Cards / Containers
- **Panel:** surface, hairline border, container radius, overlay shadow, 20 px padding; header with title (600) and a
  secondary sub-line, an optional pill at the right; footer row of icon-plus-label facts over a hairline.
- **Stage / moment visual:** media radius, hairline border, a harmonic field background, overflow clipped; holds one
  to three panels or cards, with an isometric drawing as a quiet layer where the moment is about a device.
- **Float card:** a compact panel pinned to the lower-left of a photograph, carrying sample readings.
- **Field card:** a large panel that overlaps the lower edge of a full-bleed photograph by 4–9rem.

### Navigation
Utility bar (support, Cortex log-in, phone) over a sticky header on 92% canvas with a 10 px backdrop blur and a
hairline. Nav links are secondary ink at 500, 44 px tall, sunken on hover; the primary button sits at the right from
1024 px. Below 1024 px a "Menu" button opens a full-screen sheet with 56 px rows, arrows and the primary button.

### Time rail (signature)
A 2 px rail with hour ticks. From 1024 px each moment has a 14 px copper ring node that fills when the moment is
reached; below 1024 px the node is the time itself, a canvas pill with a 1.5 px copper outline (control radius) that
fills copper with light text when reached. A copper "now" marker with the current moment's time (data face, light text) travels down the rail with the scroll and
is ringed in canvas so it reads over the line. Moments below the fold start slightly lowered and faded and settle in
when reached; without script and under reduced motion every moment is complete.

### Phone alert
A device outline (ink border, notch) holding an app name, an incoming sunken bubble with numbered reply options in
link colour, a copper-tint reply bubble, and a success-coloured "acknowledged" line with the time.

### Isometric drawing
CAD-generated line art: 2 px ink outline, 1 px ink interior, surface-filled faces, at most one copper part (copper
line, copper-tint face). Used assembled above the route log and in the machine float card, as family thumbnails, and
exploded at 10:42 with leader lines ending in a dot and sentence-case labels.

### Family row
Full-width list rows between default rules: a tinted 4:3 thumbnail with the drawing, name (title small), one-line
job, a muted line of what it includes, and a link-coloured arrow. Hover lifts the row to surface, turns the name
copper and nudges the arrow 3 px.

### Placeholder
Facts awaiting leadership sit inline with a 1 px dashed strong-rule underline and a help cursor and title, so they
are visible, honest and quiet.

## Do's and Don'ts

### Do:
- **Do** label every demonstration surface "Sample" with the dashed sample tag, and mark every unconfirmed fact with
  the dashed placeholder.
- **Do** set every time, reading and number in the data face with tabular figures.
- **Do** put harmonic fields only inside a bordered media-radius container or the footer edge, and put text on a
  surface card above them.
- **Do** give floating product surfaces the overlay shadow and leave section-level blocks flat on hairlines.
- **Do** use generated isometric drawings of real devices, ink lines with at most one copper part.
- **Do** design the complete state first: moments, the exploded view and the rail must read fully with no script and
  under reduced motion.

### Don't:
- **Don't** use copper as a background, a headline colour or body text; it marks the action, "now" and the
  highlighted reading.
- **Don't** put a gradient on a button, grid card, icon or headline, or make a field darker than the clay harmonic.
- **Don't** add a shadow to a section, list row or flat card, and never a coloured or glowing one.
- **Don't** use pill radius on buttons or action chips; both are 4 px.
- **Don't** write a raw colour, size, radius or shadow in a component; add a missing value once to
  `aid-pending.css` as an `--aid-*` variable.
