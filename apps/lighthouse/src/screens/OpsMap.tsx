import { useEffect, useMemo, useRef, useState } from 'react';
import { IconButton, Legend, formatAge, freshnessOf, symbolDataUri, useTheme } from '@aid/ui-react';
import type { Convoy, Route, Vehicle } from '../domain/types';
import { intervalOf } from '../domain/sample';
import { pointAtKm, subPath } from '../domain/geo';

const W = 1000, H = 620;

/**
 * Operational picture (concept). An SVG stand-in for the production map (MapLibre GL + self-hosted vector tiles):
 * no civilian points of interest, a grid, routes with travelled and planned parts, halts, a restricted area, and every
 * vehicle as a tactical symbol with its call sign. Old fixes fade and say their age; lost ones are hollow and say so.
 */
export function OpsMap({ routes, convoys, vehicles, selected, onSelect }: {
  routes: Route[]; convoys: Convoy[]; vehicles: Vehicle[]; selected: string | null; onSelect: (id: string) => void;
}) {
  const { appliedKey } = useTheme();
  const [zoom, setZoom] = useState(1);
  const [labels, setLabels] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);
  const [px, setPx] = useState(800); // rendered width in CSS px
  useEffect(() => {
    const el = svgRef.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => setPx(e.contentRect.width || 800));
    ro.observe(el); return () => ro.disconnect();
  }, []);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const sym = useMemo(() => symbolDataUri('SFGPEVUL------', { size: 26 }), [appliedKey]);

  const routeOf = (c: Convoy) => routes.find((r) => r.id === c.routeId)!;
  const active = convoys.filter((c) => c.status !== 'planned');
  const sel = active.find((c) => c.id === selected);
  // Zoom centres on the selected convoy's lead vehicle, else the sector centre.
  const centre = (() => {
    if (!sel) return { x: W / 2, y: H / 2 };
    const lead = vehicles.filter((v) => v.convoyId === sel.id).sort((a, b) => b.routeKm - a.routeKm)[0];
    return lead ? pointAtKm(routeOf(sel), lead.routeKm) : { x: W / 2, y: H / 2 };
  })();
  const vw = W / zoom, vh = H / zoom;
  const vx = Math.max(0, Math.min(W - vw, centre.x - vw / 2)), vy = Math.max(0, Math.min(H - vh, centre.y - vh / 2));
  const k = vw / px; // map units per screen pixel: marks and labels keep their size at any width and zoom

  const summary = `Operational map. ${active.length} convoys on the move or halted. ${vehicles.filter((v) => freshnessOf(v.ageS, intervalOf(v.bearer)) !== 'fresh').length} vehicles with old or lost positions.`;

  return (
    <div className="map">
      <div className="map__canvas">
      <svg ref={svgRef} className="map__svg" viewBox={`${vx} ${vy} ${vw} ${vh}`} role="img" aria-label={summary}>
        <defs>
          <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="10" stroke="var(--aid-color-border-strong)" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect x="0" y="0" width={W} height={H} fill="var(--aid-color-surface-sunken)" />
        {/* Terrain: contour lines, a river, the road network. Neutral only: colour is kept for state. */}
        <g fill="none" stroke="var(--aid-color-border-subtle)" strokeWidth={1.2 * k}>
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${120 + i * 70} C 180 ${90 + i * 70}, 320 ${160 + i * 66}, 520 ${110 + i * 72} S 840 ${60 + i * 74}, 1000 ${100 + i * 70}`} />)}
        </g>
        <path d="M0 330 C 120 300, 210 350, 300 320 S 470 250, 560 262 S 760 330, 1000 300" fill="none" stroke="var(--aid-color-border-default)" strokeWidth={7 * k} strokeLinecap="round" />
        <g fill="none" stroke="var(--aid-color-border-default)" strokeWidth={2 * k}>
          <path d="M40 40 L 300 190 L 520 160 L 980 40" /><path d="M200 620 L 320 400 L 300 200" /><path d="M640 620 L 700 444 L 860 300 L 990 260" />
        </g>
        {/* Grid with references */}
        <g stroke="var(--aid-color-border-subtle)" strokeWidth={k} strokeDasharray={`${3 * k} ${5 * k}`}>
          {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={(i + 1) * 100} y1={0} x2={(i + 1) * 100} y2={H} />)}
          {Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} x1={0} y1={(i + 1) * 100} x2={W} y2={(i + 1) * 100} />)}
        </g>
        <g className="map__grid-label" fontSize={12 * k}>
          {Array.from({ length: 9 }, (_, i) => <text key={i} x={(i + 1) * 100 + 4 * k} y={vy + 14 * k}>{41 + i}</text>)}
          {Array.from({ length: 5 }, (_, i) => <text key={i} x={vx + 4 * k} y={(i + 1) * 100 - 4 * k}>{72 - i}</text>)}
        </g>
        {/* Restricted area (geofence with a rule) */}
        <polygon points="430,470 560,440 600,520 470,575" fill="url(#hatch)" stroke="var(--aid-color-border-strong)" strokeWidth={1.5 * k} strokeDasharray={`${6 * k} ${4 * k}`} />
        <text className="map__label" x="470" y="508" fontSize={12 * k}>R-4 Restricted</text>

        {/* Routes: planned (dashed), travelled (solid; glacier when selected) */}
        {active.map((c) => {
          const r = routeOf(c);
          const lead = Math.max(...vehicles.filter((v) => v.convoyId === c.id).map((v) => v.routeKm));
          const isSel = c.id === selected;
          return (
            <g key={c.id} className="map__route" onClick={() => onSelect(c.id)}>
              <path d={subPath(r, 0, r.lengthKm)} fill="none" stroke="transparent" strokeWidth={18 * k} />
              <path d={subPath(r, 0, r.lengthKm)} fill="none" stroke="var(--aid-color-border-strong)" strokeWidth={2 * k} strokeDasharray={`${2 * k} ${6 * k}`} strokeLinecap="round" />
              <path d={subPath(r, 0, lead)} fill="none" stroke={isSel ? 'var(--aid-color-action-primary-bg)' : 'var(--aid-color-text-secondary)'} strokeWidth={(isSel ? 5 : 3) * k} strokeLinecap="round" />
              {r.halts.map((h) => { const p = pointAtKm(r, h.km); return (
                <g key={h.id}>
                  <rect x={p.x - 5 * k} y={p.y - 5 * k} width={10 * k} height={10 * k} fill="var(--aid-color-surface-default)" stroke="var(--aid-color-text-secondary)" strokeWidth={1.5 * k} />
                  {isSel && labels && <text className="map__label map__label--small" x={p.x + 9 * k} y={p.y + 14 * k} fontSize={12 * k}>{h.name.split(' ')[0]}</text>}
                </g>); })}
              {(() => { const a = pointAtKm(r, 0), b = pointAtKm(r, r.lengthKm); return (<>
                <text className="map__label map__label--place" x={a.x} y={a.y + 20 * k} fontSize={12 * k} textAnchor="middle">{r.from}</text>
                <text className="map__label map__label--place" x={b.x} y={b.y - 12 * k} fontSize={12 * k} textAnchor="middle">{r.to}</text>
              </>); })()}
            </g>
          );
        })}

        {/* Vehicles */}
        {vehicles.filter((v) => active.some((c) => c.id === v.convoyId)).map((v) => {
          const c = active.find((x) => x.id === v.convoyId)!;
          const p = pointAtKm(routeOf(c), v.routeKm);
          const f = freshnessOf(v.ageS, intervalOf(v.bearer));
          const s = 26 * k;
          // Only the lead vehicle and vehicles that need attention get a label, so the picture stays readable.
          const lead = vehicles.filter((x) => x.convoyId === c.id).sort((a, b) => b.routeKm - a.routeKm)[0]?.id === v.id;
          const showLabel = labels && (f !== 'fresh' || lead);
          // Lead label above, attention labels below, so the two never sit on each other.
          const dy = (f === 'fresh' ? -14 : 24) * k;
          return (
            <g key={v.id} className="map__unit" data-fresh={f} onClick={() => onSelect(c.id)}>
              {f !== 'fresh' && <circle cx={p.x} cy={p.y} r={17 * k} fill="none" stroke={f === 'lost' ? 'var(--aid-status-serious-fill)' : 'var(--aid-status-caution-fill)'} strokeWidth={2.5 * k} strokeDasharray={f === 'stale' ? `${4 * k} ${3 * k}` : undefined} />}
              <image href={sym} x={p.x - s / 2} y={p.y - (s * 0.7) / 2} width={s} height={s * 0.7} opacity={f === 'fresh' ? 1 : f === 'stale' ? 0.6 : 0.35} />
              {showLabel && (
                <text className="map__label map__label--unit" x={p.x + 14 * k} y={p.y + dy} fontSize={12 * k}>
                  {v.callSign}{f !== 'fresh' && ` · ${f === 'lost' ? 'lost' : 'old'} ${formatAge(v.ageS)}`}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="map__tools" role="toolbar" aria-label="Map tools">
        <IconButton icon="zoomIn" label="Zoom in" onClick={() => setZoom((z) => Math.min(3, z * 1.5))} />
        <IconButton icon="zoomOut" label="Zoom out" onClick={() => setZoom((z) => Math.max(1, z / 1.5))} />
        <IconButton icon="layers" label={labels ? 'Hide labels' : 'Show labels'} pressed={labels} onClick={() => setLabels((l) => !l)} />
      </div>
      <div className="map__scale" aria-hidden="true"><span className="map__scale-bar" /><span className="aid-data">10 km</span><span className="map__north">N ↑</span></div>
      </div>
      <div className="map__legend">
        <Legend items={[
          { mark: <img src={sym} alt="" width={22} height={15} />, label: 'Own vehicle' },
          { mark: <span className="mk mk--stale" />, label: 'Old position' },
          { mark: <span className="mk mk--lost" />, label: 'Position lost' },
          { mark: <span className="mk mk--halt" />, label: 'Checkpoint or halt' },
          { mark: <span className="mk mk--route" />, label: 'Planned route' },
        ]} />
        <span className="map__note">Sample sector. Production map: self-hosted, offline, Survey of India boundaries.</span>
      </div>
    </div>
  );
}
