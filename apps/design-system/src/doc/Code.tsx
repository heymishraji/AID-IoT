import { useState, type ReactNode } from 'react';
import { Button, cn } from './ui';
import { IconCheck, IconCopy } from '@tabler/icons-react';

/* Light syntax colouring without a highlighter dependency: strings, comments, JSX tags, keywords. Colours come from
   the theme (primary, success, muted), so they follow the brand switch. */
const RX = /(\/\/.*$|\/\*[\s\S]*?\*\/)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)|(<\/?[A-Z][\w.]*|<\/?[a-z][\w-]*)|\b(import|from|export|function|const|return|type|satisfies|let|if|else)\b/gm;
function colour(code: string): ReactNode[] {
  const out: ReactNode[] = []; let last = 0; let k = 0;
  for (const m of code.matchAll(RX)) {
    if (m.index! > last) out.push(code.slice(last, m.index));
    const cls = m[1] ? 'text-muted-foreground italic' : m[2] ? 'text-[oklch(0.5_0.12_150)]' : m[3] ? 'text-[oklch(0.5_0.15_250)]' : 'text-[oklch(0.5_0.14_40)] font-medium';
    out.push(<span key={k++} className={cls}>{m[0]}</span>);
    last = m.index! + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}

export function CopyButton({ text, label = 'Copy code', className }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <Button variant="ghost" size="icon-sm" className={className} aria-label={done ? 'Copied' : label}
      onClick={async () => { try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1600); } catch { /* clipboard blocked */ } }}>
      {done ? <IconCheck /> : <IconCopy />}
    </Button>
  );
}

export function CodeBlock({ code, className, maxHeight = 420 }: { code: string; className?: string; maxHeight?: number }) {
  return (
    <div className={cn('relative rounded-xl border bg-muted/40', className)}>
      <CopyButton text={code} className="absolute top-2 right-2 bg-background/80 backdrop-blur" />
      <pre className="overflow-auto p-4 pr-12 font-data text-[13px] leading-relaxed" style={{ maxHeight }} tabIndex={0}><code>{colour(code)}</code></pre>
    </div>
  );
}
