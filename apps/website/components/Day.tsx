'use client';
/* "A day at one operation": the signature interaction. Every moment uses what AID IoT offers today, as confirmed by
 * leadership: IIoT Bridge, the vehicle tracker and OBD device, the Cortex platform and embedded engineering. A time rail with a moving now mark follows the reader; moments
 * settle in from a visible default; at 10:42 the IIoT Bridge comes apart. All data is labelled sample data. */
import { useEffect, useRef, useState } from 'react';
import { IconAlertTriangle, IconCircleCheck, IconEngine, IconFileText, IconPhone, IconPlayerPause } from '@tabler/icons-react';
import { Drawing } from './Drawing';
import { Exploded } from './Exploded';
import { Img } from './Img';

const MOMENTS = [
  { t: '06:00', m: 360, title: 'The shift opens on one screen.', body: 'Cortex shows every machine and vehicle as the night left it. One machine went offline for 17 minutes at 02:14; its readings were kept at the edge and are already back.' },
  { t: '08:30', m: 510, title: 'Trucks leave, engines checked.', body: 'Before departure, the OBD device reads each engine: no fault codes, battery healthy. Then the tracker follows the route, and keeps logging where the signal drops.' },
  { t: '10:42', m: 642, title: 'A furnace runs hot, and someone knows.', body: 'IIoT Bridge reads the furnace controller over Modbus. When the temperature crosses the limit you set, the shift supervisor is told where, what and since when. In this sample day, 31 seconds after the reading.' },
  { t: '14:10', m: 850, title: 'Exceptions, not noise.', body: 'Cortex opens on what broke a rule today, in plain words, with the next action beside it: a truck idling, an engine fault, a scale gone quiet.' },
  { t: '16:20', m: 980, title: 'A new product gets connected.', body: 'For equipment makers, we design the circuit, write the firmware and assemble the board in India. One example: a controller for ultrasonic cleaners, replacing imported parts that were costly and unreliable.' },
  { t: '18:00', m: 1080, title: 'The day, in Cortex.', body: 'Machines, vehicles and alerts in one report, ready for your plant head or your auditor. Nothing to copy from a logbook.' },
];

function Visual({ i, open }: { i: number; open: boolean }) {
  switch (i) {
    case 0:
      return (
        <figure data-aid-ui="sample" className="mv mv-photo">
          <Img name="place-2" alt="A long, bright aisle of spinning machines in a textile mill, with a worker walking away" />
          <div className="float-card label-card">
            <p className="panel-sub">Cortex · overnight</p>
            <dl className="label-grid">
              <div><dt>Machines</dt><dd className="data">24 of 24</dd></div>
              <div><dt>Vehicles</dt><dd className="data">12 parked</dd></div>
              <div><dt>Gaps</dt><dd className="data">1 · 17 min</dd></div>
            </dl>
            <span className="sample-tag inline">Sample</span>
          </div>
          <figcaption>Every machine and vehicle, as the night left it.</figcaption>
        </figure>
      );
    case 1:
      return (
        <div data-aid-ui="sample" className="mv mv-route">
          <div className="route-drawing" aria-hidden="true"><Drawing name="truck" /></div>
          <ol className="route" aria-label="Sample morning for truck 14">
            <li className="pass"><b>Engine check passed</b><span className="data">08:22</span><span>OBD · no fault codes · battery <span className="data">12.6 V</span></span></li>
            <li><b>Gurugram depot</b><span className="data">08:30</span><span>Left on time</span></li>
            <li><b>Manesar</b><span className="data">09:10</span><span>Weak signal · logging offline</span></li>
            <li className="next"><b>Neemrana</b><span className="data">11:40</span><span>Expected</span></li>
          </ol>
          <span className="sample-tag">Sample data</span>
        </div>
      );
    case 2:
      return (
        <div data-aid-ui="sample" className="mv mv-drift g-field">
          <div className="drift-drawing"><Exploded open={open} name="bridge" /></div>
          <ol className="steps">
            <li><span className="data">10:42:00</span><b>Sense</b><span>The furnace controller reports <span className="data">868 °C</span> over Modbus.</span></li>
            <li><span className="data">10:42:20</span><b>Connect</b><span>IIoT Bridge sends it over 4G, and logs it to micro-SD if the link drops.</span></li>
            <li><span className="data">10:42:31</span><b>Decide</b><span>Cortex messages the shift supervisor on duty.</span></li>
            <li className="done"><span className="data">10:45:08</span><b>Done</b><span>Sunil acknowledged and turned the burner down.</span></li>
          </ol>
          <span className="sample-tag">Sample timings</span>
        </div>
      );
    case 3:
      return (
        <div data-aid-ui="sample" className="mv mv-exceptions">
          <article className="panel">
            <header className="panel-head"><p className="panel-title">Cortex · today · 3 need attention</p><span className="sample-tag inline">Sample</span></header>
            <ul className="exceptions">
              <li><IconPlayerPause size={20} stroke={2} aria-hidden /><div><b>Truck 14 idled 32 min</b><span>Kherki Daula toll · engine on</span></div><button type="button" className="mini-btn"><IconPhone size={16} stroke={2} aria-hidden /> Call driver</button></li>
              <li><IconEngine size={20} stroke={2} aria-hidden /><div><b>Truck 09: engine running hot</b><span>OBD fault code at 13:52</span></div><button type="button" className="mini-btn">Book service</button></li>
              <li><IconAlertTriangle size={20} stroke={2} aria-hidden /><div><b>Scale 2 has gone quiet</b><span>Packing line · no reading for 6 min</span></div><button type="button" className="mini-btn">Assign</button></li>
            </ul>
            <p className="panel-foot-note">All other machines and vehicles are within your rules.</p>
          </article>
        </div>
      );
    case 4:
      return (
        <figure data-aid-ui="sample" className="mv mv-machine">
          <Img name="place-3" alt="Hands soldering a component onto a circuit board" />
          <div className="float-card machine-card">
            <div>
              <p className="panel-title">Ultrasonic cleaner controller</p>
              <p className="panel-sub">Circuit, firmware and assembly by AID IoT</p>
              <span className="sample-tag inline">Example project</span>
            </div>
            <div className="mini-gateway" aria-hidden="true"><Drawing name="board" /></div>
          </div>
          <figcaption>Designed and assembled in India; only a few essential parts are imported.</figcaption>
        </figure>
      );
    default:
      return (
        <div data-aid-ui="sample" className="mv mv-report">
          <article className="report">
            <header><IconFileText size={20} stroke={2} aria-hidden /><div><p className="panel-title">Cortex · daily report</p><p className="panel-sub">Sent 18:00 to the owner and the plant head</p></div></header>
            <dl>
              <div><dt>Machines in range</dt><dd className="data">23 of 24</dd></div>
              <div><dt>Vehicles on time</dt><dd className="data">11 of 12</dd></div>
              <div><dt>Alerts</dt><dd className="data">3</dd></div>
              <div><dt>Acknowledged within 5 min</dt><dd className="data">3 of 3</dd></div>
            </dl>
            <p className="report-ok"><IconCircleCheck size={18} stroke={2} aria-hidden /> No unplanned stoppage over 20 min today.</p>
            <span className="sample-tag inline">Sample report</span>
          </article>
        </div>
      );
  }
}

