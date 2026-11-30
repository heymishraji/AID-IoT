import { IconArrowRight, IconBell, IconDeviceMobile, IconFileAnalytics, IconPlugConnected, IconRefresh, IconUsers } from '@tabler/icons-react';
import { SignalLines } from './SignalLines';
import { Shade } from './Shade';
import { C, mix } from './shade-colors';

/* Cortex platform as a bento grid (Mintlify pattern): six things Cortex does, each with a small honest illustration. */
export function Bento() {
  return (
    <section className="h-sec bn" id="cortex" aria-labelledby="bn-title">
      <div className="h-wrap">
        <div className="bn-head">
          <h2 id="bn-title" className="h-h2" data-reveal>One platform for every device you run. <span className="h-two">Alerts that reach the right person.</span></h2>
          <a className="h-btn h-btn--ink h-btn--sm" href="#cortex">See Cortex <IconArrowRight size={16} stroke={2} aria-hidden /></a>
        </div>
        <div className="bn-grid">
          <article className="bn-tile bn-a" data-reveal>
            <Shade kind="MeshGradient" className="bn-shade" fallback={C.card2}
              params={{ colors: [C.card2, mix(C.orange, C.white, .84), mix(C.blue, C.white, .88), C.card2], distortion: .45, swirl: .12, speed: .08 }} />
            <div data-aid-ui="illustration" className="bn-art">
              <div className="bn-alert"><IconBell size={18} stroke={2} aria-hidden /><div><b>Furnace 2 is above its limit</b><span>Assigned to the shift supervisor</span></div><em>Sample</em></div>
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
            <Shade kind="Waves" className="bn-shade" fallback={C.card2}
              params={{ colorBack: C.card2, colorFront: mix(C.orange, C.card2, .72), frequency: .3, amplitude: .25, spacing: 1, proportion: .1, softness: .4, shape: .2, rotation: 0, speed: .1 }} />
            <div data-aid-ui="illustration" className="bn-art bn-apps" aria-hidden>{['Web', 'Android', 'Windows'].map((r) => <span key={r}><IconDeviceMobile size={16} stroke={2} />{r}</span>)}</div>
            <h3><IconDeviceMobile size={18} stroke={2} aria-hidden />On the web, Android and Windows, or inside your own app</h3>
          </article>
        </div>
      </div>
    </section>
  );
}
