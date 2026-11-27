import { useState } from 'react';
import { Icon, Illustration, Input, STYLES, StateBadge, aidGlyphs, icons, illustrationNames, type AidBrand, type IconName } from '../doc/ui';
import { DoDont, Note, P, Page, Preview, Section, Spec } from '../doc/Doc';

const swatch = (v: string, label: string, note?: string) => (
  <div key={v} className="flex flex-col gap-2"><span className="h-16 rounded-lg border" style={{ background: `var(--${v})` }} /><span className="text-sm font-medium">{label}</span><span className="font-data text-xs text-muted-foreground">--{v}{note ? ` · ${note}` : ''}</span></div>
);

export function Colour({ brand }: { brand: AidBrand }) {
  return (
    <Page eyebrow="Brand" title="Colour" lead={<>Colour does two jobs only: it says who we are (the brand colour, used sparingly) and it says what state something is in (the state colours, used only for state). Everything else is neutral. {brand === 'aid-iot' && <strong>AID IoT colours are placeholders until the owner chooses a route.</strong>}</>}>
      <Section id="brand" title="Brand and neutrals" why="One accent keeps attention on what matters: the main action and the current selection.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{swatch('primary', 'Primary', 'actions, selection')}{swatch('brand-soft', 'Primary soft', 'selected rows')}{swatch('background', 'Page')}{swatch('card', 'Surface')}{swatch('muted', 'Muted')}{swatch('border', 'Border')}{swatch('muted-foreground', 'Secondary text')}{swatch('foreground', 'Text')}</div>
      </Section>
      <Section id="state" title="State colours" why="People learn these meanings in days and rely on them under stress, so they never change and never decorate.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">{swatch('ok', 'Fine', 'on plan')}{swatch('warn', 'Attention', 'late')}{swatch('danger', 'Act now', 'halted, lost')}{swatch('info', 'Information')}{swatch('idle', 'Idle', 'planned, parked')}</div>
        <Preview><StateBadge tone="ok" icon="vehicle">On plan</StateBadge><StateBadge tone="warn" icon="clock">Running late</StateBadge><StateBadge tone="danger" icon="halt">Halted 14 min</StateBadge><StateBadge tone="info" icon="satellite">On satellite</StateBadge><StateBadge tone="idle" icon="schedule">Planned</StateBadge></Preview>
        <DoDont items={[
          { kind: 'do', example: <span className="flex items-center gap-3"><span className="font-data text-3xl">0</span><span className="text-sm text-muted-foreground">alerts waiting</span></span>, text: 'Show zero calmly, in neutral text.' },
          { kind: 'dont', example: <span className="flex items-center gap-3"><span className="font-data text-3xl text-danger-foreground">0</span><span className="text-sm text-danger-foreground">Alarms</span></span>, text: 'Colour a zero red. People stop trusting red.' },
        ]} />
      </Section>
      <Section id="logo-colours" title="Logo colours are separate" why="The founders keep the original mark colours. They belong to the logo only and are never used for UI or state.">
        <Preview><span className="flex gap-6">{[['#FF9B06', 'Orange'], ['#4687F3', 'Blue'], ['#37A955', 'Green']].map(([h, n]) => <span key={h} className="flex flex-col items-center gap-2 text-sm"><span className="size-14 rounded-full" style={{ background: h }} />{n}<span className="font-data text-xs text-muted-foreground">{h}</span></span>)}</span></Preview>
      </Section>
    </Page>
  );
}

