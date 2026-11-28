import { useState } from 'react';
import {
  Alert, AlertDescription, AlertTitle, Badge, Button, Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle, Freshness, Icon,
  Input, MilestoneTrack, Progress, ScheduleTimeline, StatCard, StateBadge, StatusBar, StatusDot, Switch, Table, TableBody, TableCell, TableHead,
  TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, Timeline, ToggleGroup, ToggleGroupItem, type AidBrand,
} from '../doc/ui';
import { H3, Note, P, Page, Preview, Section, Spec } from '../doc/Doc';

export function Components(_: { brand: AidBrand }) {
  const [on, setOn] = useState(true);
  return (
    <Page eyebrow="Components" title="Components" lead="shadcn/ui components, themed by AID tokens, plus AID patterns for what shadcn does not have. Start from the need, not the component: the table below says which to use and why.">
      <Section id="choose" title="Which component for which need" why="Most inconsistency comes from picking a different component for the same job.">
        <Spec head={['You need to…', 'Use', 'Not', 'Why']} rows={[
          ['Start the main action of a page', 'Button (default), once per view', 'Several primary buttons', 'One obvious next step'],
          ['Offer secondary actions', 'Button outline or ghost', 'Links styled as buttons', 'Weight follows importance'],
          ['Switch a setting that applies at once', 'Switch', 'Checkbox + Save', 'Immediate, reversible'],
          ['Choose a view or range (2–5 options)', 'Toggle group', 'Tabs', 'Tabs change content panels; toggles change a view of the same content'],
          ['Show panels of one page', 'Tabs', 'Separate pages', 'Keeps context'],
          ['Show a state', 'StateBadge or StatusDot (word + colour)', 'Colour alone, Badge variants', 'State must survive without colour'],
          ['Show how old data is', 'Freshness', 'A timestamp alone', 'Says fresh, delayed or lost in words'],
          ['Answer a summary question', 'StatCard with StatusBar', 'A bare number', 'Count plus breakdown, never a number alone'],
          ['Show progress along a route', 'MilestoneTrack', 'Percentage text', 'Checkpoints are what people talk about'],
          ['Show a day of activity', 'ScheduleTimeline', 'Week tabs with one day each', 'See overlaps and "now" at a glance'],
          ['Show what happened', 'Timeline', 'A table of events', 'Order and time are the point'],
          ['Show details without leaving the page', 'Sheet (side panel)', 'Modal dialog', 'The list stays visible; focus returns to the row'],
          ['Tell about a system-wide state', 'Alert (inline banner)', 'Toast that disappears', 'It must stay until resolved'],
          ['Show nothing to show', 'Empty with an illustration and the next step', '"No data"', 'Teach the screen and reassure'],
        ]} />
      </Section>
      <Section id="shadcn" title="From shadcn/ui">
        <div className="grid gap-4 md:grid-cols-2">
          <Preview caption="Button: default for the one main action; outline and ghost for the rest"><Button>New journey</Button><Button variant="outline">Acknowledge</Button><Button variant="ghost">Cancel</Button><Button variant="destructive">Stop journey</Button></Preview>
          <Preview caption="Input, Switch, Toggle group"><div className="flex w-full flex-col gap-4"><Input placeholder="Search vehicles" aria-label="Search vehicles" /><label className="flex items-center gap-2 text-sm"><Switch checked={on} onCheckedChange={setOn} />Alarm sound</label><ToggleGroup type="single" defaultValue="day" variant="outline" aria-label="Range"><ToggleGroupItem value="day">Today</ToggleGroupItem><ToggleGroupItem value="week">Week</ToggleGroupItem><ToggleGroupItem value="month">Month</ToggleGroupItem></ToggleGroup></div></Preview>
          <Preview caption="Card: one question, one action"><Card className="w-full"><CardHeader><CardTitle>Alerts</CardTitle><CardDescription>Acknowledge tells the team you have it.</CardDescription><CardAction><Button variant="outline" size="sm">View all</Button></CardAction></CardHeader><CardContent className="text-sm text-muted-foreground">Content.</CardContent></Card></Preview>
          <Preview caption="Alert, Badge, Progress"><div className="flex w-full flex-col gap-3"><Alert><Icon name="satellite" /><AlertTitle>Alpha 4 on satellite</AlertTitle><AlertDescription>Position every 60 s until cellular returns.</AlertDescription></Alert><div className="flex gap-2"><Badge>Default</Badge><Badge variant="secondary">Secondary</Badge><Badge variant="outline">Outline</Badge></div><Progress value={62} aria-label="Example" /></div></Preview>
          <Preview caption="Tabs" className="md:col-span-2"><Tabs defaultValue="v" className="w-full"><TabsList><TabsTrigger value="v">Vehicles</TabsTrigger><TabsTrigger value="e">Events</TabsTrigger><TabsTrigger value="s">Speed</TabsTrigger></TabsList><TabsContent value="v" className="text-sm text-muted-foreground">Vehicle list</TabsContent><TabsContent value="e" className="text-sm text-muted-foreground">Events</TabsContent><TabsContent value="s" className="text-sm text-muted-foreground">Speed</TabsContent></Tabs></Preview>
          <Preview caption="Table: numbers right-aligned in the data face" className="md:col-span-2"><Table><TableHeader><TableRow><TableHead>Vehicle</TableHead><TableHead className="text-right">Speed</TableHead><TableHead>Data</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Alpha 1</TableCell><TableCell className="text-right font-data">46 km/h</TableCell><TableCell><Freshness seconds={3} /></TableCell></TableRow><TableRow><TableCell>Alpha 4</TableCell><TableCell className="text-right font-data">44 km/h</TableCell><TableCell><Freshness seconds={190} interval={60} /></TableCell></TableRow></TableBody></Table></Preview>
        </div>
      </Section>
      <Section id="aid" title="AID patterns" why="Built where shadcn has nothing, on its rules (data-slot, cn, cva, theme variables only), so they look native.">
        <div className="grid gap-4 md:grid-cols-2">
          <StatCard title="Devices reporting" icon="vehicleTracker" value="24/26" unit="trackers and OBD units" href="#/components" linkLabel="View"><StatusBar segments={[{ value: 24, tone: 'ok', label: 'reporting' }, { value: 1, tone: 'warn', label: 'delayed' }, { value: 1, tone: 'danger', label: 'no data' }]} /></StatCard>
          <Preview caption="StatusDot, StateBadge, Freshness"><div className="flex flex-col gap-3"><div className="flex flex-wrap gap-3"><StatusDot tone="ok">Reporting</StatusDot><StatusDot tone="warn">Delayed</StatusDot><StatusDot tone="danger">No data</StatusDot></div><div className="flex flex-wrap gap-2"><StateBadge tone="ok" icon="vehicle">On plan</StateBadge><StateBadge tone="danger" icon="halt">Halted 14 min</StateBadge></div><div className="flex gap-4"><Freshness seconds={2} /><Freshness seconds={40} /><Freshness seconds={540} /></div></div></Preview>
          <Preview caption="MilestoneTrack"><div className="w-full"><MilestoneTrack stops={[{ label: 'Delhi', at: 0 }, { label: 'Manesar', at: 0.16 }, { label: 'Behror', at: 0.5, kind: 'halt' }, { label: 'Shahpura', at: 0.82 }, { label: 'Jaipur', at: 1 }]} progress={0.57} tone="ok" labels="all" /></div></Preview>
          <Preview caption="Timeline"><Timeline className="w-full" items={[{ id: '1', time: '14:41', title: 'Charlie 2 stopped sending its position', icon: 'broadcastOff', tone: 'danger' }, { id: '2', time: '13:55', title: 'Passed Palwal', icon: 'check', tone: 'ok' }]} /></Preview>
          <Preview caption="ScheduleTimeline" className="md:col-span-2"><ScheduleTimeline className="w-full" now={13.5} from={6} to={22} rows={[{ id: 'a', label: 'Alwar → Delhi', start: 6.5, end: 10.5, state: 'done' }, { id: 'b', label: 'Delhi → Jaipur', start: 10, end: 15.8, state: 'late' }, { id: 'c', label: 'Delhi → Agra', start: 11, end: 16, state: 'halted' }, { id: 'd', label: 'Ambala → Delhi', start: 12.2, end: 16.4, state: 'active' }, { id: 'e', label: 'Hisar → Delhi', start: 15, end: 19, state: 'planned' }]} /></Preview>
        </div>
        <Note>Adding a component: first check shadcn's registry; if it is not there, build it in <code>packages/ui-react/src/patterns.tsx</code> and document it here with the need it answers.</Note>
        <H3>Coming next</H3>
        <P className="text-sm text-muted-foreground">Command palette (⌘K), data table with filters (TanStack), date range picker, toasts with undo, map overlays (see Operations patterns).</P>
      </Section>
    </Page>
  );
}
