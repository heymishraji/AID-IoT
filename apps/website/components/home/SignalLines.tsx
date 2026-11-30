/*
 * Signal lines: AID's illustration texture. Bundles of fine curves in the mark's three colours (green, orange, blue)
 * that flow behind product cards and diagrams, the way a signal travels from a machine to a screen.
 * Deterministic (no randomness), so server and client render the same SVG.
 */
type Props = { variant?: 'rise' | 'fall' | 'wave'; count?: number; className?: string; id: string };

export function SignalLines({ variant = 'rise', count = 14, className, id }: Props) {
  const W = 1200, H = 600;
  const paths = Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const spread = 70;
    if (variant === 'rise') return `M-40 ${470 + t * spread} C 300 ${470 + t * spread}, 520 ${150 + t * spread * 1.4}, 820 ${200 + t * spread} S 1150 ${70 + t * spread * .8}, 1240 ${60 + t * spread * .6}`;
    if (variant === 'fall') return `M-40 ${90 + t * spread * .7} C 260 ${80 + t * spread}, 460 ${360 + t * spread * 1.3}, 760 ${380 + t * spread} S 1100 ${520 + t * spread * .7}, 1240 ${540 + t * spread * .5}`;
    return `M-40 ${300 + t * spread} C 220 ${160 + t * spread}, 420 ${440 + t * spread}, 640 ${300 + t * spread} S 1000 ${160 + t * spread}, 1240 ${310 + t * spread}`;
  });
  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden focusable="false">
      <defs>
        <linearGradient id={`sl-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--h-green)" />
          <stop offset=".5" stopColor="var(--h-orange)" />
          <stop offset="1" stopColor="var(--h-blue)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#sl-${id})`} strokeWidth="1.1" vectorEffect="non-scaling-stroke">
        {paths.map((d, i) => <path key={i} d={d} opacity={0.25 + 0.55 * Math.sin((i / count) * Math.PI)} />)}
      </g>
    </svg>
  );
}
