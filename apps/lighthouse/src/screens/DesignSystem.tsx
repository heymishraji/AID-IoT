import { useState } from 'react';
import {
  AlertItem, Badge, Banner, Button, ClassificationBar, Data, EmptyState, FreshnessText, Icon, IconButton, Kpi, Panel, Progress,
  Skeleton, StatusPill, Switch, Tabs, ToggleGroup, UnitSymbol, aidGlyphs, icons, readToken, useTheme, type IconName, type Density,
} from '@aid/ui-react';

type Tab = 'principles' | 'colour' | 'type' | 'components' | 'icons' | 'symbols';

const PRINCIPLES: [string, string][] = [
  ['Exceptions first', 'Alerts, deviations and silent devices lead every screen. Healthy things stay quiet and grey.'],
  ['Colour means state', 'Saturated colour is for the six status levels and the current selection only. Glacier marks what you are holding or have selected; it never means danger or safety.'],
  ['Never colour alone', 'Every state has a word and a shape as well, so it survives night mode, glare and colour blindness.'],
  ['Every reading has an age', 'Each value knows when it was measured and how often it should arrive. Fresh is quiet; old and lost say so in words.'],
  ['Position, link and power are separate facts', 'A device can be connected with an old position, or have a fix and a flat battery. Show each.'],
  ['Acknowledge is not clear', 'Acknowledging says "I have seen it"; clearing says "it is over". Both are attributed and kept.'],
  ['One selection everywhere', 'Selecting a convoy in the list, the map or an alert selects it in all of them.'],
  ['Three modes, one system', 'Light for offices, dark for command posts, night for dark-adapted eyes. Same tokens, same components; night is dim and red-shifted.'],
  ['Symbols for units, icons for the interface', 'Vehicles and units are tactical symbols (MIL-STD-2525 / APP-6). Interface icons never stand in for them.'],
  ['Marked and sovereign', 'Classification marking on every screen and export. No call leaves the network: fonts, icons, maps and symbols are served locally.'],
  ['Built for gloves and moving vehicles', '44 px targets; body text 16 px, labels 14 px, captions 12 px and only for secondary facts; key values readable at arm\'s length.'],
  ['Brand in the details', 'AID Defence lives in graphite and glacier, the type, and the convoy line, not in decoration.'],
];

const ROLES: { group: string; names: string[] }[] = [
  { group: 'Surfaces', names: ['color-surface-canvas', 'color-surface-default', 'color-surface-raised', 'color-surface-sunken', 'color-surface-selected'] },
  { group: 'Chrome (rail, app bar)', names: ['color-chrome-bg', 'color-chrome-raised', 'color-chrome-selected', 'color-chrome-text', 'color-chrome-accent'] },
  { group: 'Text', names: ['color-text-primary', 'color-text-secondary', 'color-text-muted', 'color-text-link'] },
  { group: 'Borders', names: ['color-border-subtle', 'color-border-default', 'color-border-strong', 'color-border-selected'] },
  { group: 'Action', names: ['color-action-primary-bg', 'color-action-primary-fg', 'color-action-secondary-bg', 'color-action-secondary-border'] },
  { group: 'Status (protected)', names: ['status-normal-fill', 'status-caution-fill', 'status-serious-fill', 'status-critical-fill', 'status-standby-fill', 'status-off-fill'] },
  { group: 'Classification (protected)', names: ['classification-unclassified-bg', 'classification-restricted-bg', 'classification-confidential-bg', 'classification-secret-bg', 'classification-top-secret-bg'] },
  { group: 'Brand palette: glacier', names: ['palette-glacier-100', 'palette-glacier-300', 'palette-glacier-500', 'palette-glacier-700', 'palette-glacier-900'] },
  { group: 'Brand palette: graphite', names: ['palette-graphite-50', 'palette-graphite-300', 'palette-graphite-500', 'palette-graphite-800', 'palette-graphite-950'] },
];

