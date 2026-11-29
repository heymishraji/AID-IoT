/* Home (SKILL.md §5 Home template). Facts awaiting leadership are shown as visible placeholders (H5). */
import { IconArrowRight, IconBrandWhatsapp, IconCircleCheck, IconPhone } from '@tabler/icons-react';
import { AidLockup } from '@aid/ui-react';
import { SiteHeader } from '../components/SiteHeader';
import { HowItFits } from '../components/HowItFits';
import { Img } from '../components/Img';

const TBC = ({ children, note = 'Placeholder: awaiting leadership confirmation' }: { children: React.ReactNode; note?: string }) => (
  <span className="tbc" title={note}>{children}</span>
);

const FAMILIES = [
  { id: 'cold-chain', name: 'Cold Chain', job: 'Keep stock in range from cold room to delivery, and prove it.', img: 'family-cold' },
  { id: 'fleet-mobility', name: 'Fleet & Mobility', job: 'Know where every vehicle is, and why it stopped.', img: 'family-fleet' },
  { id: 'industrial-connectivity', name: 'Industrial Connectivity', job: 'Read the machines you already have, without replacing them.', img: 'family-factory' },
  { id: 'connected-machines', name: 'Connected Machines', job: 'Build sensing and control into the equipment you make.', img: 'family-machines' },
  { id: 'business-software', name: 'Business Software', job: 'Run orders, stock and invoices on the same data your devices send.', img: 'family-software' },
];

