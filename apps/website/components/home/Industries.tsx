import { IconArrowUpRight } from '@tabler/icons-react';
import { Img } from '../Img';
import { Pattern } from './Pattern';
import { Shade } from './Shade';
import { C, mix } from './shade-colors';

/* Industries on the page's one dark band (Giga pattern): a photograph, the industry, one pain line, an arrow. */
const CARDS = [
  { t: 'Logistics', d: 'Where every vehicle is, and how its engine is doing, before the driver has to call.', img: 'ind-logistics', alt: 'A loaded truck at night, its side lights on' },
  { t: 'Manufacturing', d: 'Older machines hold the numbers you need, with no way to read them. Until now.', img: 'ind-manufacturing', alt: 'A lathe on a workshop floor among metal shavings' },
  { t: 'Utilities', d: 'Pumps, meters and panels spread across a district, still checked one visit at a time.', img: 'ind-utilities', alt: 'A technician checks an open control panel beside the pipes of a town pumping station' },
  { t: 'Smart cities', d: 'Infrastructure across a whole city, with no single view of what is working.', img: 'ind-smartcities', alt: 'A busy city junction at dusk, buses and auto-rickshaws under the street lights' },
];

export function Industries() {
  return (
    <section className="ind h-grain" id="industries" aria-labelledby="ind-title">
      <Shade kind="LiquidMetal" className="ind-shade" fallback={`linear-gradient(160deg, ${C.ink9}, ${C.ink} 60%)`}
        params={{ colorBack: C.ink, colorTint: mix(C.orange, C.white, .55), shape: 'none', scale: 3.2, repetition: 2.2, softness: .5, shiftRed: .1, shiftBlue: .1, distortion: .1, contour: .35, angle: 70, speed: .12 }} />
      <div className="ind-scrim" aria-hidden />
      <div className="h-wrap h-sec">
        <div className="ind-head">
          <h2 id="ind-title" className="h-h2" data-reveal>Built for the work India runs on.</h2>
          <p className="h-lead" data-reveal style={{ ['--i' as string]: 1 }}>Our devices already read furnaces, drives, scales and vehicles. Pick your industry to see what we would connect first.</p>
        </div>
        <ul className="ind-grid">
          {CARDS.map((c, i) => (
            <li key={c.t} data-reveal style={{ ['--i' as string]: i }}>
              <a className="ind-card" href="#industries">
                <div className="ind-media h-photo">
                  <Img name={c.img} alt={c.alt} />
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
