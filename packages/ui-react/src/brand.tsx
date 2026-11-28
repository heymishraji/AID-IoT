/*
 * AID brand marks, lockups and the loader. Geometry is generated (src/brand-geometry.ts from scripts/aid-mark.py in
 * the AID workspace) so both brands share one construction. Colours are the founders' original AID colours and are
 * the only literal colours allowed in this package.
 */
import * as React from 'react';
import { cn } from 'cn';
import { MARK_COLOURS, MARK_GEOMETRY } from './brand-geometry';

export type AidBrand = 'aid-iot' | 'aid-defence';
export type MarkPaint = 'colour' | 'mono' | 'reverse';

/** The mark. Below 24 px it switches to the small master automatically. `paint` mono follows the text colour. */
export function AidMark({ brand, size = 32, paint = 'colour', title, className }: { brand: AidBrand; size?: number; paint?: MarkPaint; title?: string; className?: string }) {
  const g = MARK_GEOMETRY[brand][size < 24 ? 'small' : 'regular'];
  const fill = (k: string) => (paint === 'colour' ? MARK_COLOURS[k as keyof typeof MARK_COLOURS] : paint === 'reverse' ? '#FFFFFF' : 'currentColor');
  return (
    <svg data-slot="aid-mark" viewBox="4 6 112 104" width={size} height={(size * 104) / 112} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} className={cn('shrink-0', className)}>
      {title && <title>{title}</title>}
      {g.links.map((l) => <path key={l.key} d={l.d} fill={fill(l.key)} />)}
      {g.nodes.map((n) => <circle key={n.key} cx={n.cx} cy={n.cy} r={n.r} fill={fill(n.key)} />)}
    </svg>
  );
}

/**
 * Lockup: mark + wordmark. "AID" is shared; the descriptor carries the brand's voice:
 * AID IoT — sentence-case "IoT" in Archivo Regular (approachable); AID Defence — "DEFENCE" in Archivo SemiBold caps,
 * tracked +12 %, cap height matched to the x-height of "AID" (precise, quiet).
 */
export function AidLockup({ brand, height = 32, layout = 'horizontal', paint = 'colour', product, className }: {
  brand: AidBrand; height?: number; layout?: 'horizontal' | 'stacked'; paint?: MarkPaint; product?: string; className?: string;
}) {
  const ink = paint === 'reverse' ? 'text-white' : 'text-foreground';
  const word = (
    <span className={cn('flex items-baseline whitespace-nowrap leading-none', ink)} style={{ fontSize: height * 0.62 }}>
      <span className="font-bold tracking-[-0.01em]">AID</span>
      {brand === 'aid-iot'
        ? <span className="ml-[0.22em] font-normal tracking-[-0.01em]">IoT</span>
        : <span className="ml-[0.32em] font-semibold tracking-[0.12em]" style={{ fontSize: '0.66em' }}>DEFENCE</span>}
    </span>
  );
  return (
    <span data-slot="aid-lockup" aria-label={brand === 'aid-iot' ? 'AID IoT' : 'AID Defence'} role="img"
      className={cn('inline-flex', layout === 'horizontal' ? 'items-center' : 'flex-col items-center', className)} style={{ gap: height * (layout === 'horizontal' ? 0.32 : 0.22) }}>
      <AidMark brand={brand} size={layout === 'horizontal' ? height * 1.08 : height * 1.6} paint={paint} />
      {product
        ? <span className="flex flex-col gap-1" style={{ gap: height * 0.1 }}>{word}<span className={cn('leading-none font-medium', paint === 'reverse' ? 'text-white/80' : 'text-muted-foreground')} style={{ fontSize: height * 0.36 }}>{product}</span></span>
        : word}
    </span>
  );
}

/**
 * Loader "Fix": the mark's three nodes light in turn and the links close the triangle, the way a receiver gets a
 * position fix from three signals. For waits over about a second where the whole view is loading.
 * Inline waits (a button, a row) use Spinner instead. Reduced motion: the mark rests, the label carries the state.
 */
export function AidLoader({ brand, size = 48, label = 'Loading', className }: { brand: AidBrand; size?: number; label?: string; className?: string }) {
  const g = MARK_GEOMETRY[brand][size < 24 ? 'small' : 'regular'];
  const id = React.useId().replace(/:/g, '');
  const order = { T: 0, L: 1, R: 2, TL: 1, LR: 2, TR: 3 } as const;
  return (
    <span data-slot="aid-loader" role="status" className={cn('inline-flex flex-col items-center gap-3 text-sm text-muted-foreground', className)}>
      <style>{`
        .l${id} .n{animation:aidNode${id} 1.8s cubic-bezier(.2,.7,.2,1) infinite both;transform-box:fill-box;transform-origin:center}
        .l${id} .k{animation:aidLink${id} 1.8s cubic-bezier(.2,.7,.2,1) infinite both}
        @keyframes aidNode${id}{0%{opacity:.18;transform:scale(.7)}14%,72%{opacity:1;transform:scale(1)}100%{opacity:.18;transform:scale(.7)}}
        @keyframes aidLink${id}{0%,10%{opacity:0}28%,72%{opacity:1}100%{opacity:0}}
        @media (prefers-reduced-motion: reduce){.l${id} .n,.l${id} .k{animation:none;opacity:1;transform:none}}
      `}</style>
      <svg viewBox="4 6 112 104" width={size} height={(size * 104) / 112} aria-hidden className={`l${id}`}>
        {g.links.map((l) => <path key={l.key} className="k" style={{ animationDelay: `${order[l.key as keyof typeof order] * 0.14}s` }} d={l.d} fill={MARK_COLOURS[l.key as keyof typeof MARK_COLOURS]} />)}
        {g.nodes.map((n) => <circle key={n.key} className="n" style={{ animationDelay: `${order[n.key as keyof typeof order] * 0.14}s` }} cx={n.cx} cy={n.cy} r={n.r} fill={MARK_COLOURS[n.key as keyof typeof MARK_COLOURS]} />)}
      </svg>
      <span>{label}</span>
    </span>
  );
}

/** Spinner for inline waits (inside a button, a table row). Neutral, current colour, 16 px by default. */
export function Spinner({ className, label = 'Loading' }: { className?: string; label?: string }) {
  return (
    <svg data-slot="spinner" role="status" aria-label={label} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      className={cn('size-4 animate-spin motion-reduce:animate-none', className)}>
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  );
}
