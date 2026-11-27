# Research 15 — Base maps for Lighthouse: Ola Maps and Google Maps

Date: 2026-11-27. Scope: web SDKs for React, base-map styling, routes, markers, overlays, and a shared overlay abstraction for a calm operations map. Sources are listed at the end; "verified" means checked in official docs or the shipped package this session.

## Summary

- **Ola Maps Web SDK is MapLibre GL JS under a wrapper.** The current `olamaps-web-sdk@1.4.0` (Jan 2026, the "v2" SDK) bundles **MapLibre GL JS 5.12.0**, and its type definitions re-export MapLibre's `Map`, `Marker`, `Popup` and controls (verified in `dist/index.d.ts` and the bundled chunk). In practice everything is the MapLibre style spec: sources, layers, expressions, `feature-state`, clustering, `line-gradient`. Web SDK v1 support ended on 31 March 2026, so use v2 (`>=1.2.0`).
- **Google is a different model.** It has a vector base map styled in Cloud Console through a **Map ID**, plus overlay *objects* (`Polyline`, `Polygon`, `AdvancedMarkerElement`, `InfoWindow`). Neither has a style-spec layer stack. For hundreds of animated vehicles, the right Google path is a WebGL overlay (deck.gl `GoogleMapsOverlay`) for the heavy layers. Advanced Markers are better kept for a few interactive items.
- **Recommendation:** build one provider-neutral overlay model (GeoJSON + a small Lighthouse style vocabulary) and two thin renderers. On Ola, render with native MapLibre layers. On Google, render with deck.gl layers, adding Advanced Markers only for the selected or alerted vehicles. Both renderers paint the same base-map "calm" style: POIs and transit hidden, roads muted.

## 1. SDKs, React, keys, pricing, India notes

### Google Maps JavaScript API
- **React:** `@vis.gl/react-google-maps` (latest 1.10.2). It provides `<APIProvider>`, `<Map mapId>`, `<AdvancedMarker>`, `<Pin>`, `<InfoWindow>`, plus `useMap()` and `useMapsLibrary()` for imperative APIs (polylines, routes, deck.gl).
- **Deprecations that matter (verified on the deprecations page):**
  - `google.maps.Marker` was deprecated in Feb 2024; use `AdvancedMarkerElement`.
  - The Heatmap Layer was deprecated in May 2025 and is unavailable from May 2026; Google points to deck.gl `HeatmapLayer`.
  - The Drawing Library was deprecated in Aug 2025 and is unavailable from May 2026; Google points to Terra Draw.
  - Legacy cloud styling was migrated automatically on 25 March 2025.
- **Routes:** the Routes library `Route.computeRoutes()` replaces `DirectionsService`. There is no `DirectionsRenderer`; you call `createPolylines()` and `createWaypointAdvancedMarkers()` yourself. Alternatives are not returned when the request includes intermediate waypoints.
- **Pricing (India price list):** Dynamic Maps (Essentials) has a free cap of 70,000 loads a month, then about US$2.10 per 1,000 up to 5M and about US$0.53 above. Compute Routes Essentials has the same 70,000 free cap, then US$1.50 and US$0.38 per 1,000. Using a Map ID bills as a Dynamic Maps load.
- **Keys:** browser keys must be restricted by HTTP referrer and by API (Maps JavaScript, Routes only). A key in a browser bundle is public by design. The restrictions are the protection, so keep separate keys per environment.
- **India:** set `region="IN"` in the loader. Google's localisation guide says the developer must apply the correct region "to ensure compliance with local laws". With IN, Google serves India's legally required boundary depiction to users in India. Test this explicitly on J&K, Ladakh and Arunachal views.

