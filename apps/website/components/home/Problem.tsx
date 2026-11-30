import { IconCheck } from '@tabler/icons-react';
import { Shade } from './Shade';
import { C, mix } from './shade-colors';

const JOBS = [
  { t: 'Hardware design', d: 'Circuits, boards and enclosures built for your conditions.' },
  { t: 'Firmware', d: 'Embedded software that reads, logs and recovers on its own.' },
  { t: 'Connectivity and cloud', d: '4G, Wi-Fi and Ethernet, with failover, to a cloud that is yours.' },
  { t: 'Apps and dashboards', d: 'Alerts, reports and apps your team will actually open.' },
];

export function Problem() {
  return (
    <section className="h-sec prob" id="engineering" aria-labelledby="prob-title">
      <div className="h-wrap prob-grid">
        <div className="prob-left">
          <h2 id="prob-title" className="h-h2" data-reveal>Four jobs stand between your idea and a <span className="h-two">connected product.</span></h2>
          <p className="h-lead" data-reveal style={{ ['--i' as string]: 1 }}>Each one usually means another vendor, another contract and another handover. We do all four, so your team stays on the work only it can do.</p>
          <figure className="prob-card" data-reveal style={{ ['--i' as string]: 2 }}>
            <Shade kind="MeshGradient" className="prob-shade" fallback={`linear-gradient(90deg, ${C.green}, ${C.orange}, ${C.blue})`}
              params={{ colors: [C.green, C.orange, C.blue, mix(C.orange, C.white, .4)], distortion: .6, swirl: .3, speed: .12 }} />
            <p className="prob-big data">4<span> layers</span></p>
            <p className="prob-card-t">One team</p>
            <blockquote>Circuit, firmware, cloud and app are designed together by one team in Delhi, so they work together in the field.</blockquote>
            <figcaption>A client quote replaces this card once cleared.</figcaption>
          </figure>
        </div>
        <ol className="prob-list">
          {JOBS.map((j, i) => (
            <li key={j.t} data-reveal style={{ ['--i' as string]: i }}>
              <IconCheck size={20} stroke={2} aria-hidden className="prob-tick" />
              <div><b>{j.t}</b><span>{j.d}</span></div>
              <em>Handled by AID</em>
            </li>
          ))}
          <li className="prob-yours" data-reveal style={{ ['--i' as string]: 4 }}>
            <span className="prob-n data" aria-hidden>5</span>
            <div><b>Running your operation</b><span>The work your business exists to do.</span></div>
            <em>Yours again</em>
          </li>
        </ol>
      </div>
    </section>
  );
}
