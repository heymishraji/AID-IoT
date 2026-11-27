# Developer handoff · Lighthouse UI (concept v0.2)

What a developer needs to build Lighthouse on the AID design system. Front end: React + TypeScript (Vite). Back end:
Java. Database: MongoDB. Device traffic: AWS IoT Core (MQTT) and Amazon SQS. Light mode only for release 1.

## Data flow
| Step | What happens |
|---|---|
| Devices | NavIC trackers, OBD units, PTT handhelds, belt pagers, SatCom units report on an interval over cellular, LoRa or satellite |
| AWS IoT Core | MQTT, one certificate per device. Topics `lh/{deviceId}/telemetry`, `/event`, `/presence`. Presence can arrive late or twice: debounce |
| Amazon SQS | An IoT rule forwards to queues (telemetry, events); buffers bursts; dead-letter queue for bad messages |
| Java services | Consume SQS; derive state (progress, delay, spread, halts, data age); run alert rules; write MongoDB; push changes to the UI |
| MongoDB | `devices`, `vehicles`, `journeys` (route as GeoJSON, 2dsphere index), `alerts` (with audit), `positions` (time series) |
| React app | One WebSocket or SSE stream of changes; normalised store; batch updates per animation frame; map updates at 1–2 Hz |

## The design system
- **Base: shadcn/ui** (Radix primitives, Tailwind v4), the system AI coding tools know best. Components live in
  `packages/ui-react/src/components/ui/` (fetched with the shadcn CLI; keep them unedited so they can be updated).
- **Theme bridge:** `packages/ui-react/src/styles/theme.css` maps every shadcn variable (`--background`, `--primary`,
  `--sidebar-*`, `--chart-*`) to AID tokens from `packages/brand-library`. Never put colour values in the app.
- **AID patterns** (what shadcn lacks, built on its rules): `StatCard`, `StatusBar`, `StatusDot`, `StateBadge`,
  `Freshness`, `MilestoneTrack`, `Timeline`, `ScheduleTimeline` in `packages/ui-react/src/patterns.tsx`.
- **Icons:** Tabler Icons by meaning: `<Icon name="satellite" />` (`packages/ui-react/src/icons.tsx`).
- **Illustrations:** `apps/lighthouse/src/illustrations/` (rules at the top of the file).

```tsx
// main.tsx
import '@aid/brand-library/core/fonts/fonts.css';
import '@aid/brand-library/dist/aid-defence/css/tokens.css';
import './index.css'; // @import "tailwindcss"; @import "@aid/ui-react/theme.css"; @source "…/packages/ui-react/src";

// a screen
import { Card, CardHeader, CardTitle, CardContent, StateBadge, MilestoneTrack } from '@aid/ui-react';
```

## Rules for the build
1. **Tokens, not values.** No hex, no arbitrary colours. Use shadcn roles (`bg-card`, `text-muted-foreground`) and the
   AID state roles (`ok`, `warn`, `danger`, `info`, `idle`).
2. **Colour means state, and never alone.** Red = act now, amber = attention, green = fine, grey = idle; always with a
   word or icon. Glacier (`primary`) only for the main action and the selection.
3. **Every live value shows its age** (`Freshness`) and every number has a unit.
4. **One selection everywhere:** selecting a journey in the map, table, schedule or an alert opens the same panel.
5. **Accessibility:** WCAG 2.2 AA; on touch screens every control is 44 px (theme rule); keyboard and focus work;
   the map has a text equivalent (the journeys table).
6. **Offline:** no runtime CDN; fonts bundled; map tiles self-hosted (production: MapLibre + PMTiles + Survey of India
   boundaries). The concept's basemap is cut from Natural Earth (public domain) and bundled.
7. **Responsive at every width** (360 to 1920 px+): no horizontal page scroll; wide tables and timelines switch to
   cards or lists on phones; the sidebar collapses to icons below 1280 px. Test 360, 390, 768, 1024, 1280, 1440, 1920.
8. **Missing component?** Add it to `@aid/ui-react` on shadcn's rules (`data-slot`, `cn`, `cva`, theme variables), not
   to the app.

## Data contracts
Proposed TypeScript shapes for the Java DTOs: `apps/lighthouse/src/domain/types.ts` (Journey, Vehicle, Device, Alert,
Attention). Sample data with a simulated live feed: `apps/lighthouse/src/domain/sample.ts`.

## Concept vs production
| Concept | Production |
|---|---|
| Sample data, simulated feed | WebSocket/SSE from the Java services |
| Natural Earth basemap, bundled | Self-hosted vector tiles with Survey of India boundaries |
| Dashboard only; other places are placeholders | Journeys, Schedule, Alerts, Vehicles, Devices, Locations, Administration |
| Recharts via shadcn Chart | Same; uPlot if live charts need more than a few updates a second |

## Open questions
Classification marking for this deployment; tactical symbology for operations users; route speed limits; who may
acknowledge which alerts; target browsers on deployed workstations (Tailwind v4 needs Chrome 111+, Safari 16.4+).
