import { PARTNER_LOGOS, type PartnerLogo } from './partner-logos.data';

/*
 * Partner logos as one consistent set (skill learning L-10): one ink tint, equal optical weight (equal area times a
 * small correction k), clean one-colour vectors. The reel drifts slowly, pauses on hover and focus, fades at its
 * edges, and is a still wrapping row under reduced motion. Styles: web.css (.aid-reel*). Never show a sibling brand's
 * logo on the other brand's pages.
 */
const AREA = 5200; // px² per logo before correction

export function PartnerLogoMark({ logo, area = AREA }: { logo: PartnerLogo; area?: number }) {
  const r = logo.w / logo.h; const h = Math.sqrt(area / r) * logo.k;
  return (
    <svg viewBox={`0 0 ${logo.w} ${logo.h}`} width={Math.round(h * r)} height={Math.round(h)} role="img" aria-label={logo.name} className="aid-reel-logo">
      <path fill="currentColor" fillRule="evenodd" d={logo.d} />
    </svg>
  );
}

function Row({ logos, hidden }: { logos: PartnerLogo[]; hidden?: boolean }) {
  return (
    <ul className="aid-reel-row" aria-hidden={hidden || undefined}>
      {logos.map((l) => <li key={l.id}>{hidden ? <span aria-hidden><PartnerLogoMark logo={l} /></span> : <PartnerLogoMark logo={l} />}</li>)}
    </ul>
  );
}

export function PartnerLogoReel({ title = 'Our collaborators', logos = PARTNER_LOGOS, className }: { title?: string; logos?: PartnerLogo[]; className?: string }) {
  return (
    <div className={['aid-reel', className].filter(Boolean).join(' ')}>
      <p className="aid-reel-title">{title}</p>
      <div className="aid-reel-view" tabIndex={0} role="region" aria-label={title}>
        <div className="aid-reel-track"><Row logos={logos} /><Row logos={logos} hidden /></div>
      </div>
    </div>
  );
}

export { PARTNER_LOGOS, type PartnerLogo };
