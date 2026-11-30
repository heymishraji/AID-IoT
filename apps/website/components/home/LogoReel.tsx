const BASE = process.env.NEXT_PUBLIC_BASE ?? '';

/* Collaborators, as one consistent set: every logo is traced to a one-colour SVG (scripts/trace-logo.py) and tinted
   by the page, so no single brand's colours shout. Sizes are optically balanced by area, not by height: a round seal
   and a long wordmark carry the same visual weight. The reel moves slowly, pauses on hover or focus, and under
   reduced motion becomes a still, wrapping row. Ministry of Defence is left out: it belongs to AID Defence. Precision is a clean rebuild (its only source is a
   blurry 512 px bitmap); the others are traced. Details: docs/plans/home-content-notes.md. */
/* r = width / height of the SVG. k = optical correction on top of equal area: dense or heavy marks (a filled box,
   a detailed seal) come down a little, marks with fine small type go up a little, so all read as one weight. */
const LOGOS = [
  { f: 'bigbasket', n: 'BigBasket', r: 4.903, k: .92 },
  { f: 'iit-delhi', n: 'IIT Delhi', r: 1, k: .9 },
  { f: 'jetone', n: 'JetOne', r: 2.952, k: 1.08 },
  { f: 'iit-jammu', n: 'IIT Jammu', r: 2.655, k: 1.12 },
  { f: 'precision', n: 'Precision', r: 1000 / 280, k: 1 },
  { f: 'khub', n: 'The Knowledge Hub', r: 3.2, k: .9 },
];
const AREA = 5200; // px² each logo occupies before correction
const size = (r: number, k: number) => { const h = Math.sqrt(AREA / r) * k; return { width: Math.round(h * r), height: Math.round(h) }; };

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="lr-row" aria-hidden={hidden || undefined}>
      {LOGOS.map((l) => (
        <li key={l.f}>
          <span className="lr-logo" role={hidden ? undefined : 'img'} aria-label={hidden ? undefined : l.n}
            style={{ ...size(l.r, l.k), WebkitMaskImage: `url(${BASE}/logos/partners/${l.f}.svg)`, maskImage: `url(${BASE}/logos/partners/${l.f}.svg)` }} />
        </li>
      ))}
    </ul>
  );
}

export function LogoReel() {
  return (
    <div className="lr" aria-labelledby="lr-title">
      <p id="lr-title" className="lr-title">Our collaborators</p>
      <div className="lr-view" tabIndex={0} aria-label="Collaborator logos">
        <div className="lr-track"><Row /><Row hidden /></div>
      </div>
    </div>
  );
}
