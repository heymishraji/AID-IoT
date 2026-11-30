import { values } from '@aid/brand-library/dist/aid-iot/js/tokens.js';
import { values as defenceValues } from '@aid/brand-library/dist/aid-defence/js/tokens.js';

/* Brand colours as hex, for code that cannot read CSS variables (WebGL shaders). They come from the brand library's
   generated values, so a brand change reaches every shader. Plain module (no 'use client'): safe on the server. */
const V = (values as unknown as Record<string, Record<string, string>>).light;
export const BRAND_HEX = {
  white: V['palette-ink-0'], card: V['palette-ink-100'], card2: V['palette-ink-50'], ink: V['palette-ink-950'], ink9: V['palette-ink-900'],
  orange: V['color-mark-orange-500'], green: V['color-mark-green-500'], blue: V['color-mark-blue-500'],
  signal50: V['palette-signal-50'], signal100: V['palette-signal-100'], signal200: V['palette-signal-200'], signal300: V['palette-signal-300'], signal400: V['palette-signal-400'],
};

/* The second brand's hex values (Graphite & Glacier), for the same reason. */
const D = (defenceValues as unknown as Record<string, Record<string, string>>).light;
export const DEFENCE_HEX = {
  white: D['palette-graphite-0'], card: D['palette-graphite-100'], card2: D['palette-graphite-50'], ink: D['palette-graphite-950'], ink9: D['palette-graphite-900'], ink10: D['palette-graphite-1000'],
  glacier50: D['palette-glacier-50'], glacier100: D['palette-glacier-100'], glacier200: D['palette-glacier-200'], glacier300: D['palette-glacier-300'], glacier500: D['palette-glacier-500'], glacier700: D['palette-glacier-700'],
};

/** Blend two hex colours: t = 0 gives a, t = 1 gives b. */
export function mixHex(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
