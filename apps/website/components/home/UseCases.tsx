import { IconAntenna, IconBarcode, IconBuildingBroadcastTower, IconCloudRain, IconFlame, IconGauge, IconPrinter, IconServer } from '@tabler/icons-react';
import { Pattern } from './Pattern';

/* Where the IIoT Bridge already works: the eight deployment patterns listed on the current site, as a grid. */
const CASES = [
  { i: IconFlame, t: 'Furnace automation', d: 'Read temperature controllers and raise an alert before a batch is lost.' },
  { i: IconGauge, t: 'Drive (VFD) speed control', d: 'Watch and set drive speeds from the dashboard.' },
  { i: IconAntenna, t: 'PID controller master', d: 'Poll every PID loop on a line from one box.' },
  { i: IconBuildingBroadcastTower, t: 'Mobile tower maintenance', d: 'Keep an eye on power and batteries at remote towers.' },
  { i: IconPrinter, t: 'Industrial scales and printing', d: 'Capture each weight and print the label at the scale.' },
  { i: IconServer, t: 'SCADA-compatible aggregation', d: 'Gather field devices into one feed your SCADA reads.' },
  { i: IconCloudRain, t: 'Industrial weather stations', d: 'Log wind, rain and temperature from remote stations.' },
  { i: IconBarcode, t: 'Barcode scanner master', d: 'Collect scans from many readers into one record.' },
];

export function UseCases() {
  return (
    <section className="h-sec uc" aria-labelledby="uc-title">
      <Pattern id="uc" tone="green" fade="right" size={46} className="uc-pat" flow />
      <div className="h-wrap">
        <div className="h-head">
          <h2 id="uc-title" className="h-h2" data-reveal>Where the IIoT Bridge already works.</h2>
          <p className="h-lead" data-reveal style={{ ['--i' as string]: 1 }}>Eight deployment patterns our clients use with little or no custom firmware. Yours may be one of them.</p>
        </div>
        <ul className="uc-grid">
          {CASES.map((c, n) => (
            <li key={c.t} data-reveal style={{ ['--i' as string]: n % 4 }}>
              <span className="uc-ic" aria-hidden><c.i size={22} stroke={1.8} /></span>
              <b>{c.t}</b>
              <p>{c.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
