'use client';
import { useEffect, useRef, useState } from 'react';

/* "How we engineer": five isometric dotted layers (Zaro / Linear pattern) that build up as you scroll.
   Desktop pins the stage for about two screens; phones and reduced motion show every layer at once. */
const LAYERS = [
  { name: 'Device', line: 'Circuit, board and enclosure', fill: 'var(--h-ink)' },
  { name: 'Firmware', line: 'Reads, logs and recovers on its own', fill: 'var(--h-orange)' },
  { name: 'Connectivity', line: '4G, Wi-Fi and Ethernet, with failover', fill: 'var(--h-green)' },
  { name: 'Cloud', line: 'Cortex, or your systems through REST and MQTT', fill: 'var(--h-blue)' },
  { name: 'App', line: 'Dashboards, alerts and reports', fill: 'var(--h-copper)' },
];
const STEPS = [
  { t: 'Understand', d: 'We visit, listen and agree what success looks like before proposing anything.' },
  { t: 'Design', d: 'Circuit, firmware, cloud and app, planned together as one system.' },
  { t: 'Prototype', d: 'A working unit on your site, with your real machines or vehicles.' },
  { t: 'Test', d: 'Weak signal, heat, dust and power cuts: tested where it will live.' },
  { t: 'Deploy and support', d: 'Roll-out to every site, and a team that stays to keep it running.' },
];

// Isometric plane: a rhombus centred at (cx, cy); w = half width.
const plane = (cx: number, cy: number, w: number) => `M${cx} ${cy - w / 2} L${cx + w} ${cy} L${cx} ${cy + w / 2} L${cx - w} ${cy} Z`;

export function Stack() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(1); // 0..1 progress; 1 = all layers shown (server and no-JS state)
  const [still, setStill] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const update = () => {
      const el = ref.current; if (!el) return;
      if (!mq.matches) { setStill(true); setP(1); return; }
      setStill(false);
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / Math.max(1, span))));
    };
    update();
    window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update); mq.addEventListener('change', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); mq.removeEventListener('change', update); };
  }, []);

  const shown = still ? LAYERS.length : Math.min(LAYERS.length, Math.floor(p * (LAYERS.length + 0.6)) + 1);
  const active = Math.min(STEPS.length - 1, shown - 1);
  const W = 800, H = 560, cx = 220, base = 430, gap = 66, half = 170;

  return (
    <section ref={ref} className={`stk${still ? ' stk--still' : ''}`} aria-labelledby="stk-title">
      <div className="stk-pin">
        <div className="h-wrap stk-grid">
          <div className="stk-copy">
            <h2 id="stk-title" className="h-h2">Every layer, one team.</h2>
            <p className="h-lead">How we engineer a connected system, from the first conversation to the hundredth device.</p>
            <ol className="stk-steps">
              {STEPS.map((s, i) => (
                <li key={s.t} className={i <= active ? 'is-on' : ''} aria-current={i === active ? 'step' : undefined}>
                  <span className="data">{String(i + 1).padStart(2, '0')}</span>
                  <div><b>{s.t}</b><p>{s.d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="stk-visual">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Five layers stacked: device, firmware, connectivity, cloud and app">
              <defs>
                {LAYERS.map((l, i) => (
                  <pattern key={l.name} id={`dots-${i}`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="skewX(-26.57) scale(1 .5)">
                    <circle cx="6" cy="6" r="2.1" fill={l.fill} />
                  </pattern>
                ))}
              </defs>
              <line x1={cx} y1={base - gap * 4 - 40} x2={cx} y2={base + 40} stroke="var(--h-line-strong)" strokeDasharray="2 5" />
              {LAYERS.map((l, i) => {
                const cy = base - i * gap;
                const on = i < shown;
                return (
                  <g key={l.name} className={`stk-layer${on ? ' is-on' : ''}`} style={{ transitionDelay: `${still ? 0 : 0}ms` }}>
                    <path d={plane(cx, cy + 6, half)} fill="var(--h-line)" opacity=".55" />
                    <path d={plane(cx, cy, half)} fill="var(--h-white)" stroke="var(--h-line-strong)" strokeWidth="1" />
                    <path d={plane(cx, cy, half - 14)} fill={`url(#dots-${i})`} opacity={i === shown - 1 && !still ? 1 : .8} />
                    <line x1={cx + half} y1={cy} x2={cx + half + 34} y2={cy} stroke="var(--h-line-strong)" />
                    <text x={cx + half + 42} y={cy - 2} className="stk-name">{l.name}</text>
                    <text x={cx + half + 42} y={cy + 16} className="stk-line">{l.line}</text>
                  </g>
                );
              })}
            </svg>
            <ul className="stk-legend" aria-hidden>
              {[...LAYERS].reverse().map((l) => <li key={l.name}><span className="h-key" style={{ background: l.fill }} /><b>{l.name}</b><span>{l.line}</span></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
