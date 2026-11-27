import { useState } from 'react';
import {
  Alert, AlertDescription, AlertTitle, Badge, Button, Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle, Freshness,
  Icon, Input, MilestoneTrack, Progress, ScheduleTimeline, StatCard, StateBadge, StatusBar, StatusDot, Switch, Tabs, TabsContent, TabsList,
  TabsTrigger, Timeline, ToggleGroup, ToggleGroupItem, aidGlyphs, icons, type IconName,
} from '@aid/ui-react';

import markUrl from '@aid/brand-library/brands/aid-defence/assets/logo/aid-defence-mark.svg';
import reactorUrl from '@aid/brand-library/brands/aid-defence/assets/logo/aid-defence-mark-reactor.svg';

const ROLES = ['background', 'card', 'primary', 'secondary', 'muted', 'accent', 'border', 'ring', 'sidebar', 'ok', 'warn', 'danger', 'info', 'idle', 'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5'];

/** The design system as used by Lighthouse: shadcn/ui themed by AID tokens, plus the AID patterns. */
export function DesignSystem() {
  const [sw, setSw] = useState(true);
  const [q, setQ] = useState('');
  const names = (Object.keys(icons) as IconName[]).filter((n) => n.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 p-4 md:p-6">
      <header className="flex max-w-[72ch] flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Design system</h1>
        <p className="text-sm text-muted-foreground">shadcn/ui (Radix primitives, Tailwind v4) is the base: the system AI coding tools know best, with source we own. AID tokens (Graphite & Glacier, Archivo, Atkinson Hyperlegible Next) flow into shadcn's CSS variables from the brand library, so a brand change happens in one place. Where shadcn has no component, we build one on its rules (marked AID). Light mode only for release 1.</p>
      </header>

      <Tabs defaultValue="components">
        <TabsList><TabsTrigger value="components">Components</TabsTrigger><TabsTrigger value="patterns">AID patterns</TabsTrigger><TabsTrigger value="colour">Colour</TabsTrigger><TabsTrigger value="icons">Icons</TabsTrigger><TabsTrigger value="logo">Logo</TabsTrigger></TabsList>

        <TabsContent value="components" className="grid gap-4 pt-2 md:grid-cols-2">
          <Card><CardHeader><CardTitle>Buttons and inputs</CardTitle><CardDescription>shadcn Button, Input, Switch, Toggle group</CardDescription></CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2"><Button>New journey</Button><Button variant="outline">Acknowledge</Button><Button variant="secondary">Export</Button><Button variant="ghost">Cancel</Button><Button variant="destructive">Stop journey</Button><Button disabled>Disabled</Button></div>
              <Input placeholder="Search vehicles" aria-label="Search vehicles" />
              <label className="flex items-center gap-2 text-sm"><Switch checked={sw} onCheckedChange={setSw} />Alarm sound</label>
              <ToggleGroup type="single" defaultValue="day" variant="outline" aria-label="Range"><ToggleGroupItem value="day">Today</ToggleGroupItem><ToggleGroupItem value="week">Week</ToggleGroupItem><ToggleGroupItem value="month">Month</ToggleGroupItem></ToggleGroup>
            </CardContent></Card>
          <Card><CardHeader><CardTitle>Feedback</CardTitle><CardDescription>shadcn Badge, Alert, Progress</CardDescription></CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2"><Badge>Default</Badge><Badge variant="secondary">Secondary</Badge><Badge variant="outline">Outline</Badge><Badge variant="destructive">Destructive</Badge></div>
              <Alert><Icon name="satellite" /><AlertTitle>Alpha 4 switched to satellite</AlertTitle><AlertDescription>Position every 60 s until cellular returns.</AlertDescription></Alert>
              <Progress value={62} aria-label="Example progress" />
            </CardContent></Card>
          <Card className="md:col-span-2"><CardHeader><CardTitle>Card anatomy</CardTitle><CardDescription>Every dashboard panel is a shadcn Card: title, description, one action</CardDescription><CardAction><Button variant="outline" size="sm">Action</Button></CardAction></CardHeader>
            <CardContent className="text-sm text-muted-foreground">Content. One card answers one question; its action opens the full page.</CardContent></Card>
        </TabsContent>

        <TabsContent value="patterns" className="grid gap-4 pt-2 md:grid-cols-2">
          <StatCard title="Devices reporting" icon="vehicleTracker" value="24/26" unit="trackers and OBD units" href="#/system" linkLabel="Devices">
            <StatusBar segments={[{ value: 24, tone: 'ok', label: 'reporting' }, { value: 1, tone: 'warn', label: 'delayed' }, { value: 1, tone: 'danger', label: 'no data' }]} />
          </StatCard>
          <Card><CardHeader><CardTitle>StatusDot, StateBadge, Freshness</CardTitle><CardDescription>State is always a word plus colour</CardDescription></CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-3"><StatusDot tone="ok">Reporting</StatusDot><StatusDot tone="warn">Delayed</StatusDot><StatusDot tone="danger">No data</StatusDot><StatusDot tone="idle">Parked</StatusDot></div>
              <div className="flex flex-wrap gap-2"><StateBadge tone="ok" icon="vehicle">On the move</StateBadge><StateBadge tone="warn" icon="clock">Running late</StateBadge><StateBadge tone="danger" icon="halt">Halted 14 min</StateBadge><StateBadge tone="idle" icon="schedule">Planned</StateBadge></div>
              <div className="flex flex-wrap gap-4"><Freshness seconds={4} /><Freshness seconds={40} /><Freshness seconds={540} /></div>
            </CardContent></Card>
          <Card><CardHeader><CardTitle>MilestoneTrack</CardTitle><CardDescription>Progress as checkpoints (DoorDash / Urban Outfitters pattern)</CardDescription></CardHeader>
            <CardContent className="flex flex-col gap-6">
              <MilestoneTrack stops={[{ label: 'Delhi', at: 0 }, { label: 'Manesar', at: 0.16 }, { label: 'Behror', at: 0.5, kind: 'halt' }, { label: 'Shahpura', at: 0.82 }, { label: 'Jaipur', at: 1 }]} progress={0.57} labels="all" />
              <MilestoneTrack stops={[{ label: 'Delhi', at: 0 }, { label: 'Kosi Kalan', at: 0.5, kind: 'halt' }, { label: 'Agra', at: 1 }]} progress={0.45} tone="danger" />
            </CardContent></Card>
          <Card><CardHeader><CardTitle>Timeline</CardTitle><CardDescription>Events in order with an icon column</CardDescription></CardHeader>
            <CardContent><Timeline items={[{ id: '1', time: '9 min ago', title: 'Charlie 2 stopped sending its position', icon: 'warning', tone: 'danger' }, { id: '2', time: '41 min ago', title: 'Passed Palwal', icon: 'check', tone: 'ok' }, { id: '3', time: '11:20', title: 'Departed Delhi', icon: 'flag', tone: 'ok' }]} /></CardContent></Card>
          <Card className="md:col-span-2"><CardHeader><CardTitle>ScheduleTimeline</CardTitle><CardDescription>A day as a resource timeline (Deputy / Square pattern)</CardDescription></CardHeader>
            <CardContent><ScheduleTimeline now={13.5} rows={[{ id: 'a', label: 'Alwar → Delhi', start: 5, end: 9, state: 'done' }, { id: 'b', label: 'Delhi → Jaipur', start: 10, end: 15.8, state: 'late' }, { id: 'c', label: 'Ambala → Delhi', start: 12.2, end: 16.4, state: 'active' }, { id: 'd', label: 'Hisar → Delhi', start: 14.7, end: 18.7, state: 'planned' }]} /></CardContent></Card>
        </TabsContent>

        <TabsContent value="colour" className="pt-2">
          <Card><CardHeader><CardTitle>Theme roles</CardTitle><CardDescription>shadcn's variables (plus AID state colours), each mapped from an AID token. Values live in the brand library.</CardDescription></CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {ROLES.map((r) => <div key={r} className="flex items-center gap-3"><span className="size-9 rounded-md border" style={{ background: `var(--${r})` }} /><span className="font-data text-xs">--{r}</span></div>)}
            </CardContent></Card>
        </TabsContent>

        <TabsContent value="logo" className="grid gap-4 pt-2 md:grid-cols-2">
          {[[markUrl, 'Primary mark (Facet, original colours)', 'Links cut sharp and square to each corner: the "arc reactor" read, dots at the ends. Colours kept from the original AID mark, as agreed with the founders.'],
            [reactorUrl, 'Variant for review: reactor core', 'Adds a small graphite core triangle at the centre. Not approved; shown so we can decide.']].map(([url, t, d]) => (
            <Card key={t}><CardHeader><CardTitle>{t}</CardTitle><CardDescription>{d}</CardDescription></CardHeader>
              <CardContent className="flex flex-wrap items-end gap-6">
                {[120, 64, 32, 20].map((px) => <img key={px} src={url} width={px} height={px} alt={px === 120 ? t : ''} />)}
                <span className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2"><img src={url} width={24} height={24} alt="" /><span className="grid leading-tight"><span className="font-semibold">Lighthouse</span><span className="text-xs text-muted-foreground">AID Defence</span></span></span>
              </CardContent></Card>
          ))}
        </TabsContent>

        <TabsContent value="icons" className="flex flex-col gap-3 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-[70ch] text-sm text-muted-foreground">Tabler Icons (MIT, 5,509 icons) used by meaning through one Icon component; shadcn's own icons were switched to Tabler so there is one set. Outlined items are AID glyphs drawn on the same grid.</p>
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find an icon" aria-label="Find an icon" className="w-56 bg-card" />
          </div>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-8">
            {names.map((n) => <li key={n} className={`flex flex-col items-center gap-2 rounded-lg border bg-card p-3 text-center ${aidGlyphs.includes(n) ? 'border-primary/40' : ''}`}><Icon name={n} className="size-6" /><span className="font-data text-[11px] text-muted-foreground">{n}</span></li>)}
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  );
}