export function Typography(_: { brand: AidBrand }) {
  return (
    <Page eyebrow="Brand" title="Typography" lead="Two faces, shared by both brands. Archivo for everything people read. Atkinson Hyperlegible Next for values people compare, check or copy: IDs, times, readings, plates.">
      <Section id="faces" title="Two faces, two jobs" why="Archivo's figures are elegant in text but its 4 and 1 are unclear in data; Atkinson was designed for legibility, so data uses it, size-matched to sit on the same line.">
        <div className="grid gap-4 md:grid-cols-2">
          <Preview caption="Archivo · headings, body, labels"><span className="text-4xl font-semibold tracking-tight">Understood first.</span></Preview>
          <Preview caption="Atkinson Hyperlegible Next · data (font-data)"><span className="font-data text-4xl">C17-04 · 14:41:04</span></Preview>
        </div>
        <Preview caption="Mixed on one line: the data face is matched to Archivo's figure height"><p className="text-lg">Alpha 4 is at <span className="font-data">km 126.2</span>, last report <span className="font-data">3 min</span> ago, fuel <span className="font-data">18%</span>.</p></Preview>
      </Section>
      <Section id="scale" title="Scale">
        <Spec head={['Role', 'Size / weight', 'Use']} rows={[
          [<span className="text-4xl font-semibold">Display</span>, '36 / 600', 'Page titles in documentation and marketing'],
          [<span className="text-2xl font-semibold">Heading</span>, '24 / 600', 'Product page verdicts, section titles'],
          [<span className="text-base font-semibold">Card title</span>, '16 / 600', 'Cards and panels'],
          [<span className="text-sm">Body small</span>, '14 / 400', 'Product UI default'],
          [<span className="text-xs text-muted-foreground">Caption</span>, '12 / 400', 'Secondary facts only; never below 12 px'],
        ]} />
      </Section>
    </Page>
  );
}

export function Iconography(_: { brand: AidBrand }) {
  const [q, setQ] = useState('');
  const names = (Object.keys(icons) as IconName[]).filter((n) => n.toLowerCase().includes(q.toLowerCase()));
  return (
    <Page eyebrow="Brand" title="Iconography" lead="One set: Tabler Icons (MIT, 5,509 icons, 24 px grid, 2 px round stroke), used by meaning through one Icon component. Our own hardware (trackers, pagers, PTT, SatCom, LoRa) is drawn as AID glyphs on the same grid.">
      <Section id="rules" title="Rules" why="Icons speed up recognition only when they are consistent and paired with words.">
        <DoDont items={[
          { kind: 'do', example: <span className="flex items-center gap-2 text-sm"><Icon name="satellite" />On satellite link</span>, text: 'Pair an icon with its word in navigation, status and actions.' },
          { kind: 'dont', example: <span className="flex gap-3"><Icon name="satellite" className="size-6" /><Icon name="radar" className="size-6" /><Icon name="lora" className="size-6" /></span>, text: 'Use icons alone to carry meaning (except universal ones with a tooltip: close, search, more).' },
        ]} />
        <Spec head={['Size', 'Use']} rows={[['16 px', 'Inline with 12–14 px text, buttons, badges'], ['20 px', 'Navigation, empty list rows'], ['24 px', 'Standalone, toolbars']]} />
      </Section>
      <Section id="set" title="The vocabulary">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find an icon" aria-label="Find an icon" className="max-w-xs bg-card" />
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
          {names.map((n) => <li key={n} className={`flex flex-col items-center gap-2 rounded-lg border bg-card p-3 text-center ${aidGlyphs.includes(n) ? 'border-primary/50' : ''}`}><Icon name={n} className="size-6" /><span className="font-data text-[11px] text-muted-foreground">{n}</span></li>)}
        </ul>
        <Note>Outlined tiles are AID glyphs. Adding one: draw on the 24 px grid with a 2 px round stroke, add it to <code>packages/ui-react/src/icons.tsx</code>.</Note>
      </Section>
    </Page>
  );
}

export function IllustrationPage(_: { brand: AidBrand }) {
  return (
    <Page eyebrow="Brand" title="Illustration" lead="Our own language, drawn from written rules in SVG with brand tokens. Ready-made libraries were either generic stock or licensed in ways that conflict with a shareable brand. Recommended: line + tint for objects, signal schematic for states and connections. Final choice pending.">
      <Section id="options" title="The four options" why="Same three scenes, four languages, so the choice is made by looking.">
        {STYLES.map((s) => (
          <div key={s.id} className="flex flex-col gap-3 rounded-xl border bg-card p-5">
            <p className="font-semibold"><span className="font-data text-muted-foreground">{s.id}</span> {s.name}{(s.id === 'A' || s.id === 'B') && <span className="ml-2 rounded-md bg-brand-soft px-2 py-0.5 text-xs text-primary">Recommended</span>}</p>
            <p className="text-sm text-muted-foreground">{s.summary}</p>
            <div className="grid gap-3 sm:grid-cols-3">{(['route', 'lost', 'service'] as const).map((k) => <div key={k} className="rounded-lg border bg-background p-3">{s.set[k]}</div>)}</div>
          </div>
        ))}
      </Section>
      <Section id="set" title="The working set">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">{illustrationNames.map((n) => <div key={n} className="flex flex-col items-center gap-2 rounded-xl border bg-card p-3"><Illustration name={n} className="h-20 w-auto max-w-full" /><span className="font-data text-xs text-muted-foreground">{n}</span></div>)}</div>
        <P className="text-sm text-muted-foreground">Use illustrations in empty states, first-run moments and documents; never as decoration inside working screens.</P>
      </Section>
    </Page>
  );
}

