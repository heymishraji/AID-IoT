/* Sample furnace temperature read by IIoT Bridge over Modbus, 06:00–12:00 (synthetic demonstration data, labelled
 * as sample on the page). A charge at 07:30, a drift from 10:15 that crosses the 850 °C limit at 10:42, corrected at 10:45. */
const START = 6 * 60, END = 12 * 60, STEP = 5;
const temp = (m: number) => {
  let t = 822 + 4 * Math.sin(m / 17) + 2.2 * Math.sin(m / 5.3);
  if (m >= 450 && m < 480) t -= 22 * Math.sin(((m - 450) / 30) * Math.PI); // cold charge loaded 07:30
  if (m >= 615 && m <= 645) t += ((m - 615) / 27) ** 1.6 * 44; // drift 10:15 → 10:42
  if (m > 645) t += Math.max(0, 47 * Math.exp(-(m - 645) / 14)); // corrected after 10:45
  return t;
};
export const READINGS = Array.from({ length: (END - START) / STEP + 1 }, (_, i) => ({ m: START + i * STEP, t: temp(START + i * STEP) }));

const W = 560, H = 200, PADL = 40, PADR = 12, PADT = 14, PADB = 26, TMIN = 780, TMAX = 880;
const x = (m: number) => PADL + ((m - START) / (END - START)) * (W - PADL - PADR);
const y = (t: number) => PADT + (1 - (t - TMIN) / (TMAX - TMIN)) * (H - PADT - PADB);

export function ColdRoomChart() {
  const line = READINGS.map((r, i) => `${i ? 'L' : 'M'}${x(r.m).toFixed(1)},${y(r.t).toFixed(1)}`).join(' ');
  const area = `${line} L${x(END)},${y(TMIN)} L${x(START)},${y(TMIN)} Z`;
  const peak = READINGS.reduce((a, b) => (b.t > a.t ? b : a));
  const cross = READINGS.find((r) => r.m >= 640 && r.t >= 850) ?? peak;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Sample chart: furnace 2 temperature from 06:00 to 12:00. It holds near 820 °C, dips when a charge is loaded at 07:30, crosses the 850 °C limit at 10:42 and falls back after 10:45.">
      <defs>
        <linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--aid-brand-gradient-field-2)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--aid-brand-gradient-field-2)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[780, 800, 820, 840, 860, 880].map((t) => (
        <g key={t}>
          <line x1={PADL} x2={W - PADR} y1={y(t)} y2={y(t)} className="grid" />
          <text x={PADL - 8} y={y(t) + 4} className="tick" textAnchor="end">{t}</text>
        </g>
      ))}
      {[6, 8, 10, 12].map((h) => (
        <text key={h} x={x(h * 60)} y={H - 6} className="tick" textAnchor="middle">{String(h).padStart(2, '0')}:00</text>
      ))}
      <line x1={PADL} x2={W - PADR} y1={y(850)} y2={y(850)} className="limit" />
      <text x={PADL + 6} y={y(850) - 7} className="tick limit-label">Limit 850 °C</text>
      <path d={area} fill="url(#chart-fill)" />
      <path d={line} className="trace" />
      <circle cx={x(cross.m)} cy={y(cross.t)} r={5} className="breach" />
      <line x1={x(cross.m)} x2={x(cross.m)} y1={y(cross.t) + 6} y2={y(TMIN)} className="marker" />
    </svg>
  );
}
