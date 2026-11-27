import { Data, FreshnessText, Icon, StatusPill, formatAge, formatClock, freshnessOf, type IconName } from '@aid/ui-react';
import type { Convoy, Route, Vehicle } from '../domain/types';
import { intervalOf } from '../domain/sample';

const LEVEL_WORD = { off: 'Off', standby: 'Planned', normal: 'Normal', caution: 'Caution', serious: 'Serious', critical: 'Critical' } as const;
const BEARER: Record<Vehicle['bearer'], { icon: IconName; word: string }> = {
  cellular: { icon: 'cellular', word: 'Cellular' }, lora: { icon: 'lora', word: 'LoRa' }, satcom: { icon: 'satellite', word: 'SatCom' }, none: { icon: 'broadcastOff', word: 'No link' },
};
const pct = (n: number) => `${Math.max(0, Math.min(100, n)).toFixed(2)}%`;
const minutesUntil = (iso: string, now: Date) => Math.round((new Date(iso).getTime() - now.getTime()) / 60000);
const inWords = (min: number) => (min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`);

/**
 * The convoy line: Lighthouse's signature view. Each convoy is its route unrolled into a straight strip (progress,
 * halts, where it is), and under it the order of march at the convoy's own scale, so spacing, gaps, halts and silent
 * vehicles show at a glance. It is the convoy roster: one row per convoy, worst first.
 */
export function ConvoyLine({ convoy, route, vehicles, selected, onSelect, now }: {
  convoy: Convoy; route: Route; vehicles: Vehicle[]; selected: boolean; onSelect: () => void; now: Date;
}) {
  const vs = [...vehicles].sort((a, b) => b.routeKm - a.routeKm); // head first
  const head = vs[0]?.routeKm ?? 0, tail = vs[vs.length - 1]?.routeKm ?? 0;
  const next = route.halts.find((h) => h.km > head);
  const worst = vs.reduce<{ v?: Vehicle; f: 'fresh' | 'stale' | 'lost' }>((acc, v) => {
    const f = freshnessOf(v.ageS, intervalOf(v.bearer));
    const rank = { fresh: 0, stale: 1, lost: 2 };
    return rank[f] > rank[acc.f] ? { v, f } : acc;
  }, { f: 'fresh' });
  const newest = Math.min(...vs.map((v) => v.ageS));
  const speed = Math.round(vs.reduce((s, v) => s + v.speedKmh, 0) / Math.max(1, vs.length));

  // Order of march: the convoy's length plus a margin, at least 3 km wide.
  const span = Math.max(3, head - tail + 1.2);
  const from = head - span + 0.6;
  const at = (km: number) => 6 + ((km - from) / span) * 88; // 6% margins keep end labels inside the strip
  const gaps = vs.slice(1).map((v, i) => ({ a: v, b: vs[i], km: vs[i].routeKm - v.routeKm })).filter((g) => g.km > convoy.maxGapKm);

  if (convoy.status === 'planned') {
    const m = minutesUntil(convoy.departure, now);
    return (
      <li className="cline cline--planned" aria-current={selected || undefined}>
        <div className="cline__id">
          <button type="button" className="aid-link-button cline__name" onClick={onSelect}><Data strong>{convoy.callSign}</Data></button>
          <StatusPill level="standby">Planned</StatusPill>
          <span className="cline__route">{route.name} · {route.from} → {route.to}</span>
        </div>
        <div className="cline__plan">
          <Icon name="schedule" size="sm" />
          <span>Departs <Data strong>{formatClock(new Date(convoy.departure), 'Asia/Kolkata', false)} IST</Data>, in {inWords(m)} · <Data>{route.lengthKm} km</Data> · 6 vehicles · {convoy.commander}</span>
        </div>
        <div className="cline__facts"><span className="cline__fact-muted">Pre-move checks: 4 of 6 trackers reporting in the vehicle park</span></div>
      </li>
    );
  }

  const etaMin = convoy.eta ? minutesUntil(convoy.eta, now) : undefined;
  return (
    <li className="cline" data-level={convoy.level} aria-current={selected || undefined}>
      <div className="cline__id">
        <button type="button" className="aid-link-button cline__name" onClick={onSelect} aria-label={`Convoy ${convoy.callSign}, ${LEVEL_WORD[convoy.level]}. Show on map`}>
          <Data strong>{convoy.callSign}</Data>
        </button>
        <StatusPill level={convoy.level}>{convoy.status === 'halted' ? `Halted · ${LEVEL_WORD[convoy.level]}` : LEVEL_WORD[convoy.level]}</StatusPill>
        <span className="cline__route">{route.name} · {route.from} → {route.to}</span>
      </div>

      <div className="cline__strips" aria-hidden="true">
        {/* Route strip: whole route, start to destination */}
        <div className="strip strip--route">
          <span className="strip__line" />
          <span className="strip__done" style={{ inlineSize: pct((head / route.lengthKm) * 100) }} />
          {route.halts.map((h) => (
            <span key={h.id} className="strip__halt" data-kind={h.kind} data-next={h === next || undefined} style={{ insetInlineStart: pct((h.km / route.lengthKm) * 100) }} title={h.name} />
          ))}
          <span className="strip__body" style={{ insetInlineStart: pct((tail / route.lengthKm) * 100), inlineSize: `max(6px, ${pct(((head - tail) / route.lengthKm) * 100)})` }} />
          <span className="strip__end strip__end--from">{route.from}</span>
          <span className="strip__end strip__end--to">{route.to} · <span className="aid-data">{route.lengthKm} km</span></span>
          {next && <span className="strip__next" style={{ insetInlineStart: pct((next.km / route.lengthKm) * 100) }}>{next.name.split(' ')[0]}</span>}
        </div>
        {/* Order of march: the convoy at its own scale */}
        <div className="strip strip--march">
          <span className="strip__line" />
          {gaps.map((g) => (
            <span key={g.a.id} className="strip__gap" style={{ insetInlineStart: pct(at(g.a.routeKm)), inlineSize: pct(at(g.b.routeKm) - at(g.a.routeKm)) }}>
              <span className="strip__gap-label"><span className="aid-data">{g.km.toFixed(1)} km</span> gap</span>
            </span>
          ))}
          {vs.map((v) => {
            const f = freshnessOf(v.ageS, intervalOf(v.bearer));
            return (
              <span key={v.id} className="strip__veh" data-fresh={f} data-halted={v.halted ? 'true' : undefined} style={{ insetInlineStart: pct(at(v.routeKm)) }}>
                <span className="strip__mark" />
                <span className="strip__call aid-data">{v.callSign.slice(-2)}</span>
              </span>
            );
          })}
          <span className="strip__scale"><span className="aid-data">{span.toFixed(1)} km</span> shown</span>
        </div>
      </div>

      <dl className="cline__facts">
        <div><dt>ETA</dt><dd>{convoy.eta ? <><Data strong>{formatClock(new Date(convoy.eta), 'Asia/Kolkata', false)}</Data> <span className="cline__fact-muted">in {inWords(etaMin!)}{convoy.delayMin ? `, ${convoy.delayMin} min late` : ', on time'}</span></> : '–'}</dd></div>
        <div><dt>Next</dt><dd>{next ? <>{next.name.split(' ')[0]} <span className="cline__fact-muted">in <Data>{(next.km - head).toFixed(0)} km</Data></span></> : 'Destination'}</dd></div>
        <div><dt>Speed</dt><dd><Data>{speed} km/h</Data></dd></div>
        <div><dt>Data</dt><dd>{worst.v
          ? <FreshnessText state={worst.f}>{worst.v.callSign} {worst.f === 'lost' ? 'lost' : 'old'}, {formatAge(worst.v.ageS)}</FreshnessText>
          : <FreshnessText state="fresh">All reporting · {formatAge(newest)} ago</FreshnessText>}</dd></div>
      </dl>

      {/* Text equivalent of the strips for screen readers */}
      <p className="visually-hidden">
        {`Lead at km ${head.toFixed(0)} of ${route.lengthKm}. Order of march: ${vs.map((v) => `${v.callSign} at km ${v.routeKm.toFixed(1)}, ${BEARER[v.bearer].word}, position ${formatAge(v.ageS)} old`).join('; ')}.`}
        {gaps.map((g) => ` Gap of ${g.km.toFixed(1)} km between ${g.b.callSign} and ${g.a.callSign}.`).join('')}
      </p>
    </li>
  );
}

export { BEARER };
