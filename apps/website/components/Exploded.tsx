'use client';
/* The 10:42 climax: the sensor's parts separate along the assembly axis when `open`, with leader-line labels.
 * Complete (open) without script; under reduced motion the change is instant (CSS). */
import sensor from './drawings/sensor.json';

export function Exploded({ open }: { open: boolean }) {
  const d = sensor;
  const [x, y, w, h] = d.viewBox;
  return (
    <svg viewBox={`${x} ${y} ${w + 240} ${h}`} className="iso-drawing exploded" role="img" focusable="false"
      aria-label={`Exploded view of the cold-room sensor: ${d.parts.map((p) => p.label).join(', ')}`}>
      {d.parts.map((p, i) => (
        <g key={p.label} className={`xp${p.hot ? ' hot' : ''}`} style={{ transform: `translateY(${open ? -p.lift : 0}px)`, transitionDelay: `${i * 70}ms` }}>
          <path className="face" d={p.face} /><path className="in" d={p.in} /><path className="ol" d={p.ol} />
        </g>
      ))}
      {d.parts.map((p, i) => {
        const [ax, ay] = [p.anchor[0], p.anchor[1] - p.lift];
        return (
          <g key={`l-${p.label}`} className="leader" style={{ opacity: open ? 1 : 0, transitionDelay: `${300 + i * 70}ms` }}>
            <polyline points={`${ax},${ay} ${x + w + 10},${ay}`} />
            <circle cx={ax} cy={ay} r={2.5} />
            <text x={x + w + 16} y={ay + 5}>{p.label.replace(' (temperature, door)', '').replace(' and display', '')}</text>
          </g>
        );
      })}
    </svg>
  );
}
