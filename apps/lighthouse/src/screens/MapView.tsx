import { useEffect, useRef } from 'react';
import maplibregl, { type Map as MlMap, type Marker } from 'maplibre-gl';
import type { Journey, Vehicle } from '../domain/types';
import { pointAt } from '../domain/sample';
import basemap from '../domain/basemap.json';
import places from '../domain/places.json';

/** Token value from the brand library (light mode). Map styles cannot read CSS variables, so we resolve them once. */
const tok = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--aid-${name}`).trim();

const STATE = {
  moving: { word: 'On plan', dot: 'ok' }, halted: { word: 'Halted', dot: 'danger' }, late: { word: 'Late', dot: 'warn' },
  planned: { word: 'Planned', dot: 'idle' }, completed: { word: 'Completed', dot: 'idle' },
} as const;
export type JourneyState = keyof typeof STATE;

/**
 * Live map (concept). MapLibre GL with an offline basemap cut from Natural Earth (public domain): roads, rivers and
 * major cities only, no shops or hospitals, no national borders. Production: self-hosted vector tiles with Survey of
 * India boundaries. One marker per journey (its lead vehicle); the selected journey is drawn in glacier.
 */
export function MapView({ journeys, vehicles, stateOf, selected, onSelect, className }: {
  journeys: Journey[]; vehicles: Vehicle[]; stateOf: (j: Journey) => JourneyState; selected: string | null; onSelect: (id: string) => void; className?: string;
}) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<MlMap | null>(null);
  const markers = useRef<Record<string, Marker>>({});
  const ready = useRef(false);

  const lead = (j: Journey) => Math.max(0, ...vehicles.filter((v) => v.journeyId === j.id).map((v) => v.progress));
  const progressOf = (j: Journey) => (j.status === 'completed' ? 1 : j.status === 'planned' ? 0 : lead(j));

  const routeData = () => ({
    type: 'FeatureCollection' as const,
    features: journeys.flatMap((j) => {
      const p = progressOf(j);
      const done = Array.from({ length: 41 }, (_, i) => pointAt(j.path, (p * i) / 40));
      const sel = j.id === selected;
      return [
        { type: 'Feature' as const, properties: { part: 'plan', sel, status: j.status }, geometry: { type: 'LineString' as const, coordinates: j.path } },
        ...(p > 0 && j.status !== 'completed' ? [{ type: 'Feature' as const, properties: { part: 'done', sel, status: j.status }, geometry: { type: 'LineString' as const, coordinates: done } }] : []),
      ];
    }),
  });

  // Create the map once.
  useEffect(() => {
    if (!el.current) return;
    const neutral = (n: number) => tok(`brand-neutral-${n}`);
    const m = new maplibregl.Map({
      container: el.current,
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
      bounds: [[75.4, 26.6], [78.3, 30.5]],
      fitBoundsOptions: { padding: 32 },
      style: {
        version: 8,
        sources: {
          base: { type: 'geojson', data: basemap as never },
          routes: { type: 'geojson', data: routeData() as never },
        },
        layers: [
          { id: 'land', type: 'background', paint: { 'background-color': neutral(100) } },
          { id: 'rivers', type: 'line', source: 'base', filter: ['==', ['get', 'kind'], 'river'], paint: { 'line-color': tok('palette-glacier-200'), 'line-width': 1.6 } },
          { id: 'roads', type: 'line', source: 'base', filter: ['==', ['get', 'kind'], 'road'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': neutral(0), 'line-width': ['match', ['get', 'class'], 'Major Highway', 3, 1.6] } },
          { id: 'roads-edge', type: 'line', source: 'base', filter: ['all', ['==', ['get', 'kind'], 'road'], ['==', ['get', 'class'], 'Major Highway']], paint: { 'line-color': neutral(300), 'line-width': 0.6, 'line-gap-width': 3 } },
          { id: 'plan', type: 'line', source: 'routes', filter: ['==', ['get', 'part'], 'plan'], layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': ['case', ['get', 'sel'], tok('palette-glacier-600'), neutral(500)], 'line-width': ['case', ['get', 'sel'], 3, 2], 'line-dasharray': [1.5, 2], 'line-opacity': ['match', ['get', 'status'], 'completed', 0.35, 'planned', 0.55, 1] } },
          { id: 'done', type: 'line', source: 'routes', filter: ['==', ['get', 'part'], 'done'], layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': ['case', ['get', 'sel'], tok('palette-glacier-700'), neutral(700)], 'line-width': ['case', ['get', 'sel'], 5, 3.5] } },
        ],
      },
    });
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    m.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left');
    m.addControl(new maplibregl.AttributionControl({ compact: true, customAttribution: 'Basemap: Natural Earth (public domain) · sample data' }));
    m.on('load', () => { ready.current = true; });
    // City labels as HTML (no font server needed, works offline).
    const shown: { lon: number; lat: number }[] = [];
    const ends = new Set(journeys.flatMap((j) => [j.from, j.to]));
    const ranked = [...(places as { name: string; lon: number; lat: number; pop: number }[])].filter((p) => p.name !== 'New Delhi')
      .sort((a, b) => Number(ends.has(b.name)) - Number(ends.has(a.name)) || b.pop - a.pop);
    for (const p of ranked) {
      if (p.pop < 450000 && !ends.has(p.name)) continue;
      // Keep labels apart: skip a city too close to one already labelled.
      if (shown.some((s) => Math.hypot(s.lon - p.lon, s.lat - p.lat) < 0.35)) continue;
      shown.push(p);
      const d = document.createElement('div');
      d.className = 'pointer-events-none flex items-center gap-1 text-[11px] font-medium text-muted-foreground';
      d.innerHTML = `<span class="size-1.5 rounded-full bg-muted-foreground/60"></span>${p.name}`;
      new maplibregl.Marker({ element: d, anchor: 'left', offset: [-3, 0] }).setLngLat([p.lon, p.lat]).addTo(m);
    }
    map.current = m;
    return () => { m.remove(); map.current = null; markers.current = {}; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Routes and journey markers follow the data and the selection.
  useEffect(() => {
    const m = map.current; if (!m) return;
    const update = () => {
      (m.getSource('routes') as maplibregl.GeoJSONSource | undefined)?.setData(routeData() as never);
      for (const j of journeys) {
        // Only journeys on the road get a marker; planned and completed ones are a faint dashed line.
        if (j.status === 'completed' || j.status === 'planned') continue;
        const s = stateOf(j);
        const at = pointAt(j.path, progressOf(j));
        const sel = j.id === selected;
        let mk = markers.current[j.id];
        if (!mk) {
          const b = document.createElement('button');
          b.type = 'button';
          b.addEventListener('click', () => onSelect(j.id));
          mk = new maplibregl.Marker({ element: b, anchor: 'left', offset: [-14, 0] }).setLngLat(at).addTo(m);
          markers.current[j.id] = mk;
        }
        const b = mk.getElement() as HTMLButtonElement;
        b.setAttribute('aria-label', `${j.id}, ${j.from} to ${j.to}, ${STATE[s].word}. Show details`);
        b.className = `flex items-center gap-1.5 rounded-full border bg-card py-0.5 pr-2.5 pl-0.5 text-xs font-medium shadow-sm outline-none transition-shadow focus-visible:ring-[3px] focus-visible:ring-ring/50 ${sel ? 'border-primary ring-2 ring-primary/25' : 'border-border hover:border-input'}`;
        // The disc carries the state (same colours as the badges); the ring marks the selection.
        const bg = s === 'halted' ? 'bg-danger text-white' : s === 'late' ? 'bg-warn text-foreground' : s === 'moving' ? 'bg-ok text-white' : 'bg-muted text-muted-foreground';
        b.innerHTML = `<span class="grid size-6 place-items-center rounded-full ${bg}"><svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 17h-2v-11a1 1 0 0 1 1 -1h9v12m-4 0h6m4 0h2v-6h-8m0 -5h5l3 5"/></svg></span><span>${j.from} → ${j.to}</span><span class="text-muted-foreground">${STATE[s].word}</span>`;
        mk.setLngLat(at);
      }
    };
    if (ready.current) update(); else m.once('load', update);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [journeys, vehicles, selected]);

  // Fly to the selected journey.
  useEffect(() => {
    const m = map.current; const j = journeys.find((x) => x.id === selected);
    if (!m || !j) return;
    const b = j.path.reduce((bb, p) => bb.extend(p), new maplibregl.LngLatBounds(j.path[0], j.path[0]));
    m.fitBounds(b, { padding: 60, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600, maxZoom: 8.5 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const active = journeys.filter((j) => j.status === 'moving' || j.status === 'halted');
  return (
    <div ref={el} className={className} role="region"
      aria-label={`Map of ${active.length} active journeys: ${active.map((j) => `${j.from} to ${j.to}, ${STATE[stateOf(j)].word}`).join('; ')}. The journeys table below lists the same information.`} />
  );
}
