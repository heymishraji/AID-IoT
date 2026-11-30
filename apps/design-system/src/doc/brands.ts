/*
 * The two brands as data: what they share and the nuances that differ. One source for the Brands page, the website
 * pages' brand switch, and the machine-readable files for AI agents (public/brands.json, public/llms.txt, generated
 * by scripts/brands-export.mjs). Status: DECIDED = in the decision log; NEW = defined 2026-11-30, awaiting the owner.
 */
export type Row = { slot: string; iot: string; defence: string; status: 'DECIDED' | 'NEW' | 'DECIDED / NEW' };

export const SHARED: string[] = [
  'One engine: tokens (@aid/brand-library), components (@aid/ui-react, 59 shadcn + AID patterns), web layer (@aid/ui-react/web).',
  'Type: Archivo (text) and Atkinson Hyperlegible Next (data). Icons: Tabler, 2 px, by meaning.',
  'The AID mark construction (one script), in the founders\' original colours, never redrawn or recoloured.',
  'Light mode only for web and documents. British English.',
  'Web playbook (core/web/WEB-PLAYBOOK.md): order of work, page frame, blocks, white page, concentric radii (12/8/4), space, photo finish, shader rules, pattern, motion, accessibility, finish gate.',
  'No internal notes on a page; stand-ins live in docs/plans/<page>-content-notes.md.',
  'WCAG 2.2 AA, 44 px targets, 16 px phone text, visible 2 px focus, every width 360 to 1920 px, reduced motion designed.',
  'Products are real photographs or CAD renders, never AI-generated.',
];

export const NUANCES: Row[] = [
  { slot: 'Positioning', iot: 'IoT embedded design and development (engineering) company: ready solutions plus engineering services', defence: 'Established challenger that takes on hard defence requirements, clearly and discreetly', status: 'DECIDED' },
  { slot: 'Audience', iot: 'Plant, operations and fleet heads; product companies', defence: 'Senior non-technical officers first; evaluators, users, procurement', status: 'DECIDED' },
  { slot: 'Mark', iot: 'Round link ends', defence: 'Cut (Facet) link ends', status: 'DECIDED' },
  { slot: 'Palette', iot: 'White, ink #141414, Signal Orange #FF9A04; green and blue as family keys', defence: 'Graphite neutrals; Glacier as the one brand colour', status: 'DECIDED' },
  { slot: 'Action colour', iot: 'Signal Orange with ink text', defence: 'Glacier 700 with white text', status: 'DECIDED / NEW' },
  { slot: 'Primary CTA', iot: '"Tell us the problem"', defence: '"Request a private briefing"', status: 'DECIDED' },
  { slot: 'Voice', iot: 'A capable engineer who listens first, then explains the fix in plain words', defence: 'A senior engineer briefing a senior officer: calm, exact, brief', status: 'DECIDED' },
  { slot: 'Disclosure', iot: 'Publishes specs, products, case studies', defence: 'Website is tier 1 only: problem, approach, names and one-line roles; never figures, specs, units, locations, real kit', status: 'DECIDED' },
  { slot: 'Hero proof strip', iot: 'Facts (On GeM, protocols, reply time) and the collaborator reel', defence: 'Cleared company facts only; no logos unless cleared', status: 'NEW' },
  { slot: 'Partner logos', iot: 'Collaborator reel (six logos, one tint)', defence: 'Not shown unless leadership clears named partners', status: 'NEW' },
  { slot: 'Imagery', iot: 'Own and licensed photos; AI images only for scenes, never products; .aid-photo finish', defence: 'AI renders of situations only, never real kit or sites; .aid-photo--muted; captioned "Illustration, not a real location"', status: 'DECIDED / NEW' },
  { slot: 'Products on the page', iot: 'Name, role, key spec', defence: 'Name and one-line role; "Request a briefing" instead of specs', status: 'DECIDED' },
  { slot: 'Shader: CTA band', iot: 'signalMesh (Signal Orange family), ink text, ink button', defence: 'glacierMesh (glacier family), graphite text, glacier button', status: 'NEW' },
  { slot: 'Shader: dark band', iot: 'blackMetal on ink 1000, opacity .42, scrim', defence: 'graphiteMetal on graphite 1000, glacier tint, opacity .42, scrim', status: 'NEW' },
  { slot: 'Shader: stage and tile', iot: 'stageWaves(family), tileMesh in orange/blue', defence: 'glacier stage waves, pale glacier tile mesh', status: 'NEW' },
  { slot: 'Pattern', iot: 'Node lattice in family colours; flow once per page', defence: 'Node lattice in glacier or graphite; no flow', status: 'NEW' },
  { slot: 'Signature motion', iot: 'Scroll-built isometric stack; beams on diagrams', defence: '"One route, held" (Plan, Track, Hold), once per page', status: 'DECIDED' },
  { slot: 'Playful element', iot: 'Pixel game at the lead form', defence: 'None', status: 'NEW' },
  { slot: 'Lead block', iot: '"Tell us the problem" form with chips + pixel game', defence: 'Briefing request: name, organisation, role, official email, problem area; requests are verified', status: 'NEW' },
  { slot: 'Layout grammar', iot: 'Shared layout', defence: 'Shared layout (the earlier "ledger" idea is not used on web pages)', status: 'NEW' },
  { slot: 'Product UI', iot: 'Cortex', defence: 'Lighthouse: compact, exceptions first, protected status/symbology/classification colours, the convoy line', status: 'DECIDED' },
  { slot: 'Skill', iot: 'packages/brand-library/brands/aid-iot/skills/aid-iot-brand/SKILL.md', defence: 'packages/brand-library/brands/aid-defence/skills/aid-defence-brand/SKILL.md', status: 'DECIDED' },
];
