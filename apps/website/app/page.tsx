/* Home · direction "One day at one site" (.impeccable/surfaces/app-page-tsx.md). Demonstration data is labelled
 * "Sample"; facts awaiting leadership are visible placeholders (skill H5). */
import { IconArrowRight, IconMail, IconPhone } from '@tabler/icons-react';
import { AidLockup } from '@aid/ui-react';
import { SiteHeader } from '../components/SiteHeader';
import { HeroStage } from '../components/HeroStage';
import { Day } from '../components/Day';
import { Img } from '../components/Img';
import { Drawing, type DrawingName } from '../components/Drawing';

const TBC = ({ children, note = 'Placeholder: awaiting leadership confirmation' }: { children: React.ReactNode; note?: string }) => (
  <span className="tbc" title={note}>{children}</span>
);

const STRIP = [
  { t: '06:00', l: 'Shift opens' },
  { t: '08:30', l: 'Trucks leave' },
  { t: '10:42', l: 'Furnace drift caught', now: true },
  { t: '14:10', l: 'Exceptions' },
  { t: '16:20', l: 'A product gets connected' },
  { t: '18:00', l: 'Day report' },
];

const FAMILIES: { id: string; name: string; job: string; drawing: DrawingName; makes: string }[] = [
  { id: 'industrial-connectivity', name: 'Industrial Connectivity', job: 'Read the machines you already run, without replacing them.', drawing: 'bridge', makes: 'IIoT Bridge · Ethernet Bridge · IoT Edge Lite' },
  { id: 'fleet-assets', name: 'Fleet & Assets', job: 'Know where every vehicle is, and how its engine is doing.', drawing: 'truck', makes: 'Vehicle tracker · OBD device · battery GNSS tracker (coming)' },
  { id: 'cortex', name: 'Cortex platform', job: 'See, manage and analyse every device in one place.', drawing: 'tablet', makes: 'Live dashboards · alerts · reports · remote updates' },
  { id: 'embedded-engineering', name: 'Embedded engineering', job: 'Make your own product connected: circuit, firmware, assembly.', drawing: 'board', makes: 'Custom boards and controllers, designed and built in India' },
];

