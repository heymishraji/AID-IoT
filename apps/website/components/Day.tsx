'use client';
/* "A day at one site": the signature interaction. A sticky clock and time rail follow the moment in view; every moment is
 * complete text and visuals without script, and the rail simply jumps under reduced motion. All data is sample data. */
import { useEffect, useRef, useState } from 'react';
import { IconAlertTriangle, IconCircleCheck, IconFileText, IconPhone, IconPlayerPause, IconRoute } from '@tabler/icons-react';
import { Drawing, Exploded } from './Drawing';
import { Img } from './Img';

const MOMENTS = [
  { t: '06:00', m: 360, title: 'The cold room opens.', body: 'First stock comes in. The sensor on the wall has logged every minute of the night: 4 °C, door closed, nothing to report.' },
  { t: '08:30', m: 510, title: 'The trucks leave.', body: 'Each reefer reports its position and box temperature every minute, and keeps logging when coverage drops on the ghat.' },
  { t: '10:42', m: 642, title: 'A drift, caught.', body: 'A door left ajar. The reading crosses your limit and, within half a minute, the person on duty has a message saying where, what and since when.' },
  { t: '14:10', m: 850, title: 'Exceptions, not noise.', body: 'Your screen opens on what broke a rule today, in plain words, with the next action beside it. The full map is one tap away.' },
  { t: '16:20', m: 980, title: 'A machine stops.', body: 'A gateway reads the machines you already run. When line 3 stops, the supervisor knows which machine, for how long, and the reason given.' },
  { t: '18:00', m: 1080, title: 'The day, in one report.', body: 'Every reading, alert and response, ready to forward to your auditor or your boss. Nothing to copy from a logbook.' },
];
const DAY0 = 360, DAY1 = 1080;

