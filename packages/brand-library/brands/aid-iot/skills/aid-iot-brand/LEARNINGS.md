<!-- audit:ignore-file -->
# AID IoT brand skill · learnings log

Every owner correction, review finding or better pattern lands here first. Only the owner approves. Once approved,
the rule is merged into `SKILL.md` (the section is rewritten, not patched) and the entry is marked merged.
Process: `SKILL.md` §22.2.

## Entry format
```
### L-YYYY-MM-DD-n · short title
- Status: proposed | approved | rejected | merged in vX.Y
- Source: owner feedback | review of <page> | research <ref>
- What happened: one or two sentences
- Proposed rule: the rule as it should read in SKILL.md
- Do: …  · Don't: …
- Changes: SKILL.md §<n>
```

## Open entries

### L-2026-11-28-1 · Resolve conflicts between research reports
- Status: merged in v0.1
- Source: research 16–21
- What happened: reports disagreed on radius (Mobbin 12/20 px and pill buttons; design-system report 4/8/12),
  eyebrows (allowed vs hard ban), count-up stats (count once vs never), and top navigation order.
- Proposed rule: radius 2/4/8/12, no pill primary buttons; no eyebrows except a live data line above a hero
  headline; stats render final values, no count-up; navigation Solutions (as problems) → Industries → Products.
- Changes: SKILL.md §4.1, §8.4, §9.6, §15.6

### L-2026-11-28-2 · Owner to confirm the radius scale and button shape
- Status: approved 2026-11-29, merged in v0.2
- Source: review of decisions
- What happened: the owner did not answer the corner question (D3); v0.1 chose small, engineered radii.
- Proposed rule: keep §9.6 unless the owner prefers softer media corners or pill buttons.
- Changes: SKILL.md §9.6

### L-2026-11-28-3 · Finer icon stroke on marketing pages
- Status: rejected 2026-11-29 (2 px everywhere, for one consistent system)
- Source: research 19 (icons) vs the shipped `@aid/ui-react` (Tabler at 2 px)
- What happened: research found 2 px round outline is the Feather/Lucide/Tabler signature and proposed 1.5 px for an
  "instrument" feel; product UI already ships 2 px, and the owner wants one consistent icon system.
- Proposed rule: keep 2 px everywhere, or allow 1.5 px only for icons drawn at 24 px and above on marketing pages,
  set once in the `Icon` wrapper.
- Changes: SKILL.md §11

### L-2026-11-28-4 · Align the skill with the 27 November work
- Status: merged in v0.1.1
- Source: merge of the brand work branch (ui-react, design-system site, polished marks, illustration study)
- What happened: v0.1 proposed 1.5 px icons, isometric "field drawings" and its own shadcn bridge; the shipped
  package and the illustration study had already chosen 2 px Tabler, orthographic signal schematics and a themed
  `@aid/ui-react`.
- Proposed rule: follow what is shipped; keep differences as proposals in this log.
- Changes: SKILL.md §5, §10, §11, §12, §15, §16

### L-2026-11-29-1 · Gradients: soft harmonics of all three logo hues, not copper only
- Status: merged in v0.2
- Source: owner feedback on the analysis page ("too broad, too dark, not soothing"; use harmonic colours that echo
  the brand, mixes of two or three, Stripe as reference)
- Proposed rule: five harmonic gradients (dawn, field, horizon, signal, sheen), light 100–200 tints, up to three soft
  fields per page, never adjacent, always resolving into canvas.
- Changes: SKILL.md §7.1, §7.2, §7.4; tokens brand.gradient.*, palette.harmonic.*

### L-2026-11-29-2 · Isometric line drawings for hardware
- Status: merged in v0.2
- Source: owner request (isometric exploded and contracted views, as seen in skills and video work); research 22
- Proposed rule: CAD-generated isometric line art with exact hidden lines (build123d), one copper part, labels as live
  text; signal schematics stay for states and UI.
- Changes: SKILL.md §12

### L-2026-11-29-3 · Imagery: premium and curated, not the round-1 AI images
- Status: merged in v0.2
- Source: owner feedback ("low level of images"); research 23 (22 curated free photos, premium sources)
- Proposed rule: commissioned shoot first, premium libraries next, curated free photos to a strict bar, AI only for sketches.
- Changes: SKILL.md §13.1, §13.2

