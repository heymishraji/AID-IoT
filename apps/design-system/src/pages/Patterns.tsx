import { Button, Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, Freshness, Icon, Illustration, StateBadge, type AidBrand } from '../doc/ui';
import { DoDont, P, Page, Preview, Section, Spec } from '../doc/Doc';

export function Patterns(_: { brand: AidBrand }) {
  return (
    <Page eyebrow="Components" title="Operations patterns" lead="How the components combine for the jobs operations software exists for: knowing the state, trusting the data, reacting to alerts, and reading the map. Lighthouse is the reference implementation.">
      <Section id="verdict" title="Verdict first" why="A senior officer may read only the first line; it must carry the answer.">
        <Preview><div className="flex w-full flex-col gap-1"><p className="text-sm text-muted-foreground">Friday 27 November · <Freshness seconds={3} /></p><p className="text-2xl font-semibold tracking-tight">3 journeys out. Delhi → Agra has stopped and needs attention.</p></div></Preview>
        <P>Generate the sentence from the data: the count, then the single worst problem by name. When nothing is wrong, say so ("3 journeys out, all on plan").</P>
      </Section>
      <Section id="states" title="One state model everywhere" why="If a journey is red in the table and amber in the schedule, people stop trusting colour.">
        <Spec head={['State', 'Word', 'Colour', 'Where it appears']} rows={[
          ['Moving as planned', 'On plan', <StateBadge tone="ok">ok</StateBadge>, 'Badge, track, schedule bar, map marker'],
          ['Behind plan beyond threshold', 'Running late', <StateBadge tone="warn">warn</StateBadge>, 'Same places'],
          ['Stopped off plan, or position lost', 'Halted · No data', <StateBadge tone="danger">danger</StateBadge>, 'Same places, plus an alert'],
          ['Not started, or finished', 'Planned · Completed', <StateBadge tone="idle">idle</StateBadge>, 'Schedule, lists'],
        ]} />
        <P className="text-sm">Derive every widget's colour from one function (Lighthouse: <code>stateOf(journey)</code>), never per widget.</P>
      </Section>
      <Section id="alerts" title="Alerts: acknowledge is not resolve" why="Acknowledging tells the team someone has it; the problem is still there until the data says otherwise.">
        <DoDont items={[
          { kind: 'do', example: <Empty className="border-0 p-2"><EmptyHeader><EmptyMedia><Illustration name="signalLost" className="h-16 w-auto" /></EmptyMedia><EmptyTitle>No alerts waiting, but not resolved</EmptyTitle><EmptyDescription>Delhi → Agra is still halted.</EmptyDescription></EmptyHeader></Empty>, text: 'After acknowledging, keep saying what is still wrong.' },
          { kind: 'dont', example: <Empty className="border-0 p-2"><EmptyHeader><EmptyMedia><Illustration name="allClear" className="h-16 w-auto" /></EmptyMedia><EmptyTitle>Nothing needs you</EmptyTitle></EmptyHeader></Empty>, text: 'Show the all-clear while a journey is halted.' },
        ]} />
        <Spec head={['Rule', 'Why']} rows={[
          ['Repeats raise one alert ("repeated 3×"), never new rows', 'Prevents alert floods'],
          ['Acknowledge offers Undo; every action is attributed', 'Mis-clicks happen under stress; audit needs names'],
          ['Sound off is a visible, timed banner', 'A muted icon is easy to forget'],
        ]} />
      </Section>
      <Section id="age" title="Data age" why="A quietly stale picture is worse than no picture.">
        <Preview><Freshness seconds={3} /><Freshness seconds={45} /><Freshness seconds={540} /></Preview>
        <P className="text-sm">Fresh up to 2× the device's report interval, delayed up to 6×, then "No data". Intervals differ by link: cellular 10 s, LoRa 15 s, satellite 60 s.</P>
      </Section>
      <Section id="maps" title="Maps (Ola Maps or Google Maps)" why="Users choose the base map; everything we draw on it is ours and identical on both.">
        <Spec head={['Element', 'Look']} rows={[
          ['Base map', 'Points of interest, transit and business labels hidden; roads in greys; towns kept'],
          ['Planned route', '3 px graphite, dashed'],
          ['Travelled route', '4 px solid; brand colour when selected'],
          ['Journey marker', 'White pill: truck icon, "From → To", state dot'],
          ['Vehicle marker', 'Chevron along the heading with a state ring; no data = hollow, dashed'],
          ['Restricted area', 'Red hatch, dashed outline'],
        ]} />
        <Button variant="outline" asChild><a href="#/patterns"><Icon name="book" />Full spec: MAP-SPEC.md in the repo</a></Button>
      </Section>
    </Page>
  );
}
