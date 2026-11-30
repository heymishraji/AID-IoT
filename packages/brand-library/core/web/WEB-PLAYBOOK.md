# Web page playbook (shared core, v1.0, 2026-11-30)

The shared way every brand in this library builds web pages. It is brand-neutral on purpose: each brand's skill
(`brands/<brand>/skills/<brand>-brand/SKILL.md`) supplies its own values for the **brand slots** marked ⟨like this⟩
and lists its overrides. Where a brand skill and this file disagree, the brand skill wins for that brand.
Origin: the first full website page built and reviewed on this system (finish gate passed 2026-11-30).

## 1. Order of work (do not skip)
1. **Plan:** the page's one job, its visitor, its one primary action ⟨primary CTA⟩. Pick blocks from §3 before
   inventing new ones.
2. **Content:** real, cleared facts only. Open questions and stand-ins go to `docs/plans/<page>-content-notes.md` in
   the workspace, never onto the page. A visitor never reads "to be confirmed", "sample", "placeholder" or an image
   credit meant for the team.
3. **Imagery:** follow the brand's imagery rule ⟨imagery source⟩. Products are real photographs or CAD renders, never
   AI-generated. Every photograph gets the photo finish (§4).
4. **Build** with the shared components (`@aid/ui-react`) and the web layer (`@aid/ui-react/web` + `web.css`):
   pattern, shader presets, partner logos, photo finish. Colours only through tokens; no raw values.
5. **Check every width** 360 to 1920 px: no sideways scroll; 16 px text on phones; 44 px targets; reduced motion.
6. **Finish gate:** the brand's audits at zero fails, then three reviews (deslop, impeccable, Apple design) on real
   screenshots at 390 and 1440 px; fix, recapture, re-run what failed.
7. **Document:** new rules go to the brand's LEARNINGS.md; the design system's block captures are refreshed.

## 2. Page frame (every page)
Header with mega menus · the page's sections · the lead block ⟨lead block⟩ · footer. One primary action per view.

## 3. Blocks
| Block | Job | Note |
|---|---|---|
| Hero (photo card + trust row + ⟨proof strip⟩) | Say what we are, with one image, two actions, proof | Industry convention: category headline, no live data |
| Problem list | The jobs or problems we take on | |
| Solution explorer (tabs on a stage) | Compare options without leaving the page | Stage shader: ⟨stage preset⟩ |
| Products grid | Each product with its role ⟨and spec, if the brand discloses⟩ | Renders contained in their box |
| Isometric stack (scroll build) | The layers one team designs | Desktop only; still on phones |
| Splits (text + honest diagram) | Three reasons, each shown | |
| Use-case grid | Where it already works | Pattern flow once per page at most |
| Capability grid | What a platform does | At most one per page |
| The dark band | Pick your industry or area | The one dark moment: ⟨dark-band preset⟩ |
| Story | One real outcome | Only what may be published |
| Resources | Learn before you decide | |
| CTA band (two doors) | The two ways in | ⟨CTA preset⟩ |
| FAQ | The questions that stop an enquiry | |

## 4. Visual layer
- **White page.** Body and section backgrounds are the default surface; grey only for cards and stages.
- **One action colour** ⟨action colour⟩, used for the one primary action per view.
- **Concentric radii:** inner radius = outer radius minus the padding between (media 12, card 8, control 4).
- **Space:** section padding 5 to 10 rem; each section clearly defined, consistent in rhythm, distinct in content.
- **Photo finish:** every photograph in `.aid-photo` (gentle grade, static grain, edge shade) ⟨or `.aid-photo--muted`⟩.
  Text on a photo gets its own scrim; text sits above the grain.
- **Shaders:** presets only, from `presetsFor(⟨brand⟩)`: `cta`, `darkBand`, `stage`, `tile`. Calm but never dull
  (speed 0.06 to 0.12), one hue family per surface, never two hues blended directly. Text contrast is set by the
  surface: dark text on light presets; white text plus a scrim on dark ones, measured at the shader's brightest point.
- **Pattern:** the node lattice from the mark, tinted (`brand`, `ink` or a family colour), faded, at most one per
  viewport.
- **Partner logos:** ⟨partner logo rule⟩. When shown: one tint, equal optical weight, clean one-colour vectors, a slow
  reel that pauses on hover and focus.

## 5. Motion
Reveal once per element as it enters; one authored scroll sequence per page at most ⟨signature sequence⟩; shaders at
speed 0.06 to 0.12. Reduced motion: everything visible at rest, loops paused, shaders as a still frame.

## 6. Accessibility details (from the first finish gate)
- Every focusable element shows a solid 2 px outline in the link colour; white on dark surfaces.
- Contact links and controls are 44 px targets; labels at least 12 px; phone body text 16 px.
- A row of cards shares rows (CSS subgrid) so titles, text and links line up.
- Numeric ranges are written "12 to 24 V".

## 7. Done means
Audits at zero fails · three reviews recorded · no internal notes on the page · content-notes file updated ·
design-system captures refreshed · learnings updated · committed and pushed.