### L-2026-11-30-1 · The Home page reads pale with no personality: colour, hero, navigation, motion
- Status: open (proposals shown to the owner on the direction board before any build)
- Source: owner feedback on the shipped Home page, 30 Nov 2026: "a pale page with no personality"; the first screen
  is "a bunch of information with no clear agenda"; "Catch the problem at 10:42, not at closing time" is not a website
  header; the top navigation does not look good; gradients are "a slab behind images, randomly"; wants more colour as
  single and multicolour mesh gradients taken from the logo and the brand colours, not copper alone; wants Three.js or
  equivalent advanced techniques; the competitor, dashboard and landing-page research is not visible in the result.
- Cause in this file: §7.3.1 (copper ≤10%), §7.4.2 (100–200 tints only, "if it reads as colourful it is too strong"),
  §7.4.1 ("most sections stay flat paper"), §7.1 (logo hues never outside the mark), T4 ("warm neutrals only"). Together
  they guarantee a pale page; the deslop skill also lists reflex cream/beige backgrounds as an AI tell.
- Proposed rule: see the direction board; to be merged once the owner picks a direction.
- Changes: SKILL.md §2 (brand statement), §4.3 (navigation), §7, §14–§15 (WebGL budget), §21.2 T4

### L-2026-11-30-2 · Finish gate on every result
- Status: merged in v0.3
- Source: owner instruction, 30 Nov 2026: deslop every result, then check with impeccable and the Apple design skill.
- Rule: SKILL.md §21.4.

### L-2026-11-30-3 · Follow the industry's home-page convention; no data in the first screen; a more premium palette
- Status: open (research and palette options shown to the owner before any build)
- Source: owner, 30 Nov 2026, after the round-3 direction board: numbers, live data and readings are not wanted when
  someone lands; visitors want to know what AID has and offers, in one simple, clean, clear visual. "Look at Samsung
  IoT and other brands; nobody showcases like that. Don't reinvent; follow what the industry follows, in our own style,
  better." The background and overall look feel dull, possibly because of the palette: research premium palettes
  (competitors, indirect competitors, landing pages, and brands with multicolour logos and how their sites use them),
  show the options, then decide.
- Cause in this file: §5 home template and §2.5 ("prove by demonstration") pushed sample readings, dashboards and the
  10:42 story into the first screen; §7 chose warm cream + copper + warm greys.
- Proposed rule: to be written after the owner picks a palette and the first-screen pattern (research 27–28).
- Changes: SKILL.md §2.5, §5 (Home template), §7, §15 (signature moment placement)

