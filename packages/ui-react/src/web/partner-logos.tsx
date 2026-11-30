import { PARTNER_LOGOS, type PartnerLogo } from './partner-logos.data';

/*
 * Partner logos as one consistent set (skill learning L-10): one ink tint, equal optical weight (equal area times a
 * small correction k), clean one-colour vectors. The reel drifts slowly, pauses on hover and focus, fades at its
 * edges, and is a still wrapping row under reduced motion. Styles: web.css (.aid-reel*). Never show a sibling brand's
 * logo on the other brand's pages.
 */
const AREA = 5200; // px² per logo before correction

const dims = (logo: PartnerLogo, area: number) => { const r = logo.w / logo.h; const h = Math.sqrt(area / r) * logo.k; return { width: Math.round(h * r), height: Math.round(h) }; };

/** One logo, drawn from its own path. Use for grids; the reel uses symbols so each path ships once. */
export function PartnerLogoMark({ logo, area = AREA }: { logo: PartnerLogo; area?: number }) {
  return (
    <svg viewBox={`0 0 ${logo.w} ${logo.h}`} {...dims(logo, area)} role="img" aria-label={logo.name} className="aid-reel-logo">
      <path fill="currentColor" fillRule="evenodd" d={logo.d} />
    </svg>
  );
}

/* Each path is defined once as a <symbol>; both reel rows <use> it, so the page carries every path only once. */
function Symbols({ logos }: { logos: PartnerLogo[] }) {
  return (
    <svg width="0" height="0" aria-hidden focusable="false" style={{ position: 'absolute' }}>
      {logos.map((l) => <symbol key={l.id} id={`aid-partner-${l.id}`} viewBox={`0 0 ${l.w} ${l.h}`}><path fill="currentColor" fillRule="evenodd" d={l.d} /></symbol>)}
    </svg>
  );
}

function Row({ logos, hidden }: { logos: PartnerLogo[]; hidden?: boolean }) {
  return (
    <ul className="aid-reel-row" aria-hidden={hidden || undefined}>
      {logos.map((l) => (
        <li key={l.id}>
          <svg {...dims(l, AREA)} className="aid-reel-logo" role={hidden ? undefined : 'img'} aria-label={hidden ? undefined : l.name} aria-hidden={hidden || undefined}>
            <use href={`#aid-partner-${l.id}`} />
          </svg>
        </li>
      ))}
    </ul>
  );
}

export function PartnerLogoReel({ title = 'Our collaborators', logos = PARTNER_LOGOS, className }: { title?: string; logos?: PartnerLogo[]; className?: string }) {
  return (
    <div className={['aid-reel', className].filter(Boolean).join(' ')}>
      <Symbols logos={logos} />
      <p className="aid-reel-title">{title}</p>
      <div className="aid-reel-view" tabIndex={0} role="region" aria-label={title}>
        <div className="aid-reel-track"><Row logos={logos} /><Row logos={logos} hidden /></div>
      </div>
    </div>
  );
}

export { PARTNER_LOGOS, type PartnerLogo };
