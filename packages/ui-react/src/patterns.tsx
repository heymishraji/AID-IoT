/*
 * AID patterns: components shadcn/ui does not ship, built on its rules so they look native:
 * `data-slot` on every part, `cn()` for classes, `cva` for variants, only theme variables (bg-card, text-muted-foreground,
 * border, ring, the AID state colours ok / warn / danger / info / idle), shadcn's radius, ring and type sizes.
 * See research 12 (component inventory) for why each exists.
 */
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { Icon, type IconName } from './icons';

/* ------------------------------------------------------------------ StatusDot */

export const toneDot = cva('size-2 shrink-0 rounded-full', {
  variants: {
    tone: { ok: 'bg-ok', warn: 'bg-warn', danger: 'bg-danger', info: 'bg-info', idle: 'bg-idle', brand: 'bg-primary' },
  },
  defaultVariants: { tone: 'idle' },
});
export type Tone = NonNullable<VariantProps<typeof toneDot>['tone']>;

/** A state as a dot and a word. Colour is never the only signal: the label is required. */
export function StatusDot({ tone, children, className, ...props }: React.ComponentProps<'span'> & VariantProps<typeof toneDot>) {
  return (
    <span data-slot="status-dot" className={cn('inline-flex items-center gap-1.5 text-sm', className)} {...props}>
      <span aria-hidden className={toneDot({ tone })} />
      {children}
    </span>
  );
}

/** A soft state badge (Badge-sized) for table cells and cards. */
export const stateBadge = cva('inline-flex w-fit shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap [&>svg]:size-3.5', {
  variants: {
    tone: {
      ok: 'border-ok/30 bg-ok-soft text-ok-foreground',
      warn: 'border-warn/40 bg-warn-soft text-warn-foreground',
      danger: 'border-danger/30 bg-danger-soft text-danger-foreground',
      info: 'border-info/30 bg-info-soft text-info-foreground',
      idle: 'border-border bg-muted text-muted-foreground',
      brand: 'border-primary/20 bg-brand-soft text-primary',
    },
  },
  defaultVariants: { tone: 'idle' },
});
export function StateBadge({ tone, icon, children, className, ...props }: React.ComponentProps<'span'> & VariantProps<typeof stateBadge> & { icon?: IconName }) {
  return (
    <span data-slot="state-badge" className={cn(stateBadge({ tone }), className)} {...props}>
      {icon && <Icon name={icon} />}{children}
    </span>
  );
}

/* ------------------------------------------------------------------ StatusBar */

export interface Segment { value: number; tone: Tone; label: string }

