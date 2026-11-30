import { Tabs, TabsContent, TabsList, TabsTrigger } from '../doc/ui';
import { Page, Section } from '../doc/Doc';
import { CodeBlock } from '../doc/Code';
import type { Entry } from '../doc/registry';

/* One page per component, in the shadcn docs format: what it is for, then each example with Preview and Code tabs.
   The code is the example's real source; copy it into any app that has @aid/ui-react. */
export function ComponentDoc({ entry }: { entry: Entry }) {
  const names = entry.imports.match(/import \{([^}]*)\} from '@aid\/ui-react'/)?.[1].split(',').map((s) => s.trim()).filter(Boolean) ?? [];
  const install = `import { ${names.join(', ')} } from '@aid/ui-react';`;
  return (
    <Page eyebrow={entry.meta.group} title={entry.meta.title} lead={entry.meta.description}>
      <Section id="usage" title="Usage" why="Install @aid/ui-react once (see Using the system); every component is themed by the brand tokens, so a brand change reaches it without touching this code.">
        <CodeBlock code={install} />
      </Section>
      {entry.examples.map((ex) => (
        <Section key={ex.name} id={ex.name.toLowerCase()} title={ex.title}>
          <Tabs defaultValue="preview" className="w-full gap-3">
            <TabsList><TabsTrigger value="preview">Preview</TabsTrigger><TabsTrigger value="code">Code</TabsTrigger></TabsList>
            <TabsContent value="preview">
              <div className="flex min-h-56 w-full items-center justify-center overflow-x-auto rounded-xl border bg-card p-6 md:p-10" data-example={`${entry.slug}-${ex.name}`}><ex.C /></div>
            </TabsContent>
            <TabsContent value="code"><CodeBlock code={ex.code} /></TabsContent>
          </Tabs>
        </Section>
      ))}
    </Page>
  );
}