### Ola Maps Web SDK
- **Install and initialise:** `npm i olamaps-web-sdk` (1.4.0), then `new OlaMaps({ apiKey })` and `await olaMaps.init({ style, container, center, zoom })`. The call returns a MapLibre `Map`.
- **React:** there is no official wrapper. Write a small `useOlaMap()` hook that creates the map in `useEffect` and calls `map.remove()` on cleanup. Drive sources with `setData`, not React re-renders. `react-map-gl/maplibre` is unlikely to fit cleanly, because Ola injects its own MapLibre build and request transformation for the key; treat it as unproven.
- **Docs:** official v2 pages exist for markers, popups, controls, shapes, clustering, heatmaps, ground overlays and custom overlays. They are thin; read the MapLibre docs for depth.
- **Auth:** an API key (sent as a query parameter) or OAuth 2.0 client credentials, with domain whitelisting in the developer portal. The key is visible in the browser, so whitelisting is the control. Do not ship OAuth client secrets to the browser.
- **Pricing (official, from 1 Sept 2026):**
  - 100,000 free events a month per API.
  - Dynamic Maps then cost ₹0.141 per load up to 5M, and ₹0.036 above.
  - Directions cost ₹0.199 per request (Directions Basic ₹0.099).
  - Billing moved to prepaid credits in Sept 2026. The old "5M free" headline from 2024 no longer applies.
- **India:** Ola is Indian and its data is OSM-based plus its own sources. I found **no published statement that Ola's boundaries are Survey of India–verified**. Ask Ola in writing before relying on it for a defence customer.

### Offline or air-gapped
Neither provider supports offline or air-gapped web use. Both need live tile and style requests and key checks. If an air-gapped deployment is ever required, the escape hatch is MapLibre with self-hosted vector tiles (e.g. PMTiles from an SoI-compliant source). Our Ola renderer is already MapLibre, so the overlay layer would carry over unchanged. Treat that as a third "provider", not a mode of Ola, because Ola's terms are unlikely to permit tile caching (not verified).

## 2. Base-map styling

### Google (cloud-based maps styling)
- Styles are made in Cloud Console and attached to a **Map ID**. Changes go live without a code deploy.
- About 100 features can be styled, in categories including POI (Entertainment, Recreation, Services and children such as ATMs and fuel), roads, buildings, water, transit and labels. Each can be hidden or recoloured, separately for geometry and labels.
- **Light and dark variants live in one style**, switchable via `colorScheme` without reloading tiles.
- JSON for cloud styling became GA in May 2026. Keep the style JSON in our repo, as the source of truth, and import it into the console.
- The old inline `styles: [...]` array conflicts with Map IDs. Advanced Markers require a Map ID, so do not use inline styles.
- **Hospitals, metro and shops can be hidden:** turn off POI (all children), transit stations and lines, and business labels.
- Data-driven styling (boundaries and datasets) can shade admin areas or uploaded polygons. It is useful later for static restricted areas. For live geofences, plain `Polygon`s or deck.gl are simpler.

### Ola (MapLibre style spec)
- **Style IDs shipped in the SDK types (verified):**
  - `default-light-lite`, `-standard`, `-full`
  - `default-ultra-light-standard`, `positron`, `silver-osm`
  - `eclipse-light-*`, `bolt-light`, `vintage-light`, `osm-bright`
  - dark variants of each
  - language variants (`-hi`, `-mr`, `-ta`, …)

  The URL pattern is `https://api.olamaps.io/tiles/vector/v1/styles/<id>/style.json`.
- **Candidates for a calm base:** `default-ultra-light-standard`, `positron` or `default-light-lite`. These are a starting point, not the finished style.
- Because the map is MapLibre, you have full control at runtime:
  - `map.setLayoutProperty(id, 'visibility', 'none')` for any POI, transit or landuse layer.
  - `setPaintProperty` to desaturate roads, water and landcover to graphite tints.
  - Or fetch the style JSON, filter or recolour its `layers[]` in code, and pass the object to `init`. This option is more robust and versionable.
- Layer IDs are Ola's own. Inspect `map.getStyle().layers` once and keep an allow/deny list keyed on `source-layer` (e.g. `poi`, `transit`). Do not key on layer IDs, which may change.
- Ola also has a web style editor with light and dark presets (docs page currently 404s). Prefer code over the editor so the style is versioned.

## 3. Routes and polylines

