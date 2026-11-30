import { IconArrowRight, IconBell, IconDeviceDesktop, IconDeviceMobile, IconFileAnalytics, IconPlugConnected, IconRefresh, IconUsers, IconWorld } from '@tabler/icons-react';
import { SignalLines } from './SignalLines';
import { Shade, SHADER_PRESETS } from '@aid/ui-react/web';

/* audit:ignore H13 (owner-chosen capability grid, L-2026-11-30-5). Cortex platform as a capability grid (Mintlify pattern): six things Cortex does, each with a small honest illustration. */
export function Bento() { // audit:ignore H13: owner-chosen capability grid, L-2026-11-30-5
  return (
    <section className="h-sec bn" id="cortex" aria-labelledby="bn-title">
      <div className="h-wrap">
        <div className="bn-head">
          <h2 id="bn-title" className="h-h2" data-reveal>One platform for every device you run. <span className="h-two">Alerts that reach the right person.</span></h2>
          <a className="h-btn h-btn--ink h-btn--sm" href="#cortex">See Cortex <IconArrowRight size={16} stroke={2} aria-hidden /></a>
        </div>
        <div className="bn-grid">
          <article className="bn-tile bn-a" data-reveal>
            <Shade preset={SHADER_PRESETS.tileMesh} className="bn-shade" />
            <div data-aid-ui="illustration" className="bn-art">
              <div className="bn-alert"><IconBell size={18} stroke={2} aria-hidden /><div><b>Furnace 2 is above its limit</b><span>Assigned to the shift supervisor</span></div></div>
            </div>
            <h3><IconBell size={18} stroke={2} aria-hidden />Alerts in plain words</h3>
          </article>
          <article className="bn-tile" data-reveal style={{ ['--i' as string]: 1 }}>
            <div data-aid-ui="illustration" className="bn-art bn-bars" aria-hidden>{[38, 62, 48, 80, 56, 70, 44].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}</div>
            <h3><IconFileAnalytics size={18} stroke={2} aria-hidden />Daily reports</h3>
          </article>
          <article className="bn-tile" data-reveal>
            <div data-aid-ui="illustration" className="bn-art bn-ota" aria-hidden><span>Firmware update</span><div><i style={{ width: '72%' }} /></div><span className="data">9 of 12 devices</span></div>
            <h3><IconRefresh size={18} stroke={2} aria-hidden />Remote updates</h3>
          </article>
          <article className="bn-tile" data-reveal style={{ ['--i' as string]: 1 }}>
            <div data-aid-ui="illustration" className="bn-art bn-roles" aria-hidden>{['Admin', 'Engineer', 'Viewer'].map((r, i) => <span key={r} className={i === 1 ? 'is-on' : ''}><IconUsers size={14} stroke={2} />{r}</span>)}</div>
            <h3><IconUsers size={18} stroke={2} aria-hidden />Who sees what</h3>
          </article>
          <article className="bn-tile" data-reveal style={{ ['--i' as string]: 2 }}>
            <div data-aid-ui="illustration" className="bn-art bn-apis" aria-hidden>{['REST', 'MQTT', 'Webhooks'].map((r) => <span key={r} className="data">{r}</span>)}</div>
            <h3><IconPlugConnected size={18} stroke={2} aria-hidden />Connects to your systems</h3>
          </article>
          <article className="bn-tile bn-f" data-reveal>
            <Shade preset={SHADER_PRESETS.tileMesh} className="bn-shade" />
            <div data-aid-ui="illustration" className="bn-art bn-apps" aria-hidden>{([['Web', IconWorld], ['Android', IconDeviceMobile], ['Windows', IconDeviceDesktop]] as const).map(([r, I]) => <span key={r}><I size={16} stroke={2} />{r}</span>)}</div>
            <h3><IconDeviceMobile size={18} stroke={2} aria-hidden />On the web, Android and Windows, or inside your own app</h3>
          </article>
        </div>
      </div>
    </section>
  );
}
