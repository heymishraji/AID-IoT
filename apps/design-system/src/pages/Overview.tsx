import { AidLockup, Icon, type AidBrand, type IconName } from '../doc/ui';
import { P, Page, Section, Spec } from '../doc/Doc';

const PRINCIPLES: [IconName, string, string][] = [
  ['clock', 'The job first', 'Every screen answers its user\'s question before it shows anything else. Decoration that does not help the task is removed.'],
  ['warning', 'Colour means state', 'Red: act now. Amber: attention. Green: fine. Grey: idle. The brand colour marks the main action and the selection. Nothing else is coloured.'],
  ['check', 'Never colour alone', 'Every state also has a word, an icon or a shape, so it survives glare, print and colour blindness.'],
  ['age', 'Every value has an age', 'Live data says how old it is. A stale value never looks like a live one.'],
  ['system', 'Familiar parts, our details', 'We build on shadcn/ui, the system people and AI tools already know. Our identity lives in the details: type, colour, the mark, the patterns.'],
  ['secure', 'Ours to run', 'Fonts, icons and maps are bundled; nothing calls a third party at runtime. The system works offline.'],
];

export function Overview({ brand }: { brand: AidBrand }) {
  return (
    <Page eyebrow="Get started" title="The AID design system"
      lead={<>One system for every AID product and touchpoint, shared by two brands of Inordinate Industrial Innovation Pvt Ltd: <strong>AID IoT</strong> and <strong>AID Defence</strong>. The core (type, spacing, components, patterns) is shared; each brand brings its own colour, voice and logo ending. Each rule here comes with the reason for it, so a person or an AI agent can apply it to a case we did not foresee.</>}>
      <Section id="brands" title="Two brands, one core" why="The audiences barely overlap, so the brands stay separate; building them on one core keeps quality and cost under control.">
        <div className="grid gap-4 sm:grid-cols-2">
          {(['aid-iot', 'aid-defence'] as AidBrand[]).map((b) => (
            <div key={b} className={`flex flex-col gap-4 rounded-xl border bg-card p-6 ${b === brand ? 'ring-2 ring-primary/30' : ''}`}>
              <AidLockup brand={b} height={30} />
              <p className="text-sm text-muted-foreground">{b === 'aid-iot' ? 'IoT hardware, software and combined solutions for industry, fleets and cold chain. Voice: a problem-first partner, "Understood first. Built to fit."' : 'Specialised defence systems: NAVIC convoy management and its software, Lighthouse. Voice: clear enough to decide, discreet by design.'}</p>
              <p className="text-xs text-muted-foreground">{b === 'aid-iot' ? 'Colour: to be chosen (placeholders shown).' : 'Colour: Graphite & Glacier.'} Logo: shared mark, {b === 'aid-iot' ? 'round' : 'cut'} link ends.</p>
            </div>
          ))}
        </div>
        <P>Switch the brand in the top bar: every page, component and example re-themes, because each brand is a set of tokens on the same core. That is the proof that one change in the brand library reaches everything.</P>
      </Section>
      <Section id="principles" title="Principles">
        <div className="grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map(([icon, t, d]) => (
            <div key={t} className="flex gap-4 rounded-xl border bg-card p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-soft text-primary"><Icon name={icon} className="size-5" /></span>
              <div><p className="font-semibold">{t}</p><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
            </div>
          ))}
        </div>
      </Section>
      <Section id="map" title="What is where">
        <Spec head={['Layer', 'What', 'Where']} rows={[
          ['Brand library', 'Tokens (colour, type, space, motion), brand files, logos, voice', <code>packages/brand-library</code>],
          ['UI kit', 'shadcn/ui components themed by the tokens, AID patterns, icons, illustrations, marks, loader', <code>packages/ui-react</code>],
          ['This site', 'Guidance with reasons, live examples', <code>apps/design-system</code>],
          ['Products', 'Lighthouse (AID Defence) is the first', <code>apps/lighthouse</code>],
        ]} />
      </Section>
    </Page>
  );
}
