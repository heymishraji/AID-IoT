/*
 * The AID node lattice: the brand pattern. A triangular grid built from the mark's own geometry (three nodes joined
 * by links), so the texture of the site is the logo, quietly repeated. One pattern everywhere; each section tints it
 * (ink, orange, green, blue) and fades it with a mask so it supports the content instead of filling it.
 * Considered first: Hero Patterns (CC BY 4.0), Pattern Monster (MIT) and Magic UI's dot/grid backgrounds. They are
 * well made but generic; a pattern made from our mark is ours alone and still works as quietly.
 */
type Props = { id: string; tone?: 'ink' | 'orange' | 'green' | 'blue' | 'white'; fade?: 'radial' | 'right' | 'bottom' | 'none'; size?: number; className?: string; flow?: boolean };

const TONE: Record<NonNullable<Props['tone']>, string> = {
  ink: 'var(--h-ink)', orange: 'var(--h-orange)', green: 'var(--h-green)', blue: 'var(--h-blue)', white: 'var(--h-white)',
};

export function Pattern({ id, tone = 'ink', fade = 'radial', size = 44, className, flow = false }: Props) {
  const w = size, h = Math.round(size * Math.sqrt(3)); // tile holds two rows of the triangular lattice
  const c = TONE[tone];
  return (
    <svg className={className} aria-hidden focusable="false" width="100%" height="100%">
      <defs>
        <pattern id={`lat-${id}`} width={w} height={h} patternUnits="userSpaceOnUse">
          <g stroke={c} strokeWidth="1" opacity=".55" fill="none">
            <path d={`M0 0 H${w} M0 ${h / 2} H${w} M0 ${h} H${w}`} />
            <path d={`M0 0 L${w / 2} ${h / 2} L0 ${h} M${w} 0 L${w / 2} ${h / 2} L${w} ${h}`} />
          </g>
          {flow && (
            /* Signals travelling along the links: a short bright dash per link, moving on a slow loop.
               Paused for reduced motion by Reveal (pauseAnimations). */
            <g stroke={c} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeDasharray={`6 ${w * 2}`}>
              <path d={`M0 ${h / 2} H${w}`}><animate attributeName="stroke-dashoffset" from="0" to={-(w * 2 + 6)} dur="5s" repeatCount="indefinite" /></path>
              <path d={`M0 0 L${w / 2} ${h / 2} L0 ${h}`}><animate attributeName="stroke-dashoffset" from="0" to={-(w * 2 + 6)} dur="7s" begin="-2s" repeatCount="indefinite" /></path>
            </g>
          )}
          <g fill={c}>
            {[[0, 0], [w, 0], [w / 2, h / 2], [0, h], [w, h]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.2" />)}
          </g>
        </pattern>
        {fade !== 'none' && (
          fade === 'radial' ? (
            <radialGradient id={`lat-f-${id}`} cx="50%" cy="50%" r="60%"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          ) : (
            <linearGradient id={`lat-f-${id}`} x1={fade === 'right' ? '1' : '0'} y1={fade === 'bottom' ? '1' : '0'} x2="0" y2="0">
              <stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          )
        )}
        {fade !== 'none' && <mask id={`lat-m-${id}`}><rect width="100%" height="100%" fill={`url(#lat-f-${id})`} /></mask>}
      </defs>
      <rect width="100%" height="100%" fill={`url(#lat-${id})`} mask={fade !== 'none' ? `url(#lat-m-${id})` : undefined} />
    </svg>
  );
}
