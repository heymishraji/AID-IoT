/* Home · direction "One day at one site" (.impeccable/surfaces/app-page-tsx.md). Demonstration data is labelled
 * "Sample"; facts awaiting leadership are visible placeholders (skill H5). */
import { IconArrowRight, IconBrandWhatsapp, IconPhone } from '@tabler/icons-react';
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
  { t: '06:00', l: 'Cold room opens' },
  { t: '08:30', l: 'Trucks leave' },
  { t: '10:42', l: 'Drift caught', now: true },
  { t: '14:10', l: 'Exceptions' },
  { t: '16:20', l: 'Line 3 stops' },
  { t: '18:00', l: 'Day report' },
];

const FAMILIES: { id: string; name: string; job: string; img?: string; drawing?: DrawingName; makes: string }[] = [
  { id: 'cold-chain', name: 'Cold Chain', job: 'Keep stock in range from cold room to delivery, and prove it.', drawing: 'sensor', makes: 'Room and probe sensors · gateway · audit reports' },
  { id: 'fleet-mobility', name: 'Fleet & Mobility', job: 'Know where every vehicle is, and why it stopped.', drawing: 'tracker', makes: 'GPS tracker · OBD device · reefer monitoring' },
  { id: 'industrial-connectivity', name: 'Industrial Connectivity', job: 'Read the machines you already run, without replacing them.', drawing: 'gateway', makes: 'Industrial gateway · machine dashboards' },
  { id: 'connected-machines', name: 'Connected Machines', job: 'Build sensing and control into the equipment you make.', img: 'family-factory', makes: 'Custom electronics · firmware · your brand' },
  { id: 'business-software', name: 'Business Software', job: 'Run orders, stock and invoices on the data your devices send.', img: 'family-software', makes: 'AID ERP · integrations' },
];

const CHIPS = ['Stock spoils in storage or transit', 'Diesel goes missing', 'Machines stop without warning', 'I don’t know where my vehicles are', 'Something else'];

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
              <p className="lead">AID IoT builds the sensors, software and support that tell your team the minute something drifts, for cold rooms, trucks and machine lines across India.</p>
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
              <p className="lead">Devices, software and the team behind them, on one platform. Start with one problem; what you add later works with what you have.</p>
              <a className="link" href="#products">See all products <IconArrowRight size={18} stroke={2} aria-hidden /></a>
            </header>
            <ul className="families">
              {FAMILIES.map((f) => (
                <li key={f.id}>
                  <a href={`#${f.id}`}>
                    <span className="fam-visual" aria-hidden="true">{f.drawing ? <Drawing name={f.drawing} /> : <Img name={f.img!} alt="" thumb />}</span>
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
              <h2 id="field-title" className="h2">Built for Indian roads, sites and weather.</h2>
              <ul>
                <li><b>Weak signal on the ghat?</b> Devices keep every reading and send them when coverage returns.</li>
                <li><b>Nobody at a desk?</b> Alerts arrive on WhatsApp and SMS, in plain words, to the person on duty.</li>
                <li><b>Old machines?</b> Gateways read the controllers you already have.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="company" className="section--lg work" aria-labelledby="work-title">
          <div className="wrap work-grid">
            <div className="work-photo"><Img name="place-3" alt="Hands soldering a component onto a circuit board" /></div>
            <div>
              <h2 id="work-title" className="h1">Understood first. Built to fit.</h2>
              <p className="lead">The order we work in, whatever the problem.</p>
              <ol className="work-steps">
                <li><b>Understand</b><span>We listen, visit your site and agree what success looks like before proposing anything.</span></li>
                <li><b>Pilot</b><span>A small install on one site with real readings, so you judge it on your own data. <TBC>Pilot terms to confirm.</TBC></span></li>
                <li><b>Scale</b><span>Roll out to every site, adapt what needs adapting, and keep supporting it after go-live.</span></li>
              </ol>
            </div>
          </div>
        </section>

        <section id="contact" className="section" aria-labelledby="cta-title">
          <div className="wrap">
            <div className="cta2 g-dawn">
              <div className="cta2-copy">
                <h2 id="cta-title" className="h1">Tell us about your day.</h2>
                <p className="lead">What goes wrong, where, and how you find out today. An engineer reads every message and replies within <TBC>[reply time]</TBC>.</p>
                <div className="contact-line">
                  <span><IconPhone size={16} stroke={2} aria-hidden /> <TBC>[phone]</TBC></span>
                  <span><IconBrandWhatsapp size={16} stroke={2} aria-hidden /> WhatsApp <TBC>[number]</TBC></span>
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
          <div className="footer-brand"><AidLockup brand="aid-iot" height={26} /><p className="muted">Connected systems for cold chains, fleets and factories in India.</p></div>
          <div><h2>Solutions</h2><ul>{FAMILIES.map((f) => <li key={f.id}><a href={`#${f.id}`}>{f.name}</a></li>)}</ul></div>
          <div id="resources"><h2>Resources</h2><ul><li><a href="#datasheets">Datasheets</a></li><li><a href="#guides">Guides</a></li><li><a href="#compliance">Compliance</a></li></ul></div>
          <div id="support"><h2>Support</h2><ul><li><a href="#login">Log in</a></li><li><a href="#ticket">Raise a ticket</a></li><li><a href="#status">Device status</a></li><li><a href="#returns">Returns and repair</a></li></ul></div>
          <div><h2>Company</h2><ul><li><a href="#about">About</a></li><li><a href="#careers">Careers</a></li><li><a href="#contact">Contact</a></li></ul></div>
        </div>
        <div className="wrap legal">
          <span>© 2026 Inordinate Industrial Innovation Private Limited</span>
          <span><a href="#privacy">Privacy</a><a href="#terms">Terms</a></span>
        </div>
      </footer>
    </>
  );
}