| Need | Google | Ola / MapLibre |
|---|---|---|
| Road-following geometry | `Route.computeRoutes({fields:['path']})` with waypoints = checkpoints | Ola Directions API (₹0.199/req), decode polyline → GeoJSON LineString |
| Style | `Polyline` `strokeColor`, `strokeWeight`, `strokeOpacity`, `zIndex`, `geodesic` | `line` layer: `line-color`, `line-width`, `line-opacity`, `line-cap/join` |
| Dashed (planned) | `strokeOpacity:0` + `icons:[{icon:{path:'M 0,-1 0,1', strokeOpacity:1}, repeat:'12px'}]` | `line-dasharray: [2,2]` |
| Direction arrows | `icons` with `SymbolPath.FORWARD_OPEN_ARROW`, `repeat:'120px'` | `symbol` layer, `symbol-placement:'line'`, `icon-image` arrow via `addImage`, `symbol-spacing` |
| Travelled vs remaining | two polylines split at the vehicle's progress point | two layers from one source with `lineMetrics:true` + `line-gradient` using `['line-progress']`, or two features filtered by `part` |
| Per-journey colour | per-object property | data-driven `['get','colour']` or `match` on state |
| Z-order | `zIndex` among polylines; markers always above shapes | layer order (`addLayer(layer, beforeId)`); insert routes *below* the base style's place labels so towns stay readable |

**Design implication:**
- Store route geometry once per journey, computed server-side and cached, so neither provider is billed for routing on each view.
- Store it as a GeoJSON LineString with checkpoint indices.
- Both renderers consume that same geometry. Do not use each provider's directions at render time; two providers would draw two slightly different "planned" routes for the same journey.

## 4. Markers and vehicle pointers

### Google
- **`AdvancedMarkerElement`:**
  - Options: `position`, `content` (any HTML/SVG), `title` (accessible name), `zIndex`, `gmpClickable`, `gmpDraggable`, `anchorLeft` / `anchorTop`, `collisionBehavior`.
  - `collisionBehavior` values: `REQUIRED`, `REQUIRED_AND_HIDES_OPTIONAL`, `OPTIONAL_AND_HIDES_LOWER_PRIORITY`.
  - Click and keyboard both fire `gmp-click`.
  - Requires a Map ID.
- **`PinElement`:** `background`, `borderColor`, `glyphColor`, `glyphText` / `glyphSrc`, `scale`. It is fine for checkpoints and halts, but it is the generic Google pin. Use custom HTML for vehicles, with heading rotation via CSS `transform`.
- **Clustering:** `@googlemaps/markerclusterer` works with Advanced Markers. Each marker is a DOM node, so 300–500 moving ones become janky and cost DOM and layout on every position update. For the fleet layer, use **deck.gl `GoogleMapsOverlay`** with an `IconLayer` (rotation via `getAngle`) and a `TextLayer` instead. Interleaved mode on vector maps lets it sit correctly under labels.

### Ola (MapLibre)
- **`new OlaMaps.Marker({ element, anchor, offset, color, draggable })`:** a DOM marker, also fine for a few items. MapLibre `Marker` also has `setRotation` and `rotationAlignment:'map'`.
- **The fleet should be a GeoJSON source plus a `symbol` layer:**
  - Icons via `map.addImage()`: one SDF arrow tinted by `icon-color` for state, or per-state PNGs.
  - Heading: `icon-rotate: ['get','heading']` and `icon-rotation-alignment:'map'`.
  - Labels: `text-field`, with `text-optional:true` and `symbol-sort-key` (e.g. late > no-signal > moving).
  - Collision is handled by `icon-allow-overlap:false`.
  - Hover and selected state via `feature-state`.
