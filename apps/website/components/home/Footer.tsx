import { AidLockup } from '@aid/ui-react';
import { IconArrowRight, IconBrandLinkedin } from '@tabler/icons-react';
import { COMPANY, CONTACT, INDUSTRIES, SOLUTIONS } from './nav';

/* Footer (Sequence / Notion pattern): columns from the shared nav data, a small call card, address, legal lines. */
export function Footer() {
  const sol = SOLUTIONS.flatMap((g) => g.items);
  return (
    <footer className="ft" aria-labelledby="ft-title">
      <h2 id="ft-title" className="visually-hidden">Site footer</h2>
      <div className="h-wrap ft-grid">
        <div className="ft-brand">
          <AidLockup brand="aid-iot" height={26} />
          <p>IoT devices, firmware and software, designed and developed in India.</p>
          <address>BP-5, MLU Plots, Pocket-3, Dwarka, Delhi 110059</address>
        </div>
        <nav className="ft-cols" aria-label="Footer">
          <div><p>Solutions</p><ul>{sol.slice(0, 3).map((i) => <li key={i.label}><a href={i.href}>{i.label}</a></li>)}<li><a href="#engineering">Engineering services</a></li></ul></div>
          <div><p>Industries</p><ul>{INDUSTRIES.map((i) => <li key={i.label}><a href={i.href}>{i.label}</a></li>)}</ul></div>
          <div><p>Support</p><ul><li><a href="#login">Log in to Cortex</a></li><li><a href="#support">Raise a ticket</a></li><li><a href="#status">Device status</a></li><li><a href="#resources">Datasheets</a></li></ul></div>
          <div><p>Company</p><ul>{COMPANY.map((i) => <li key={i.label}><a href={i.href}>{i.label}</a></li>)}</ul></div>
        </nav>
        <div className="ft-card">
          <b>Talk to an engineer</b>
          <p>Replies within one working day.</p>
          <a className="h-btn h-btn--primary h-btn--sm" href="#contact">Tell us the problem <IconArrowRight size={16} stroke={2} aria-hidden /></a>
          <p className="ft-contact"><a href={`tel:${CONTACT.tel}`} className="data">{CONTACT.phone}</a><br /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
        </div>
      </div>
      <div className="h-wrap ft-bottom">
        <p>© 2026 Inordinate Industrial Innovations Private Limited. Our sister brand, AID Defence, builds for India's armed forces.</p>
        <div className="ft-legal"><a href="#privacy">Privacy</a><a href="#terms">Terms</a><a href="https://www.linkedin.com/company/aid-iot" aria-label="AID IoT on LinkedIn"><IconBrandLinkedin size={20} stroke={2} aria-hidden /></a></div>
      </div>
    </footer>
  );
}
