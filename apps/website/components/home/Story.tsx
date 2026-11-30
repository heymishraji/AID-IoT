import { IconArrowRight, IconFileText, IconBook2, IconRoute } from '@tabler/icons-react';
import { Img } from '../Img';
import { Pattern } from './Pattern';

/* Customer story (Zendesk split) and resources (card grid). Both are templates: the founders confirm which client
   can be named and which guides exist; until then every unconfirmed line says so plainly. */
export function Story() {
  return (
    <section className="h-sec st" id="customers" aria-labelledby="st-title">
      <div className="h-wrap st-grid">
        <div className="st-media h-photo" data-reveal>
          <Img name="ind-cold" alt="Racks of palletised goods in a warehouse aisle" />
          <span className="st-logo">Client logo</span>
        </div>
        <div className="st-copy" data-reveal style={{ ['--i' as string]: 1 }}>
          <p className="st-who">Customer story · client to be confirmed</p>
          <h2 id="st-title" className="h-h3 st-h">How a warehouse team stopped finding out about problems at the end of the day.</h2>
          <blockquote>“The client’s own words go here once they approve them: what changed for their team, in one or two sentences.”</blockquote>
          <p className="st-by">Name, role, company</p>
          <dl className="st-facts">
            <div><dt>Problem</dt><dd>To be confirmed</dd></div>
            <div><dt>What we built</dt><dd>To be confirmed</dd></div>
            <div><dt>Result</dt><dd>To be confirmed</dd></div>
          </dl>
          <a className="h-link" href="#customers">Read the story <IconArrowRight size={16} stroke={2} aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}

const RES = [
  { i: IconFileText, k: 'Datasheet', t: 'IIoT Bridge: specifications and wiring', d: 'Interfaces, power, enclosure and the four operating modes.' },
  { i: IconBook2, k: 'Guide', t: 'Reading older machines over Modbus', d: 'What you need to know before connecting a controller from the 1990s.' },
  { i: IconRoute, k: 'Guide', t: 'Choosing a vehicle tracker for Indian roads', d: 'Coverage, NavIC, power and what to ask a supplier.' },
];

export function Resources() {
  return (
    <section className="h-sec rs" id="resources" aria-labelledby="rs-title">
      <div className="h-wrap">
        <div className="pr-head">
          <div className="h-head" style={{ marginBottom: 0 }}>
            <h2 id="rs-title" className="h-h2" data-reveal>Learn before you buy.</h2>
            <p className="h-lead" data-reveal style={{ ['--i' as string]: 1 }}>Datasheets and plain-language guides from our engineers. Titles shown are planned.</p>
          </div>
          <a className="h-btn h-btn--secondary h-btn--sm" href="#resources">All resources <IconArrowRight size={16} stroke={2} aria-hidden /></a>
        </div>
        <ul className="rs-grid">
          {RES.map((r, n) => (
            <li key={r.t} data-reveal style={{ ['--i' as string]: n }}>
              <a className="rs-card" href="#resources">
                <div className="rs-media"><Pattern id={`rs${n}`} tone={(['orange', 'green', 'blue'] as const)[n]} fade="radial" size={36} className="rs-pat" /><r.i size={36} stroke={1.4} aria-hidden /></div>
                <span className="rs-k">{r.k}</span>
                <b>{r.t}</b>
                <p>{r.d}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
