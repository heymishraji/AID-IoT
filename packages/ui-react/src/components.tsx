import { useId, useRef, type ButtonHTMLAttributes, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type IconName } from './icons';

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/* ---------------------------------------------------------------- Text and data */

/** A value people compare, check or copy (IDs, call signs, times, readings). Rendered in the data face. */
export function Data({ children, strong, wrap, className }: { children: ReactNode; strong?: boolean; wrap?: boolean; className?: string }) {
  return <span className={cx('aid-data', strong && 'aid-data--strong', wrap && 'aid-data--wrap', className)}>{children}</span>;
}

/* ---------------------------------------------------------------- Actions */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary'; icon?: IconName; busy?: boolean };
/** An action. One primary per view. `busy` shows the loading state; change the label to the action in progress. */
export function Button({ variant = 'secondary', icon, busy, className, children, ...rest }: ButtonProps) {
  return (
    <button type="button" className={cx('aid-button', `aid-button--${variant}`, className)} aria-busy={busy || undefined} {...rest}>
      {icon && !busy && <Icon name={icon} />}{children}
    </button>
  );
}

/** An icon-only action. `label` is required: it is the accessible name and the tooltip. */
export function IconButton({ icon, label, pressed, badge, className, ...rest }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & { icon: IconName; label: string; pressed?: boolean; badge?: ReactNode }) {
  return (
    <button type="button" className={cx('aid-icon-button', className)} aria-label={label} title={label} aria-pressed={pressed} {...rest}>
      <Icon name={icon} />{badge}
    </button>
  );
}

/** An on/off setting that applies at once. */
export function Switch({ checked, onChange, children, disabled }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode; disabled?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className="aid-switch" disabled={disabled} onClick={() => onChange(!checked)}>
      <span className="aid-switch__track" aria-hidden="true" />{children}
    </button>
  );
}