const PAINS = [
  { b: 'Food and dairy', s: 'You find out the chiller failed when the morning shift opens the door.' },
  { b: 'Pharma distribution', s: 'An audit asks for last month’s temperatures and the logbook has gaps.' },
  { b: 'Transport and logistics', s: 'Diesel goes missing and nobody can say on which route.' },
  { b: 'Manufacturing', s: 'A machine stops and it takes twenty minutes to find which one.' },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="visually-hidden">Skip to content</a>
      <SiteHeader />
      <main id="main">
        {/* Hero: photograph leads; headline on a raised surface over its lower edge */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap wrap--wide">
            <div className="hero-photo">
              <Img name="hero" alt="A quiet highway disappearing into morning fog in the hills of Meghalaya" priority />
              <div className="reading-card" aria-label="Sample live reading">
                <div className="row"><span>Reefer truck 14</span><span className="live">Live</span></div>
                <div className="big data">4.2 °C</div>
                <div className="row"><span>Route</span><b>On time</b></div>
                <div className="row"><span>Door</span><b>Closed</b></div>
                <div className="row"><span>Updated</span><b className="data">1 min ago</b></div>
                <span className="sample-note">Sample reading</span>
              </div>
            </div>
            <div className="hero-panel">
              <h1 id="hero-title" className="hero-title">See the problem while you can still fix it. <span className="second">We build the system that tells you.</span></h1>
              <p className="lead">AID IoT designs and makes sensors, gateways and software for cold chains, fleets and factories. We start by understanding your problem, then build what fits how your site works.</p>
              <div className="hero-actions">
                <a className="btn btn--primary" href="#contact">Tell us the problem <IconArrowRight size={18} stroke={2} aria-hidden /></a>
                <a className="btn btn--quiet" href="#how-title">See how it works</a>
              </div>
            </div>
          </div>
        </section>

        {/* Assurance strip */}
        <section className="section" aria-label="What you can expect">
          <div className="wrap">
            <ul className="assure">
              <li><IconCircleCheck size={22} stroke={2} aria-hidden /><span><b>We see your site first</b><TBC>An engineer visits before we propose anything.</TBC></span></li>
              <li><IconCircleCheck size={22} stroke={2} aria-hidden /><span><b>Start with a pilot</b><TBC>One site, a few devices, real readings, before you commit.</TBC></span></li>
              <li><IconCircleCheck size={22} stroke={2} aria-hidden /><span><b>One team, every layer</b><TBC>Device, firmware, software and support from us.</TBC></span></li>
              <li><IconCircleCheck size={22} stroke={2} aria-hidden /><span><b>A person who answers</b><TBC>Support by phone and WhatsApp, in your language.</TBC></span></li>
            </ul>
          </div>
        </section>

        {/* Problem framing */}
        <section className="section--lg" aria-label="Our approach">
          <div className="wrap">
            <p className="statement">Most connected products start with a device and look for a problem. <span>We start with yours.</span></p>
          </div>
        </section>

        <HowItFits />

        {/* Families: editorial index */}
        <section id="solutions" className="section--lg" aria-labelledby="sol-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="sol-title" className="h1">Five ways we help</h2>
              <p className="lead">Each family is a set of devices and software built on one platform, so what you add later works with what you have.</p>
            </div>
            <ul className="index">
              {FAMILIES.map((f) => (
                <li key={f.id}>
                  <a href={`#${f.id}`}>
                    <Img name={f.img} alt="" thumb />
                    <h3>{f.name}</h3>
                    <p>{f.job}</p>
                    <span className="go"><IconArrowRight size={20} stroke={2} aria-hidden /><span className="visually-hidden">See {f.name}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Places: one large beside two small */}
        <section className="section" aria-labelledby="places-title">
          <div className="wrap">
            <div className="section-head"><h2 id="places-title" className="h2">Built for Indian sites, roads and weather</h2></div>
            <div className="photo-grid">
              <figure><Img name="place-1" alt="Two trucks parked beside a green field with egrets in Tenkasi, Tamil Nadu" /><figcaption>On the road: trackers that keep logging through weak coverage.</figcaption></figure>
              <figure><Img name="place-2" alt="A long, bright aisle of spinning machines in a textile mill, with a worker walking away" /><figcaption>On the floor: gateways that read the machines you already run.</figcaption></figure>
              <figure><Img name="place-3" alt="Hands soldering a component onto a circuit board" /><figcaption>On the bench: every device starts as a board like this.</figcaption></figure>
            </div>
          </div>
        </section>

        {/* Proof: honest placeholder until leadership clears stories */}
        <section id="customers" className="section" aria-labelledby="proof-title">
          <div className="wrap">
            <div className="proof g-horizon">
              <h2 id="proof-title" className="visually-hidden">What customers say</h2>
              <p className="quote"><TBC note="Placeholder: a named customer quote, cleared for publication">“A named customer, in their words, on the problem we solved together.”</TBC></p>
              <p className="muted"><TBC>Name, role, company, city</TBC></p>
              <div className="chips">
                <span className="chip"><b>↓ <TBC>[value]</TBC></b> spoilage · <TBC>period, sites</TBC></span>
                <span className="chip"><b>↓ <TBC>[value]</TBC></b> diesel loss · <TBC>period, vehicles</TBC></span>
              </div>
            </div>
          </div>
        </section>

        {/* Industries */}
        <section id="industries" className="section" aria-labelledby="ind-title">
          <div className="wrap">
            <div className="section-head"><h2 id="ind-title" className="h2">Problems we hear most</h2></div>
            <ul className="pains">{PAINS.map((p) => <li key={p.b}><b>{p.b}</b><span>{p.s}</span></li>)}</ul>
          </div>
        </section>

        {/* How we work: a real sequence, so it is numbered */}
        <section id="company" className="section--lg" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-title" className="h1">Understood first. Built to fit.</h2>
              <p className="lead">The order we work in, whatever the problem.</p>
            </div>
            <ol className="process">
              <li><h3 className="h3">Understand</h3><p>We listen, visit and agree what success looks like before proposing anything.</p></li>
              <li><h3 className="h3">Pilot</h3><p>A small install on one site, with real readings, so you judge it on your own data.</p></li>
              <li><h3 className="h3">Scale</h3><p>Roll out to every site, adapt what needs adapting, and keep supporting it after go-live.</p></li>
            </ol>
          </div>
        </section>

        {/* CTA band */}
        <section id="contact" className="section" aria-labelledby="cta-title">
          <div className="wrap">
            <div className="cta-band g-dawn">
              <h2 id="cta-title" className="h1">Tell us the problem. We’ll tell you honestly if we can fix it.</h2>
              <p className="lead">An engineer reads every message and replies within <TBC>[reply time]</TBC>.</p>
              <div className="hero-actions">
                <a className="btn btn--primary" href="#contact-flow">Tell us the problem <IconArrowRight size={18} stroke={2} aria-hidden /></a>
              </div>
              <div className="contact-line">
                <span><IconPhone size={16} stroke={2} aria-hidden style={{ display: 'inline', verticalAlign: '-3px' }} /> <TBC>[phone]</TBC></span>
                <span><IconBrandWhatsapp size={16} stroke={2} aria-hidden style={{ display: 'inline', verticalAlign: '-3px' }} /> WhatsApp <TBC>[number]</TBC></span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="signal-edge g-signal" aria-hidden="true" />
        <div className="wrap footer-grid">
          <div><AidLockup brand="aid-iot" height={26} /></div>
          <div><h2>Solutions</h2><ul>{FAMILIES.map((f) => <li key={f.id}><a href={`#${f.id}`}>{f.name}</a></li>)}</ul></div>
          <div id="resources"><h2>Resources</h2><ul><li><a href="#datasheets">Datasheets</a></li><li><a href="#guides">Guides</a></li><li><a href="#compliance">Compliance</a></li></ul></div>
          <div id="support"><h2>Support</h2><ul><li><a href="#login">Log in</a></li><li><a href="#ticket">Raise a ticket</a></li><li><a href="#status">Device status</a></li><li><a href="#returns">Returns and repair</a></li></ul></div>
          <div><h2>Company</h2><ul><li><a href="#about">About</a></li><li><a href="#careers">Careers</a></li><li><a href="#contact">Contact</a></li></ul></div>
        </div>
        <div className="wrap legal">
          <span>© 2026 Inordinate Industrial Innovation Private Limited</span>
          <span><a href="#privacy">Privacy</a> · <a href="#terms">Terms</a></span>
        </div>
      </footer>
    </>
  );
}
