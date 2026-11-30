import { AidLockup, AidMark, Badge, cn, type AidBrand } from '../doc/ui';
import { Note, P, Page, Section } from '../doc/Doc';
import { CodeBlock } from '../doc/Code';
import { NUANCES, SHARED } from '../doc/brands';
import { BRAND_HEX, DEFENCE_HEX } from '@aid/ui-react/web';

/* Two brands, one system: what is shared, and the short list of nuances that differ. The brand switch in the top bar
   applies these nuances to every page (tokens, marks, website presets). Agents read public/brands.json and llms.txt. */
export function Brands({ brand }: { brand: AidBrand }) {
  return (
    <Page eyebrow="Get started" title="Two brands, one system"
      lead={<>AID Defence is a version of AID IoT: the same engine, components, layout and web playbook. Only the nuances below change. Use the switch in the top bar to see every page as either brand; you are viewing <strong>{brand === 'aid-iot' ? 'AID IoT' : 'AID Defence'}</strong>.</>}>
      <Section id="marks" title="The family">
        <div className="grid gap-4 sm:grid-cols-2">
          {(['aid-iot', 'aid-defence'] as AidBrand[]).map((b) => (
            <div key={b} className={cn('flex flex-col items-center gap-4 rounded-xl border bg-card p-6', b === brand && 'ring-2 ring-primary/40')}>
              <AidMark brand={b} size={88} /><AidLockup brand={b} height={26} />
              {/* Brand tokens scope to <html>, so each sample uses its own brand's hex values from the brand library. */}
              <span className="rounded-md px-3 py-2 text-sm font-medium" style={b === 'aid-iot' ? { background: BRAND_HEX.orange, color: BRAND_HEX.ink } : { background: DEFENCE_HEX.glacier700, color: DEFENCE_HEX.white }}>{b === 'aid-iot' ? 'Tell us the problem' : 'Request a private briefing'}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="shared" title="Shared by both (inherited, never redefined)" why="If it is in this list, a brand skill does not repeat or change it.">
        <ul className="grid gap-2 text-sm">{SHARED.map((s) => <li key={s} className="flex gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />{s}</li>)}</ul>
      </Section>
      <Section id="nuances" title="The nuances" why="Everything that differs, in one table. NEW items were defined on 30 Nov 2026 from decided material and await the owner's approval.">
        <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
          <table className="w-full text-sm">
            <thead><tr className="border-b bg-muted/50 text-left"><th className="px-4 py-2.5 font-medium">Slot</th><th className="px-4 py-2.5 font-medium">AID IoT</th><th className="px-4 py-2.5 font-medium">AID Defence</th><th className="px-4 py-2.5 font-medium">Status</th></tr></thead>
            <tbody>{NUANCES.map((r) => (
              <tr key={r.slot} className="border-b align-top last:border-0">
                <th scope="row" className="px-4 py-3 text-left font-medium">{r.slot}</th>
                <td className={cn('px-4 py-3', brand === 'aid-iot' && 'bg-primary/5')}>{r.iot}</td>
                <td className={cn('px-4 py-3', brand === 'aid-defence' && 'bg-primary/5')}>{r.defence}</td>
                <td className="px-4 py-3"><Badge variant={r.status === 'NEW' ? 'outline' : 'secondary'}>{r.status}</Badge></td>
              </tr>))}
            </tbody>
          </table>
        </div>
        <ul className="grid gap-3 md:hidden">{NUANCES.map((r) => (
          <li key={r.slot} className="rounded-xl border bg-card p-4 text-sm">
            <div className="mb-2 flex items-center justify-between gap-2"><b>{r.slot}</b><Badge variant={r.status === 'NEW' ? 'outline' : 'secondary'}>{r.status}</Badge></div>
            <p><span className="text-muted-foreground">AID IoT: </span>{r.iot}</p>
            <p className="mt-1"><span className="text-muted-foreground">AID Defence: </span>{r.defence}</p>
          </li>))}
        </ul>
      </Section>
      <Section id="agents" title="For people and AI agents building a page" why="One route in, whichever brand you build.">
        <ol className="grid list-decimal gap-2 pl-5 text-sm">
          <li>Read the shared playbook: <code>packages/brand-library/core/web/WEB-PLAYBOOK.md</code>.</li>
          <li>Read the brand's skill (it lists only its values and overrides): <code>brands/aid-iot/skills/aid-iot-brand/SKILL.md</code> or <code>brands/aid-defence/skills/aid-defence-brand/SKILL.md</code>.</li>
          <li>Set <code>data-brand="aid-iot"</code> or <code>"aid-defence"</code> on <code>&lt;html&gt;</code>; tokens, components, focus and pattern tones follow.</li>
          <li>Take shaders from <code>presetsFor(brand)</code> by role: <code>cta</code>, <code>darkBand</code>, <code>stage</code>, <code>tile</code>.</li>
          <li>Machine-readable summary of this page: <code>brands.json</code> and <code>llms.txt</code> next to this site.</li>
        </ol>
        <CodeBlock code={`<html data-brand="aid-defence">\n\nimport { Shade, presetsFor } from '@aid/ui-react/web';\nconst p = presetsFor('aid-defence');\n<Shade preset={p.cta} className="absolute inset-0" />`} />
        <Note>AID Defence's website is tier 1 of its disclosure model: before anything is published, check every line against STRATEGY.md §8 in the AID Defence brand folder.</Note>
        <P className="text-sm text-muted-foreground">The two brands are kept apart in every export: neither brand's package names the other. This page and the files above are where they are compared.</P>
      </Section>
    </Page>
  );
}