export function Day() {
  const [active, setActive] = useState(0);
  const [pre, setPre] = useState<boolean[]>(() => MOMENTS.map(() => false)); // complete without script
  const [open, setOpen] = useState(true);
  const [now, setNow] = useState(0);
  const [under, setUnder] = useState(-1); // the node the moving clock is passing over
  const list = useRef<HTMLOListElement | null>(null);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      setPre(refs.current.map((el) => !!el && el.getBoundingClientRect().top > innerHeight * 0.85));
      setOpen(!!refs.current[2] && refs.current[2]!.getBoundingClientRect().top < innerHeight * 0.6);
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const i = Number((e.target as HTMLElement).dataset.i);
      if (e.isIntersecting) {
        setPre((p) => p.map((v, k) => (k === i ? false : v)));
        if (i === 2) setOpen(true);
      }
    }), { rootMargin: '-35% 0px -45% 0px' });
    refs.current.forEach((el) => el && io.observe(el));
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = list.current?.getBoundingClientRect();
        if (!r) return;
        setNow(Math.min(1, Math.max(0, (innerHeight * 0.5 - r.top) / r.height)));
        // The active moment is the last one whose top has passed the middle of the screen.
        let idx = 0;
        refs.current.forEach((el, k) => { if (el && el.getBoundingClientRect().top < innerHeight * 0.5) idx = k; });
        setActive(idx);
        // Hide that node's own time while the moving clock sits on it, so two identical times never stack.
        const t = refs.current[idx]?.querySelector('.moment-node .data')?.getBoundingClientRect();
        setUnder(t && Math.abs(t.top + t.height / 2 - innerHeight * 0.5) < 40 ? idx : -1);
      });
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="day" className="day" aria-labelledby="day-title">
      <div className="wrap">
        <header className="day-head">
          <h2 id="day-title" className="h1">One day at one operation.</h2>
          <p className="lead">A furnace line, a spinning hall and twelve trucks around Delhi. Small problems happen every day; here is what changes when they are caught in time.</p>
        </header>
        <ol className="moments" ref={list}>
          <li className="rail-now" aria-hidden="true" style={{ top: `${now * 100}%` }}><span className="data">{MOMENTS[active].t}</span></li>
          {MOMENTS.map((mo, i) => (
            <li key={mo.t} data-i={i} ref={(el) => { refs.current[i] = el; }}
              className={['moment', i === 2 ? 'wide' : '', i % 2 ? 'flip' : '', pre[i] ? 'pre' : '', i <= active ? 'is-reached' : '', i === under ? 'is-under' : ''].join(' ')}>
              <p className="moment-node"><span className="data">{mo.t}</span></p>
              <div className="moment-copy">
                <h3 className="h2">{mo.title}</h3>
                <p>{mo.body}</p>
              </div>
              <Visual i={i} open={open} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