### L-2026-11-30-4 · Concentric radii and optical balance
- Status: open (applied on the round-4 Home page; merge into §9 with the page's house style)
- Source: owner, 30 Nov 2026: rounded buttons inside rounded cards must form concentric curves, adjusted so they look
  optically balanced; white and negative space balanced everywhere; follow graphic design principles.
- Proposed rule: inner radius = outer radius − gap (min 2 px); if the gap exceeds the outer radius, use the system
  radius. Optical corrections beat arithmetic (round shapes overshoot, visual centre sits above the geometric
  centre, icons in buttons align to optical centre). Check nested shapes, padding symmetry and spacing rhythm by eye
  at 390 and 1440 before hand-off.
- Changes: SKILL.md §9 (shape), §21.1 (review step)

### L-2026-11-30-5 · A capability grid (bento) is allowed once, where the owner chose it
- Status: open (owner decision needed; the code audit flags H13 on Bento.tsx until then)
- Source: owner's Mobbin references, 30 Nov 2026 (Mintlify "One platform for your entire knowledge stack" grid), used for
  the Cortex section. §19/H13 ban "bento" because the owner rejected bento as a whole-page look on 27 Nov.
- Proposed rule: bento as the page structure stays banned; one capability grid of 4 to 6 tiles per page is allowed
  when each tile carries a real illustration and a plain label. The audit's H13 check is narrowed to match.
- Changes: SKILL.md §19, H13; scripts/audit.mjs (code mode)

### L-2026-11-30-6 · Brand pattern, whitespace, one interactive moment
- Status: open (applied on the round-4 Home page)
- Source: owner, 30 Nov 2026: one pattern used consistently and tinted per section, not everywhere; generous white
  space so dense information breathes; each section well defined; a tiny pixel game in brand colours at the lead form.
- Proposed rule: the AID node lattice (triangular grid from the mark's geometry) is the only pattern; at most one
  patterned surface per viewport, always faded by a mask; section padding 5–10 rem; the lead block may carry one
  playful element (the "Connect the three" pixel game) that never blocks the form.
- Changes: SKILL.md §7 (pattern), §9 (rhythm), §15 (interaction)

## L-2026-11-30-7 Calm shaders on a light site
Owner: shaders must be "very calm and simple and interesting to see" and must not affect contrast anywhere.
Rule: speed 0.06 to 0.12; low distortion and swirl; behind text, every shader colour stays within about 15% of the
surface it sits on (light sections: brand colours mixed 78 to 88% towards white; dark band: ink tones with one faint
orange glow). No busy dithering or high-contrast waves behind text. Reduced motion renders a still frame.
Do: CTA mesh in pale logo tints. Don't: the earlier warp dithering on the industries band (too busy).
Update (owner, same day): "calm" must not mean dull. Pale multi-hue meshes read as dull, and orange blended into green
goes khaki. Use one hue family per surface: the light CTA is a Signal Orange mesh (signal 50 to 500, no other hue) with
ink text and an ink primary button; the dark industries band is black liquid metal (LiquidMetal, ink base, faint warm
tint, dimmed to .55 under a dark scrim). Never blend orange with green or blue directly.

## L-2026-11-30-8 No flat photos
Owner: photos should carry a minute texture so they feel premium, and any text on a photo must stay clearly legible.
Rule: every photograph sits in `.h-photo`, which adds a gentle grade (saturate .9, contrast 1.04), static fine film grain
(SVG noise, soft-light) and a soft edge shade. Text on a photo always gets its own gradient scrim, and text and controls
sit above the grain. No animated grain (not calm).

## L-2026-11-30-9 Internal notes never appear on a page
Owner: "information which is for us to consume and understand" (image credits, "to be confirmed", "sample",
"placeholder", "client logo goes here", "replaces this once cleared") belongs in the documents, never on the page.
Rule: pages carry only what a visitor should read. Stand-ins and open questions go in `docs/plans/<page>-content-notes.md`.
Where a real fact is missing, use the best published fact we already have (for example the case study on the current
site) or leave the element out; never a visible placeholder.

## L-2026-11-30-10 Partner logos: one tint, one optical weight, clean vectors
Owner: all partner logos in similar optical proportions, consistent, with flawless SVGs that never break visually; many
logos go in a horizontal reel.
Rule: each logo is a one-colour SVG (fill currentColor) shown through a CSS mask in one ink tint. Sizes are set by equal
area plus a small optical factor (heavy or dense marks down, fine type up). Use the primary mark (drop tiny tag lines).
Trace with `scripts/trace-logo.py` (smoothing, despeckle, crop); when the source is too poor to trace cleanly, rebuild the
mark from font outlines and simple curves and flag it for confirmation. The reel drifts slowly, pauses on hover and
focus, fades at the edges, and becomes a still wrapping row under reduced motion. Never show a sibling brand's logo
(the Ministry of Defence logo belongs to the sibling brand).

## L-2026-11-30-11 Finish pass findings that become rules
Source: the Home page finish gate (deslop, impeccable, Apple design; docs/reviews/home-finish-gate-2026-11-30.md in
the workspace). Status: applied on the Home page; proposed for merge into §16 and §18.
- Focus is always visible: a solid 2 px outline in the link colour on every component, white on dark surfaces.
  shadcn's 50% ring alone measured 1.4:1, which fails WCAG 1.4.11.
- Text over a moving shader is measured at the shader's brightest point, not its average; add a scrim until 4.5:1 holds.
- "White page" means body and section backgrounds are white; grey is only for cards and stages.
- Product renders sit in a contained media box (grid row minmax(0, 1fr), overflow hidden, object-fit contain).
- Cards in a row share rows (subgrid), so titles, text and links line up whatever the copy length.
- Numeric ranges are written "12 to 24 V" (plain language, and no dash ambiguity).
- No multi-hue shader strips and no waves behind text; presets brandStrip and tileWaves are retired.