const CHIPS = ['Machines stop without warning', 'I can’t see my old machines’ data', 'I don’t know where my vehicles are', 'I want my product to be connected', 'Something else'];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="hero2" aria-labelledby="hero-title">
          <div className="wrap wrap--wide hero2-grid">
            <div className="hero2-copy">
              <h1 id="hero-title" className="hero-title">Catch the problem at 10:42, not at closing time.</h1>
              <p className="lead">AID IoT connects the machines, vehicles and equipment you already run, and tells your team the minute something drifts. Designed and assembled in India.</p>
              <div className="hero-actions">
                <a className="btn btn--primary" href="#contact">Tell us the problem <IconArrowRight size={18} stroke={2} aria-hidden /></a>
                <a className="btn btn--quiet" href="#day">Follow a day on site</a>
              </div>
              <p className="hero-note">Understood first. Built to fit.</p>
            </div>
            <HeroStage />
          </div>
          <div className="wrap wrap--wide">
            <ol className="strip" aria-label="Moments in one sample day">
              {STRIP.map((s, i) => (
                <li key={s.t} className={s.now ? 'is-now' : undefined}>
                  <a href="#day"><span className="data">{s.t}</span><span>{s.l}</span></a>
                  {i < STRIP.length - 1 && <i aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Day />

        <section id="solutions" className="section--lg makes" aria-labelledby="makes-title">
          <div className="wrap makes-grid">
            <header className="makes-head">
              <h2 id="makes-title" className="h1">What we make</h2>
              <p className="lead">Hardware we design, a platform we run, and engineers who build what you need. Start with one problem; what you add later works with what you have.</p>
              <a className="link" href="#products">See all products <IconArrowRight size={18} stroke={2} aria-hidden /></a>
            </header>
            <ul className="families">
              {FAMILIES.map((f) => (
                <li key={f.id}>
                  <a href={`#${f.id}`}>
                    <span className="fam-visual" aria-hidden="true"><Drawing name={f.drawing!} /></span>
                    <span className="fam-text">
                      <span className="fam-name">{f.name}</span>
                      <span className="fam-job">{f.job}</span>
                      <span className="fam-makes">{f.makes}</span>
                    </span>
                    <IconArrowRight className="fam-go" size={22} stroke={2} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="field" aria-labelledby="field-title">
          <div className="field-photo"><Img name="place-1" alt="Two trucks parked beside a green field with egrets in Tenkasi, Tamil Nadu" /></div>
          <div className="wrap">
            <div className="field-card">
              <h2 id="field-title" className="h2">Built for Indian plants, roads and weather.</h2>
              <ul>
                <li><b>Weak signal?</b> IIoT Bridge switches between 4G, Wi-Fi and Ethernet, and keeps every reading on micro-SD until the link returns.</li>
                <li><b>Old machines?</b> It reads the controllers you already have, over Modbus, RS-485 and RS-232.</li>
                <li><b>Made here.</b> We design our own circuits and assemble every product in India; only a few essential parts are imported.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="company" className="section--lg work" aria-labelledby="work-title">
          <div className="wrap work-grid">
            <div className="work-photo"><Img name="family-machines" alt="A lathe in a workshop, surrounded by metal shavings" /></div>
            <div>
              <h2 id="work-title" className="h1">Understood first. Built to fit.</h2>
              <p className="lead">The order we work in, whatever the problem.</p>
              <ol className="work-steps">
                <li><b>Understand</b><span>We listen, visit your site and agree what success looks like before proposing anything.</span></li>
                <li><b>Pilot</b><span>A small install on one site with real readings, so you judge it on your own data. <TBC>Pilot terms to confirm.</TBC></span></li>
                <li><b>Scale</b><span>Roll out to every site, adapt what needs adapting, and keep supporting it after go-live.</span></li>
                <li><b>Keep you posted</b><span>You always know where your project stands: <TBC>a named engineer and a regular status update</TBC>.</span></li>
              </ol>
            </div>
          </div>
        </section>

        <section id="contact" className="section" aria-labelledby="cta-title">
          <div className="wrap">
            <div className="cta2 g-dawn">
              <div className="cta2-copy">
                <h2 id="cta-title" className="h1">Tell us about your day.</h2>
                <p className="lead">What goes wrong, where, and how you find out today. Our team in Dwarka, Delhi usually replies within one working day.</p>
                <div className="contact-line">
                  <span><IconPhone size={16} stroke={2} aria-hidden /> <span className="data">+91 98701 83306</span></span>
                  <span><IconMail size={16} stroke={2} aria-hidden /> hi@aid-iot.com</span>
                </div>
              </div>
              <div className="cta2-start">
                <p className="cta2-q" id="chip-q">What’s going wrong?</p>
                <ul className="chips2" aria-labelledby="chip-q">
                  {CHIPS.map((c) => <li key={c}><a href={`#contact-flow?problem=${encodeURIComponent(c)}`}>{c}</a></li>)}
                </ul>
                <a className="btn btn--primary" href="#contact-flow">Tell us the problem <IconArrowRight size={18} stroke={2} aria-hidden /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="signal-edge g-signal" aria-hidden="true" />
        <div className="wrap footer-grid">
          <div className="footer-brand"><AidLockup brand="aid-iot" height={26} /><p className="muted">Connecting the machines, vehicles and equipment of Indian industry. BP-5, MLU Plots, Pocket-3, Dwarka, Delhi 110059.</p></div>
          <div><h2>Solutions</h2><ul>{FAMILIES.map((f) => <li key={f.id}><a href={`#${f.id}`}>{f.name}</a></li>)}</ul></div>
          <div id="resources"><h2>Industries</h2><ul><li><a href="#logistics">Logistics</a></li><li><a href="#manufacturing">Manufacturing</a></li><li><a href="#utilities">Utilities</a></li><li><a href="#smart-cities">Smart cities</a></li></ul></div>
          <div id="support"><h2>Support</h2><ul><li><a href="#login">Log in</a></li><li><a href="#ticket">Raise a ticket</a></li><li><a href="#status">Device status</a></li><li><a href="#returns">Returns and repair</a></li></ul></div>
          <div><h2>Company</h2><ul><li><a href="#about">About</a></li><li><a href="#careers">Careers</a></li><li><a href="#gem">On GeM</a></li><li><a href="#contact">Contact</a></li></ul></div>
        </div>
        <div className="wrap legal">
          <span>© 2026 Inordinate Industrial Innovations Private Limited. Our sister brand, AID Defence, builds for India’s armed forces.</span>
          <span><a href="#privacy">Privacy</a><a href="#terms">Terms</a></span>
        </div>
      </footer>
    </>
  );
}
