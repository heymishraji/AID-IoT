'use client';
/* The signature story (SKILL.md §15.1): Sense → Connect → Decide, told with one isometric line drawing.
 * Sense: the sensor opens up (exploded view). Connect: it closes and reports to the gateway. Decide: the alert
 * reaches a person. Steps change by scroll position; every state is complete, text never depends on the motion,
 * and without script the final state shows. */
import { useEffect, useRef, useState } from 'react';
import { Label } from './iso';
import sensor from './drawings/sensor.json';
import gateway from './drawings/gateway.json';

const STEPS = [
  {
    n: '1', title: 'Sense', body: 'A sensor on the cold-room wall reads temperature and door state every minute. Inside: a sensor board, a battery and a mount that fits your wall.',
  },
  {
    n: '2', title: 'Connect', body: 'Readings travel to a gateway near the door, then to your dashboard. If the network drops, the sensor keeps every reading and sends them when it returns.',
  },
  {
    n: '3', title: 'Decide', body: 'When a reading crosses the limit you set, the right person hears about it in plain words, with time to act.',
    msg: 'Cold room 2 is at 8.4 °C, above your 8 °C limit since 10:42. Door closed. Reply 1 to acknowledge.',
  },
];


export function HowItFits() {
  const [step, setStep] = useState(2); // complete state first: no-JS and first paint show everything
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setStep(0);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step)); }),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const exploded = step === 0;
  const goTo = (i: number) => refs.current[i]?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });


  return (
    <section className="section--lg story" aria-labelledby="how-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="how-title" className="h1">How it fits together</h2>
          <p className="lead">One device, one link, one decision. Here is the cold-chain version; trucks and machines follow the same three steps.</p>
        </div>
        <div className="story-grid">
          <div className="story-steps">
            {STEPS.map((s, i) => (
              <div key={s.n} className="step" data-step={i} ref={(el) => { refs.current[i] = el; }}>
                <span className="step-n">{s.n} · {s.title}</span>
                <h3 className="h2">{i === 0 ? 'It reads the room.' : i === 1 ? 'It reports, even through a weak signal.' : 'You hear about it in time.'}</h3>
                <p>{s.body}</p>
                {s.msg && <p className="msg"><span className="visually-hidden">Example alert: </span>{s.msg}</p>}
              </div>
            ))}
          </div>

          <div className="story-stage g-field">
            <svg viewBox="-215 -470 830 625" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet" className="iso-drawing">
              {/* Sense: the layered parts open up; Connect and Decide: the true assembled drawing */}
              <g className="iso-fade" style={{ opacity: exploded ? 0 : 1 }}>
                <path className="in" d={sensor.assembled.in} />
                <path className="ol" d={sensor.assembled.ol} />
              </g>
              <g className="iso-fade" style={{ opacity: exploded ? 1 : 0 }}>
                {sensor.parts.map((p) => (
                  <g key={p.label} className={`iso-part${p.hot ? ' hot' : ''}`} style={{ transform: `translateY(${exploded ? -p.lift : 0}px)` }}>
                    <path className="face" d={p.face} />
                    <path className="in" d={p.in} />
                    <path className="ol" d={p.ol} />
                  </g>
                ))}
                {sensor.parts.map((p) => (
                  <Label key={p.label} show={exploded} from={[p.anchor[0], p.anchor[1] - p.lift]} toX={215} text={p.label} />
                ))}
              </g>

              {/* Connect: radio link to the gateway */}
              <g className="iso-fade" style={{ opacity: step >= 1 ? 1 : 0 }}>
                <path d="M 20 -150 Q 210 -330 418 -236" fill="none" stroke="var(--aid-brand-color-primary-base)" strokeWidth={1.8} strokeDasharray="5 7" strokeLinecap="round" />
                <g transform="translate(400, 40)">
                  <path className="face" d={gateway.parts[0].face} />
                  <path className="in" d={gateway.assembled.in} />
                  <path className="ol" d={gateway.assembled.ol} />
                  <text x={-30} y={80} className="iso-caption">Gateway</text>
                </g>
              </g>

              {/* Decide: the alert reaches a person */}
              <g className="iso-fade" style={{ opacity: step === 2 ? 1 : 0 }}>
                <rect x={150} y={-400} width={230} height={112} rx={10} className="card" />
                <rect x={164} y={-386} width={202} height={58} rx={6} className="card-hot" />
                <text x={176} y={-362} className="iso-caption strong">Cold room 2: 8.4 °C</text>
                <text x={176} y={-342} className="iso-caption">Above 8 °C since 10:42</text>
                <text x={164} y={-304} className="iso-caption">Reply 1 to acknowledge</text>
              </g>
            </svg>
            <nav className="story-progress" aria-label="Story steps">
              {STEPS.map((s, i) => (
                <button key={s.n} type="button" aria-current={step === i ? 'step' : undefined} onClick={() => goTo(i)} aria-label={`Step ${s.n}: ${s.title}`}>{s.n}</button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
