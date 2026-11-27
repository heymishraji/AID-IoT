import { useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ReferenceLine, XAxis, YAxis } from 'recharts';
import {
  Alert, AlertDescription, AlertTitle, Button, Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle,
  ChartContainer, ChartTooltip, ChartTooltipContent, Empty, ToggleGroup, ToggleGroupItem, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle,
  Freshness, Icon, MilestoneTrack, Progress, ScheduleTimeline, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle,
  StatCard, StateBadge, StatusBar, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tabs, TabsContent,
  TabsList, TabsTrigger, Timeline, type ChartConfig, type IconName, type Tone,
} from '@aid/ui-react';
import type { Alert as AlertT, Journey, Vehicle } from '../domain/types';
import { attention, hhmm, istHour, journeys, speedHistory } from '../domain/sample';
import { MapView, type JourneyState } from './MapView';
import { Illustration } from '../illustrations/Illustration';

const LINK: Record<Vehicle['link'], { icon: IconName; word: string }> = {
  cellular: { icon: 'cellular', word: 'Cellular' }, lora: { icon: 'lora', word: 'LoRa' }, satcom: { icon: 'satellite', word: 'SatCom' }, none: { icon: 'broadcastOff', word: 'No link' },
};
const interval = (v: Vehicle) => (v.link === 'satcom' ? 60 : v.link === 'lora' ? 15 : 10);

/** One state per journey, the same everywhere (map, table, schedule). */
export function stateOf(j: Journey): JourneyState {
  if (j.status === 'halted') return 'halted';
  if (j.status === 'moving' && j.etaHour && j.etaHour - j.arriveHour > 0.25) return 'late';
  return j.status;
}
const STATE: Record<JourneyState, { word: string; tone: Tone; icon: IconName }> = {
  moving: { word: 'On the move', tone: 'ok', icon: 'vehicle' }, late: { word: 'Running late', tone: 'warn', icon: 'clock' },
  halted: { word: 'Halted', tone: 'danger', icon: 'halt' }, planned: { word: 'Planned', tone: 'idle', icon: 'schedule' }, completed: { word: 'Completed', tone: 'idle', icon: 'check' },
};
const LEVEL: Record<AlertT['level'], { tone: Tone; icon: IconName; word: string }> = {
  critical: { tone: 'danger', icon: 'warning', word: 'Critical' }, warning: { tone: 'warn', icon: 'clock', word: 'Warning' }, info: { tone: 'info', icon: 'speed', word: 'Info' },
};
const minutes = (h: number) => Math.round(h * 60);
const inWords = (min: number) => (Math.abs(min) >= 60 ? `${Math.floor(Math.abs(min) / 60)} h ${Math.abs(min) % 60} min` : `${Math.abs(min)} min`);

