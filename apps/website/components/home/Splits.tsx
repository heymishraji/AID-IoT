import { IconArrowRight, IconDatabase, IconRouter, IconLayoutDashboard, IconAntenna, IconWifi, IconPlugConnected, IconDeviceMobile, IconSettingsAutomation } from '@tabler/icons-react';
import { SignalLines } from './SignalLines';

/* Why AID, in depth: alternating text and illustration (Mintlify pattern). Illustrations are small, honest
   diagrams of how the product works, on a warm-grey dotted card with the signal lines behind. */
function Flow() {
  return (
    <div className="sp-art" data-aid-ui="illustration" role="img" aria-label="Three existing machines connect to IIoT Bridge, which sends to Cortex">
      <SignalLines id="sp1" variant="rise" className="sp-lines" />
      <div className="sp-col">
        {['Furnace controller', 'Drive (VFD)', 'Weighing scale'].map((m) => <span key={m} className="sp-chip"><IconSettingsAutomation size={16} stroke={2} aria-hidden />{m}</span>)}
      </div>
      <svg className="sp-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><path d="M0 18 C 40 18, 40 50, 100 50 M0 50 L100 50 M0 82 C 40 82, 40 50, 100 50" fill="none" stroke="var(--h-green)" strokeWidth="1" vectorEffect="non-scaling-stroke" /><path className="beam" d="M0 18 C 40 18, 40 50, 100 50 M0 50 L100 50 M0 82 C 40 82, 40 50, 100 50" fill="none" stroke="var(--h-green)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" pathLength={100} /></svg>
      <span className="sp-hub"><IconRouter size={22} stroke={2} aria-hidden /><b>IIoT Bridge</b><span className="data">Modbus RTU</span></span>
      <svg className="sp-wires sp-wires--2" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><path d="M0 50 L100 50" fill="none" stroke="var(--h-blue)" strokeWidth="1" vectorEffect="non-scaling-stroke" /><path className="beam beam--late" d="M0 50 L100 50" fill="none" stroke="var(--h-blue)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" pathLength={100} /></svg>
      <span className="sp-chip sp-chip--end"><IconLayoutDashboard size={16} stroke={2} aria-hidden />Cortex</span>
    </div>
  );
}
function Links() {
  return (
    <div className="sp-art" data-aid-ui="illustration" role="img" aria-label="The bridge switches between 4G, Wi-Fi and Ethernet and logs readings while offline">
      <SignalLines id="sp2" variant="fall" className="sp-lines" />
      <div className="sp-panel">
        <p className="sp-panel-t">Connection</p>
        <div className="sp-links">
          <span><IconAntenna size={16} stroke={2} aria-hidden />4G</span>
          <span className="is-on"><IconWifi size={16} stroke={2} aria-hidden />Wi-Fi</span>
          <span><IconPlugConnected size={16} stroke={2} aria-hidden />Ethernet</span>
        </div>
        <p className="sp-panel-t">While offline</p>
        <ul className="sp-log data">
          <li><span>Logged to micro-SD</span><b>kept</b></li>
          <li><span>Link returns</span><b>sends</b></li>
          <li><span>Dashboard catches up</span><b>in order</b></li>
        </ul>
        <p className="sp-sample">Illustration</p>
      </div>
    </div>
  );
}
function Out() {
  return (
    <div className="sp-art" data-aid-ui="illustration" role="img" aria-label="Cortex sends data to your own systems and apps">
      <SignalLines id="sp3" variant="wave" className="sp-lines" />
      <span className="sp-hub sp-hub--blue"><IconLayoutDashboard size={22} stroke={2} aria-hidden /><b>Cortex</b><span className="data">REST · MQTT · webhooks</span></span>
      <div className="sp-fan">
        {[{ i: IconDatabase, t: 'Your ERP' }, { i: IconSettingsAutomation, t: 'Your SCADA' }, { i: IconDeviceMobile, t: 'Your app' }].map((x) => (
          <span key={x.t} className="sp-chip"><x.i size={16} stroke={2} aria-hidden />{x.t}</span>
        ))}
      </div>
    </div>
  );
}

const ROWS = [
  { h: 'Works with the machines you already run.', p: 'IIoT Bridge reads the controllers already on your floor over Modbus RTU, RS-485 and RS-232. No new machines, no rip and replace.', l: 'About IIoT Bridge', art: <Flow /> },
  { h: 'Keeps working when the network does not.', p: 'It switches between 4G, Wi-Fi and Ethernet, and keeps every reading on a micro-SD card until the link returns, then catches up on its own.', l: 'How failover works', art: <Links /> },
  { h: 'Your data, on your terms.', p: 'Cortex shows every device in one place, and hands the same data to your own systems through REST, MQTT and webhooks. Your data belongs to you.', l: 'About Cortex', art: <Out /> },
];

export function Splits() {
  return (
    <section className="h-sec sp" aria-label="Why AID">
      <div className="h-wrap sp-rows">
        {ROWS.map((r, i) => (
          <div key={r.h} className={`sp-row${i % 2 ? ' sp-row--flip' : ''}`}>
            <div className="sp-copy" data-reveal>
              <h3 className="h-h3">{r.h}</h3>
              <p>{r.p}</p>
              <a className="h-btn h-btn--ink h-btn--sm" href="#explore">{r.l} <IconArrowRight size={16} stroke={2} aria-hidden /></a>
            </div>
            <div data-reveal style={{ ['--i' as string]: 1 }}>{r.art}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
