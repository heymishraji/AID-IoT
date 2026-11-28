import { useMemo } from 'react';
import { marked } from 'marked';

/** Renders a Markdown document from the repo (the brief, research, audit, handoff) so the app and the repo never drift. */
export function Doc({ source }: { source: string }) {
  const html = useMemo(() => marked.parse(source, { async: false, gfm: true }) as string, [source]);
  return (
    <article className="mx-auto w-full max-w-[1100px] p-4 md:p-8">
      <div className="prose-md rounded-xl border bg-card p-6 md:p-10" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
