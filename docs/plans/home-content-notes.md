# Home page: content status and stand-ins

Internal notes about the Home page live here, never on the page itself (owner, 2026-11-30: "information for us to
consume and understand belongs in the documents, not on the pages").

## Imagery
| Where | What is there now | Replace with |
|---|---|---|
| Hero | Figma AI image: engineer testing a prototype board, oscilloscope behind (`assets/imagery/generated/figma/hero-lab.jpg`) | Our own lab shoot |
| Industries: Utilities, Smart cities | Figma AI images (`ind-utilities.png`, `ind-smartcities.png`) | Own or licensed photographs |
| Industries: Logistics, Manufacturing; Story | Stock photographs (`assets/imagery/stock`) | Own photographs where possible |
| Products and solution tabs | Studio renders from our CAD models | Studio photographs of the real products |
| Cortex screen, bento tiles, split diagrams | Illustrative UI built in code | Real Cortex screens once approved |

## Proof and claims
| Where | Status | Needs |
|---|---|---|
| Collaborator reel | Six logos from the current site's "Our top collaborators" (BigBasket, IIT Delhi, JetOne, IIT Jammu, Precision, The Knowledge Hub), traced to one-colour SVGs. Ministry of Defence left out (belongs to AID Defence). | Founders confirm each relationship and permission to show it |
| Customer story | The AID ERP case study already on the current site (5,000+ SKUs, 5 branches, 0% variance, two weeks), client unnamed | Client name, a quote and permission |
| "One team" card (Problem) | Statement card | A cleared client quote |
| Vehicle tracker | Shown as "Vehicle tracker" (not "NAVIC": that name collides with AID Defence's NAVIC CMS) | Final product name |
| Resources | Three planned titles | The documents themselves |

## Logo sources
Originals (bitmaps inside Figma-exported SVGs from aid-iot.com) are in `assets/partners/source/`. Traced with
`python3 scripts/trace-logo.py <in.png> <out.svg> [threshold] [invert|no] [min-speck]`; BigBasket used threshold 140
(keeps the "bb" apart from its green box), Precision used min-speck 400 (drops the dot texture).

## Logo rebuilds to confirm
- Precision: rebuilt as a clean vector (Liberation Sans Bold Italic outlines between two arcs), because its only source
  is a blurry 512 px bitmap with a dot screen. Ask Precision for their vector logo, then replace.
- BigBasket: primary mark only ("A TATA Enterprise" tag line dropped at logo size).
