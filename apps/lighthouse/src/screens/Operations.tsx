import { useMemo } from 'react';
import { AlertItem, Button, Data, EmptyState, FreshnessText, Icon, Panel, Progress, UnitSymbol, formatAge, formatClock, freshnessOf } from '@aid/ui-react';
import type { Alert, Convoy, Route, Vehicle } from '../domain/types';
import { intervalOf, links, speedHistory } from '../domain/sample';
import { OpsMap } from './OpsMap';
import { BEARER, ConvoyLine } from './ConvoyLine';

const RANK = { critical: 5, serious: 4, caution: 3, normal: 2, standby: 1, off: 0 } as const;

export function Operations({ routes, convoys, vehicles, alerts, selected, onSelect, onAcknowledge, now }: {
  routes: Route[]; convoys: Convoy[]; vehicles: Vehicle[]; alerts: Alert[]; selected: string | null;
  onSelect: (id: string) => void; onAcknowledge: (id: string) => void; now: Date;
}) {
  const routeOf = (c: Convoy) => routes.find((r) => r.id === c.routeId)!;
  // Worst first: the screen leads with exceptions.
  const ordered = [...convoys].sort((a, b) => (a.status === 'planned' ? 1 : 0) - (b.status === 'planned' ? 1 : 0) || RANK[b.level] - RANK[a.level]);
  const queue = [...alerts].sort((a, b) => Number(!!a.acknowledged) - Number(!!b.acknowledged) || RANK[b.level] - RANK[a.level] || b.raisedAt.localeCompare(a.raisedAt));
  const waiting = alerts.filter((a) => !a.acknowledged);
  const fresh = vehicles.map((v) => freshnessOf(v.ageS, intervalOf(v.bearer)));
  const out = convoys.filter((c) => c.status !== 'planned');

  return (
    <div className="ops">
      <section className="ops__summary" aria-label="Situation">
        <p><Icon name="convoys" size="sm" /><Data strong>{out.length}</Data> convoys out, <Data strong>{convoys.length - out.length}</Data> planned today</p>
        <p><Icon name="vehicleTracker" size="sm" /><Data strong>{vehicles.length}</Data> vehicles: <Data>{fresh.filter((f) => f === 'fresh').length}</Data> reporting · <span className={fresh.includes('stale') ? 'ops__warn' : ''}><Data>{fresh.filter((f) => f === 'stale').length}</Data> old position</span> · <span className={fresh.includes('lost') ? 'ops__warn' : ''}><Data>{fresh.filter((f) => f === 'lost').length}</Data> lost</span></p>
        <p><Icon name="alerts" size="sm" />{waiting.length
          ? <><Data strong>{waiting.length}</Data> alerts waiting: {(['critical', 'serious', 'caution'] as const).map((l) => ({ l, n: waiting.filter((a) => a.level === l).length })).filter((x) => x.n).map((x) => `${x.n} ${x.l}`).join(', ')}</>
          : 'No alerts waiting'}</p>
        <p className="ops__links"><Icon name="links" size="sm" />Links: {links.map((l) => `${l.up} ${l.bearer === 'satcom' ? 'SatCom' : l.bearer === 'lora' ? 'LoRa' : 'cellular'}`).join(' · ')}</p>
      </section>

      <div className="ops__top">
        <Panel title="Picture" meta="Sector North · sample data" className="ops__map" flush>
          <OpsMap routes={routes} convoys={convoys} vehicles={vehicles} selected={selected} onSelect={onSelect} />
        </Panel>
        <Panel title="Alerts" meta={waiting.length ? `${waiting.length} waiting` : 'All acknowledged'} className="ops__alerts" flush>
          {queue.length ? (
            <ul className="alert-list">
              {queue.map((a) => (
                <AlertItem key={a.id} level={a.level} acknowledged={!!a.acknowledged} selected={a.convoyId === selected}
                  title={a.title} onSelect={() => onSelect(a.convoyId)}
                  meta={<>
                    <span>{a.where}</span>
                    <span><Data>{formatClock(new Date(a.raisedAt), 'Asia/Kolkata', false)}</Data>{a.count > 1 && <> · repeated <Data>{a.count}</Data>×</>}</span>
                    {a.acknowledged && <span><Icon name="check" size="sm" /> {a.acknowledged.by}{a.acknowledged.note && `: ${a.acknowledged.note}`}</span>}
                  </>}
                  actions={!a.acknowledged && <Button onClick={() => onAcknowledge(a.id)} aria-label={`Acknowledge: ${a.title}`}>Acknowledge</Button>} />
              ))}
            </ul>
          ) : <EmptyState title="No alerts">New alerts appear here and sound once, unless the alarm sound is off.</EmptyState>}
        </Panel>
      </div>

      <Panel title="Convoys" meta="Worst first · route strip above, order of march below" flush>
        <ul className="cline-list">
          {ordered.map((c) => (
            <ConvoyLine key={c.id} convoy={c} route={routeOf(c)} vehicles={vehicles.filter((v) => v.convoyId === c.id)} selected={c.id === selected} onSelect={() => onSelect(c.id)} now={now} />
          ))}
        </ul>
      </Panel>

      {selected && <ConvoyDetail convoy={convoys.find((c) => c.id === selected)!} route={routeOf(convoys.find((c) => c.id === selected)!)} vehicles={vehicles.filter((v) => v.convoyId === selected)} />}
    </div>
  );
}

