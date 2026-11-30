import { IconArrowRight, IconArrowUpRight, IconCpu } from '@tabler/icons-react';
import { Pattern } from './Pattern';

const BASE = process.env.NEXT_PUBLIC_BASE ?? '';

/* Products grid (PayPal family cards, as a template): every product on the current site that leadership kept,
   with the specs the current site states. Names marked "to be confirmed" wait for leadership. */
const ITEMS = [
  { name: 'IIoT Bridge', job: 'Industrial protocol gateway', spec: 'Modbus · RS-485 · RS-232 · 12–24 V DC', img: 'p-bridge', key: 'green', fam: 'Industrial Connectivity' },
  { name: 'Ethernet Bridge', job: 'Headless gateway for the control panel', spec: 'Ethernet · 7–24 V · 4 MB on-board log', img: 'p-gateway', key: 'green', fam: 'Industrial Connectivity' },
  { name: 'IoT Edge Lite', job: 'Edge board for integrators and equipment makers', spec: '240 MHz dual-core · 12–40 V · 27 GPIO', img: 'p-board', key: 'green', fam: 'Industrial Connectivity' },
  { name: 'Vehicle tracker', job: 'GPS and NavIC tracking for every vehicle', spec: 'Name to be confirmed', img: 'p-tracker', key: 'orange', fam: 'Fleet and Assets' },
  { name: 'OBD device', job: 'Engine health from the diagnostics port', spec: 'Plugs into the OBD port', img: 'p-obd', key: 'orange', fam: 'Fleet and Assets' },
  { name: 'GNSS tracker', job: 'Battery-powered, with its own modem and GNSS', spec: 'In development', img: 'p-sensor', key: 'orange', fam: 'Fleet and Assets', soon: true },
  { name: 'Ultrasonic cleaner controller', job: 'A controller we designed and built for a client', spec: 'Engineering project', key: 'copper', fam: 'Engineering services' },
];

export function Products() {
  return (
    <section className="h-sec pr" id="products" aria-labelledby="pr-title">
      <div className="h-wrap">
        <div className="pr-head">
          <div className="h-head" style={{ marginBottom: 0 }}>
            <h2 id="pr-title" className="h-h2" data-reveal>Products, designed and built by us.</h2>
            <p className="h-lead" data-reveal style={{ ['--i' as string]: 1 }}>Each one came from a problem a client brought us. Pick the one closest to yours, or ask us to adapt it.</p>
          </div>
          <a className="h-btn h-btn--secondary h-btn--sm" href="#products">All products <IconArrowRight size={16} stroke={2} aria-hidden /></a>
        </div>
        <ul className="pr-grid">
          {ITEMS.map((p, i) => (
            <li key={p.name} data-reveal style={{ ['--i' as string]: i % 4 }}>
              <a className="pr-card" href="#products">
                <div className="pr-media">
                  {p.img ? <img src={`${BASE}/images/products/${p.img}.webp`} alt="" loading="lazy" decoding="async" /> : (
                    <div className="pr-ph"><Pattern id={`pr${i}`} tone="ink" fade="radial" size={30} className="pr-pat" /><IconCpu size={44} stroke={1.3} aria-hidden /></div>
                  )}
                  {p.soon && <span className="pr-tag">Coming</span>}
                </div>
                <div className="pr-body">
                  <span className="pr-fam"><span className={`h-key k-${p.key}`} />{p.fam}</span>
                  <b>{p.name}<IconArrowUpRight size={18} stroke={2} aria-hidden /></b>
                  <p>{p.job}</p>
                  <span className="pr-spec data">{p.spec}</span>
                </div>
              </a>
            </li>
          ))}
          <li data-reveal style={{ ['--i' as string]: 3 }}>
            <a className="pr-card pr-card--ask" href="#contact">
              <Pattern id="prask" tone="orange" fade="bottom" size={34} className="pr-pat" />
              <b>Need something that is not here?</b>
              <p>We design the device, firmware and software around your problem.</p>
              <span className="h-link">Start a project <IconArrowRight size={16} stroke={2} aria-hidden /></span>
            </a>
          </li>
        </ul>
        <small className="xp-src">Product images are drawn from our CAD models; studio photographs replace them.</small>
      </div>
    </section>
  );
}
