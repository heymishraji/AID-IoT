import { Pattern } from './Pattern';
import { Shade } from './Shade';
import { C, mix } from './shade-colors';
import { IconArrowRight, IconChevronRight, IconCpu, IconStack2 } from '@tabler/icons-react';

/* Closing call to action (Mintlify pattern): one line, two buttons, then two small doors. */
export function Cta() {
  return (
    <section className="cta h-sec h-grain" aria-labelledby="cta-title">
      <Shade kind="MeshGradient" className="cta-shade" fallback={`linear-gradient(135deg, ${C.signal200}, ${C.orange} 55%, ${C.signal300})`}
        params={{ colors: [C.signal300, C.orange, C.signal100, C.signal400, C.signal50], distortion: .8, swirl: .35, speed: .1 }} />
      <div className="cta-wash" aria-hidden />
      <Pattern id="cta" tone="ink" fade="radial" size={44} className="cta-pat" />
      <div className="h-wrap">
        <div className="h-head h-head--center">
          <h2 id="cta-title" className="h-h2" data-reveal>Make your next product connected.</h2>
          <p className="h-lead" data-reveal style={{ ['--i' as string]: 1 }}>Start with a ready solution, or bring us the problem only you have.</p>
          <div className="cta-btns" data-reveal style={{ ['--i' as string]: 2 }}>
            <a className="h-btn h-btn--ink" href="#contact">Tell us the problem <IconArrowRight size={18} stroke={2} aria-hidden /></a>
            <a className="h-btn h-btn--secondary" href="#explore">See solutions</a>
          </div>
        </div>
        <div className="cta-doors">
          <div data-reveal>
            <span className="cta-ic" aria-hidden><IconStack2 size={22} stroke={1.8} /></span>
            <b>Ready solutions</b>
            <p>IIoT Bridge, vehicle tracking and Cortex.</p>
            <a className="h-link cta-link" href="#explore">See what is ready <IconChevronRight size={16} stroke={2} aria-hidden /></a>
          </div>
          <div data-reveal style={{ ['--i' as string]: 1 }}>
            <span className="cta-ic" aria-hidden><IconCpu size={22} stroke={1.8} /></span>
            <b>Engineering services</b>
            <p>Hardware, firmware, cloud and apps for your product.</p>
            <a className="h-link cta-link" href="#contact">Start a project <IconChevronRight size={16} stroke={2} aria-hidden /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