function ConvoyDetail({ convoy, route, vehicles }: { convoy: Convoy; route: Route; vehicles: Vehicle[] }) {
  const vs = [...vehicles].sort((a, b) => b.routeKm - a.routeKm);
  const hist = speedHistory[convoy.id];
  if (convoy.status === 'planned') {
    return (
      <Panel title={`Convoy ${convoy.callSign}`} meta={`${route.name} · planned`}>
        <EmptyState title="Not moving yet" action={<Button icon="route">Open movement plan</Button>}>
          Vehicles, devices and checks appear here once trackers are assigned. 4 of 6 trackers are reporting in the vehicle park.
        </EmptyState>
      </Panel>
    );
  }
  return (
    <Panel title={`Convoy ${convoy.callSign}`} meta={`${route.name} · ${convoy.commander}`} actions={<Button icon="replay">Replay last hour</Button>}>
      <div className="detail">
        <div className="aid-table-wrap" role="region" aria-label={`Vehicles of convoy ${convoy.callSign}`} tabIndex={0}>
          <table className="aid-table">
            <thead><tr><th>Vehicle</th><th>Position</th><th>State</th><th className="aid-table__num">Speed</th><th>Fuel</th><th>Link</th><th>Last fix</th></tr></thead>
            <tbody>
              {vs.map((v) => {
                const f = freshnessOf(v.ageS, intervalOf(v.bearer));
                return (
                  <tr key={v.id}>
                    <td><span className="veh"><UnitSymbol sidc={v.sidc} size={20} /><Data strong>{v.callSign}</Data></span></td>
                    <td><Data>km {v.routeKm.toFixed(1)}</Data></td>
                    <td>{v.halted ? <>Halted <Data>{v.halted.sinceMin} min</Data>{v.halted.planned ? '' : <span className="cline__fact-muted"> unplanned</span>}</> : 'Moving'}</td>
                    <td className="aid-table__num"><Data>{v.speedKmh} km/h</Data></td>
                    <td><span className="fuel"><Progress value={v.fuelPct ?? 0} label={`Fuel ${v.callSign}`} tone={(v.fuelPct ?? 100) < 35 ? 'caution' : undefined} /><Data>{v.fuelPct}%</Data></span></td>
                    <td><span className="veh"><Icon name={BEARER[v.bearer].icon} size="sm" />{BEARER[v.bearer].word}</span></td>
                    <td><FreshnessText state={f}>{f === 'fresh' ? `${formatAge(v.ageS)} ago` : `${f === 'lost' ? 'Lost' : 'Old'}, ${formatAge(v.ageS)}`}</FreshnessText></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {hist && <SpeedChart data={hist} limit={50} callSign={vs[0]?.callSign ?? ''} />}
      </div>
    </Panel>
  );
}

/** Lead vehicle speed, last 30 minutes, with the section limit. Over-limit minutes are marked, not coloured alone. */
function SpeedChart({ data, limit, callSign }: { data: number[]; limit: number; callSign: string }) {
  const w = 360, h = 140, max = 70;
  const x = (i: number) => 28 + (i / (data.length - 1)) * (w - 36);
  const y = (v: number) => 12 + (1 - v / max) * (h - 34);
  const line = useMemo(() => data.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' '), [data]);
  const over = data.map((v, i) => ({ v, i })).filter((p) => p.v > limit);
  return (
    <figure className="chart">
      <figcaption>Speed of lead vehicle <Data>{callSign}</Data>, last 30 min</figcaption>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Speed over the last 30 minutes: now ${data[data.length - 1]} km per hour, highest ${Math.max(...data)}. ${over.length} minutes above the ${limit} km per hour limit.`}>
        {[0, 20, 40, 60].map((t) => <g key={t}><line x1={28} x2={w - 8} y1={y(t)} y2={y(t)} stroke="var(--aid-color-border-subtle)" /><text x={22} y={y(t) + 4} textAnchor="end" className="chart__tick">{t}</text></g>)}
        <line x1={28} x2={w - 8} y1={y(limit)} y2={y(limit)} stroke="var(--aid-color-text-secondary)" strokeDasharray="4 4" />
        <text x={w - 8} y={y(limit) - 5} textAnchor="end" className="chart__tick">Limit {limit} km/h</text>
        <path d={line} fill="none" stroke="var(--aid-color-data-viz-categorical-1)" strokeWidth="2.5" strokeLinejoin="round" />
        {over.map((p) => <rect key={p.i} x={x(p.i) - 3.5} y={y(p.v) - 3.5} width={7} height={7} fill="var(--aid-status-caution-fill)" stroke="var(--aid-color-text-primary)" strokeWidth="1" transform={`rotate(45 ${x(p.i)} ${y(p.v)})`} />)}
        <text x={28} y={h - 4} className="chart__tick">−30 min</text><text x={w - 8} y={h - 4} textAnchor="end" className="chart__tick">now</text>
      </svg>
    </figure>
  );
}
