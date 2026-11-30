/* Shader colours, read from the brand library's generated values so a brand change reaches every shader.
   Plain module (no 'use client') so server and client components can both use it. */
import { values } from '@aid/brand-library/dist/aid-iot/js/tokens.js';

const V = (values as Record<string, Record<string, string>>).light;
export const C = {
  white: V['palette-ink-0'], card: V['palette-ink-100'], card2: V['palette-ink-50'], ink: V['palette-ink-950'], ink9: V['palette-ink-900'],
  orange: V['color-mark-orange-500'], green: V['color-mark-green-500'], blue: V['color-mark-blue-500'],
  signal200: V['palette-signal-200'], signal50: V['palette-signal-50'], signal100: V['palette-signal-100'], signal300: V['palette-signal-300'], signal400: V['palette-signal-400'],
};
/** Mix a colour towards another (t = 0 keeps a, 1 gives b). */
export function mix(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

