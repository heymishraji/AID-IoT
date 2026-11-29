/* Isometric line-drawing kit (SKILL.md §12, §14). True isometric projection: 30° axes, one vertical axis,
 * so an exploded view is a pure vertical move. Parts are boxes drawn as three faces with one ink weight;
 * fills are flat token tints, copper only on the part the reader should look at first. */
import type { ReactNode } from 'react';

const C = Math.cos(Math.PI / 6);
const S = 0.5;
export const iso = (x: number, y: number, z: number): [number, number] => [(x - y) * C, (x + y) * S - z];
const pts = (list: [number, number, number][]) => list.map(([x, y, z]) => iso(x, y, z).map((n) => n.toFixed(1)).join(',')).join(' ');

export type Tone = 'plain' | 'accent' | 'quiet';
const FILL: Record<Tone, [string, string, string]> = {
  // [top, left, right]
  plain: ['var(--aid-color-surface-default)', 'var(--aid-color-surface-sunken)', 'var(--aid-color-border-subtle)'],
  quiet: ['var(--aid-color-surface-sunken)', 'var(--aid-color-border-subtle)', 'var(--aid-color-neutral-300)'],
  accent: ['var(--aid-brand-color-primary-subtle)', 'color-mix(in oklab, var(--aid-brand-color-primary-subtle), var(--aid-brand-color-primary-base) 22%)', 'color-mix(in oklab, var(--aid-brand-color-primary-subtle), var(--aid-brand-color-primary-base) 38%)'],
};

export function Box({ x = 0, y = 0, z = 0, w, d, h, tone = 'plain', children }: {
  x?: number; y?: number; z?: number; w: number; d: number; h: number; tone?: Tone; children?: ReactNode;
}) {
  const [x1, y1, z1] = [x + w, y + d, z + h];
  const [top, left, right] = FILL[tone];
  const stroke = tone === 'accent' ? 'var(--aid-brand-color-primary-base)' : 'var(--aid-color-text-primary)';
  return (
    <g stroke={stroke} strokeWidth={1.4} strokeLinejoin="round" strokeLinecap="round">
      <polygon points={pts([[x, y1, z], [x1, y1, z], [x1, y1, z1], [x, y1, z1]])} fill={left} />
      <polygon points={pts([[x1, y, z], [x1, y1, z], [x1, y1, z1], [x1, y, z1]])} fill={right} />
      <polygon points={pts([[x, y, z1], [x1, y, z1], [x1, y1, z1], [x, y1, z1]])} fill={top} />
      {children}
    </g>
  );
}

/** A flat rectangle on a horizontal plane (windows, labels, ports). */
export function Plate({ x, y, z, w, d, fill = 'none', dashed = false }: { x: number; y: number; z: number; w: number; d: number; fill?: string; dashed?: boolean }) {
  return <polygon points={pts([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]])} fill={fill} strokeWidth={0.8} strokeDasharray={dashed ? '3 3' : undefined} />;
}

/** An ellipse lying on a horizontal plane (screw holes, LEDs). */
export function Dot({ x, y, z, r, fill = 'none' }: { x: number; y: number; z: number; r: number; fill?: string }) {
  const [cx, cy] = iso(x, y, z);
  return <ellipse cx={cx} cy={cy} rx={r * 1.22} ry={r * 0.7} fill={fill} strokeWidth={0.8} />;
}

/** Leader line from a point on the drawing to a label on the right. */
export function Label({ from, toX, text, show }: { from: [number, number]; toX: number; text: string; show: boolean }) {
  const [fx, fy] = from;
  return (
    <g className="iso-fade" style={{ opacity: show ? 1 : 0 }}>
      <polyline points={`${fx},${fy} ${toX - 8},${fy}`} fill="none" stroke="var(--aid-color-border-strong)" strokeWidth={0.8} />
      <circle cx={fx} cy={fy} r={2.5} fill="var(--aid-color-text-primary)" />
      <text x={toX} y={fy + 4} fontSize="0.8125rem" fontFamily="var(--aid-font-family-sans)" fill="var(--aid-color-text-primary)">{text}</text>
    </g>
  );
}