/** One choice among 2–5 options (view, mode, filter). Arrow keys move between options. */
export function ToggleGroup<T extends string>({ label, value, onChange, options, className }: {
  label: string; value: T; onChange: (v: T) => void; className?: string;
  options: { value: T; label: string; icon?: IconName; iconOnly?: boolean }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => {
    const i = options.findIndex((o) => o.value === value);
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (d === undefined) return;
    e.preventDefault();
    const next = options[(i + d + options.length) % options.length];
    onChange(next.value);
    ref.current?.querySelector<HTMLButtonElement>(`[data-value="${next.value}"]`)?.focus();
  };
  return (
    <div ref={ref} className={cx('aid-toggle-group', className)} role="group" aria-label={label} onKeyDown={onKey}>
      {options.map((o) => (
        <button key={o.value} type="button" className="aid-toggle" data-value={o.value} aria-pressed={o.value === value}
          tabIndex={o.value === value ? 0 : -1} onClick={() => onChange(o.value)}
          aria-label={o.iconOnly ? o.label : undefined} title={o.iconOnly ? o.label : undefined}>
          {o.icon && <Icon name={o.icon} />}{!o.iconOnly && o.label}
        </button>
      ))}
    </div>
  );
}

/** Tabs that switch panels inside one view (WAI-ARIA tabs, automatic activation). */
export function Tabs<T extends string>({ label, value, onChange, tabs }: { label: string; value: T; onChange: (v: T) => void; tabs: { value: T; label: ReactNode; id?: string }[] }) {
  const base = useId();
  const onKey = (e: KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.value === value);
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    const j = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : d === undefined ? -1 : (i + d + tabs.length) % tabs.length;
    if (j < 0) return;
    e.preventDefault();
    onChange(tabs[j].value);
    (e.currentTarget.querySelectorAll('[role="tab"]')[j] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="aid-tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
      {tabs.map((t) => (
        <button key={t.value} id={`${base}-${t.value}`} type="button" role="tab" className="aid-tab" aria-selected={t.value === value}
          tabIndex={t.value === value ? 0 : -1} onClick={() => onChange(t.value)}>{t.label}</button>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- Status and feedback */

export type StatusLevel = 'off' | 'standby' | 'normal' | 'caution' | 'serious' | 'critical';
/** Protected six-level status, always with its word. */
export function StatusPill({ level, children }: { level: StatusLevel; children: ReactNode }) {
  return <span className="aid-status" data-status={level}>{children}</span>;
}

/** A count on a place or action. `tone="danger"` only for things that need action now. */
export function Badge({ children, tone, label }: { children: ReactNode; tone?: 'danger' | 'warning'; label?: string }) {
  return <span className="aid-badge" data-tone={tone} aria-label={label}>{children}</span>;
}

/** How old a reading is. Fresh is quiet; stale and lost say so in words. */
export type Freshness = 'fresh' | 'stale' | 'lost';
export function FreshnessText({ state, children }: { state: Freshness; children: ReactNode }) {
  return <span className="aid-freshness" data-state={state}>{children}</span>;
}

/** A system-wide state the operator must not miss. */
export function Banner({ tone = 'info', icon, children, action }: { tone?: 'info' | 'warning' | 'danger'; icon?: IconName; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="aid-banner" data-tone={tone} role={tone === 'danger' ? 'alert' : 'status'}>
      {icon && <Icon name={icon} />}<span>{children}</span>{action && <span className="aid-banner__action">{action}</span>}
    </div>
  );
}

/** Classification marking. Shown top and bottom of every screen, never dismissible. */
export type ClassificationLevel = 'unclassified' | 'restricted' | 'confidential' | 'secret' | 'top-secret';
export function ClassificationBar({ level, children }: { level: ClassificationLevel; children: ReactNode }) {
  return <div className="aid-classification" data-level={level} role="note" aria-label={`Classification: ${children}`}>{children}</div>;
}

/** How far along. */
export function Progress({ value, label, tone }: { value: number; label: string; tone?: 'caution' | 'serious' }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="aid-progress" role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100} aria-label={label} data-tone={tone}>
      <span style={{ ['--value' as string]: `${v}%` }} />
    </div>
  );
}

/** One figure that matters, with its label and context. */
export function Kpi({ label, value, meta, small }: { label: ReactNode; value: ReactNode; meta?: ReactNode; small?: boolean }) {
  return (
    <div className={cx('aid-kpi', small && 'aid-kpi--small')}>
      <span className="aid-kpi__label">{label}</span><span className="aid-kpi__value">{value}</span>{meta && <span className="aid-kpi__meta">{meta}</span>}
    </div>
  );
}

/** Facts about one thing. */
export function KeyValue({ items }: { items: { k: ReactNode; v: ReactNode }[] }) {
  return <dl className="aid-kv">{items.map((it, i) => <div key={i}><dt>{it.k}</dt><dd>{it.v}</dd></div>)}</dl>;
}

/** What is missing, why, and the next step. */
export function EmptyState({ title, children, action }: { title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return <div className="aid-empty"><p className="aid-empty__title">{title}</p>{children && <p style={{ margin: 0 }}>{children}</p>}{action}</div>;
}

export function Skeleton({ width = '100%', height = '1em' }: { width?: string; height?: string }) {
  return <span className="aid-skeleton" style={{ inlineSize: width, blockSize: height }} aria-hidden="true" />;
}

/* ---------------------------------------------------------------- Layout */

/** One work area of a screen. Header with title, optional meta and actions; body scrolls on its own. */
export function Panel({ title, meta, actions, children, flush, className, headingLevel = 2, ...rest }: Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title: ReactNode; meta?: ReactNode; actions?: ReactNode; children: ReactNode; flush?: boolean; headingLevel?: 2 | 3;
}) {
  const id = useId();
  const H = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <section className={cx('aid-panel', className)} aria-labelledby={id} {...rest}>
      <header className="aid-panel__header">
        <H id={id} className="aid-panel__title">{title}</H>{meta && <span className="aid-panel__meta">{meta}</span>}
        {actions && <div className="aid-panel__actions">{actions}</div>}
      </header>
      <div className={cx('aid-panel__body', flush && 'aid-panel__body--flush')}>{children}</div>
    </section>
  );
}

/** The application shell: classification top and bottom, rail, app bar, work area. */
export function AppShell({ classification, rail, appBar, children }: { classification: ReactNode; rail: ReactNode; appBar: ReactNode; children: ReactNode }) {
  return (
    <div className="aid-app">
      {classification}
      {rail}
      {appBar}
      <main className="aid-app__main" id="main">{children}</main>
      {classification}
    </div>
  );
}

export function Rail({ brand, collapsed, children, footer, label = 'Main' }: { brand: ReactNode; collapsed?: boolean; children: ReactNode; footer?: ReactNode; label?: string }) {
  return (
    <nav className="aid-rail" aria-label={label} data-collapsed={collapsed === undefined ? undefined : String(collapsed)}>
      <div className="aid-rail__brand">{brand}</div>
      {children}
      {footer && <div className="aid-rail__foot">{footer}</div>}
    </nav>
  );
}

export function RailGroup({ label, children }: { label: string; children: ReactNode }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id}>
      <div id={id} className="aid-rail__label">{label}</div>
      <ul className="aid-rail__group">{children}</ul>
    </div>
  );
}

export function RailLink({ icon, children, current, badge, href, onClick }: { icon: IconName; children: string; current?: boolean; badge?: ReactNode; href?: string; onClick?: () => void }) {
  const inner = <><Icon name={icon} /><span>{children}</span>{badge}</>;
  return (
    <li>
      {href
        ? <a className="aid-rail__link" href={href} aria-current={current ? 'page' : undefined} title={children} onClick={onClick}>{inner}</a>
        : <button type="button" className="aid-rail__link" aria-current={current ? 'page' : undefined} title={children} onClick={onClick}>{inner}</button>}
    </li>
  );
}

export function AppBar({ title, status, children }: { title: ReactNode; status?: ReactNode; children?: ReactNode }) {
  return (
    <header className="aid-appbar">
      <h1 className="aid-appbar__title">{title}</h1>
      <div className="aid-appbar__status">{status}</div>
      {children}
    </header>
  );
}

export function AppBarItem({ icon, children, label, className }: { icon?: IconName; children: ReactNode; label?: string; className?: string }) {
  return <span className={cx('aid-appbar__item', className)} title={label}>{icon && <Icon name={icon} size="sm" />}{children}</span>;
}

/** One row of the alert queue: severity word, what, where, when, and the one action. */
export function AlertItem({ level, title, meta, acknowledged, actions, onSelect, selected }: {
  level: StatusLevel; title: ReactNode; meta: ReactNode; acknowledged?: boolean; actions?: ReactNode; onSelect?: () => void; selected?: boolean;
}) {
  return (
    <li className="aid-alert-item" data-acknowledged={acknowledged ? 'true' : undefined} aria-current={selected || undefined}>
      <StatusPill level={level}>{{ off: 'Off', standby: 'Standby', normal: 'Normal', caution: 'Caution', serious: 'Serious', critical: 'Critical' }[level]}</StatusPill>
      {onSelect
        ? <button type="button" className="aid-alert-item__title aid-link-button" onClick={onSelect}>{title}</button>
        : <p className="aid-alert-item__title">{title}</p>}
      {actions && <div className="aid-alert-item__actions">{actions}</div>}
      <div className="aid-alert-item__meta">{meta}</div>
    </li>
  );
}

export function Legend({ items }: { items: { mark: ReactNode; label: ReactNode }[] }) {
  return <ul className="aid-legend">{items.map((it, i) => <li key={i}>{it.mark}{it.label}</li>)}</ul>;
}
