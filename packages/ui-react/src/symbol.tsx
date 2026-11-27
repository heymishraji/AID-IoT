import { useMemo } from 'react';
import ms from 'milsymbol';
import { readToken, useTheme } from './theme';

export type Affiliation = 'friend' | 'hostile' | 'neutral' | 'unknown';

/** The symbol as an SVG string, coloured from the current mode's tokens. Call again after a mode change. */
export function symbolSvg(sidc: string, { affiliation = 'friend', size = 28, designation }: { affiliation?: Affiliation; size?: number; designation?: string } = {}): string {
  const fill = (a: Affiliation) => readToken(`symbology-affiliation-${a}-fill`) || undefined;
  const frame = readToken(`symbology-affiliation-${affiliation}-frame`) || readToken('color-text-primary');
  const colors = { Friend: fill('friend'), Hostile: fill('hostile'), Neutral: fill('neutral'), Unknown: fill('unknown'), Suspect: fill('hostile'), Civilian: fill('neutral') };
  const frames = { Friend: frame, Hostile: frame, Neutral: frame, Unknown: frame, Suspect: frame, Civilian: frame };
  return new ms.Symbol(sidc, {
    size, uniqueDesignation: designation, colorMode: colors as never, frameColor: frames as never, iconColor: frame,
    infoColor: readToken('color-text-primary'), outlineWidth: 0, fontfamily: 'Atkinson Hyperlegible Next, sans-serif',
  }).asSVG();
}

/** The symbol as a data URI, for <image> inside an SVG map or a map library's sprite. */
export const symbolDataUri = (sidc: string, opts?: Parameters<typeof symbolSvg>[1]) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(symbolSvg(sidc, opts))}`;

/**
 * A tactical symbol (MIL-STD-2525 / APP-6) rendered by milsymbol, coloured from the protected symbology tokens of
 * the current mode, so night mode dims it with everything else. Units on maps and in lists always use this, never a
 * UI icon. `sidc` is the symbol identification code; the affiliation letter in it must match `affiliation`.
 */
export function UnitSymbol({ sidc, affiliation = 'friend', size = 28, designation, label, className }: {
  sidc: string; affiliation?: Affiliation; size?: number; designation?: string; label?: string; className?: string;
}) {
  const { appliedKey } = useTheme();
  // appliedKey: recompute once a new mode is on <html>, because the colours come from CSS.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const svg = useMemo(() => symbolSvg(sidc, { affiliation, size, designation }), [sidc, affiliation, size, designation, appliedKey]);
  return <span className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
    style={{ display: 'inline-flex', lineHeight: 0 }} dangerouslySetInnerHTML={{ __html: svg }} />;
}
