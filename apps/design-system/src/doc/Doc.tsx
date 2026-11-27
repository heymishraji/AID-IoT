import type { ReactNode } from 'react';
import { Icon, cn } from './ui';

/** A documentation page: title, one-paragraph lead, then sections. */
export function Page({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: ReactNode; children: ReactNode }) {
  return (
    <article className="mx-auto flex w-full max-w-[960px] flex-col gap-12 px-5 py-10 md:px-10">
      <header className="flex flex-col gap-3 border-b pb-8">
        <p className="text-sm font-medium text-primary">{eyebrow}</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance">{title}</h1>
        <div className="max-w-[68ch] text-lg leading-relaxed text-pretty text-muted-foreground">{lead}</div>
      </header>
      {children}
    </article>
  );
}

/** A section with an anchor, a heading and an optional "why" line under it. */
export function Section({ id, title, why, children }: { id: string; title: string; why?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-2xl font-semibold tracking-tight"><a href={`#${id}`} className="hover:underline">{title}</a></h2>
        {why && <p className="max-w-[68ch] text-pretty text-muted-foreground">{why}</p>}
      </div>
      {children}
    </section>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="text-base font-semibold">{children}</h3>;
}
export function P({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('max-w-[68ch] leading-relaxed text-pretty', className)}>{children}</p>;
}

/** A live example on a neutral stage, with an optional caption. */
export function Preview({ children, caption, tone = 'light', className }: { children: ReactNode; caption?: ReactNode; tone?: 'light' | 'canvas' | 'dark'; className?: string }) {
  return (
    <figure className="flex flex-col gap-2">
      <div className={cn('flex min-h-32 flex-wrap items-center justify-center gap-8 rounded-xl border p-8',
        tone === 'light' && 'bg-card', tone === 'canvas' && 'bg-background', tone === 'dark' && 'border-transparent bg-[#141619]', className)}>
        {children}
      </div>
      {caption && <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

/** Do / Don't pair: the example and the reason. */
export function DoDont({ items }: { items: { kind: 'do' | 'dont'; example: ReactNode; text: ReactNode }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((it, i) => (
        <figure key={i} className="flex flex-col overflow-hidden rounded-xl border bg-card">
          <div className="flex min-h-36 flex-1 items-center justify-center p-6">{it.example}</div>
          <figcaption className={cn('flex gap-2 border-t-4 px-4 py-3 text-sm', it.kind === 'do' ? 'border-t-ok' : 'border-t-danger')}>
            <Icon name={it.kind === 'do' ? 'check' : 'close'} className={cn('mt-0.5 size-4', it.kind === 'do' ? 'text-ok-foreground' : 'text-danger-foreground')} />
            <span><strong className="font-semibold">{it.kind === 'do' ? 'Do. ' : "Don't. "}</strong>{it.text}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** A small reference table. */
export function Spec({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full text-sm">
        <thead><tr className="border-b bg-muted/50">{head.map((h) => <th key={h} className="px-4 py-2.5 text-left font-medium whitespace-nowrap">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-b last:border-0">{r.map((c, j) => <td key={j} className="px-4 py-3 align-top">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <div className="flex gap-3 rounded-xl border bg-brand-soft/60 px-4 py-3 text-sm"><Icon name="help" className="mt-0.5 size-4 text-primary" /><div>{children}</div></div>;
}
