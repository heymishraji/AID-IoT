import { Data, Icon, Panel, type IconName } from '@aid/ui-react';
import typesSrc from '../domain/types.ts?raw';

const FLOW: { icon: IconName; title: string; body: string }[] = [
  { icon: 'vehicleTracker', title: 'Devices', body: 'NavIC trackers, OBD, PTT handhelds, belt pagers, SatCom units. Report on an interval over cellular, LoRa gateway or satellite.' },
  { icon: 'cloud', title: 'AWS IoT Core', body: 'MQTT, one certificate per device. Topics: lh/{deviceId}/telemetry, /event, /presence. Presence events can arrive late or twice: debounce.' },
  { icon: 'layers', title: 'Amazon SQS', body: 'IoT rule forwards to queues (telemetry, events). Buffers bursts, survives back-end restarts. Dead-letter queue for bad messages.' },
  { icon: 'server', title: 'Java services', body: 'Consume SQS, derive state (route km, gaps, halts, freshness), run alert rules, write MongoDB, push changes to the UI.' },
  { icon: 'route', title: 'MongoDB', body: 'Collections: devices, vehicles, convoys, routes (GeoJSON, 2dsphere index), alerts (with audit), positions (time series, TTL by policy).' },
  { icon: 'picture', title: 'React app', body: 'One WebSocket (or SSE) stream of changes; normalised store; batch updates per animation frame; map data updated at 1 to 2 Hz.' },
];

const RULES: [string, string][] = [
  ['Tokens, not values', 'Never write a colour, size or font in app code. Use the brand library variables (var(--aid-…)) or the typed export for canvas libraries.'],
  ['Components from @aid/ui-react', 'Build screens from the package. If a pattern is missing, add it to the library (CSS in brand-library core/components, React in ui-react), not to the app.'],
  ['Icons by meaning', '<Icon name="satellite" />, never import Tabler directly. New glyph: add it to icons.tsx on the 24 px grid.'],
  ['Units are symbols', 'Vehicles and units render with milsymbol from their SIDC (UnitSymbol, symbolDataUri). Interface icons never stand in for them.'],
  ['Every value has an age', 'The back end sends ageS (or lastFix) with every position; the UI derives fresh / old / lost against the device interval.'],
  ['Night mode is real', 'Test every screen in light, dark and night. Night: no bright fills, status keeps its word and shape.'],
  ['Accessibility floor', 'WCAG 2.2 AA, 44 px targets, keyboard reachable, visible focus, a text equivalent for every map and chart, reduced-motion states.'],
  ['Offline by default', 'No CDN, analytics or external fonts at runtime. Map tiles, glyphs and sprites are self-hosted. Test with external origins blocked.'],
  ['Classification frame', 'Top and bottom bars on every screen, from deployment settings. Exports and prints carry them too.'],
];

const PRODUCTION: [string, string][] = [
  ['Map', 'MapLibre GL JS (BSD) + react-map-gl; self-hosted PMTiles base map; Survey of India boundaries; light, dark and night styles generated from tokens; milsymbol sprites via map.addImage.'],
  ['Charts', 'uPlot for live time series; Apache ECharts for richer, slower charts. Colours from the typed token export.'],
  ['Tables', 'TanStack Table + TanStack Virtual for long device and alert lists.'],
  ['Accessible primitives', 'React Aria Components for menus, dialogs, comboboxes and date pickers, styled by our CSS.'],
  ['Docs', 'Storybook with a brand × mode toolbar and the accessibility add-on, every component in every state.'],
];

export function Handoff() {
  return (
    <div className="page prose-page">
      <section className="lede lede--plain">
        <div>
          <h2>What a developer needs to build Lighthouse on this system.</h2>
          <p>Front end React + TypeScript (Vite). Back end Java. Database MongoDB. Device traffic through AWS IoT Core and Amazon SQS. The design system ships as two packages in this repo; this app is the reference that uses them.</p>
        </div>
      </section>

      <Panel title="Data flow">
        <ol className="flow">{FLOW.map((f) => <li key={f.title}><Icon name={f.icon} size="lg" /><strong>{f.title}</strong><span>{f.body}</span></li>)}</ol>
      </Panel>

      <div className="two">
        <Panel title="Use the design system">
          <pre className="code"><code>{`// main.tsx
import '@aid/brand-library/core/fonts/fonts.css';
import '@aid/brand-library/dist/aid-defence/css/tokens.css';
import '@aid/brand-library/core/components/components.css';
import '@aid/brand-library/core/components/app.css';
import { ThemeProvider } from '@aid/ui-react';

<ThemeProvider brand="aid-defence" defaultMode="dark">
  <App />
</ThemeProvider>

// a screen
import { Panel, StatusPill, Icon, UnitSymbol, Data } from '@aid/ui-react';

<Panel title="Convoy C-17">
  <StatusPill level="caution">Caution</StatusPill>
  <Icon name="satellite" /> <Data>C17-04</Data>
  <UnitSymbol sidc="SFGPEVUL------" />
</Panel>

// canvas libraries (map, charts): typed values per mode
import { values } from '@aid/brand-library/dist/aid-defence/js/tokens.js';
values.night['status-serious-fill'];`}</code></pre>
          <p className="ds-note">Another brand (AID IoT) = <Data>brand="aid-iot"</Data> and its tokens.css. Nothing else changes.</p>
        </Panel>
        <Panel title="Rules for the build">
          <dl className="measured">{RULES.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </Panel>
      </div>

      <Panel title="Data contracts (proposal for the back-end team)" meta="apps/lighthouse/src/domain/types.ts">
        <pre className="code code--tall"><code>{typesSrc}</code></pre>
      </Panel>

      <div className="two">
        <Panel title="Concept vs production">
          <dl className="measured">{PRODUCTION.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p className="ds-note">In this concept the map is an SVG of an invented sector, the data is sample data with a simulated live feed, and the places other than Operations are placeholders.</p>
        </Panel>
        <Panel title="Open questions for the customer">
          <ul className="bullets">
            <li>Classification scheme and banner colours for this deployment (placeholders shown).</li>
            <li>Symbology standard: MIL-STD-2525 or APP-6, and Indian conventions.</li>
            <li>Offline map source and licence (PMTiles from OSM with Survey of India boundaries, or Mappls on-premises).</li>
            <li>Report intervals per device and link, and the thresholds for old and lost.</li>
            <li>Alert rules and who may acknowledge or clear each kind.</li>
            <li>Hosting: AWS region and whether any deployment must run fully air-gapped.</li>
          </ul>
        </Panel>
      </div>
    </div>
  );
}
