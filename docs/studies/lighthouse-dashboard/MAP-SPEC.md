# Lighthouse map · Ola Maps and Google Maps (spec draft for the session)

_2026-11-27. Users choose the base map: **Ola Maps** or **Google Maps**. This spec says what we draw on top, how it
looks on both, and what we customise on each provider. Evidence and sources: `docs/research/15-map-providers.md`._

## 1. The principle: one map design, two renderers
The base map belongs to the provider (their roads, their labels, their attribution). **Everything Lighthouse adds is
ours and identical on both**: routes, stops, vehicles, areas, alerts. The app describes the map once as data
(journeys, stops, vehicles, zones, alerts); a thin renderer draws it on Ola (MapLibre layers) or Google (deck.gl and a
few Advanced Markers). Style values live in the brand library, so a change happens once.

Why: users switch providers without relearning the map; colour and meaning stay consistent with the rest of the UI.

## 2. What we customise on the base map (both providers)
| Element | Setting | Why (UX) |
|---|---|---|
| Points of interest (hospitals, shops, fuel, ATMs, metro, bus) | **Hidden** | The current app shows them; they compete with vehicles and mean nothing to a duty officer |
| Business and transit labels | Hidden | Same |
| Roads | Two or three graphite greys; only highways labelled | Roads give context, routes carry the meaning |
| Water | Pale cool grey-blue | Orientation without colour noise |
| Land use, parks, buildings, 3D | Near white, no extrusions | Calm ground for our overlays |
| Place labels | Kept, reduced emphasis, drawn above our routes | Towns orient the reader; routes must not hide them |
| Controls | Zoom only on the map; our own controls (layers, fit to journey, provider) in the card header | One control style (shadcn), 44 px touch targets |
| Attribution | Always visible | Licence requirement on both |

How, per provider:
- **Ola Maps** (SDK v2 is MapLibre 5.12 underneath): start from `default-ultra-light-standard` or `positron`, then
  hide and recolour layers in code by `source-layer` (poi, transit…). Full control, versioned in our repo.
- **Google Maps**: a cloud style attached to a **Map ID** (required for Advanced Markers). Keep the style JSON in our
  repo and import it into the console. ~100 feature types can be hidden or recoloured.

## 3. What we draw (identical on both)
| Element | Look | Why (UX) |
|---|---|---|
| Planned route | 3 px graphite, dashed | "Still to go" reads as a promise, not a fact |
| Travelled route | 4 px solid: glacier when the journey is selected, dark graphite otherwise | What happened is solid; selection is the only accent |
| Other journeys when one is selected | Dimmed to 40% | Focus without hiding context |
| Planned and completed journeys | Faint dashed line, no marker | Context, not action |
| Journey marker (zoomed out) | White pill: truck glyph, "From → To", state dot | One marker per journey at regional zoom; no pile of 13 pins |
| Vehicle marker (zoomed in) | Graphite chevron pointing along the heading, ring in the state colour; "no signal" hollow with a dashed ring and last-known time | Heading and state at a glance; never colour alone |
| Checkpoints and halts | Small white dots (circle = checkpoint, rounded square = halt) | Same symbols as the milestone track in the table |
| Restricted area | Low-opacity red hatch, dashed red outline | Rule-bearing zone, readable without colour |
| Geofence | Thin graphite outline, no fill | Context only |
| Alert on the map | Pulsing ring on the vehicle (static double ring with reduced motion) | Where the problem is |
| Labels | Lead vehicle and problem vehicles only, collision by priority (late and alerting first) | Readable at any zoom |
| Clusters (many vehicles) | Count with the worst state ("3 · 1 late") | A cluster never hides a problem |

State colours appear only on vehicles, journey dots and the alert segment, never on whole routes.

## 4. What differs underneath (developers)
| Need | Ola (MapLibre) | Google |
|---|---|---|
| Route geometry | Computed once on the server (Ola Directions or Google Routes), cached, shared by both | Same geometry; never ask each provider at view time (two "planned" routes would differ) |
| Routes | `line` layers, `line-dasharray`, `line-gradient` for travelled | `Polyline` (dashes via repeated symbols) or deck.gl `PathLayer` |
| Vehicles (100–500) | One GeoJSON `symbol` layer, `icon-rotate` by heading, native clustering | deck.gl `IconLayer` via `GoogleMapsOverlay`; Advanced Markers only for ~20 selected or alerting vehicles |
| Popups | Our shadcn card, positioned with `map.project` | Our shadcn card via `OverlayView` projection |
| Updates | `setData` at 1–2 Hz | deck.gl layer props at 1–2 Hz |

## 5. Risks to settle
1. **India boundaries**: Google with `region=IN` (test J&K, Ladakh, Arunachal); ask Ola in writing about Survey of
   India compliance.
2. **Offline**: neither provider works air-gapped; the offline option is MapLibre with self-hosted tiles (the concept
   map already is this engine).
3. **Keys and what the map reveals**: keys restricted by domain; tile requests show the area being viewed (defence
   review).
4. **Cost**: Ola from 1 Sept 2026: 100,000 free calls per API per month, then ₹0.141 per map load. Google India:
   70,000 free map loads, then about US$2.10 per 1,000.

## 6. In this concept
The concept map is MapLibre with a bundled Natural Earth basemap, which is the same engine Ola uses, so its overlay
layers carry over almost unchanged. The provider switch in the map card shows the intent; live Ola and Google tiles need
API keys and are the next build step.

## Next steps
1. Prototype the Ola renderer with our overlays (cheapest, and the same code serves an offline map). Why: proves the
   design on the provider most users in India will pick.
2. Build the Google renderer on the same map data. Why: proves the "one design, two renderers" approach before more
   screens depend on it.
3. Settle the boundary, offline and cost questions with the customer and both providers. Why: they decide whether
   either provider is acceptable for AID Defence deployments.
