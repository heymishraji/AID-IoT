import { useEffect, useState } from 'react';
import {
  AppBar, AppBarItem, AppShell, Badge, Banner, Button, ClassificationBar, Data, FreshnessText, Icon, IconButton, Rail, RailGroup, RailLink,
  ToggleGroup, formatAge, formatClock, useTheme, type IconName, type Mode,
} from '@aid/ui-react';
import { convoys, initialAlerts, links, routes, useLiveVehicles, useNow } from './domain/sample';
import { Operations } from './screens/Operations';
import { Audit } from './screens/Audit';
import { DesignSystem } from './screens/DesignSystem';
import { Handoff } from './screens/Handoff';
import { NotInConcept } from './screens/NotInConcept';

type Place = { id: string; label: string; icon: IconName; group: 'Operate' | 'Assets' | 'System' | 'Concept' };
const PLACES: Place[] = [
  { id: 'picture', label: 'Picture', icon: 'picture', group: 'Operate' },
  { id: 'convoys', label: 'Convoys', icon: 'convoys', group: 'Operate' },
  { id: 'alerts', label: 'Alerts', icon: 'alerts', group: 'Operate' },
  { id: 'schedule', label: 'Schedule', icon: 'schedule', group: 'Operate' },
  { id: 'devices', label: 'Devices', icon: 'devices', group: 'Assets' },
  { id: 'locations', label: 'Locations and areas', icon: 'geofence', group: 'Assets' },
  { id: 'links', label: 'Links: LoRa, SatCom', icon: 'links', group: 'System' },
  { id: 'users', label: 'Users and roles', icon: 'users', group: 'System' },
  { id: 'settings', label: 'Settings', icon: 'settings', group: 'System' },
  { id: 'audit', label: 'UX audit', icon: 'audit', group: 'Concept' },
  { id: 'system', label: 'Design system', icon: 'system', group: 'Concept' },
  { id: 'handoff', label: 'Developer handoff', icon: 'handoff', group: 'Concept' },
];
const TITLES: Record<string, string> = { picture: 'Operations', audit: 'UX audit of the current dashboard', system: 'Design system', handoff: 'Developer handoff' };