/** State distribution as one bar (CloudWatch pattern). Same height and radius as shadcn Progress. */
export function StatusBar({ segments, legend = true, className }: { segments: Segment[]; legend?: boolean; className?: string }) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const summary = segments.map((s) => `${s.value} ${s.label}`).join(', ');
  return (
    <div data-slot="status-bar" className={cn('flex flex-col gap-2', className)}>
      <div role="img" aria-label={summary} className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-muted">
        {segments.filter((s) => s.value > 0).map((s) => (
          <span key={s.label} className={cn(toneDot({ tone: s.tone }), 'h-full rounded-none first:rounded-l-full last:rounded-r-full')} style={{ width: `${(s.value / total) * 100}%` }} />
        ))}
      </div>
      {legend && (
        <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {segments.map((s) => (
            <li key={s.label} className="inline-flex items-center gap-1.5"><span aria-hidden className={toneDot({ tone: s.tone })} /><span className="font-data text-foreground">{s.value}</span> {s.label}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ StatCard */

/** One question, its answer and its breakdown (Twingate / Vercel pattern). Built on shadcn Card markup. */
export function StatCard({ title, icon, value, unit, context, tone, children, href, linkLabel = 'View', className }: {
  title: string; icon?: IconName; value: React.ReactNode; unit?: string; context?: React.ReactNode; tone?: Tone;
  children?: React.ReactNode; href?: string; linkLabel?: string; className?: string;
}) {
  return (
    <div data-slot="card" className={cn('flex flex-col gap-3 rounded-xl border bg-card px-6 py-5 text-card-foreground shadow-xs', className)}>
      <div className="flex min-h-7 items-center gap-2 text-sm">
        {icon && <Icon name={icon} className="size-4 text-muted-foreground" />}
        <h2 className="font-semibold">{title}</h2>
        {href && <a href={href} className="-mr-2 ml-auto inline-flex min-h-7 items-center gap-0.5 rounded-md px-2 text-xs font-medium text-primary hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">{linkLabel}<Icon name="next" className="size-3.5" /></a>}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className={cn('font-data text-3xl font-semibold tracking-tight', tone === 'danger' && 'text-danger-foreground', tone === 'warn' && 'text-warn-foreground')}>{value}</span>
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </div>
      {context && <p className="text-sm text-muted-foreground">{context}</p>}
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ Freshness */

/** Age of the data: quiet when fresh, words when it is not. */
export function Freshness({ seconds, interval = 10, className }: { seconds: number; interval?: number; className?: string }) {
  const state: Tone = seconds <= interval * 2 ? 'ok' : seconds <= interval * 6 ? 'warn' : 'danger';
  const age = seconds < 60 ? `${Math.round(seconds)} s` : seconds < 3600 ? `${Math.floor(seconds / 60)} min` : `${Math.floor(seconds / 3600)} h`;
  return (
    <span data-slot="freshness" className={cn('inline-flex items-center gap-1.5 text-xs text-muted-foreground', state !== 'ok' && 'font-medium text-foreground', className)}>
      <span aria-hidden className={toneDot({ tone: state })} />
      {state === 'ok' ? (seconds < 5 ? 'Updated just now' : `Updated ${age} ago`) : state === 'warn' ? `Delayed · ${age}` : `No data · ${age}`}
    </span>
  );
}

/* ------------------------------------------------------------------ MilestoneTrack */

export interface Milestone { label: string; at: number; kind?: 'start' | 'checkpoint' | 'halt' | 'end' }

/**
 * Progress along a route as milestones (DoorDash / Urban Outfitters pattern): a Progress-style track, checkpoints as
 * dots (filled when passed), and the convoy as a marker. `progress` and `at` are 0–1. Tone colours the travelled part.
 */
export function MilestoneTrack({ stops, progress, tone = 'brand', labels = 'ends', className }: {
  stops: Milestone[]; progress: number; tone?: 'brand' | 'ok' | 'warn' | 'danger' | 'idle'; labels?: 'none' | 'ends' | 'all'; className?: string;
}) {
  const p = Math.max(0, Math.min(1, progress));
  const fill = { brand: 'bg-primary', ok: 'bg-ok', warn: 'bg-warn', danger: 'bg-danger', idle: 'bg-idle' }[tone];
  const next = stops.find((s) => s.at > p);
  const passed = stops.filter((s) => s.at <= p).length;
  // Hide the next-checkpoint label when it would collide with an end label.
  const nearEnd = (s: Milestone) => labels === 'ends' && s !== stops[0] && s !== stops[stops.length - 1] && (s.at < 0.14 || s.at > 0.86);
  return (
    <div data-slot="milestone-track" className={cn('relative w-full', labels !== 'none' ? 'pb-5' : '', className)}>
      <span className="sr-only">{`${passed} of ${stops.length} checkpoints passed${next ? `, next ${next.label}` : ', arrived'}.`}</span>
      <div className="relative h-5" aria-hidden>
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-muted" />
        <div className={cn('absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full', fill)} style={{ width: `${p * 100}%` }} />
        {stops.map((s) => (
          <span key={s.label} title={s.label} aria-hidden
            className={cn('absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-card',
              s.at <= p ? cn('border-transparent', fill) : s === next ? 'border-foreground' : 'border-input',
              s.kind === 'halt' && 'rounded-[3px]')}
            style={{ left: `${s.at * 100}%` }} />
        ))}
        <span aria-hidden className={cn('absolute top-1/2 grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-primary-foreground ring-2 ring-card', fill)} style={{ left: `${p * 100}%` }}>
          <Icon name="vehicle" className="size-3" />
        </span>
      </div>
      {labels !== 'none' && (
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-4 text-xs leading-4 text-muted-foreground">
          {stops.filter((s, i) => labels === 'all' || i === 0 || i === stops.length - 1 || (s === next && !nearEnd(s))).map((s, i, arr) => (
            <span key={s.label} className={cn('absolute whitespace-nowrap', s === next && 'font-medium text-foreground', i === 0 ? 'left-0' : i === arr.length - 1 && s.at === 1 ? 'right-0' : '-translate-x-1/2')}
              style={i === 0 || (i === arr.length - 1 && s.at === 1) ? undefined : { left: `${s.at * 100}%` }}>{s.label}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ Timeline */

export interface TimelineItem { id: string; time: string; title: React.ReactNode; detail?: React.ReactNode; icon: IconName; tone?: Tone }

/** Events in time order with an icon column (Urban Outfitters / Twingate pattern). */
export function Timeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  return (
    <ol data-slot="timeline" className={cn('flex flex-col', className)}>
      {items.map((it, i) => (
        <li key={it.id} className="relative grid grid-cols-[auto_1fr] gap-x-3 pb-4 last:pb-0">
          {i < items.length - 1 && <span aria-hidden className="absolute top-7 bottom-0 left-[13px] w-px bg-border" />}
          <span className={cn('grid size-7 place-items-center rounded-full border bg-card',
            it.tone === 'danger' && 'border-danger/30 bg-danger-soft text-danger-foreground', it.tone === 'warn' && 'border-warn/40 bg-warn-soft text-warn-foreground',
            it.tone === 'ok' && 'border-ok/30 bg-ok-soft text-ok-foreground', (!it.tone || it.tone === 'idle' || it.tone === 'info' || it.tone === 'brand') && 'text-muted-foreground')}>
            <Icon name={it.icon} className="size-3.5" />
          </span>
          <div className="min-w-0 pt-0.5">
            <p className="text-sm font-medium leading-snug">{it.title}</p>
            <p className="text-xs text-muted-foreground"><span className="font-data">{it.time}</span>{it.detail && <> · {it.detail}</>}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ ScheduleTimeline */

export interface ScheduleRow { id: string; label: string; sublabel?: string; start: number; end: number; state: 'done' | 'active' | 'late' | 'halted' | 'planned' }

/**
 * A day as a resource timeline (Deputy / Square pattern): one row per journey, a bar from departure to arrival, a
 * "now" line. Hours are decimal (e.g. 13.5 = 13:30). Bars are buttons when `onSelect` is given.
 */
export function ScheduleTimeline({ rows, from = 0, to = 24, now, onSelect, selected, className }: {
  rows: ScheduleRow[]; from?: number; to?: number; now: number; onSelect?: (id: string) => void; selected?: string | null; className?: string;
}) {
  const x = (h: number) => `${((Math.max(from, Math.min(to, h)) - from) / (to - from)) * 100}%`;
  const first = Math.ceil(from / 3) * 3;
  const ticks = Array.from({ length: Math.floor((to - first) / 3) + 1 }, (_, i) => first + i * 3);
  // Same state colours as StateBadge everywhere: green on plan, amber late, red halted, grey done, dashed planned.
  const style = {
    done: 'border border-border bg-muted text-muted-foreground',
    active: 'border border-ok/40 bg-ok-soft text-ok-foreground',
    late: 'border border-warn/50 bg-warn-soft text-warn-foreground',
    halted: 'border border-danger/40 bg-danger-soft text-danger-foreground',
    planned: 'border border-dashed border-input bg-card text-muted-foreground',
  } as const;
  const word = { done: 'Completed', active: 'On the move', late: 'Running late', halted: 'Halted', planned: 'Planned' } as const;
  const hhmm = (h: number) => { const m = Math.round((((h % 24) + 24) % 24) * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  return (
    <div data-slot="schedule-timeline" className={cn('grid grid-cols-[minmax(7rem,9rem)_1fr] gap-x-3 text-sm', className)}>
      <div />
      <div className="relative h-5 text-xs text-muted-foreground">
        {ticks.map((t) => <span key={t} className="absolute -translate-x-1/2 font-data" style={{ left: x(t) }}>{String(((t % 24) + 24) % 24).padStart(2, '0')}</span>)}
      </div>
      {rows.map((r) => (
        <React.Fragment key={r.id}>
          <div className="flex min-w-0 flex-col justify-center py-1.5">
            <span className="truncate font-medium">{r.label}</span>
            {r.sublabel && <span className="truncate text-xs text-muted-foreground">{r.sublabel}</span>}
          </div>
          <div className="relative py-1.5">
            {ticks.map((t) => <span key={t} aria-hidden className="absolute inset-y-0 w-px bg-border/70" style={{ left: x(t) }} />)}
            {(() => {
              const cls = cn('absolute top-1/2 flex h-7 min-w-6 -translate-y-1/2 items-center overflow-hidden rounded-md px-2 text-xs font-medium', style[r.state],
                selected === r.id && 'ring-[3px] ring-ring/60', onSelect && 'cursor-pointer outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60');
              const st = { left: x(r.start), width: `calc(${x(r.end)} - ${x(r.start)})` };
              const text = `${hhmm(r.start)}–${hhmm(r.end)}`;
              return onSelect
                ? <button type="button" className={cls} style={st} onClick={() => onSelect(r.id)} aria-label={`${r.label}: ${word[r.state]}, ${text}`} title={`${word[r.state]}, ${text}`}><span className="min-w-0 truncate">{text}</span></button>
                : <span className={cls} style={st} title={`${word[r.state]}, ${text}`}><span className="min-w-0 truncate">{text}</span></span>;
            })()}
          </div>
        </React.Fragment>
      ))}
      <div />
      <div className="pointer-events-none relative -mt-1 h-0">
        <span aria-hidden className="absolute bottom-0 w-px bg-foreground/70" style={{ left: x(now), height: `${rows.length * 2.5 + 1.5}rem` }} />
        <span className="absolute top-1 -translate-x-1/2 rounded-md border bg-card px-1.5 font-data text-xs whitespace-nowrap shadow-xs" style={{ left: x(now) }}>Now {hhmm(now)}</span>
      </div>
    </div>
  );
}