export function Dashboard({ vehicles, alerts, onAcknowledge, now, lastUpdateS }: {
  vehicles: Vehicle[]; alerts: AlertT[]; onAcknowledge: (id: string) => void; now: Date; lastUpdateS: number;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(true);
  const [provider, setProvider] = useState<'ola' | 'google'>('ola');
  const select = (id: string) => { setSelected(id); setOpen(true); };

  const active = journeys.filter((j) => j.status === 'moving' || j.status === 'halted');
  const devices = vehicles.flatMap((v) => v.devices.map((d) => ({ ...d, lastSeenS: d.kind === 'tracker' ? v.ageS : d.lastSeenS })));
  const devState = (s: number, i: number) => (s <= i * 2 ? 'ok' : s <= i * 6 ? 'warn' : 'danger');
  const dev = { ok: 0, warn: 0, danger: 0 };
  devices.forEach((d) => { dev[devState(d.lastSeenS, d.reportIntervalS)]++; });
  const waiting = alerts.filter((a) => !a.acknowledgedBy);
  const onTime = active.filter((j) => stateOf(j) === 'moving');
  const worst = [...active].sort((a, b) => ['halted', 'late', 'moving'].indexOf(stateOf(a)) - ['halted', 'late', 'moving'].indexOf(stateOf(b)));
  const nowH = istHour(now);
  const date = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long' }).format(now);

  // Verdict first: one sentence a senior officer can read in two seconds.
  const problem = worst.find((j) => stateOf(j) !== 'moving');
  const verdict = problem
    ? `${active.length} journeys out. ${stateOf(problem) === 'halted' ? `${problem.from} → ${problem.to} has stopped and needs attention.` : `${problem.from} → ${problem.to} is running late.`}`
    : `${active.length} journeys out, all on plan.`;

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 p-4 md:p-6">
      <section className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">{date} · India Standard Time</p>
          <h1 className="text-2xl font-semibold tracking-tight">{verdict}</h1>
        </div>
        <Freshness seconds={lastUpdateS} />
      </section>

      {/* Summary: four questions, each answered with its breakdown. */}
      <section aria-label="Summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Journeys today" icon="route" value={active.length} unit={`of ${journeys.length} on the road`} href="#/journeys" linkLabel="View">
          <StatusBar segments={[{ value: onTime.length, tone: 'ok', label: 'on plan' }, { value: active.length - onTime.length, tone: 'warn', label: 'need attention' }, { value: journeys.filter((j) => j.status === 'completed').length, tone: 'brand', label: 'completed' }, { value: journeys.filter((j) => j.status === 'planned').length, tone: 'idle', label: 'planned' }]} />
        </StatCard>
        <StatCard title="Arriving on time" icon="clock" value={`${onTime.length}/${active.length}`} unit="active journeys"
          context={worst.filter((j) => stateOf(j) !== 'moving').map((j) => `${j.from} → ${j.to}: ${stateOf(j) === 'halted' ? 'halted' : `${minutes((j.etaHour ?? 0) - j.arriveHour)} min late`}`).join(' · ') || 'Every active journey is on plan'} />
        <StatCard title="Devices reporting" icon="vehicleTracker" value={`${dev.ok}/${devices.length}`} unit="trackers and OBD units" href="#/devices" linkLabel="View">
          <StatusBar segments={[{ value: dev.ok, tone: 'ok', label: 'reporting' }, { value: dev.warn, tone: 'warn', label: 'delayed' }, { value: dev.danger, tone: 'danger', label: 'no data' }]} />
        </StatCard>
        <StatCard title="Open alerts" icon="alerts" value={waiting.length} unit="to acknowledge" tone={waiting.some((a) => a.level === 'critical') ? 'danger' : undefined} href="#/alerts" linkLabel="View"
          context={waiting.length ? `${waiting.filter((a) => a.level === 'critical').length} critical · oldest waiting ${Math.max(...waiting.map((a) => a.minutesAgo))} min` : 'Nothing waiting'} />
      </section>

      {/* Picture and what changed: map left, alerts right. */}
      <section className="grid gap-4 xl:grid-cols-3">
        <Card className="gap-0 overflow-hidden py-0 xl:col-span-2">
          <CardHeader className="border-b py-4">
            <CardTitle>Live map</CardTitle>
            <CardDescription>Active journeys. Select one for details. Base map: {provider === 'ola' ? 'Ola Maps' : 'Google Maps'} in production; this preview uses a bundled offline map with the same overlays.</CardDescription>
            <CardAction className="flex items-center gap-2">
              <ToggleGroup type="single" size="sm" variant="outline" value={provider} onValueChange={(v) => v && setProvider(v as 'ola' | 'google')} aria-label="Base map provider">
                <ToggleGroupItem value="ola">Ola Maps</ToggleGroupItem><ToggleGroupItem value="google">Google Maps</ToggleGroupItem>
              </ToggleGroup>
              <Button variant="outline" size="sm" asChild><a href="#/map" aria-label="Open the full map"><Icon name="fullscreen" /></a></Button>
            </CardAction>
          </CardHeader>
          <MapView className="h-[420px] w-full" journeys={journeys} vehicles={vehicles} stateOf={stateOf} selected={selected} onSelect={select} />
        </Card>
        <AlertsCard alerts={alerts} sound={sound} setSound={setSound} onAcknowledge={onAcknowledge} onSelect={select} />
      </section>

      {/* The operational core: one row per active journey, worst first. */}
      <Card className="gap-0 py-0">
        <CardHeader className="border-b py-4">
          <CardTitle>Active journeys</CardTitle>
          <CardDescription>Worst first. Progress shows checkpoints passed; the dot is the lead vehicle.</CardDescription>
          <CardAction><Button size="sm"><Icon name="add" />New journey</Button></CardAction>
        </CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-6">Journey</TableHead><TableHead>Status</TableHead><TableHead className="min-w-64">Progress</TableHead>
                <TableHead>Arrival</TableHead><TableHead>Vehicles</TableHead><TableHead className="pr-6">Data</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {worst.map((j) => {
                const vs = vehicles.filter((v) => v.journeyId === j.id);
                const lead = Math.max(...vs.map((v) => v.progress)); const tail = Math.min(...vs.map((v) => v.progress));
                const spread = (lead - tail) * j.lengthKm;
                const s = stateOf(j);
                const delay = minutes((j.etaHour ?? j.arriveHour) - j.arriveHour);
                const oldest = vs.reduce((a, v) => (v.ageS / interval(v) > a.ageS / interval(a) ? v : a), vs[0]);
                return (
                  <TableRow key={j.id} data-state={selected === j.id ? 'selected' : undefined} className="cursor-pointer" onClick={() => select(j.id)}>
                    <TableCell className="pl-6">
                      <button type="button" className="rounded-sm text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" onClick={(e) => { e.stopPropagation(); select(j.id); }}>
                        <span className="block font-medium">{j.from} → {j.to}</span>
                        <span className="block text-xs text-muted-foreground"><span className="font-data">{j.id}</span> · {j.commander}</span>
                      </button>
                    </TableCell>
                    <TableCell><StateBadge tone={STATE[s].tone} icon={STATE[s].icon}>{s === 'halted' ? `Halted ${vs[0]?.haltedMin ?? ''} min` : STATE[s].word}</StateBadge></TableCell>
                    <TableCell><MilestoneTrack stops={j.checkpoints.map((c) => ({ label: c.name, at: c.at, kind: c.kind }))} progress={lead} tone={s === 'halted' ? 'danger' : s === 'late' ? 'warn' : 'brand'} /></TableCell>
                    <TableCell>
                      <span className="block font-data">{hhmm(j.etaHour ?? j.arriveHour)}</span>
                      <span className={`block text-xs ${delay > 15 ? 'font-medium text-warn-foreground' : 'text-muted-foreground'}`}>{delay > 2 ? `${delay} min late` : 'On time'}</span>
                    </TableCell>
                    <TableCell>
                      <span className="block">{vs.length} vehicles</span>
                      <span className={`block text-xs ${spread > j.maxSpreadKm ? 'font-medium text-warn-foreground' : 'text-muted-foreground'}`}>Spread <span className="font-data">{spread.toFixed(1)} km</span></span>
                    </TableCell>
                    <TableCell className="pr-6"><Freshness seconds={oldest.ageS} interval={interval(oldest)} />{oldest.ageS > interval(oldest) * 2 && <span className="block text-xs text-muted-foreground">{oldest.callSign}</span>}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* What is next, and what needs fixing. */}
      <section className="grid gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle>Schedule</CardTitle>
            <CardDescription>The last 10 hours and the next 14: every journey from departure to arrival. Select a bar for details.</CardDescription>
            <CardAction><Button variant="outline" size="sm" asChild><a href="#/schedule">Week view</a></Button></CardAction>
          </CardHeader>
          <CardContent>
            <ScheduleTimeline now={nowH} from={Math.floor(nowH) - 10} to={Math.floor(nowH) + 14} selected={selected} onSelect={select}
              rows={[...journeys].sort((a, b) => a.departHour - b.departHour).map((j) => ({ id: j.id, label: `${j.from} → ${j.to}`, sublabel: j.id, start: j.departHour, end: j.etaHour ?? j.arriveHour,
                state: j.status === 'completed' ? 'done' : j.status === 'planned' ? 'planned' : stateOf(j) === 'moving' ? 'active' : 'late' }))} />
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <li className="inline-flex items-center gap-1.5"><span className="h-2.5 w-5 rounded-sm bg-primary" />On the move</li>
              <li className="inline-flex items-center gap-1.5"><span className="h-2.5 w-5 rounded-sm bg-warn" />Late or halted</li>
              <li className="inline-flex items-center gap-1.5"><span className="h-2.5 w-5 rounded-sm border border-dashed border-primary/50 bg-brand-soft" />Planned</li>
              <li className="inline-flex items-center gap-1.5"><span className="h-2.5 w-5 rounded-sm bg-muted-foreground/25" />Completed</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Needs attention</CardTitle>
            <CardDescription>Fuel, power and vehicle faults that will become alerts if left.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col divide-y">
              {attention.map((a) => (
                <li key={a.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${a.tone === 'danger' ? 'bg-danger-soft text-danger-foreground' : 'bg-warn-soft text-warn-foreground'}`}><Icon name={a.icon} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{a.title}</p>
                    <p className="text-xs text-muted-foreground">{a.detail}</p>
                  </div>
                  {a.journeyId && <Button variant="ghost" size="sm" onClick={() => select(a.journeyId!)} aria-label={`Open journey ${a.journeyId}`}><span className="font-data text-xs">{a.journeyId}</span><Icon name="next" /></Button>}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <JourneySheet journey={journeys.find((j) => j.id === selected) ?? null} vehicles={vehicles} open={open} onOpenChange={setOpen} alerts={alerts} />
    </div>
  );
}

function AlertsCard({ alerts, sound, setSound, onAcknowledge, onSelect }: {
  alerts: AlertT[]; sound: boolean; setSound: (v: boolean) => void; onAcknowledge: (id: string) => void; onSelect: (id: string) => void;
}) {
  const waiting = alerts.filter((a) => !a.acknowledgedBy);
  const list = (items: AlertT[]) => items.length ? (
    <ul className="flex flex-col divide-y">
      {items.map((a) => (
        <li key={a.id} className="flex gap-3 py-3 first:pt-1">
          <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${a.acknowledgedBy ? 'bg-muted text-muted-foreground' : LEVEL[a.level].tone === 'danger' ? 'bg-danger-soft text-danger-foreground' : LEVEL[a.level].tone === 'warn' ? 'bg-warn-soft text-warn-foreground' : 'bg-info-soft text-info-foreground'}`}>
            <Icon name={LEVEL[a.level].icon} />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <button type="button" onClick={() => a.journeyId && onSelect(a.journeyId)} className="rounded-sm text-left text-sm font-medium leading-snug outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50">
              <span className="sr-only">{LEVEL[a.level].word}: </span>{a.title}
            </button>
            <p className="text-xs text-muted-foreground">{a.where} · {a.minutesAgo} min ago{a.repeats > 1 && ` · repeated ${a.repeats}×`}</p>
            {a.acknowledgedBy
              ? <p className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Icon name="check" className="size-3.5" />Acknowledged by {a.acknowledgedBy}</p>
              : <div><Button variant="outline" size="sm" onClick={() => onAcknowledge(a.id)}>Acknowledge</Button></div>}
          </div>
        </li>
      ))}
    </ul>
  ) : (
    <Empty className="border-0 p-6">
      <EmptyHeader>
        <EmptyMedia><Illustration name="allClear" className="h-24 w-auto" /></EmptyMedia>
        <EmptyTitle>Nothing needs you right now</EmptyTitle>
        <EmptyDescription>New alerts appear here first{sound ? ' and sound once' : ''}.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Alerts</CardTitle>
        <CardDescription>Newest first. Acknowledge to tell the team you have it.</CardDescription>
        <CardAction>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
            <Icon name={sound ? 'alarmOn' : 'alarmOff'} />Sound<Switch checked={sound} onCheckedChange={setSound} aria-label="Alarm sound" />
          </label>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {!sound && (
          <Alert className="border-warn/40 bg-warn-soft text-warn-foreground">
            <Icon name="alarmOff" />
            <AlertTitle>Alarm sound is off</AlertTitle>
            <AlertDescription className="text-warn-foreground/90">New alerts still appear here. Sound returns on its own in 15 minutes.</AlertDescription>
          </Alert>
        )}
        <Tabs defaultValue="waiting">
          <TabsList className="w-full">
            <TabsTrigger value="waiting">To acknowledge <span className="font-data text-muted-foreground">{waiting.length}</span></TabsTrigger>
            <TabsTrigger value="all">All today <span className="font-data text-muted-foreground">{alerts.length}</span></TabsTrigger>
          </TabsList>
          <TabsContent value="waiting">{list(waiting)}</TabsContent>
          <TabsContent value="all">{list(alerts)}</TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

const speedConfig = { speed: { label: 'Speed', color: 'var(--chart-1)' } } satisfies ChartConfig;

function JourneySheet({ journey: j, vehicles, open, onOpenChange, alerts }: { journey: Journey | null; vehicles: Vehicle[]; open: boolean; onOpenChange: (o: boolean) => void; alerts: AlertT[] }) {
  const data = useMemo(() => (j ? (speedHistory[j.id] ?? []).map((speed, i, arr) => ({ t: i - arr.length + 1, speed })) : []), [j]);
  if (!j) return null;
  const vs = vehicles.filter((v) => v.journeyId === j.id).sort((a, b) => b.progress - a.progress);
  const s = stateOf(j);
  const lead = vs[0]?.progress ?? (j.status === 'completed' ? 1 : 0);
  const next = j.checkpoints.find((c) => c.at > lead);
  const delay = minutes((j.etaHour ?? j.arriveHour) - j.arriveHour);
  const events = [
    ...alerts.filter((a) => a.journeyId === j.id).map((a) => ({ id: a.id, time: `${a.minutesAgo} min ago`, title: a.title, detail: a.where?.split(' · ')[1], icon: LEVEL[a.level].icon, tone: a.acknowledgedBy ? 'idle' as Tone : LEVEL[a.level].tone })),
    ...j.checkpoints.filter((c) => c.at <= lead).reverse().map((c) => ({ id: c.name, time: c.kind === 'start' ? hhmm(j.departHour) : 'passed', title: c.kind === 'start' ? `Departed ${c.name}` : `Passed ${c.name}`, icon: (c.kind === 'start' ? 'flag' : 'check') as IconName, tone: 'ok' as Tone })),
  ];
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full gap-0 overflow-y-auto sm:max-w-xl">
        <SheetHeader className="gap-2 border-b pb-4">
          <div className="flex items-center gap-2 pr-8"><StateBadge tone={STATE[s].tone} icon={STATE[s].icon}>{STATE[s].word}</StateBadge><span className="font-data text-xs text-muted-foreground">{j.id}</span></div>
          <SheetTitle className="text-xl">{j.from} → {j.to}</SheetTitle>
          <SheetDescription>{j.commander} · {vs.length ? `${vs.length} vehicles` : 'Vehicles not yet assigned'} · {j.lengthKm} km</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-6 p-4">
          {j.status !== 'planned' && <MilestoneTrack stops={j.checkpoints.map((c) => ({ label: c.name, at: c.at, kind: c.kind }))} progress={lead} labels="all" tone={s === 'halted' ? 'danger' : s === 'late' ? 'warn' : 'brand'} />}
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-3">
            {[
              ['Arrival', hhmm(j.etaHour ?? j.arriveHour), delay > 2 ? `${delay} min late` : 'On time'],
              ['Departed', hhmm(j.departHour), j.status === 'planned' ? 'Planned' : 'IST'],
              ['Distance left', `${Math.round((1 - lead) * j.lengthKm)} km`, `of ${j.lengthKm} km`],
              ['Next', next?.name ?? 'Arrived', next ? `in ${Math.round((next.at - lead) * j.lengthKm)} km` : ''],
              ['Speed', `${vs.length ? Math.round(vs.reduce((a, v) => a + v.speedKmh, 0) / vs.length) : 0} km/h`, 'average'],
              ['Spread', `${vs.length ? ((lead - (vs[vs.length - 1]?.progress ?? lead)) * j.lengthKm).toFixed(1) : '0.0'} km`, `limit ${j.maxSpreadKm} km`],
            ].map(([k, v, d]) => (
              <div key={k} className="flex flex-col gap-0.5 bg-card p-3"><dt className="text-xs text-muted-foreground">{k}</dt><dd className="font-data text-base font-semibold">{v}</dd><dd className="text-xs text-muted-foreground">{d}</dd></div>
            ))}
          </dl>
          {vs.length ? (
            <Tabs defaultValue="vehicles">
              <TabsList><TabsTrigger value="vehicles">Vehicles</TabsTrigger><TabsTrigger value="events">Events</TabsTrigger><TabsTrigger value="speed">Speed</TabsTrigger></TabsList>
              <TabsContent value="vehicles">
                <ul className="flex flex-col divide-y rounded-lg border">
                  {vs.map((v) => (
                    <li key={v.id} className="flex items-center gap-3 p-3">
                      <Illustration name={v.kind === 'tanker' ? 'tanker' : 'truck'} className="h-9 w-14 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">{v.callSign} <span className="text-xs font-normal text-muted-foreground">· {v.kind}</span></p>
                        <p className="flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                          <span className="font-data">{v.speedKmh} km/h</span>
                          <span className="inline-flex items-center gap-1"><Icon name={LINK[v.link].icon} className="size-3.5" />{LINK[v.link].word}</span>
                          {v.haltedMin && <span>stopped {v.haltedMin} min</span>}
                        </p>
                      </div>
                      <div className="flex w-24 flex-col gap-1">
                        <span className="flex justify-between text-xs"><span className="text-muted-foreground">Fuel</span><span className={`font-data ${(v.fuelPct ?? 100) < 25 ? 'font-semibold text-danger-foreground' : ''}`}>{v.fuelPct}%</span></span>
                        <Progress value={v.fuelPct} aria-label={`Fuel ${v.callSign}`} className="h-1.5" />
                      </div>
                      <Freshness seconds={v.ageS} interval={interval(v)} className="w-28 justify-end" />
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="events"><Timeline items={events} className="pt-2" /></TabsContent>
              <TabsContent value="speed">
                <p className="mb-2 text-xs text-muted-foreground">Lead vehicle, last 60 minutes. Dashed line: section limit 50 km/h.</p>
                <ChartContainer config={speedConfig} className="h-48 w-full">
                  <AreaChart data={data} margin={{ left: -16, right: 8, top: 8 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="t" tickLine={false} axisLine={false} tickFormatter={(t) => (t === 0 ? 'now' : `${t} min`)} interval={14} />
                    <YAxis tickLine={false} axisLine={false} width={40} domain={[0, 70]} />
                    <ReferenceLine y={50} stroke="var(--muted-foreground)" strokeDasharray="4 4" />
                    <ChartTooltip content={<ChartTooltipContent labelFormatter={(_, p) => `${-(p?.[0]?.payload?.t ?? 0)} min ago`} />} />
                    <Area dataKey="speed" type="monotone" stroke="var(--color-speed)" fill="var(--color-speed)" fillOpacity={0.12} strokeWidth={2} />
                  </AreaChart>
                </ChartContainer>
              </TabsContent>
            </Tabs>
          ) : (
            <Empty className="border">
              <EmptyHeader>
                <EmptyMedia><Illustration name={j.status === 'completed' ? 'arrived' : 'planned'} className="h-24 w-auto" /></EmptyMedia>
                <EmptyTitle>{j.status === 'completed' ? 'Journey completed' : `Departs at ${hhmm(j.departHour)}`}</EmptyTitle>
                <EmptyDescription>{j.status === 'completed' ? `Arrived at ${hhmm(j.etaHour ?? j.arriveHour)}. The full record is in Reports.` : 'Vehicles, trackers and pre-departure checks appear here once assigned.'}</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export { inWords };