export function Layout(_: { brand: AidBrand }) {
  return (
    <Page eyebrow="Foundations" title="Layout and spacing" lead="A 4 px base, shadcn's spacing scale, and layouts that read top to bottom in the order of the user's questions.">
      <Section id="spacing" title="Spacing" why="Tight inside a group, generous between groups: the eye finds the groups before it reads.">
        <Preview>{[4, 8, 12, 16, 24, 32, 48].map((s) => <span key={s} className="flex flex-col items-center gap-2 text-xs text-muted-foreground"><span className="bg-primary/70" style={{ width: s, height: s }} /><span className="font-data">{s}</span></span>)}</Preview>
      </Section>
      <Section id="pages" title="Product pages" why="People scan a page in the order of their questions; the layout follows that order.">
        <Spec head={['Zone', 'Content', 'Example (Lighthouse dashboard)']} rows={[
          ['1. Verdict', 'One sentence answering the main question, plus data age', '"3 journeys out. Delhi → Agra has stopped."'],
          ['2. Summary', 'Two to four cards, each a question with its breakdown', 'On the road, completed, devices, alerts'],
          ['3. Picture + change', 'The main view beside what just changed', 'Map beside alerts'],
          ['4. Detail', 'The list people act on, worst first', 'Active journeys'],
          ['5. Next', 'What comes next and what to fix', 'Schedule, needs attention'],
        ]} />
        <P className="text-sm">Every screen works at every width; we check 360, 390, 768, 1024, 1280, 1440 and 1920 px before anything is shown.</P>
        <Spec head={['Width', 'Layout', 'Rule']} rows={[
          ['Phone, 360–639', 'One column; summary cards stack; alerts before the map', 'No sideways page scroll: wide tables become cards, timelines become lists'],
          ['Tablet portrait, 640–1023', 'One or two columns; tables appear from 768', 'Touch targets 44 px'],
          ['Tablet landscape and laptop, 1024–1279', 'Picture beside alerts; sidebar collapsed to icons', 'The answer to the first question stays above the fold'],
          ['Desktop, 1280+', 'Full layout; sidebar expanded; content capped at 1440 px', 'Extra width goes to the map and tables, not to wider text'],
        ]} />
      </Section>
    </Page>
  );
}

export function Accessibility(_: { brand: AidBrand }) {
  return (
    <Page eyebrow="Foundations" title="Accessibility" lead="WCAG 2.2 AA is the floor, not the goal. Our users work in vehicles, at night, with gloves and under stress; what helps an accessibility-dependent user helps them all.">
      <Section id="rules" title="Rules we test">
        <Spec head={['Rule', 'Measure', 'How we check']} rows={[
          ['Text contrast', '4.5:1 (3:1 for 24 px+)', 'npm run check on every token pair; axe on pages'],
          ['Targets', '24 px minimum; 44 px on touch screens', 'Theme rule for coarse pointers; axe target-size'],
          ['State', 'Word or icon as well as colour', 'Design review'],
          ['Keyboard', 'Every action reachable; visible 2 px focus ring; focus returns after closing panels', 'Tab through each page'],
          ['Structure', 'One main landmark, headings per section, skip link', 'axe landmarks and headings'],
          ['Motion', 'Reduced motion: no movement, state kept', 'prefers-reduced-motion test'],
          ['Maps and charts', 'A text equivalent: the table beside the map, a summary on each chart', 'Screen reader pass'],
        ]} />
      </Section>
    </Page>
  );
}
