/*
 * AID illustration set, style A "Line + tint" (candidate; see the Illustration styles page).
 * Rules (so anyone, or an agent, can add one that matches):
 *  - Grid: viewBox 160×100 for scenes, 96×56 for vehicles; key shapes on whole units.
 *  - Line: 2 px, round caps and joins, colour --ink (graphite 700). Same stroke as Tabler icons at 24 px × 4.
 *  - Fill: at most one flat tint (glacier 100) and white; one small accent (glacier 600) for the point of the image.
 *  - State: only when the scene is about a state, one soft state colour (warn or danger soft) on a single shape.
 *  - View: flat side or front views, no perspective, no gradients, no shadows, no people's faces.
 *  - A ground line anchors every scene. Leave 8 units of air on each side.
 */
import type { SVGProps } from 'react';

const C = {
  ink: 'var(--aid-brand-neutral-700)', soft: 'var(--aid-brand-neutral-300)', paper: 'var(--aid-brand-neutral-0)',
  tint: 'var(--aid-brand-color-primary-subtle)', accent: 'var(--aid-brand-color-data-viz-1)', ground: 'var(--aid-brand-neutral-200)',
  warn: 'var(--aid-color-feedback-warning-bg)', warnInk: 'var(--aid-color-feedback-warning-border)',
  danger: 'var(--aid-color-feedback-danger-bg)', dangerInk: 'var(--aid-color-feedback-danger-border)',
  ok: 'var(--aid-color-feedback-success-bg)', okInk: 'var(--aid-color-feedback-success-border)',
};
const line = { stroke: C.ink, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

/** Side-view truck at (x, y) = rear-bottom-left of the body; scale s. Reused by scenes. */
function Truck({ x = 0, y = 0, s = 1, body = C.tint, tanker = false }: { x?: number; y?: number; s?: number; body?: string; tanker?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
      {tanker
        ? <rect x="2" y="8" width="56" height="24" rx="12" fill={body} />
        : <rect x="2" y="4" width="56" height="30" rx="3" fill={body} />}
      <path d="M58 34V14h16l12 12v8z" fill={C.paper} />
      <path d="M62 18h10l7 8H62z" fill={C.tint} />
      <path d="M2 34h84" />
      <circle cx="18" cy="38" r="7" fill={C.paper} /><circle cx="18" cy="38" r="2" fill={C.ink} stroke="none" />
      <circle cx="72" cy="38" r="7" fill={C.paper} /><circle cx="72" cy="38" r="2" fill={C.ink} stroke="none" />
    </g>
  );
}

const SCENES = {
  /** Vehicles (96×56) */
  truck: { vb: '0 0 96 56', el: <><line x1="2" y1="52" x2="94" y2="52" stroke={C.ground} strokeWidth="2" strokeLinecap="round" /><Truck x={4} y={6} /></> },
  tanker: { vb: '0 0 96 56', el: <><line x1="2" y1="52" x2="94" y2="52" stroke={C.ground} strokeWidth="2" strokeLinecap="round" /><Truck x={4} y={6} tanker /></> },

  /** Nothing needs attention: a convoy on its route, a check over it. */
  allClear: { vb: '0 0 160 100', el: <>
    <path d="M8 86h144" stroke={C.ground} strokeWidth="2" strokeLinecap="round" />
    <path d="M14 78h64" {...line} strokeDasharray="0 8" stroke={C.soft} />
    <Truck x={34} y={44} s={0.62} />
    <Truck x={92} y={44} s={0.62} />
    <circle cx="80" cy="26" r="15" fill={C.ok} stroke={C.okInk} strokeWidth="2" />
    <path d="M73 26l5 5 9-10" {...line} stroke={C.okInk} strokeWidth="2.5" />
  </> },

  /** Planned, not departed: a calendar and the route waiting. */
  planned: { vb: '0 0 160 100', el: <>
    <path d="M8 86h144" stroke={C.ground} strokeWidth="2" strokeLinecap="round" />
    <rect x="22" y="22" width="52" height="52" rx="6" fill={C.paper} {...line} />
    <path d="M22 36h52M36 16v12M60 16v12" {...line} />
    <rect x="30" y="44" width="10" height="9" rx="2" fill={C.tint} stroke="none" /><rect x="56" y="58" width="10" height="9" rx="2" fill={C.accent} stroke="none" />
    <path d="M84 78c18 0 14-30 34-30s16 22 26 22" {...line} strokeDasharray="4 6" />
    <path d="M140 70v-20l10 5-10 5" {...line} fill={C.tint} />
  </> },

  /** Arrived: the route ends at a flag; the truck is there. */
  arrived: { vb: '0 0 160 100', el: <>
    <path d="M8 86h144" stroke={C.ground} strokeWidth="2" strokeLinecap="round" />
    <path d="M12 80h70" {...line} stroke={C.accent} strokeWidth="3" />
    <Truck x={58} y={52} s={0.6} />
    <path d="M128 80V30l20 9-20 9" {...line} fill={C.tint} />
    <circle cx="128" cy="80" r="4" fill={C.accent} stroke="none" />
  </> },

  /** A device stopped reporting: signal arcs broken over the truck. */
  signalLost: { vb: '0 0 160 100', el: <>
    <path d="M8 86h144" stroke={C.ground} strokeWidth="2" strokeLinecap="round" />
    <Truck x={38} y={46} s={0.78} />
    <path d="M100 30a14 14 0 0 1 0 20M108 22a26 26 0 0 1 0 36" {...line} strokeDasharray="5 5" />
    <circle cx="92" cy="40" r="4" fill={C.danger} stroke={C.dangerInk} strokeWidth="2" />
    <path d="M118 20l-28 40" {...line} stroke={C.dangerInk} />
  </> },

  /** Cellular lost, satellite carrying the position. */
  satellite: { vb: '0 0 160 100', el: <>
    <path d="M8 86h144" stroke={C.ground} strokeWidth="2" strokeLinecap="round" />
    <Truck x={20} y={50} s={0.66} />
    <g {...line}>
      <rect x="112" y="14" width="16" height="12" rx="2" fill={C.paper} transform="rotate(-20 120 20)" />
      <rect x="94" y="20" width="16" height="8" rx="1" fill={C.tint} transform="rotate(-20 102 24)" />
      <rect x="130" y="8" width="16" height="8" rx="1" fill={C.tint} transform="rotate(-20 138 12)" />
    </g>
    <path d="M112 34L66 56" {...line} stroke={C.accent} strokeDasharray="4 5" />
    <circle cx="64" cy="57" r="3" fill={C.accent} stroke="none" />
  </> },

  /** Maintenance due: a wrench across the engine. */
  maintenance: { vb: '0 0 160 100', el: <>
    <path d="M8 86h144" stroke={C.ground} strokeWidth="2" strokeLinecap="round" />
    <Truck x={20} y={46} s={0.78} body={C.tint} />
    <circle cx="124" cy="36" r="20" fill={C.warn} stroke={C.warnInk} strokeWidth="2" />
    <path d="M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5" {...line} strokeWidth={1.6} transform="translate(111.4 23.4) scale(1.05)" />
  </> },

  /** A search or filter with no result: a pin over an empty grid. */
  noResults: { vb: '0 0 160 100', el: <>
    <path d="M30 84l20-50h60l20 50z" fill={C.paper} {...line} />
    <path d="M40 60h80M45 47h70M70 34l-8 50M90 34l8 50" stroke={C.ground} strokeWidth="2" strokeLinecap="round" />
    <path d="M80 18a12 12 0 0 1 12 12c0 10-12 22-12 22S68 40 68 30a12 12 0 0 1 12-12z" fill={C.tint} {...line} />
    <circle cx="80" cy="30" r="4" fill={C.accent} stroke="none" />
  </> },

  /** The live connection to the server dropped (the screen's own data). */
  offline: { vb: '0 0 160 100', el: <>
    <path d="M8 86h144" stroke={C.ground} strokeWidth="2" strokeLinecap="round" />
    <rect x="22" y="30" width="40" height="46" rx="5" fill={C.paper} {...line} />
    <path d="M30 42h24M30 52h24M30 62h14" stroke={C.ground} strokeWidth="2" strokeLinecap="round" />
    <rect x="102" y="38" width="36" height="38" rx="5" fill={C.tint} {...line} />
    <circle cx="120" cy="56" r="5" fill={C.accent} stroke="none" />
    <path d="M66 56h32" {...line} strokeDasharray="3 6" />
    <circle cx="82" cy="56" r="9" fill={C.warn} stroke={C.warnInk} strokeWidth="2" />
    <path d="M82 51v6m0 3.5v.5" {...line} />
  </> },
} as const;

export type IllustrationName = keyof typeof SCENES;
export const illustrationNames = Object.keys(SCENES) as IllustrationName[];

/** One illustration. Decorative by default; pass `title` when it carries meaning not said in text next to it. */
export function Illustration({ name, title, ...props }: { name: IllustrationName; title?: string } & SVGProps<SVGSVGElement>) {
  const s = SCENES[name];
  return (
    <svg viewBox={s.vb} fill="none" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} {...props}>
      {title && <title>{title}</title>}
      {s.el}
    </svg>
  );
}
