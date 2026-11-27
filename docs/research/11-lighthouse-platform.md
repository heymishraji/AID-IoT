# Research 11 — Lighthouse command software: dashboard, ops design systems, maps, icons, React delivery

Date: 2026-11-27. Scope: web research only, no code changes. Confidence labels: **[P]** primary source (vendor or standard docs), **[S]** secondary (blogs, vendor summaries of standards, forums), **[I]** my inference from the evidence.

How much evidence there is varies by area. Public UI documentation for defence C2 products (Lattice, Gotham, TORCH-X) is thin, so most C2 conclusions come from ATAK, Astro UXDS and SitaWare. The rules for live data and alarms come mainly from the process-control standards (ISA-101, EEMUA 191 via ISA-18.2 literature) and IoT platform docs.

---

## 1. How leading platforms design the command view

### Fleet telematics
- **Map-first with a linked entity list.** Samsara's Fleet Overview Map shows live locations with an asset list on the left, sorted by default to put "In Motion" assets first. Clicking a marker opens a preview with name, live location, speed, driver, fuel and camera still [P] (Samsara KB via search; https://kb.samsara.com/hc/en-us/articles/41266933936269). Motive's Fleet View is also a real-time map whose list can be sorted by status, recent update or dispatch priority [P] (https://helpcenter.gomotive.com/hc/en-us/articles/30860908206493-Fleet-View).
- **Staleness is a status.** Motive lists "Stale" (location data outdated) as a vehicle status alongside Idle and Stationary [P] (https://helpcenter.gomotive.com/hc/en-us/articles/6296315176477). Its history view draws a dotted line where data is interpolated or missing [P] (https://helpcenter.gomotive.com/hc/en-us/articles/25171314825245-The-dotted-line-in-vehicle-history). ATAK puts a diagonal line through a team marker when its GPS fix is unavailable [P] (ATAK User Guide, https://toyon.github.io/LearnATAK/atak_resource/v4.5/ATAK_User_Guide.pdf). Samsara's API docs warn that a vehicle can show as "on" while its GPS location is stale, for example when it is in a garage [P] (https://developers.samsara.com/docs/vehicle-locations-1). Lighthouse must show position age separately from device power or connection state.
- **Silent devices are an exception class.** Geotab grades devices by time since last communication ("Last Communication Date") and has a Watchdog report, which treats a healthy device as one that reports at least every 24 hours, with an adjustable threshold [P] (https://support.geotab.com/help/mygeotab/reports/productivity-reports/device-reports, https://www.geotab.com/blog/tips-suggestions-maintaining-healthy-fleet/). Exceptions (rule violations) can be sent instantly or collected in reports [P] (https://support.geotab.com/help/mygeotab/groups-and-rules/exceptions/exceptions). Verizon Connect documents "not reporting" causes: sleep mode, power loss, tampering and weak coverage [P] (https://reveal-help.verizonconnect.com/hc/en-us/articles/360051018974). Public UI docs for Fleetx were not found.

### C2 / defence
- **ATAK/WinTAK** is fully map-centric. It uses offline map packages or WMTS, standard markers placed with Point Dropper, and range-and-bearing tools [P] (ATAK guide above). Every Cursor-on-Target (CoT) event carries an explicit **stale time**. Skydio's TAK integration uses now+2 s for fast tracks and now+60 s for vehicles and controllers [P] (https://support.skydio.com/hc/en-us/articles/51980664332315). **Lesson: every track carries its own expiry, and the UI changes it to stale when the expiry passes.**
- **SitaWare** (Systematic) builds its COP on a map (2D/3D, JCOP) with function-specific pictures (intel, logistics, fires). SitaWare Frontline, the mounted-commander product, offers light and dark mode, and **dark theme also dims the map automatically** [P] (https://systematic.com/defence/products/c2/sitaware-frontline/, https://systematic.com/int/industries/defence/products/sitaware-suite/sitaware-headquarters).
- **Anduril Lattice** has a track/entity model: each event is a state change for an entity in the COP [P] (https://www.elastic.co/docs/reference/integrations/anduril_lattice). It is pitched as a "single pane" that fuses many feeds [S]. Public UI specifics were not found. Palantir Gotham, MetaConstellation and Elbit TORCH-X have no public UI documentation worth citing. Treat any claim about their layouts as hearsay.
- **Esri** Calcite powers ArcGIS apps: web components with light and dark modes, now moving to CSS `light-dark()` and `color-scheme` [P] (https://developers.arcgis.com/calcite-design-system/releases/summaries/2026-02/).

### IoT device platforms
- **ThingsBoard alarm model** [P] (https://thingsboard.io/docs/user-guide/alarms/):
  - Five severities: Critical, Major, Minor, Warning, Indeterminate.
  - Two independent axes, active/cleared and acknowledged/unacknowledged, giving four states.
  - One active alarm per originator+type. Repeats escalate the existing alarm rather than duplicate it.
  - Cleared alarms stay in history for audit.
- **AWS IoT Core** publishes `$aws/events/presence/connected|disconnected/{clientId}` by default. Events can arrive **out of order and duplicated**, so AWS advises a wait state before acting. Disconnect is declared after 1.5× keep-alive [P] (https://docs.aws.amazon.com/iot/latest/developerguide/life-cycle-events.html, https://docs.aws.amazon.com/iot/latest/developerguide/device-connectivity-status.md). **Implication [I]:** "offline" in Lighthouse should be debounced, then derived from presence plus the last telemetry timestamp, never from a single event.

### Synthesis: layout [I]
- **Convoy commander (tablet, in vehicle).** Map-first. Own convoy centred, a compact vehicle strip, and an alert tray that stays in view.
- **Command-post operator.** A split view: an exception queue and convoy list on the left (sorted by worst status, then staleness), the map in the centre, and a detail panel on the right. KPI tiles (live devices, alarms, total devices, ping) belong in a thin status bar, not a hero. They answer "is the system healthy?", and the queue answers "what do I do now?".
- **Administrator.** Dashboard-first tables (devices, configs, LoRa/SatCom) with health columns.

---

## 2. Design systems and standards for mission-critical UIs

| Source | Concrete rules to adopt |
|---|---|
| **Astro UXDS** (US Space Force) | **Six status levels:** critical, serious, caution, normal, standby, off. Colour follows a temperature scale from off (grey) to critical (red). Status is always a **symbol with a shape plus colour**, not colour alone. In light theme, status symbols get a 1 px inner border [P] (https://www.astrouxds.com/patterns/status-system/, https://astrouxds.com/components/status-symbol). Hex values differ between Astro pages, so take them from the current token package, not the docs. **Notifications** are tiered by urgency: log, then banner, then modal. Logs carry timestamps. A banner can replace "close" with **"Acknowledge"**, which records that the message was read [P] (https://www.astrouxds.com/patterns/notifications/). **Classification banner** colours: UNCLASSIFIED #007a33, CONFIDENTIAL #0033a0, SECRET #c8102e, TOP SECRET #ff8c00 (black text), CUI #502b85, TS//SCI #fce83a, banner at top and bottom [P] (https://www.astrouxds.com/components/classification-markings/). These are **US** markings. Indian MoD grading (Restricted / Confidential / Secret / Top Secret) has to be configured from the customer's security manual; do not assume US colours [I]. |
| **UK ICDS** (SIS design system) | Has a classification-banner component with accessibility guidance. It is a useful second reference for banner semantics [P] (https://design.sis.gov.uk/components/classification-banner). |
| **IBM Carbon** | Four themes (white, g10, g90, g100). In dark themes **each added layer is one step lighter**, so elevation comes from luminance, not shadows [P] (https://carbondesignsystem.com/elements/color/overview/). |
| **Palantir Blueprint** | Built for "complex, data-dense web interfaces for desktop". Dark mode is one class on a container that themes all children [P] (Blueprint docs via unpkg). |
| **Esri Calcite** | Uses `light-dark()` and `color-scheme` for mode. Built as web components [P] (link above). |
| **ISA-101 (HMI)** | **Neutral grey backgrounds. Saturated colour reserved for abnormal conditions and alarms.** Normal values shown in greyscale, with low glare [S] (https://control.com/technical-articles/going-gray/, https://blog.isa.org/the-high-performance-hmi). Vendor-quoted grey values (around #D0D0D0 for light schemes) are not normative. |
| **EEMUA 191 / ISA-18.2 benchmarks** | Steady state is **about 1 alarm per 10 min per operator**, with 12 an hour as the most an operator can manage. After an upset, **fewer than 10 alarms in the first 10 min**. A **flood** starts when more than 10 alarms arrive in 10 min and ends when fewer than 5 arrive in 10 min. The priority split often cited is about **80 % low / 15 % medium / 5 % high** (one source only). Emerson bands: 0–1 acceptable, 2–4 manageable, 5–9 demanding, 10+ unacceptable [S] (https://library.e.abb.com/public/72f20c70c7b44d889d463db81df5c38d/SCADA%20Alarm%20Management%20White%20Paper.pdf, https://d1-live.emerson.com/documents/automation/article-alarm-management-by-numbers-deltav-en-38292.pdf, https://www.chemengonline.com/alarm-management-numbers/). Of 37 consoles benchmarked, only 2 came close to the upset target, so floods are the norm unless the system is designed against them [S] (Honeywell ASM paper). |
| **MIL-STD-1472 / NVIS** | The text of 1472H was not retrievable. Older revisions call for at least about 30 % luminance contrast for legibility, and 50 % is recommended [S] (https://apps.dtic.mil/sti/pdfs/ADP005790.pdf). **Red lighting preserves dark adaptation best**. NVG compatibility moved cockpits to blue-green (NVIS Green A/B) under MIL-STD-3009 [S] (https://grayhill.com/blog/understanding-nvis-compatibility-and-mil-std-3009-testing/). **[I]** A screen can't be made NVIS-compliant in software; that needs hardware filters. Lighthouse should offer (a) **Dark**, (b) **Night (red)**, a monochrome red-on-black theme with a user-dimmable brightness ceiling, and (c) optionally an **NVG-friendly** low-luminance green theme, all at least 4.5:1 internally. |

**[I] Night-mode rule from these sources:** in Night (red) mode, status cannot depend on hue, because everything is red. Status must therefore be carried by **shape, fill pattern, position and text**. Astro's shape-plus-colour status symbols are what make this possible.

---

## 3. Map UI for convoys

**Patterns to build [I], drawn from the fleet and TAK evidence:**
- **Planned route as a corridor.** Draw the planned route as a buffered corridor polygon with a tolerance in metres per journey. Deviation is an alarm with distance and time off-route, not just a colour change.
- **Geofences.** Show them as zones with an entry/exit rule and a severity. Restricted zones use a hatch pattern, so they still read in Night mode.
- **Halts.** Planned halts are numbered waypoints showing planned versus actual dwell time. An unplanned halt longer than N minutes raises an alert.
- **ETA and progress.** Give ETA per convoy and per halt, and show progress as a linear "journey bar" (distance done, next halt, ETA, delay) beside the map.
- **Breadcrumbs.** Draw a solid line for received fixes and a **dotted line for gaps or interpolation**, as Motive does. Colour segments by link (LoRa, SatCom, cellular) so link changes are visible.
- **Freshness on every marker.** Each marker carries an age ring or opacity step, for example: under 1× the expected report interval it is solid; up to 3× it shows a hollow ring and the age label; beyond the stale threshold it is greyed with a strike, as in ATAK. The age is always shown in text ("2 m 14 s") in the detail view.
- **Clustering.** Cluster only at command-post zoom levels. **Never cluster** a cluster that contains an alarmed or stale entity without badging it (a worst-status badge on the cluster). The commander's own convoy is never clustered.
- **Replay.** A time scrubber over the journey showing breadcrumbs, alarms and halts, using the same component for live mode (a "LIVE" pill that is lost when scrubbing).

**Stack and licensing:**
- **MapLibre GL JS** is BSD-licensed, a fork of Mapbox GL v1. It needs no token. Mapbox GL v2+ is proprietary and token-bound, so avoid it for air-gapped use [P] (https://maplibre.org).
- **react-map-gl** works with MapLibre as its backend [P].
- **Air-gapped tiles: Protomaps PMTiles.** A single-file archive read by HTTP range requests, which works from an on-prem static server [P] (https://docs.protomaps.com/pmtiles/). Styles are CC0 and OSM-derived tiles are ODbL, which requires attribution [P] (https://github.com/protomaps/styles). **Fonts (glyph PBFs) and sprites must also be self-hosted.** Default OpenMapTiles styles point at MapTiler-hosted fonts [S].
- **India boundaries.** The 2021 DST Geospatial Guidelines require **Survey of India boundaries for any political map of India**. They removed the need for prior approval but kept the boundary standard [P] (https://dst.gov.in/sites/default/files/Final%20Approved%20Guidelines%20on%20Geospatial%20Data.pdf). Raw OSM-derived tiles may not meet this. Overlay or replace the boundary layer with SoI data (Indian OSM community notes: https://wiki.openstreetmap.org/wiki/India/Government_of_India). This is a **compliance gate** for a defence product.
- **Mappls (MapmyIndia)** has an India-compliant base map. Its web SDK is key-based and governed by API terms. Its enterprise IndiGIS offers offline and air-gapped deployment [P] (https://github.com/mappls-api/mappls-web-maps, https://about.mappls.com/indigis). It is licensed, so cost and terms need a sales conversation. Ola Maps was not researched in depth; it is cloud-API based [I].
- **Recommended map stack [I]:** MapLibre plus a self-hosted PMTiles basemap, with an SoI boundary overlay. Keep the tile source configurable so a Mappls or Bhuvan source can be plugged in per customer. Ship our own dark, night-red and light styles from the token source.

**Tactical symbols: milsymbol.**
- MIT licence, no dependencies, one JS file.
- Supports MIL-STD-2525 C/D/E, APP-6 B/D/E and FM 1-02.2. Since v3 it follows 2525E and APP-6E.
- Outputs SVG or Canvas. Benchmark: about 1,000 symbols in under 20 ms [P] (https://github.com/spatialillusions/milsymbol).
- No official React wrapper; react-leaflet-milsymbol exists for Leaflet only [P].
- **Pattern for MapLibre [I/S]:** generate the symbol from SIDC plus options, cached by key (`useMemo`, or better a module-level LRU). Rasterise it to ImageData and `map.addImage(id, …)` once; then reference it with `icon-image` in a symbol layer. Handle `styleimagemissing` to generate on demand, and guard against duplicate IDs [S] (https://maplibre.org/maplibre-gl-js/docs/examples/display-a-remote-svg-symbol/). In DOM UI (lists, panels), render `asSVG()` inside a small `<MilSymbol sidc=…/>` component.
- Recolour symbols for Night mode through milsymbol's colour options rather than CSS filters [I].

---

## 4. Icon libraries

Counts were checked on 2026-11-27 from the published packages via unpkg where marked ✓; others are approximate.

| Set | Count | Licence | React / tree-shaking | Style | Domain coverage (key gaps) |
|---|---|---|---|---|---|
| **Tabler** | **5,509 outline + 1,054 filled** ✓ | MIT | `@tabler/icons-react`, per-icon ESM, tree-shakes | 24 px grid, 2 px stroke, adjustable `stroke` | Best fit. Has: satellite, satellite-off, antenna and antenna-bars-1…5, radar, drone, truck (8), route/map-route (13), gps, fence, battery (23), cell-signal, wifi, broadcast, **sos**, shield (34), **tank**, helicopter, temperature, gas-station, engine, device-sim, server, cloud, router, radio, navigation (30), crosshair, target. Missing: LoRa, geofence, walkie-talkie, convoy, MQTT. |
| **Lucide** | 2,124 ✓ | ISC (Feather parts MIT) | `lucide-react`, tree-shakes | 24 px, 2 px stroke, very consistent | Has satellite, satellite-dish, antenna, radar, drone, truck, route, fence, fuel, engine, card-sim, server, siren. Missing: sos, tank, gps, military. |
| **Phosphor** | about 1,530 bases × 6 weights ✓ | MIT | `@phosphor-icons/react`, tree-shakes | Six weights including duotone | Has gps/gps-fix/gps-slash, cell-signal, gas-pump, engine, drone. Missing: satellite, antenna, radar, server. |
| **Material Symbols** | about 3,900+ | Apache 2.0 | Variable font or SVG packages; tree-shaking only with SVG | FILL/wght/**GRAD**/opsz axes (GRAD helps on dark) | Broad, including satellite_alt, radar, sos, local_shipping. Its Google visual voice is strong and distinctive. |
| **Carbon icons** | about 2,000+ | Apache 2.0 | `@carbon/icons-react` | 32 px grid, IBM style | Good for IoT and enterprise. Tied to Carbon's look. |
| **Remix Icon** | about 3,000 | **Remix Icon License v1.0 from v4.9 (Jan 2026)**, restrictive. Apache only up to v4.8 [P] (https://github.com/Remix-Design/remixicon) | `@remixicon/react` | Line and fill | **Avoid**: Fedora flags the licence as non-free [P] (https://bugzilla.redhat.com/show_bug.cgi?id=2390280). |
| **Iconoir** | about 1,600 | MIT | `iconoir-react` | 1.5 px stroke | Moderate coverage. |
| **Font Awesome Free** | about 2,000 free (Pro paid) | Icons CC BY 4.0 | `@fortawesome/react-fontawesome` | Solid-first, heavier | Attribution needed. Best glyphs are Pro. |
| **Heroicons** | about 320 | MIT | `@heroicons/react` | Clean | Too small for this domain. |

**Recommendation [I]: Tabler Icons as the single primary set, plus milsymbol for anything that is a tactical entity on the map.**
- Tabler has the widest coverage of this domain by a clear margin; its `-off` variants (satellite-off, antenna-off, router-off) map directly to "link lost" states.
- It is MIT-licensed, tree-shakable per icon and bundles with no runtime CDN, so it works air-gapped.
- Its stroke width is adjustable, so one token (`icon.stroke` 1.5 for AID IoT, 2 for AID Defence or night legibility) can vary the feel per brand on a shared engine.
- It has a filled subset for selected and alarm states.

Gaps (LoRa, geofence, PTT handheld, belt pager, SatCom terminal, OBD dongle, MQTT, convoy) should be drawn as a small **AID custom set on Tabler's grid** (24 px, 2 px stroke, round caps and joins) and kept in the brand library. Do not mix in a second icon library. Icons only label UI; units, formations and convoys on the map are always milsymbol SIDCs.

---

## 5. React + TypeScript delivery for a small team

- **Tokens.** Author them in **DTCG format**; the W3C Design Tokens spec reached its first stable version (2025.10) in October 2025, with theming and multi-brand support [P] (https://w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/). Build with **Style Dictionary v4/v5**, which reads DTCG natively; formats can't be mixed in one instance. Generate one build per brand × mode from a function-based config [P] (Style Dictionary multi-brand example, https://unpkg.com/style-dictionary@4.3.2/examples/advanced/multi-brand-multi-platform/README.md). Outputs:
  - CSS custom properties, scoped by `[data-brand][data-mode]`, with modes light, dark and night-red;
  - a typed TS map (`as const`) for canvas consumers (ECharts, MapLibre styles, milsymbol colours), because canvas and WebGL cannot read CSS variables cheaply;
  - a JSON file for the MapLibre style generator.
- **Components.** Build headless with own styles.
  - **React Aria Components** (Adobe, Apache 2.0) has the strongest keyboard, screen-reader and touch behaviour, and its internationalisation and date handling suit schedules. Radix (MIT) is lighter but has fewer complex widgets.
  - MUI, Mantine and Chakra are fast, but their visual defaults show through and fight a distinctive two-brand identity. Theming the same component two ways is easier on unstyled primitives [I].
  - Blueprint is a valid reference for density but is Palantir-flavoured and desktop-only.
- **Charts.**
  - **uPlot** (MIT, about 35–50 KB, canvas) is the fastest for streaming time series: the author's benchmark is 166,650 points, and its CPU and memory use is below ECharts in the maintainer's tests. Use it for speed, fuel and ping sparklines and live telemetry [P/S] (https://github.com/leeoniya/uPlot).
  - **Apache ECharts** (Apache 2.0, canvas, modular `echarts/core` imports, theme objects) suits richer, lower-rate charts such as journey progress, distributions and gauges.
  - Recharts (SVG) degrades with large live series, and visx is too low-level for a small team [I].
  - Independent live benchmarks are mixed; one Node-RED test found the two equal on CPU [S] (https://discourse.nodered.org/t/fast-live-time-line-charts-comparison/61342). Benchmark on the target rugged tablet.
- **Maps.** MapLibre GL JS plus react-map-gl (maplibre endpoint). Keep map layers in a data-driven style JSON generated from tokens.
- **Data grids.** **TanStack Table** (MIT, headless) with TanStack Virtual for device and alert lists, styled by us. AG Grid Community (MIT) is an option if pivoting or Excel-style editing is needed. AG Grid Enterprise is commercial, but its licence key works offline [I].
- **Docs.** **Storybook** with a brand × mode toolbar, interaction tests, and the a11y addon. Publish it as a static build, which can be hosted air-gapped. Each component story includes the stale, alarmed, acknowledged and offline states.
- **Air-gapped constraints:**
  - No runtime CDN: self-host fonts (woff2), map glyphs, sprites and tiles.
  - No Google Fonts calls.
  - No telemetry SDKs.
  - Pin and vendor dependencies (`npm ci` from an internal registry mirror).
  - A CSP that blocks external origins, used as a test.
- **Performance [I]:**
  - Push telemetry to the UI over WebSocket/SSE from the Java back end, not poll from MongoDB.
  - Batch updates to animation frames.
  - Keep entity state in a normalised store (Zustand or TanStack Query cache).
  - Use MapLibre GeoJSON sources with `setData` at 1–2 Hz, not a React re-render per point.

---

## Principles for Lighthouse

1. **Exceptions first.** The landing view answers "what needs me now?". Alarms, deviations and silent devices are at the top. Healthy entities are quiet and grey (ISA-101).
2. **Colour means abnormal.** Normal state is neutral. Saturated colour is spent only on the six status levels, never on decoration or brand accents inside the operational view.
3. **Status is never colour alone.** Every status has a shape, an icon or label and a text equivalent (Astro), so it survives Night (red) mode, colour-blindness and glare.
4. **Every datum has an age.** Each position or reading carries a timestamp and an expected interval; the UI derives fresh, ageing or stale itself (CoT stale-time model). It never shows old data as current.
5. **Connection, position and power are separate facts.** "Online", "GPS fix" and "battery or power" are shown independently (Samsara garage caveat, ATAK no-fix marker).
6. **Debounce the network.** Presence events can be duplicated or out of order (AWS). Declare offline only after a grace window, and say "last seen 4 m ago", not "offline", until then.
7. **Design against floods.** Target 1 or fewer alarms per 10 min per operator in steady state and fewer than 10 in an upset. Group alarms by convoy and type, escalate instead of duplicating (ThingsBoard), and show a flood banner when the rate passes 10 in 10 min.
8. **Acknowledge is not clear.** Alarms have active/cleared and acknowledged/unacknowledged as separate axes. Every acknowledgement is attributed, timestamped and auditable.
9. **The map and the list are one selection.** Selecting in the list, map, alert or timeline highlights the same entity everywhere.
10. **Live and replay are the same view.** One time control; leaving "LIVE" is always visible and one tap away from return.
11. **Three modes, all first-class:** light (office), dark (command post), night-red (in vehicle, dimmable). Dark dims the map too (SitaWare). Elevation by luminance steps (Carbon).
12. **Tactical entities use standard symbology:** milsymbol SIDCs (2525E / APP-6E) for units and convoys. UI icons (Tabler plus the AID custom set) never stand in for tactical symbols.
13. **Classification is part of the frame,** not content. A configurable top and bottom banner, set from the deployment's security policy. It cannot be hidden, and it is included in every export and print.
14. **Sovereign and offline by default.** No runtime external calls. Self-hosted tiles, fonts and glyphs. Survey of India boundaries on any map of India.
15. **Touch and glance first for commanders.** 44 px targets (larger in vehicle mode). Critical facts (next halt, ETA, delay, alarms) readable at arm's length without zooming.

## Dashboard checklist (testable)

1. The landing view shows the active alarm queue and silent or stale devices before KPIs (visual order / DOM order check).
2. In the default operational view, at least 90 % of the screen area is neutral when there are no alarms (screenshot pixel test).
3. Every status indicator has a non-colour cue: shape, icon or text (render in greyscale and in night-red; statuses still distinguishable).
4. All six status levels (critical, serious, caution, normal, standby, off) exist as tokens in light, dark and night-red.
5. Every map marker and list row shows data age or changes visibly when its age passes 1× and 3× the expected interval.
6. A device that stops reporting becomes "stale" within threshold ±10 s and "offline" only after the debounce window (simulated test).
7. Duplicate or out-of-order presence events do not cause the indicator to flicker (replay a fuzzed event stream).
8. Position fix, link (LoRa, SatCom, cellular), battery and signal are shown as separate fields on each device.
9. The alarm list sorts by severity, then by unacknowledged, then by time, and filters by convoy, type and state.
10. Acknowledging records user, time and optional note. Cleared alarms remain in history.
11. Repeat triggers of the same source and type escalate or count up a single alarm and do not add rows.
12. A flood banner appears when more than 10 new alarms arrive in 10 min, and the UI offers grouped view.
13. Selecting an entity in the list centres or highlights it on the map and opens the detail panel, and the reverse works too (both directions tested).
14. Corridor deviation triggers an alarm with off-route distance and duration. The tolerance is configurable per journey.
15. Geofence entry and exit and unplanned halts longer than N minutes raise alerts with location links.
16. Each convoy shows ETA, next halt, progress and delay against the schedule.
17. Breadcrumbs draw gaps or interpolated sections dashed and are colour or pattern coded by link type.
18. A cluster containing an alarmed or stale entity shows a worst-status badge. The commander's own convoy never clusters.
19. Replay scrubber works over any journey. The "LIVE" indicator disappears while scrubbing and a return-to-live control is visible.
20. Tactical entities render as valid 2525E/APP-6E symbols from SIDC via milsymbol, in all three modes.
21. 1,000 tactical symbols plus 500 live markers update at 1 Hz at 50+ fps or better on the target rugged tablet.
22. Night-red mode has no non-red emitted colour (including map, charts and symbols) and a brightness ceiling the user controls.
23. Dark and night modes also restyle or dim the basemap.
24. The classification banner shows top and bottom on every screen, is configurable per deployment, cannot be dismissed, and appears in exports and prints.
25. With the network cut off from the internet (CSP or proxy block), the app loads fully: tiles, fonts, glyphs, icons and charts.
26. Political boundaries of India match Survey of India data (spot check against SoI layer).
27. All interactive targets are at least 44 × 44 px. Text and status contrast is at least 4.5:1 in each mode (axe plus a contrast script).
28. Reduced-motion setting removes marker tweening and pulsing; alarms remain perceivable without animation.
29. KPI tiles (live devices, alarms, total devices, ping) show their own last-updated time and a stale state.
30. Every component has Storybook stories for normal, stale, alarmed, acknowledged, offline and empty states, in each brand × mode.

## Next steps
1. **Turn principles 1–8 into Lighthouse token and status specs** (six levels × three modes, freshness thresholds per device type). Next because everything visual depends on the status tokens.
2. **Prototype the command-post and commander screens** in real-data mockups (light, dark and night-red), using Tabler icons plus milsymbol. Next because the owner reviews options in use, not swatches.
3. **Confirm the compliance gates with the customer:** the Indian classification grades and colours, the SoI boundary source, and whether Mappls is licensable on-prem. Next because they constrain the map and banner design and cannot be guessed.

### Gaps in evidence
- No public UI documentation for Lattice, Gotham/MetaConstellation, TORCH-X or Fleetx.
- The text of MIL-STD-1472H, EEMUA 191 and ISA-101 was not available; their rules are taken from secondary summaries.
- Astro status hex values are inconsistent across its pages.
