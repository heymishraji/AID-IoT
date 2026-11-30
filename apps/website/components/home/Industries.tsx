import { IconArrowUpRight, IconBuildingBroadcastTower, IconDroplet } from '@tabler/icons-react';
import { Img } from '../Img';
import { SignalLines } from './SignalLines';
import { Pattern } from './Pattern';

/* Industries on the page's one dark band (Giga pattern): a photograph, the industry, one pain line, an arrow. */
const CARDS = [
  { t: 'Logistics', d: 'Where every vehicle is, and how its engine is doing, before the driver has to call.', img: 'ind-logistics', alt: 'A loaded truck at night, its side lights on' },
  { t: 'Manufacturing', d: 'Older machines hold the numbers you need, with no way to read them. Until now.', img: 'ind-manufacturing', alt: 'A lathe on a workshop floor among metal shavings' },
  { t: 'Utilities', d: 'Pumps, meters and panels spread across a district, still checked one visit at a time.', icon: IconDroplet },
  { t: 'Smart cities', d: 'Infrastructure across a whole city, with no single view of what is working.', icon: IconBuildingBroadcastTower },
];

export function Industries() {
  return (
    <section className="ind" id="industries" aria-labelledby="ind-title">
      <Pattern id="ind" tone="white" fade="right" size={52} className="ind-pat" />
      <div className="h-wrap h-sec">
        <div className="ind-head">
          <h2 id="ind-title" className="h-h2" data-reveal>Built for the work India runs on.</h2>
          <p className="h-lead" data-reveal style={{ ['--i' as string]: 1 }}>Our devices already read furnaces, drives, scales and vehicles. Pick your industry to see what we would connect first.</p>
        </div>
        <ul className="ind-grid">
          {CARDS.map((c, i) => (
            <li key={c.t} data-reveal style={{ ['--i' as string]: i }}>
              <a className="ind-card" href="#industries">
                <div className="ind-media">
                  {c.img ? <Img name={c.img} alt={c.alt!} /> : (
                    <div className="ind-ph"><SignalLines id={`ind${i}`} variant={i % 2 ? 'fall' : 'rise'} className="ind-lines" />{c.icon && <c.icon size={40} stroke={1.4} aria-hidden />}<span>Photograph to come</span></div>
                  )}
                </div>
                <div className="ind-body">
                  <b>{c.t}<IconArrowUpRight size={18} stroke={2} aria-hidden /></b>
                  <p>{c.d}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
