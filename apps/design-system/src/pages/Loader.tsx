import { AidLoader, Button, Progress, Skeleton, Spinner, type AidBrand } from '../doc/ui';
import { DoDont, Note, P, Page, Preview, Section, Spec } from '../doc/Doc';

export function Loader({ brand }: { brand: AidBrand }) {
  return (
    <Page eyebrow="Brand" title="Loader"
      lead={<>Should the loader come from the logo, or be something else? Both, with clear jobs. A branded loader made from the mark earns its place only where people wait for a whole view; everywhere else a neutral, familiar indicator is faster to read and never competes with the work.</>}>

      <Section id="options" title="The options we weighed" why="A loader says 'wait, it is working'. How much brand it carries should match how long and how often people see it.">
        <Spec head={['Option', 'What it is', 'Good', 'Risk', 'Verdict']} rows={[
          [<strong>A · "Fix"</strong>, 'The mark builds itself: three nodes light in turn and the links close the triangle, like a receiver getting a position fix', 'Says AID and says what the product does (navigation, signals) in one second', 'Tiresome if shown often or for short waits', <strong className="text-ok-foreground">Use for full-view loads over ~1 s</strong>],
          [<strong>B · Orbit</strong>, 'A dot travelling around the triangle skeleton', 'Simple, continuous', 'Reads as a generic spinner with a logo shape; weaker story', 'Not chosen'],
          [<strong>C · Spinner</strong>, 'A neutral arc in the text colour', 'Familiar, tiny, fits inside buttons and rows', 'No brand at all', <strong className="text-ok-foreground">Use for inline waits</strong>],
          [<strong>D · Skeleton</strong>, 'Grey shapes where content will appear', 'Keeps the layout steady; feels faster', 'Only works when the layout is known', <strong className="text-ok-foreground">Use when loading content into a known layout</strong>],
          [<strong>E · Progress bar</strong>, 'A determinate bar', 'Honest about how long', 'Needs a known duration', <strong className="text-ok-foreground">Use for uploads, exports, firmware</strong>],
        ]} />
      </Section>

      <Section id="fix" title="The branded loader: Fix" why="Three signals meeting at one point is the idea behind the mark and behind NavIC itself, so the loader tells the brand story without decoration.">
        <div className="grid gap-4 md:grid-cols-3">
          <Preview caption="64 px · starting the app, opening a big view"><AidLoader brand={brand} size={64} label="Loading Lighthouse" /></Preview>
          <Preview caption="40 px · a panel or map loading"><AidLoader brand={brand} size={40} label="Loading map" /></Preview>
          <Preview caption="Both brands share the timing; only the link ends differ"><AidLoader brand={brand === 'aid-iot' ? 'aid-defence' : 'aid-iot'} size={48} label="Other brand" /></Preview>
        </div>
        <Spec head={['Property', 'Value', 'Why']} rows={[
          ['Cycle', '1.8 s; nodes 0.14 s apart (top, left, right), links close after their nodes', 'Slow enough to feel calm, fast enough to feel alive'],
          ['Easing', 'cubic-bezier(.2,.7,.2,1) (quick out, soft settle)', 'Matches the system\'s motion: state changes feel decisive'],
          ['Hold', 'Full mark visible for most of the cycle', 'The logo is readable, not a blur'],
          ['Reduced motion', 'Static full mark plus the label', 'The words carry the state; nothing moves'],
          ['Label', 'Always: "Loading map", "Starting Lighthouse"', 'Screen readers announce it (role="status"); people know what is loading'],
          ['When not', 'Waits under ~1 s, inline actions, repeated refreshes', 'A brand moment repeated every few seconds becomes noise'],
        ]} />
      </Section>

      <Section id="inline" title="Everyday loading" why="Most waits are short and local. They need a quiet signal in the place the user is looking.">
        <div className="grid gap-4 md:grid-cols-3">
          <Preview caption="Spinner inside a button, label says the action in progress"><Button disabled><Spinner />Saving</Button></Preview>
          <Preview caption="Skeleton while a list loads into a known layout"><div className="flex w-56 flex-col gap-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></div></Preview>
          <Preview caption="Progress for a known duration (export, upload)"><div className="flex w-56 flex-col gap-2 text-sm"><span>Exporting report · 62 %</span><Progress value={62} aria-label="Export progress" /></div></Preview>
        </div>
      </Section>

      <Section id="rules" title="Rules">
        <DoDont items={[
          { kind: 'do', example: <AidLoader brand={brand} size={44} label="Loading journeys" />, text: 'Use Fix once, centred in the area that is loading, with a label.' },
          { kind: 'dont', example: <div className="flex gap-3"><AidLoader brand={brand} size={28} label="" /><AidLoader brand={brand} size={28} label="" /><AidLoader brand={brand} size={28} label="" /></div>, text: 'Show several branded loaders at once, or one per card. Use skeletons instead.' },
        ]} />
        <Note>Components: <code>&lt;AidLoader brand size label /&gt;</code>, <code>&lt;Spinner /&gt;</code>, shadcn <code>Skeleton</code> and <code>Progress</code>, all in @aid/ui-react.</Note>
        <P className="text-sm text-muted-foreground">Open question for the review: should Fix also run once (not looping) as a 600 ms "signed in" moment when Lighthouse opens?</P>
      </Section>
    </Page>
  );
}
