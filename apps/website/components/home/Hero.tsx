import { IconArrowRight, IconBuildingFactory2, IconCertificate, IconPlugConnected, IconWifi, IconMail } from '@tabler/icons-react';
import { Img } from '../Img';

/* Annotations sit on the real parts of the photo. The SVG uses the image's own 16:10 box with the same
   "slice" cropping as object-fit: cover, so labels stay on their parts at every width. */
const NOTES = [
  { x: 1120, y: 560, lx: 1330, ly: 330, label: 'Relay outputs' },
  { x: 1030, y: 812, lx: 1290, ly: 930, label: 'Microcontroller and firmware' },
  { x: 640, y: 660, lx: 760, ly: 300, label: 'Prototype, hand-finished' },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="h-wrap">
        <div className="hero-card">
          <Img name="hero" alt="An engineer soldering a prototype circuit board with a bank of orange relays" priority />
          <svg className="hero-notes" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
            {NOTES.map((n) => (
              <g key={n.label}>
                <circle cx={n.x} cy={n.y} r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <circle cx={n.x} cy={n.y} r="2.5" fill="currentColor" />
                <path d={`M${n.x} ${n.y} L${n.lx} ${n.ly}`} stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
                <text x={n.lx + (n.lx > n.x ? 10 : -10)} y={n.ly + 5} textAnchor={n.lx > n.x ? 'start' : 'end'}>{n.label}</text>
              </g>
            ))}
          </svg>
          <div className="hero-scrim" aria-hidden />
          <div className="hero-copy">
            <a className="hero-pill" href="#explore"><span>Coming next</span>Battery-powered GNSS tracker <IconArrowRight size={16} stroke={2} aria-hidden /></a>
            <h1 id="hero-title">Connected systems, engineered around your problem.</h1>
            <p>AID IoT designs and develops IoT devices, firmware and software in India. Use our ready solutions, or bring us your problem and we will engineer one.</p>
            <div className="hero-ctas">
              <a className="h-btn h-btn--primary" href="#contact">Tell us the problem <IconArrowRight size={18} stroke={2} aria-hidden /></a>
              <a className="h-btn h-btn--on-band" href="#explore">Explore solutions</a>
            </div>
          </div>
          <p className="hero-credit">Photograph: stand-in until our own lab shoot</p>
        </div>
        <div className="trust">
          <p className="trust-lead">Built for Indian industry. <span>Client logos appear here once cleared.</span></p>
          <ul>
            <li><IconBuildingFactory2 size={20} stroke={2} aria-hidden />Designed and assembled in India</li>
            <li><IconCertificate size={20} stroke={2} aria-hidden />On Government e-Marketplace</li>
            <li><IconPlugConnected size={20} stroke={2} aria-hidden />Modbus, RS-485, RS-232</li>
            <li><IconWifi size={20} stroke={2} aria-hidden />4G, Wi-Fi, Ethernet</li>
            <li><IconMail size={20} stroke={2} aria-hidden />An engineer replies in one working day</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
