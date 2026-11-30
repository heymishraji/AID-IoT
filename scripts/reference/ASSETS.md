# Assets

| Folder | Contents | Source of truth |
|---|---|---|
| `logos/aid-iot`, `logos/aid-defence` | Generated marks and lockups (round ends / cut ends), mono and reverse versions; the original AID IoT mark kept for reference | `code/scripts/aid-mark.py` (never redraw or recolour) |
| `imagery/generated/figma` | Figma AI images: hero lab, utilities, smart cities (scenes only; never products) | Figma file Tk7xJsXiet6wzeP14ZIMdy |
| `imagery/stock` | Licensed stock photographs with `CREDITS.md` | |
| `website-images` | The Home page images as AVIF/WebP at 640/1080/1600, plus `products/` CAD studio renders | `code/apps/website/scripts/images.py` |
| `partner-logos` | `svg/` clean one-colour vectors used on the site; `source/` the originals from aid-iot.com | `code/scripts/trace-logo.py` (Precision is a clean rebuild) |
| `fonts` | Archivo and Atkinson Hyperlegible Next (OFL) | brand library core |
| `shaders/presets.json` | Every shader preset for both brands by role (cta, darkBand, stage, tile), with parameters and CSS fallbacks, plus the brand hex colours | `code/packages/ui-react/src/web/shader-presets.ts` |
| `shaders/source` | The web layer source: Shade wrapper, presets, colours, pattern, partner logos | same |
| `patterns` | The node lattice as SVG in each brand's tones (AID IoT: ink, orange, green, blue; AID Defence: ink, brand) | `pattern.tsx` |

## Gradients
- Shader fallbacks (CSS gradients) are in `shaders/presets.json` (`fallback` per preset).
- Photo scrims: hero `linear-gradient(90deg, ink 78% → 55% at 38% → 5% at 70%)`; phone hero vertical 0/20/86%;
  dark band scrim 72/60/55%. See `code/apps/website/app/home.css` (Round 8).
- Token gradient recipes (AID IoT, earlier rounds): `code/packages/brand-library/brands/aid-iot/tokens/`.

## Motion
| Motion | Where | Reduced motion |
|---|---|---|
| Reveal on enter (`data-reveal` → `.is-in`) | `code/apps/website/components/home/Reveal.tsx`, `house.css` | Shown at rest |
| Scroll-built isometric stack | `Stack.tsx` | Still, fully built |
| Beams along diagram wires (`@keyframes beam`) | `Splits.tsx`, `home.css` | Paused |
| Pattern flow (SVG `<animate>`) | `pattern.tsx` | Paused |
| Explorer stage and notes (`xp-in`, `note-in`, `rise-in`) | `home.css` | None |
| Partner reel (`aid-reel-drift`) | `web.css` | Still, wrapping row |
| Shaders (speed 0.06 to 0.12) | `shade.tsx` | One still frame |
| Pixel game (AID IoT lead block only) | `PixelGame.tsx` | Static frames |
| AID Defence signature: "One route, held" | defined in `skills/aid-defence-brand` | Completed route shown |
