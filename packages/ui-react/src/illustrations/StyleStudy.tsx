/*
 * Illustration style study: the same three scenes drawn in four candidate languages, so the owner can choose by
 * looking. Scenes: convoy on route (all clear), tracker signal lost, maintenance due. All colours are tokens.
 */
import type { ReactNode } from 'react';
import { Illustration } from './Illustration';

const ink = 'var(--aid-brand-neutral-700)', soft = 'var(--aid-brand-neutral-300)', faint = 'var(--aid-brand-neutral-200)', paper = 'var(--aid-brand-neutral-0)';
const g50 = 'var(--aid-brand-neutral-50)', g100 = 'var(--aid-brand-neutral-100)';
const t100 = 'var(--aid-brand-color-primary-subtle)', t200 = 'var(--aid-brand-color-data-viz-3)', t300 = 'var(--aid-brand-color-primary-dark-base)', t500 = 'var(--aid-brand-color-data-viz-1)', t600 = 'var(--aid-brand-color-primary-base)', t700 = 'var(--aid-brand-color-primary-hover)';
const dangerInk = 'var(--aid-color-feedback-danger-border)', warnInk = 'var(--aid-color-feedback-warning-border)', warn = 'var(--aid-color-feedback-warning-bg)';
const L = { stroke: ink, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
const svg = (children: ReactNode) => <svg viewBox="0 0 160 100" className="h-auto w-full" aria-hidden>{children}</svg>;

/* ---------- B · Signal schematic: nodes, links, routes ---------- */
const gridDots = <g fill={faint}>{Array.from({ length: 9 }, (_, i) => Array.from({ length: 5 }, (_, k) => <circle key={`${i}-${k}`} cx={16 + i * 16} cy={18 + k * 16} r="1" />))}</g>;
const B = {
  route: svg(<>{gridDots}
    <path d="M16 74h32l24-24h40l32-32" {...L} />
    {[[16, 74], [72, 50], [144, 18]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" {...L} fill={paper} />)}
    <path d="M48 74l24-24h18" {...L} stroke={t600} strokeWidth="3" />
    {[[80, 50], [90, 50], [100, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill={t600} />)}
    <path d="M112 50h-6" {...L} strokeDasharray="2 4" />
  </>),
  lost: svg(<>{gridDots}
    <rect x="108" y="14" width="24" height="16" rx="3" {...L} fill={paper} />
    <path d="M104 22h-8M136 22h8" {...L} />
    <path d="M44 72L72 51" {...L} stroke={t600} strokeDasharray="4 4" />
    <path d="M92 37L116 30" {...L} strokeDasharray="4 4" />
    <path d="M76 40l8 10M84 36l8 10" {...L} stroke={dangerInk} />
    <circle cx="40" cy="74" r="7" fill={t600} />
    <circle cx="40" cy="74" r="13" {...L} stroke={t300} strokeDasharray="3 4" />
  </>),
  service: svg(<>{gridDots}
    <path d="M24 70h112" {...L} stroke={soft} />
    {[40, 64, 88, 112].map((x) => <path key={x} d={`M${x} 66v8`} {...L} stroke={soft} />)}
    <path d="M24 70h64" {...L} stroke={t600} strokeWidth="3" />
    <circle cx="88" cy="70" r="5" fill={t600} />
    <circle cx="112" cy="70" r="7" fill={warn} stroke={warnInk} strokeWidth="2" />
    <path d="M112 62V40" {...L} strokeDasharray="2 3" />
    <rect x="96" y="20" width="32" height="20" rx="4" {...L} fill={paper} />
    <path d="M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5" {...L} strokeWidth="2.4" transform="translate(105.5 23.5) scale(0.55)" />
  </>),
};

/* ---------- C · Technical isometric ---------- */
const c30 = 0.866;
/** Isometric box: (x, y) is the bottom front corner; w along the right axis, d along the left, h up. */
function IsoBox({ x, y, w, d, h, top = paper, left = g50, right = g100 }: { x: number; y: number; w: number; d: number; h: number; top?: string; left?: string; right?: string }) {
  const R = (n: number) => [n * c30, -n * 0.5]; const Lf = (n: number) => [-n * c30, -n * 0.5];
  const p = (pts: number[][]) => pts.map(([a, b]) => `${(x + a).toFixed(1)},${(y + b).toFixed(1)}`).join(' ');
  const [rw, rh] = R(w); const [ld, lh] = Lf(d);
  return <g stroke={ink} strokeWidth="1.5" strokeLinejoin="round">
    <polygon points={p([[0, 0], [rw, rh], [rw, rh - h], [0, -h]])} fill={right} />
    <polygon points={p([[0, 0], [ld, lh], [ld, lh - h], [0, -h]])} fill={left} />
    <polygon points={p([[0, -h], [rw, rh - h], [rw + ld, rh + lh - h], [ld, lh - h]])} fill={top} />
  </g>;
}
const road = <polygon points="10,82 90,36 150,70 70,116" fill={g100} stroke={soft} strokeWidth="1.5" />;
const C = {
  route: svg(<>{road}<path d="M40 79l50-29" stroke={paper} strokeWidth="2" strokeDasharray="6 6" />
    <IsoBox x={66} y={78} w={30} d={12} h={14} top={t100} right={t200} left={t100} />
    <IsoBox x={92} y={63} w={10} d={12} h={11} />
    <IsoBox x={44} y={92} w={18} d={12} h={12} top={t100} right={t200} left={t100} /></>),
  lost: svg(<>{road}<IsoBox x={70} y={84} w={30} d={14} h={16} top={t100} right={t200} left={t100} />
    <path d="M108 30a12 12 0 0 1 0 18M116 23a24 24 0 0 1 0 32" fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 4" />
    <path d="M124 22l-26 34" stroke={dangerInk} strokeWidth="2" strokeLinecap="round" /></>),
  service: svg(<>{road}<IsoBox x={60} y={86} w={32} d={14} h={16} top={t100} right={t200} left={t100} />
    <IsoBox x={98} y={72} w={18} d={14} h={6} top={warn} right={warn} left={warn} />
    <path d="M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="translate(109 12) scale(0.75)" />
    <path d="M118 36v26" stroke={ink} strokeWidth="1.5" strokeDasharray="2 3" /></>),
};

/* ---------- D · Soft duotone shapes ---------- */
const D = {
  route: svg(<><rect x="10" y="66" width="140" height="16" rx="8" fill={g100} />
    <rect x="40" y="44" width="40" height="22" rx="6" fill={t500} /><rect x="80" y="50" width="16" height="16" rx="5" fill={t300} />
    <circle cx="52" cy="68" r="6" fill={t700} /><circle cx="84" cy="68" r="6" fill={t700} />
    <circle cx="128" cy="30" r="14" fill={t100} /><rect x="121" y="28" width="14" height="4" rx="2" fill={t600} transform="rotate(45 128 30)" /></>),
  lost: svg(<><rect x="10" y="74" width="140" height="10" rx="5" fill={g100} />
    <rect x="36" y="40" width="44" height="34" rx="10" fill={t500} /><circle cx="58" cy="57" r="7" fill={t100} />
    <rect x="94" y="30" width="10" height="34" rx="5" fill={t200} /><rect x="110" y="22" width="10" height="42" rx="5" fill={t100} />
    <circle cx="130" cy="28" r="10" fill="var(--aid-color-feedback-danger-bg)" /><rect x="125" y="27" width="10" height="3" rx="1.5" fill={dangerInk} /></>),
  service: svg(<><rect x="10" y="74" width="140" height="10" rx="5" fill={g100} />
    <rect x="28" y="44" width="56" height="30" rx="8" fill={t500} /><circle cx="42" cy="76" r="6" fill={t700} /><circle cx="72" cy="76" r="6" fill={t700} />
    <circle cx="118" cy="44" r="22" fill={warn} /><rect x="104" y="42" width="26" height="6" rx="3" fill={warnInk} transform="rotate(-45 118 44)" />
    <circle cx="127" cy="35" r="6" fill={warnInk} /></>),
};

/* ---------- A · Line + tint (built set) ---------- */
const A = {
  route: <Illustration name="allClear" className="h-auto w-full" />,
  lost: <Illustration name="signalLost" className="h-auto w-full" />,
  service: <Illustration name="maintenance" className="h-auto w-full" />,
};

export const STYLES = [
  { id: 'A', name: 'Line + tint', set: A, summary: 'Objects drawn like our icons, scaled up: 2 px round line, one glacier tint, one accent. Side views, a ground line.',
    good: 'Matches Tabler icons exactly; explains objects (truck, device, calendar) instantly; easy to extend.', risk: 'Shows things more than relationships; can look like "a big icon" if overused.', fit: 5, explains: 4, repro: 5, generic: 'Low' },
  { id: 'B', name: 'Signal schematic', set: B, summary: 'Relationships as diagrams: nodes, links and routes on a dotted grid. Solid = live, dashed = expected or lost, a break = failure.',
    good: 'Explains state and connection (link lost, convoy on route) better than any other; looks like our own map and network views.', risk: 'Cold on its own; a single object still needs a pictogram.', fit: 5, explains: 5, repro: 5, generic: 'Very low' },
  { id: 'C', name: 'Technical isometric', set: C, summary: 'Blueprint-like 30° drawings with three shaded faces and one accent part.',
    good: 'Strong for hardware anatomy and installation on datasheets.', risk: 'Hard to keep consistent by hand; clashes with flat UI icons; drifts into isometric stock; weak below 160 px.', fit: 2, explains: 3, repro: 2, generic: 'High' },
  { id: 'D', name: 'Soft duotone shapes', set: D, summary: 'Filled rounded shapes in two glacier tints, no lines.',
    good: 'Friendly; good for onboarding moments.', risk: 'Reads consumer, not defence; closest to generic SaaS illustration; meaning gets vague.', fit: 2, explains: 2, repro: 4, generic: 'Very high' },
] as const;