function Swatches() {
  const { resolvedMode } = useTheme(); // re-render when the mode is applied, so the values below are current
  // Night never shows the brand palette: it is not used there, and bright swatches would break dark adaptation.
  const groups = resolvedMode === 'night' ? ROLES.filter((r) => !r.group.startsWith('Brand palette')) : ROLES;
  return (
    <div className="swatch-groups">
      {groups.map((r) => (
        <section key={r.group} aria-label={r.group}>
          <h3 className="ds-h3">{r.group}</h3>
          <ul className="swatches">
            {r.names.map((n) => (
              <li key={n}><span className="swatch" style={{ background: `var(--aid-${n})` }} /><span className="swatch__name aid-data">{n.replace(/^color-|^palette-/, '')}</span><span className="swatch__value aid-data">{readToken(n) || '—'}</span></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const TYPE_ROLES = ['display', 'heading-1', 'heading-2', 'heading-3', 'body-large', 'body', 'body-small', 'label', 'caption'];

export function DesignSystem() {
  const [tab, setTab] = useState<Tab>('principles');
  const { density, setDensity, resolvedMode } = useTheme();
  const [sw, setSw] = useState(true);
  const [tg, setTg] = useState<'map' | 'list' | 'split'>('map');
  const [demoTab, setDemoTab] = useState<'one' | 'two' | 'three'>('one');
  const [q, setQ] = useState('');
  const names = (Object.keys(icons) as IconName[]).filter((n) => n.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="page">
      <section className="lede lede--plain">
        <div>
          <h2>One system for every AID product. This page is its reference, rendered by the system itself.</h2>
          <p>Shared core (type, spacing, components, status, symbology, night mode) with a brand layer on top. Lighthouse uses AID Defence: graphite neutrals and glacier for action and selection. AID IoT and future products swap only the brand layer. Mode now: <strong>{resolvedMode}</strong>; switch it in the app bar.</p>
        </div>
        <ToggleGroup<Density> label="Density" value={density} onChange={setDensity} options={[{ value: 'comfortable', label: 'Comfortable' }, { value: 'compact', label: 'Compact (command post)' }]} />
      </section>

      <Tabs<Tab> label="Design system sections" value={tab} onChange={setTab} tabs={[
        { value: 'principles', label: 'Principles' }, { value: 'colour', label: 'Colour' }, { value: 'type', label: 'Type and space' },
        { value: 'components', label: 'Components' }, { value: 'icons', label: 'Icons' }, { value: 'symbols', label: 'Symbols and states' },
      ]} />

      <div className="ds-body" role="tabpanel" aria-label={tab}>
        {tab === 'principles' && (
          <ol className="principles">{PRINCIPLES.map(([t, d]) => <li key={t}><strong>{t}.</strong> {d}</li>)}</ol>
        )}

        {tab === 'colour' && (<>
          <p className="ds-note">Live values for the current mode. Components never use palette or hex values: only the semantic roles above the palette rows. Night mode ignores the brand palette entirely. All {531} text and control pairs pass WCAG AA in every brand and mode (<code>npm run check</code>).</p>
          <Swatches />
        </>)}

        {tab === 'type' && (
          <div className="two">
            <Panel title="Type roles">
              <p className="ds-note">Archivo for text; Atkinson Hyperlegible Next for data a reader compares, checks or copies (<Data>C17-04 · km 126.2 · 0 1 4 7</Data>), size-matched by tokens.</p>
              <ul className="type-roles">{TYPE_ROLES.map((r) => (
                <li key={r}><span className="type-roles__name aid-data">{r}</span>
                  <span style={{ fontFamily: `var(--aid-type-${r}-family)`, fontSize: `var(--aid-type-${r}-size)`, lineHeight: `var(--aid-type-${r}-line-height)`, fontWeight: `var(--aid-type-${r}-weight)` as never }}>Convoy C-17 at CP-3</span></li>))}
              </ul>
            </Panel>
            <Panel title="Space, shape, targets">
              <ul className="space-scale">{['xs', 'sm', 'md', 'lg'].map((s) => <li key={s}><span className="aid-data">inset-{s}</span><span className="space-bar" style={{ inlineSize: `var(--aid-space-inset-${s})` }} /></li>)}</ul>
              <ul className="bullets">
                <li>Minimum target 44 px (<Data>size-target-min</Data>), control height from <Data>size-control-height</Data>.</li>
                <li>Radii: control, container, pill, inner. No other values.</li>
                <li>Density: comfortable for tablets in vehicles, compact for command-post screens. Switch above.</li>
                <li>Motion: 150 to 250 ms, state changes only. Reduced motion removes movement and keeps state.</li>
              </ul>
            </Panel>
          </div>
        )}

        {tab === 'components' && (
          <div className="gallery">
            <Panel title="Actions" headingLevel={3}>
              <div className="row"><Button variant="primary">Acknowledge</Button><Button>Replay last hour</Button><Button busy>Saving</Button><Button aria-disabled="true">Not allowed</Button></div>
              <div className="row"><IconButton icon="zoomIn" label="Zoom in" /><IconButton icon="layers" label="Labels" pressed /><IconButton icon="alerts" label="Alerts" badge={<Badge tone="danger">3</Badge>} /><Switch checked={sw} onChange={setSw}>Show call signs</Switch></div>
              <ToggleGroup label="View" value={tg} onChange={setTg} options={[{ value: 'map', label: 'Map', icon: 'picture' }, { value: 'list', label: 'List', icon: 'convoys' }, { value: 'split', label: 'Split' }]} />
              <Tabs label="Example tabs" value={demoTab} onChange={setDemoTab} tabs={[{ value: 'one', label: 'Vehicles' }, { value: 'two', label: 'Devices' }, { value: 'three', label: 'History' }]} />
            </Panel>
            <Panel title="Status and freshness" headingLevel={3}>
              <div className="row wrap">{(['normal', 'caution', 'serious', 'critical', 'standby', 'off'] as const).map((l) => <StatusPill key={l} level={l}>{l[0].toUpperCase() + l.slice(1)}</StatusPill>)}</div>
              <div className="row wrap"><FreshnessText state="fresh">Updated 4 s ago</FreshnessText><FreshnessText state="stale">Old position, 3 min</FreshnessText><FreshnessText state="lost">Lost, 9 min</FreshnessText></div>
              <div className="row wrap"><Badge>12</Badge><Badge tone="warning">2</Badge><Badge tone="danger">1</Badge></div>
              <Progress value={62} label="Route progress" /><Progress value={31} label="Fuel" tone="caution" />
            </Panel>
            <Panel title="Banners and classification" headingLevel={3}>
              <Banner tone="info" icon="satellite">C17-04 switched to satellite link.</Banner>
              <Banner tone="warning" icon="alarmOff" action={<Button>Turn sound on</Button>}>Alarm sound off for <Data>14:32</Data>.</Banner>
              <Banner tone="danger" icon="sos">SOS from belt pager BP-0112 (Hav. S. Thapa).</Banner>
              {(['unclassified', 'restricted', 'confidential', 'secret'] as const).map((c) => <ClassificationBar key={c} level={c}>{c.replace('-', ' ')} · placeholder colours</ClassificationBar>)}
            </Panel>
            <Panel title="Data display" headingLevel={3}>
              <div className="row wrap"><Kpi label="Reporting" value="11/13" meta="1 old, 1 lost" /><Kpi label="ETA C-17" value="22:41" meta="6 min late" /></div>
              <ul className="alert-list bordered"><AlertItem level="caution" title="Gap of 4.8 km between C17-03 and C17-04" meta={<span>km 126 · <Data>20:41</Data></span>} actions={<Button>Acknowledge</Button>} /></ul>
              <EmptyState title="No alerts" action={<Button icon="history">See cleared alerts</Button>}>New alerts appear here and sound once.</EmptyState>
              <div className="stack"><Skeleton width="60%" /><Skeleton width="85%" /></div>
            </Panel>
          </div>
        )}

        {tab === 'icons' && (<>
          <div className="icon-head">
            <p className="ds-note">Tabler Icons (MIT, 5,509 outline icons, tree-shaken per icon) as the single interface set, used by meaning through <Data>{'<Icon name="…" />'}</Data> so the set can change in one place. AID glyphs (marked) cover our hardware on the same 24 px grid and stroke. Tactical units never use icons: see Symbols. {names.length} names shown.</p>
            <label className="aid-label">Find an icon<input className="aid-field" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="satellite, fuel, halt…" /></label>
          </div>
          <ul className="icon-grid">{names.map((n) => (
            <li key={n} data-aid={aidGlyphs.includes(n) || undefined}><Icon name={n} size="lg" /><span className="aid-data">{n}</span>{aidGlyphs.includes(n) && <small>AID glyph</small>}</li>
          ))}</ul>
        </>)}

        {tab === 'symbols' && (
          <div className="two">
            <Panel title="Tactical symbols (milsymbol, MIT)">
              <p className="ds-note">Rendered from the symbol code (SIDC) and coloured from the protected symbology tokens, so night mode dims them. Standard (MIL-STD-2525 or APP-6) and Indian conventions to be confirmed with the customer.</p>
              <ul className="sym-grid">
                {[['SFGPEVUL------', 'Own vehicle', 'friend'], ['SFGPUSTM------', 'Own transport unit', 'friend'], ['SNGPEVC-------', 'Neutral vehicle', 'neutral'], ['SUGPEV--------', 'Unknown vehicle', 'unknown'], ['SHGPEV--------', 'Hostile vehicle', 'hostile']].map(([s, l, a]) => (
                  <li key={s}><UnitSymbol sidc={s} affiliation={a as never} size={36} /><span>{l}</span><span className="aid-data">{s}</span></li>))}
              </ul>
            </Panel>
            <Panel title="How data age shows">
              <ul className="bullets">
                <li><FreshnessText state="fresh">Fresh</FreshnessText>: up to 2× the device's report interval. Full symbol, no ring, quiet text.</li>
                <li><FreshnessText state="stale">Old</FreshnessText>: up to 6×. Symbol fades, dashed ring, age in words ("old 3 min").</li>
                <li><FreshnessText state="lost">Lost</FreshnessText>: beyond 6×, or presence lost. Hollow symbol, solid ring, "lost 9 min"; raises an alert.</li>
                <li>Intervals (concept): cellular 10 s, LoRa 15 s, SatCom 60 s. Final values per device type in Settings.</li>
              </ul>
            </Panel>
          </div>
        )}
      </div>
    </div>
  );
}