const placeFromHash = () => {
  const id = location.hash.replace(/^#\/?/, '').split(/[/?]/)[0] || 'picture';
  return PLACES.some((p) => p.id === id) ? id : 'picture';
};

/** The current AID mark (kept until the team decides otherwise), nodes in the chrome accent. */
function Mark() {
  return (
    <svg width="28" height="28" viewBox="0 0 120 120" aria-hidden="true" className="mark">
      <g stroke="currentColor" strokeWidth="13" strokeLinecap="round"><line x1="50.07" y1="34.5" x2="25.93" y2="79.5" /><line x1="69.93" y1="34.5" x2="94.07" y2="79.5" /><line x1="37" y1="98" x2="83" y2="98" /></g>
      <g className="mark__node"><circle cx="60" cy="16" r="9" /><circle cx="16" cy="98" r="9" /><circle cx="104" cy="98" r="9" /></g>
    </svg>
  );
}

export function App() {
  const { mode, setMode } = useTheme();
  const [place, setPlace] = useState(placeFromHash);
  const [selected, setSelected] = useState<string | null>('C-24');
  const [alerts, setAlerts] = useState(initialAlerts);
  const [mutedUntil, setMutedUntil] = useState<number | null>(null);
  const [collapsed, setCollapsed] = useState<boolean | undefined>(undefined);
  const { vehicles, lastUpdate } = useLiveVehicles();
  const now = useNow();

  useEffect(() => {
    const on = () => { setPlace(placeFromHash()); document.getElementById('main')?.scrollTo(0, 0); };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  useEffect(() => { document.title = `${TITLES[place] ?? PLACES.find((p) => p.id === place)?.label} · Lighthouse`; }, [place]);
  useEffect(() => { if (mutedUntil && now.getTime() > mutedUntil) setMutedUntil(null); }, [now, mutedUntil]);

  const waiting = alerts.filter((a) => !a.acknowledged);
  const worstWaiting = waiting.some((a) => a.level === 'critical' || a.level === 'serious') ? 'danger' : waiting.length ? 'warning' : undefined;
  const fixes = vehicles.filter((v) => v.bearer !== 'none').length;
  const updateState = lastUpdate > 60 ? 'lost' : lastUpdate > 20 ? 'stale' : 'fresh';
  const muteLeft = mutedUntil ? Math.max(0, Math.round((mutedUntil - now.getTime()) / 1000)) : 0;

  const acknowledge = (id: string) => setAlerts((as) => as.map((a) => (a.id === id ? { ...a, acknowledged: { by: 'You', at: new Date().toISOString() } } : a)));

  const railShut = collapsed ?? (typeof innerWidth === 'number' && innerWidth <= 1200);
  const groups = ['Operate', 'Assets', 'System', 'Concept'] as const;
  const rail = (
    <Rail collapsed={collapsed} brand={<><Mark /><span className="wordmark">Lighthouse<small>AID Defence</small></span></>}
      footer={<button type="button" className="aid-rail__link" onClick={() => setCollapsed((c) => !(c ?? innerWidth <= 1200))} aria-label={railShut ? 'Expand navigation' : 'Collapse navigation'} title={railShut ? 'Expand navigation' : 'Collapse navigation'}>
        <Icon name={railShut ? 'expand' : 'collapse'} /><span>Collapse</span></button>}>
      {groups.map((g) => (
        <RailGroup key={g} label={g === 'Concept' ? 'For the review' : g}>
          {PLACES.filter((p) => p.group === g).map((p) => (
            <RailLink key={p.id} icon={p.icon} href={`#/${p.id === 'picture' ? '' : p.id}`} current={place === p.id}
              badge={p.id === 'alerts' && waiting.length ? <Badge tone={worstWaiting} label={`${waiting.length} waiting`}>{waiting.length}</Badge> : undefined}>
              {p.label}
            </RailLink>
          ))}
        </RailGroup>
      ))}
    </Rail>
  );

  const appBar = (
    <AppBar title={TITLES[place] ?? PLACES.find((p) => p.id === place)?.label}
      status={<>
        <AppBarItem icon="clock" label="Time now, India and Zulu"><strong><Data>{formatClock(now, 'Asia/Kolkata')}</Data></strong> IST · <Data>{formatClock(now, 'UTC', false)}Z</Data></AppBarItem>
        <AppBarItem label="Time since the newest report from any device"><FreshnessText state={updateState}>Updated {formatAge(lastUpdate)} ago</FreshnessText></AppBarItem>
        <AppBarItem icon="navic" label="Vehicles with a NavIC position fix"><strong><Data>{fixes}/{vehicles.length}</Data></strong> NavIC fix</AppBarItem>
        {links.map((l) => (
          <AppBarItem key={l.bearer} className="link-count" icon={l.bearer === 'satcom' ? 'satellite' : l.bearer === 'lora' ? 'lora' : 'cellular'} label={`Devices reporting over ${l.bearer}`}>
            <strong><Data>{l.up}</Data></strong> {l.bearer === 'satcom' ? 'SatCom' : l.bearer === 'lora' ? 'LoRa' : 'Cellular'}
          </AppBarItem>
        ))}
      </>}>
      <IconButton icon={mutedUntil ? 'alarmOff' : 'alarmOn'} label={mutedUntil ? 'Turn alarm sound on' : 'Turn alarm sound off for 15 minutes'} pressed={!!mutedUntil}
        onClick={() => setMutedUntil((m) => (m ? null : Date.now() + 15 * 60_000))} />
      <ToggleGroup<Mode> label="Display mode" value={mode} onChange={setMode} className="mode-switch"
        options={[{ value: 'light', label: 'Light', icon: 'light', iconOnly: true }, { value: 'dark', label: 'Dark', icon: 'dark', iconOnly: true }, { value: 'night', label: 'Night (dark-adapted eyes)', icon: 'night', iconOnly: true }]} />
      <span className="user" title="Signed in as Nk. P. Rao, operator"><span className="user__initials" aria-hidden="true">PR</span><span className="user__name">Nk. P. Rao<small>Operator</small></span></span>
    </AppBar>
  );

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <AppShell classification={<ClassificationBar level="unclassified">Unclassified · concept with sample data</ClassificationBar>} rail={rail} appBar={appBar}>
        {mutedUntil && (
          <Banner tone="warning" icon="alarmOff" action={<Button onClick={() => setMutedUntil(null)}>Turn sound on</Button>}>
            Alarm sound off for <Data>{Math.floor(muteLeft / 60)}:{String(muteLeft % 60).padStart(2, '0')}</Data>. New alerts still appear in the queue.
          </Banner>
        )}
        {place === 'picture' && <Operations routes={routes} convoys={convoys} vehicles={vehicles} alerts={alerts} selected={selected} onSelect={(id) => setSelected((s) => (s === id ? null : id))} onAcknowledge={acknowledge} now={now} />}
        {place === 'audit' && <Audit />}
        {place === 'system' && <DesignSystem />}
        {place === 'handoff' && <Handoff />}
        {!['picture', 'audit', 'system', 'handoff'].includes(place) && <NotInConcept place={PLACES.find((p) => p.id === place)!} />}
      </AppShell>
    </>
  );
}

export type { Place };