function Visual({ i }: { i: number }) {
  switch (i) {
    case 0:
      return (
        <figure data-aid-ui="sample" className="mv mv-photo">
          <Img name="family-cold" alt="Fresh fish packed in ice in crates at a fishing harbour in Kerala" />
          <div className="float-card">
            <p className="panel-sub">Cold room 2 · overnight</p>
            <p><span className="value-sm data">4.1 °C</span> <span className="ok">Door closed</span></p>
            <span className="sample-tag inline">Sample</span>
          </div>
          <figcaption>First stock in: produce and fish arrive before the market opens.</figcaption>
        </figure>
      );
    case 1:
      return (
        <div data-aid-ui="sample" className="mv mv-route g-horizon">
          <div className="route-drawing" aria-hidden="true"><Drawing name="truck" /></div>
          <ol className="route" aria-label="Sample route for truck 14">
            <li><b>Pune depot</b><span className="data">08:30</span><span>Left on time · <span className="data">3.8 °C</span></span></li>
            <li><b>Lonavala ghat</b><span className="data">09:55</span><span>Weak signal · logging offline</span></li>
            <li className="next"><b>Bhiwandi DC</b><span className="data">12:40</span><span>Expected · <span className="data">3.9 °C</span> now</span></li>
          </ol>
          <span className="sample-tag">Sample data</span>
        </div>
      );
    case 2:
      return (
        <div data-aid-ui="sample" className="mv mv-drift g-field">
          <div className="drift-drawing"><Exploded name="sensor" /></div>
          <ol className="steps">
            <li><span className="data">10:42:00</span><b>Sense</b><span>The sensor board reads <span className="data">8.4 °C</span>, above the limit.</span></li>
            <li><span className="data">10:42:20</span><b>Connect</b><span>The gateway by the door passes it to the platform.</span></li>
            <li><span className="data">10:42:31</span><b>Decide</b><span>A WhatsApp message reaches the person on duty.</span></li>
            <li className="done"><span className="data">10:45:08</span><b>Done</b><span>Ravi acknowledged and shut the door.</span></li>
          </ol>
          <span className="sample-tag">Sample timings</span>
        </div>
      );
    case 3:
      return (
        <div data-aid-ui="sample" className="mv mv-exceptions">
          <article className="panel">
            <header className="panel-head"><p className="panel-title">Today · 3 need attention</p><span className="sample-tag inline">Sample</span></header>
            <ul className="exceptions">
              <li><IconPlayerPause size={20} stroke={2} aria-hidden /><div><b>Truck 14 idled 32 min</b><span>Khalapur toll · engine on</span></div><button type="button" className="mini-btn"><IconPhone size={16} stroke={2} aria-hidden /> Call driver</button></li>
              <li><IconRoute size={20} stroke={2} aria-hidden /><div><b>Truck 09 left its route</b><span>Near Talegaon · 6 km off</span></div><button type="button" className="mini-btn">See route</button></li>
              <li><IconAlertTriangle size={20} stroke={2} aria-hidden /><div><b>Sensor 3 battery low</b><span>Cold room 1 · about 9 days left</span></div><button type="button" className="mini-btn">Assign</button></li>
            </ul>
            <p className="panel-foot-note">All other vehicles and rooms are within your rules.</p>
          </article>
        </div>
      );
    case 4:
      return (
        <figure data-aid-ui="sample" className="mv mv-machine">
          <Img name="family-machines" alt="A lathe in a workshop, surrounded by metal shavings" />
          <div className="float-card wide">
            <div className="machine-head"><p className="panel-title">Line 3 · CNC 2</p><span className="pill pill-stop">Stopped <span className="data">4 min</span></span></div>
            <p className="panel-sub">Reason given: waiting for material</p>
            <div className="mini-gateway" aria-hidden="true"><Drawing name="gateway" /></div>
            <span className="sample-tag inline">Sample</span>
          </div>
          <figcaption>Read through the machine’s own controller; nothing to replace.</figcaption>
        </figure>
      );
    default:
      return (
        <div data-aid-ui="sample" className="mv mv-report">
          <article className="report">
            <header><IconFileText size={20} stroke={2} aria-hidden /><div><p className="panel-title">Daily report · Pune depot</p><p className="panel-sub">Sent 18:00 to the owner and the QA lead</p></div></header>
            <dl>
              <div><dt>Cold rooms in range</dt><dd className="data">99.2%</dd></div>
              <div><dt>Alerts</dt><dd className="data">3</dd></div>
              <div><dt>Acknowledged within 5 min</dt><dd className="data">3 of 3</dd></div>
              <div><dt>Trucks on time</dt><dd className="data">11 of 12</dd></div>
            </dl>
            <p className="report-ok"><IconCircleCheck size={18} stroke={2} aria-hidden /> No stock lost today.</p>
            <span className="sample-tag inline">Sample report</span>
          </article>
        </div>
      );
  }
}

export function Day() {
  const [active, setActive] = useState(MOMENTS.length - 1);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    setActive(0);
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
    }), { rootMargin: '-40% 0px -50% 0px' });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const now = MOMENTS[active];
  const pct = ((now.m - DAY0) / (DAY1 - DAY0)) * 100;

  return (
    <section id="day" className="day" aria-labelledby="day-title">
      <div className="wrap">
        <header className="day-head">
          <h2 id="day-title" className="h1">One day at one site.</h2>
          <p className="lead">A cold room, twelve trucks and a machine line near Pune. Small problems happen every day; here is what changes when they are caught in time.</p>
        </header>
        <div className="day-grid">
          <aside className="clock" aria-hidden="true">
            <p className="clock-time data">{now.t}</p>
            <div className="clock-rail"><span style={{ width: `${pct}%` }} /><i style={{ left: `${pct}%` }} /></div>
            <p className="clock-ends"><span className="data">06:00</span><span className="data">18:00</span></p>
          </aside>
          <ol className="moments">
            {MOMENTS.map((mo, i) => (
              <li key={mo.t} data-i={i} ref={(el) => { refs.current[i] = el; }} className={i === active ? 'moment is-now' : 'moment'}>
                <div className="moment-copy">
                  <p className="moment-time data">{mo.t}</p>
                  <h3 className="h2">{mo.title}</h3>
                  <p>{mo.body}</p>
                </div>
                <Visual i={i} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