- **Clustering:** add the source with `cluster:true` (Ola's docs show `clusterRadius:50`, `clusterMaxZoom:14`). Use `clusterProperties` to sum counts per state, so a cluster can show "3 late" in red. This is native and needs no plugin.

### Marker design (both)
- A small graphite chevron or arrow that points along the heading.
- State shown by a ring or fill in green, amber or red. "No signal" is a hollow grey with a dashed ring, plus last-known time in the label.
- The journey identity is in the label, not in colour.
- The selected vehicle gets the teal #1F5F6C halo.
- State colour never appears on routes, except the alert segment.

## 5. Other overlays

- **Popups:**
  - Google: `InfoWindow`, or `<InfoWindow>` in vis.gl.
  - Ola: `new OlaMaps.Popup({offset, anchor}).setHTML()` and `marker.setPopup()`.
  - For brand consistency, prefer rendering our own shadcn card in a React portal, anchored by projecting lat/lng to pixels (`map.project` in MapLibre; `OverlayView.getProjection()` in Google). Use native popups only as a fallback.
- **Geofences:**
  - Google: `Polygon` (`fillColor`, `fillOpacity`, `strokeColor`, `strokeWeight`), or deck.gl `PolygonLayer` / `GeoJsonLayer`. Google polygons do not support a hatch pattern; deck.gl can, with a fill-pattern extension.
  - MapLibre: `fill` plus `line` layers, with hatching via `fill-pattern` and an `addImage` stripe.
  - Restricted areas: low-opacity red hatch with a dashed red outline. Ordinary geofences: thin graphite outline, no fill.
- **Density:** Google's own heatmap is gone (May 2026), so use deck.gl `HeatmapLayer`. Ola documents a native MapLibre `heatmap` layer. Density is probably not needed for convoys; clusters are clearer.
- **Controls:**
  - Google: `disableDefaultUI` then opt in to zoom only; hide map type, street view and fullscreen; `ControlPosition` for custom controls (vis.gl `<MapControl>`).
  - MapLibre: `NavigationControl`, `ScaleControl`, `FullscreenControl`, or a custom `IControl`.
  - In both, put our own controls (layers toggle, fit-to-journey, provider switch) in the app chrome with shadcn buttons and 44px targets, not inside the map.
- **Attribution:** keep it visible in both (Google logo and terms; Ola logo and OSM attribution). This is a licence requirement.

## 6. Recommendation

### Abstraction
```ts
// provider-neutral; the app speaks only this
type MapScene = {
  journeys: FeatureCollection<LineString, { journeyId; part: 'planned'|'travelled'; emphasis: 'normal'|'selected'|'dimmed' }>;
  stops:    FeatureCollection<Point,  { journeyId; kind: 'source'|'checkpoint'|'halt'|'destination'; label }>;
  vehicles: FeatureCollection<Point,  { vehicleId; journeyId; heading; state: 'moving'|'halted'|'late'|'no_signal'; label; lastSeen }>;
  zones:    FeatureCollection<Polygon,{ zoneId; kind: 'geofence'|'restricted' }>;
  alerts:   FeatureCollection<Point,  { alertId; severity; vehicleId }>;
};
interface MapRenderer { mount(el, base: BaseStyle): Promise<void>; setScene(s: MapScene): void;
  fitTo(bbox): void; onPick(cb: (hit) => void): void; setTheme('light'|'dark'): void; destroy(): void; }
```
- The **style tokens** live in `@aid/brand-library`: route widths, colours, dash patterns, marker sizes and state colours, with light and dark sets. Each renderer translates them: MapLibre paint expressions for Ola, deck.gl accessors and Polyline options for Google. One source of truth, two outputs.
- **What must differ:**
  - Base-map style: an Ola style JSON transformed in code, versus a Google Map ID style JSON in the console.
  - The rendering technology: MapLibre layers versus deck.gl or Google objects.
  - Clustering: native versus Supercluster in a deck.gl layer or markerclusterer.
  - Popups anchoring and attribution.
  - Label collision: MapLibre does it natively. On Google, deck.gl `TextLayer` has `CollisionFilterExtension`, or hide labels below a zoom level.

### Calm operations map checklist
1. Hide all POIs, transit, business labels, building extrusions and 3D.
2. Roads in two or three graphite greys, with only highways labelled. Water a pale cool grey and landuse almost white.
3. Place labels stay above the routes, but at reduced opacity.
4. Routes are the brightest non-state element.
   - Planned: 3px graphite dashed.
   - Travelled: 4px solid teal (selected) or dark graphite (others).
   - Unselected journeys dim to 40%.
5. Vehicles are heading chevrons with a state ring. Alerts add a pulsing ring, with a reduced-motion variant that has a static double ring.
6. Labels are optional and collide by priority (late and alerting first). At low zoom, show a count per journey instead of per-vehicle labels.
7. Light and dark styles exist for both providers. Text over the map meets WCAG AA contrast against the base.

### Performance (100–500 vehicles)
- **Ola:** a single GeoJSON source, with `setData` throttled to 1–2 Hz. Animate positions only when the frame budget allows. 500 symbols is trivial for MapLibre.
- **Google:** deck.gl `IconLayer` is also trivial at this scale. The same count of Advanced Markers is not: expect DOM cost and jank on updates. Keep Advanced Markers to at most ~20 (selected, alerting).
- **Both:** batch telemetry per tick and avoid React state per vehicle.

### Gaps and risks
- **Cost:**
  - Google's 70k free loads can go quickly with many operators who reload often.
  - Ola is cheaper, but has moved to prepaid credits.
  - Routing on every view is the hidden cost; cache it server-side.
- **Keys:** both are browser-visible. Use referrer or domain restriction, keys per environment, and quota alerts. Proxy the routing APIs through our backend.
- **India boundaries:**
  - Google needs `region=IN`, tested.
  - Ola's SoI compliance is unconfirmed; get it in writing.
  - The defence context makes this a CEO-visible risk.
- **Offline:** neither works air-gapped. Plan a self-hosted MapLibre tile option if defence customers demand it.
- **Ola SDK maturity:**
  - Docs are thin, and examples have typos (e.g. `fillOpacity`).
  - v1 was end-of-lifed with about a year's notice.
  - The npm package declares no dependencies and bundles MapLibre 5.12, so we cannot upgrade MapLibre independently.
  - There is no React wrapper.
  - Mitigation: code only against the MapLibre API surface it re-exports. That surface also carries over to plain MapLibre if Ola falters.
- **Google churn:** Marker, Heatmap, Drawing and Directions were all replaced in about two years. Stick to Advanced Markers, the Routes library and deck.gl.
- **Data leaving the country (not verified):** the vehicle positions themselves never go to either provider, because overlays render client-side. But tile requests reveal the viewport, which can show where convoys are being watched. Flag this for the defence review.

## Next steps
1. **Prototype the Ola renderer first.** It is MapLibre, so the same code covers a future self-hosted option, and it is the cheaper default. The goal is to prove the calm style transformation and the symbol-layer fleet at 500 points.
2. **Write the Google Map ID style JSON and the deck.gl renderer against the same `MapScene`.** This proves the abstraction holds before UI work depends on it.
3. **Ask Ola, in writing, about Survey of India boundary compliance, tile caching terms and data residency, and test Google's `region=IN` boundaries.** The answers decide whether either provider is acceptable for AID Defence customers.

## Sources
- Ola Web SDK v2 setup: https://maps.olakrutrim.com/docs/sdks/web-sdk/latest/setup
- Ola markers / clustering / shapes: https://maps.olakrutrim.com/docs/sdks/web-sdk/latest/markers · …/latest/marker-clustering · …/latest/adding-shapes
- Ola v1 (deprecated, EOL 31 Mar 2026): https://maps.olakrutrim.com/docs/sdks/web-sdk/v1/setup
- Ola package (types, bundled MapLibre 5.12.0): https://cdn.jsdelivr.net/npm/olamaps-web-sdk@1.4.0/dist/ · README https://cdn.jsdelivr.net/npm/olamaps-web-sdk@1.4.0/README.md
- Ola auth: https://maps.olakrutrim.com/docs/auth · pricing: https://maps.olakrutrim.com/pricing · 2026 billing notice: https://maps.olakrutrim.com/pricing/update-2026
- Ola data sources: https://blog.olacabs.com/navigating-india-the-journey-of-ola-map/
- Google cloud-based styling: https://developers.google.com/maps/documentation/javascript/cloud-customization · release notes: https://developers.google.com/maps/documentation/javascript/cloud-customization/docs/release-notes
- Google deprecations: https://developers.google.com/maps/deprecations
- Advanced Markers: https://developers.google.com/maps/documentation/javascript/advanced-markers/overview · reference: https://developers.google.com/maps/documentation/javascript/reference/advanced-markers
- Routes library / migration: https://developers.google.com/maps/documentation/javascript/routes · https://developers.google.com/maps/documentation/javascript/routes/routes-js-migration
- Google India pricing: https://developers.google.com/maps/billing-and-pricing/pricing-india
- Localisation / region: https://developers.google.com/maps/documentation/javascript/localization
- React wrapper: https://www.npmjs.com/package/@vis.gl/react-google-maps (1.10.2)
- MapLibre style spec (line-gradient, symbol, cluster): https://maplibre.org/maplibre-style-spec/
- OSM India boundary guidance: https://wiki.openstreetmap.org/wiki/India/Government_of_India
