# Home page: finish gate report (2026-11-30)

Skill: aid-iot-brand v0.4, §21.4 finish gate and §21.3 report format. Reviewers ran as separate passes (Opus) on real
screenshots at 390 and 1440 px and on the live build; the lead session verified each finding before fixing it.

## Automated audits (§22)
| Audit | Before | After |
|---|---|---|
| `audit.mjs page` | 3 fail (phone text under 16 px), 2 warn (HTML 306 KB, page 613 KB) | 0 fail, 0 warn |
| `audit.mjs code` | 43 fail (raw colours, bento name) | 0 fail (bento kept with a visible ignore citing L-2026-11-30-5) |
| `audit.mjs copy` | 3 fail (dashes in numeric ranges) | 0 fail (ranges written "12 to 24 V") |
Tool fix: the page audit could not read `color(srgb …)` (how browsers report `color-mix()`), which raised a false
1.13:1 contrast failure; the parser now converts it.

## Finish gate verdicts
| Pass | Verdict before | Main findings | After |
|---|---|---|---|
| 1 Deslop | Fail; no signature move | Product render covering its text; khaki shader strip; explorer dead space; busy waves behind text; grey canvas against the white-page decision; black band reading grey-brown | Fixed (see below); structural notes deferred |
| 2 impeccable | Fix then ship | Same product overflow; CTA links at different heights; off-white page; ragged story figures; explorer reading order; bento icons, radii | Fixed |
| 3 Apple design | 2 high | Industries lead text 3.0:1 over metal highlights; focus ring 1.4:1; dark-surface focus 2.8:1; 17 px contact links; hidden "Coming next" on phones | Fixed |

## What changed
- White page: body and sections white; grey only for cards and stages.
- Products: the render is contained (`grid-template-rows: minmax(0,1fr)`, `overflow: hidden`, `object-fit: contain`).
- Problem card: Signal Orange 3 px top rule replaces the shader strip; one edge treatment; card radius 8.
- Explorer: two columns in reading order (copy, notes, "Not on this list?" card; render on the right); "Note" eyebrows removed.
- Industries: deepest ink base, metal at .42, white lead text, deeper scrim (4.5:1 or better at every point).
- CTA: door cards on a shared subgrid (links measured level), card radius.
- Story: figures on one line, unit set smaller.
- Bento: correct platform icons; calm mesh instead of waves behind text; tighter tiles; no dead space on phones.
- Focus: a solid 2 px outline in the link colour on every component (`[data-slot]:focus-visible`, `--ring` = link
  colour, about 6:1); white outline on dark surfaces; form fields included.
- Targets and text: phone and email links 44 px; small labels at least 12 px; phone text 16 px.
- Hero on phones: photo kept visible above the copy; "Coming next" kept.
- Presets retired from `@aid/ui-react/web`: `brandStrip` (blended three hues) and `tileWaves` (busy behind text).

## Deferred, with reasons
- Use-case grid icon tiles, splits' dotted cards and signal lines, resource thumbnails: the reviewers read them as
  generic. They are owner-approved structure ("the whole structure has come out really well"); resource thumbnails get
  real document crops when the documents exist. Raise with the owner at review.
- Links to pages that do not exist yet (Log in, About, Careers, Privacy, product and industry pages): they become real
  routes as those pages are built; the industry cards now use → (a page on this site), not ↗.
- Capability grid (bento): kept, pending the owner's decision on L-2026-11-30-5.
