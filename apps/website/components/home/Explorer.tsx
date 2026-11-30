'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@aid/ui-react';
import { Pattern } from './Pattern';
import { Shade } from './Shade';
import { C, mix } from './shade-colors';
import { IconArrowRight, IconCloudComputing, IconCpu, IconLayoutDashboard, IconRouter, IconStack2, IconTruck } from '@tabler/icons-react';

const BASE = process.env.NEXT_PUBLIC_BASE ?? '';

type Note = { t: string; pos: string };
const TABS: { v: string; label: string; icon: typeof IconRouter; key: string; title: string; line: string; link: string; img?: string; alt?: string; notes: Note[] }[] = [
  { v: 'bridge', label: 'IIoT Bridge', icon: IconRouter, key: 'green', title: 'IIoT Bridge', line: 'One box between your machines and your dashboard. It reads the controllers you already run.', link: 'About IIoT Bridge',
    img: 'products/p-bridge.webp', alt: 'IIoT Bridge, drawn from our CAD model',
    notes: [{ t: 'Reads Modbus RTU over RS-485 and RS-232', pos: 'n1' }, { t: 'Switches between 4G, Wi-Fi and Ethernet', pos: 'n2' }, { t: 'Keeps logging to micro-SD when the link drops', pos: 'n3' }] },
  { v: 'fleet', label: 'Vehicle tracking', icon: IconTruck, key: 'orange', title: 'Vehicle tracking and OBD', line: 'Where every vehicle is, and how its engine is doing, before the driver has to call.', link: 'About vehicle tracking',
    img: 'products/p-tracker.webp', alt: 'Vehicle tracker, drawn from our CAD model',
    notes: [{ t: 'GPS and NavIC positioning', pos: 'n1' }, { t: 'Engine checks from the OBD device', pos: 'n2' }, { t: 'Logs through weak signal, sends when it returns', pos: 'n3' }] },
  { v: 'cortex', label: 'Cortex', icon: IconLayoutDashboard, key: 'blue', title: 'Cortex platform', line: 'Every device, alert and report in one place, on the web and on Android and Windows.', link: 'About Cortex',
    notes: [{ t: 'Alerts in plain words, with the next step', pos: 'n1' }, { t: 'Daily reports to your inbox', pos: 'n2' }, { t: 'REST, MQTT and webhooks to your systems', pos: 'n3' }] },
  { v: 'custom', label: 'Custom engineering', icon: IconCpu, key: 'copper', title: 'Custom engineering', line: 'Your own product, connected: we design the circuit, write the firmware and build the cloud and app.', link: 'Start a project',
    img: 'products/p-board.webp', alt: 'A custom circuit board, drawn from our CAD model',
    notes: [{ t: 'Circuit and PCB design', pos: 'n1' }, { t: 'Firmware written for your device', pos: 'n2' }, { t: 'Assembled and tested in India', pos: 'n3' }] },
];

function CortexMock() {
  return (
    <div className="cx" data-aid-ui="sample" role="img" aria-label="Sample Cortex screen with three alerts">
      <div className="cx-top"><b>Cortex</b><span className="data">11 of 13 reporting · updated just now</span></div>
      {[
        { k: 'green', t: 'Furnace 2 above its limit', s: 'Line 3 · since 10:42', a: 'Assign' },
        { k: 'orange', t: 'Truck 14 idled 32 minutes', s: 'Kherki Daula toll', a: 'Call driver' },
        { k: 'blue', t: 'Scale 2 has gone quiet', s: 'Packing line · 6 min', a: 'Check' },
      ].map((r) => (
        <div className="cx-row" key={r.t}><span className={`h-key k-${r.k}`} /><div><b>{r.t}</b><span className="data">{r.s}</span></div><em>{r.a}</em></div>
      ))}
      <p className="cx-foot">Sample screen</p>
    </div>
  );
}

export function Explorer() {
  return (
    <section className="h-sec xp" id="explore" aria-labelledby="xp-title">
      <div className="h-wrap">
        <div className="h-head h-head--center">
          <span className="h-kicker-icon" aria-hidden><IconStack2 size={32} stroke={1.6} /></span>
          <h2 id="xp-title" className="h-h2" data-reveal>Ready solutions, and room for yours.</h2>
          <p className="h-lead" data-reveal style={{ ['--i' as string]: 1 }}>Start with something that already works in Indian plants and fleets, or bring us a problem nobody has solved for you yet.</p>
        </div>
        <Tabs defaultValue="bridge" className="xp-tabs">
          <TabsList className="xp-list" aria-label="Solutions">
            {TABS.map((t) => (
              <TabsTrigger key={t.v} value={t.v} className="xp-tab"><t.icon size={18} stroke={2} aria-hidden />{t.label}</TabsTrigger>
            ))}
          </TabsList>
          {TABS.map((t) => (
            <TabsContent key={t.v} value={t.v} className="xp-stage">
              <Shade kind="Waves" className="xp-shade" fallback={C.card}
                params={{ colorBack: C.card, colorFront: mix(t.key === 'green' ? C.green : t.key === 'orange' ? C.orange : t.key === 'blue' ? C.blue : C.ink, C.card, .78), frequency: .3, amplitude: .3, spacing: 1.2, proportion: .08, softness: .4, shape: .4, rotation: -12, speed: .1 }} />
              <Pattern id={`xp-${t.v}`} tone={t.key === 'copper' ? 'ink' : (t.key as 'green' | 'orange' | 'blue')} fade="radial" size={40} className="xp-pat" />
              <div className="xp-copy">
                <p className="xp-title"><span className={`h-key k-${t.key}`} />{t.title}</p>
                <p>{t.line}</p>
                <a className="h-link" href={t.v === 'custom' ? '#contact' : '#explore'}>{t.link} <IconArrowRight size={16} stroke={2} aria-hidden /></a>
              </div>
              <div className="xp-visual">
                {t.img ? <img src={`${BASE}/images/${t.img}`} alt={t.alt} loading="lazy" decoding="async" /> : <CortexMock />}
              </div>
              <ul className="xp-notes" aria-label={`${t.title}: key points`}>
                {t.notes.map((n) => <li key={n.t} className={`xp-note ${n.pos}`}><span className="xp-note-k">Note</span>{n.t}</li>)}
              </ul>
              <a className="xp-float" href="#contact">
                <IconCloudComputing size={22} stroke={1.8} aria-hidden />
                <b>Not on this list?</b>
                <span>Tell us the problem; we design what fits.</span>
              </a>
            </TabsContent>
          ))}
        </Tabs>
        <small className="xp-src">Product images are drawn from our CAD models until studio photographs arrive.</small>
      </div>
    </section>
  );
}
