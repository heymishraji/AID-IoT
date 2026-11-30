# AID IoT website: plan and requirements (30 Nov 2026)

Living document (edit there, this is a pointer and summary): https://claude.ai/artifact/AnCLSppL4qEpBYS4rTyQja
Status: awaiting owner approval. Palette decided: White and Signal Orange (research 28, palette board
https://claude.ai/artifact/VWA27F2JG4rBqTESwiwECc).

- Positioning (owner, 30 Nov): an IoT embedded design and development company: ready solutions plus engineering
  services for the client's problem; never a manufacturer. Home: who we are → two doors (ready solutions, engineering
  services) → how we engineer (IIoT Bridge story) → solutions → industries → proof → made in India → lead block.
  Headline recommended: "Connected systems, engineered around your problem." Hero film F1 is lab to field.
- Process: strategy → content/IA → wireframes → art direction → design system + section library → key screens →
  asset production → build → motion/polish → quality gate. Earlier rounds skipped wireframes, art direction, key
  screens and assets; that is why they felt plain.
- Sitemap: ~28 pages (IA.md v1.1): Home; Solutions hub + Industrial Connectivity, Fleet & Assets, Embedded
  engineering; Cortex; Products hub + IIoT Bridge, Ethernet Bridge, IoT Edge Lite, Vehicle tracker, OBD, GNSS tracker
  (coming), Ultrasonic controller; Industries hub + Logistics, Manufacturing, Utilities, Smart cities; Customers;
  Resources; Support; About; Careers; Contact + Thanks; Privacy; Terms.
- Visual: White and Signal Orange (#FFFFFF, ink #141414, action #FF9A04 with dark text, green/blue as family keys);
  display scale 72–112 px; alternate full-bleed and contained sections; ~18 named section types.
- Imagery rule: products never invented by AI (real photos, STEP/CAD renders); generated images only for scenes.
  16 images to generate (Gemini) with a shared style line; 5 films (Veo 3) from first/last frames: F1 plant (home),
  F2 highway loop, F3 into the cab (scroll-scrubbed), F4 bench to product, F5 control room. Product scroll stories
  are our 3D (three.js from CAD), not Veo.
- Lead block before the footer on every page: chips → three fields → named reply promise; destination to decide.
- Stack: Next.js static, Tailwind + brand tokens, @aid/ui-react, content files per product/family/industry, GSAP
  ScrollTrigger, three.js, Vercel via GitHub (the session's Vercel API token is rejected; owner connects the repo).
- Phases: 1 foundations + Home, Industrial Connectivity, IIoT Bridge, Contact → owner review; 2 every page →
  founders' review; 3 assets and motion → quality gate (audit, deslop, impeccable, Apple design); 4 launch.
- Needed from founders: device photos/STEP files, product names, nameable clients, certifications, founding year,
  team size, Canada office, pilot terms, WhatsApp, GeM link, enquiry destination.

## Phase 1 in detail (owner references, 30 Nov)
Build Home first to founder-ready finish, then write the "AID web pages" skill from it. Section → reference:
1 nav/mega menu → Remote · 2 hero (rounded photo card, engineer in lab, technical overlay) → Amperos · 3 trust strip →
Amperos/Granola · 4 two doors (ready solutions, engineering services) → PayPal family cards · 5 in-house vs with AID →
Mintlify comparison · 6 solutions explorer (segmented control tabs) → Beside · 7 how we engineer (isometric layers on
scroll) → Linear stack/Atlas · 8 industries cards → Giga · 9 customer story → Zendesk · 10 FAQ → Beside · 11 lead block
→ Zaro · 12 footer → Sequence/Notion. Order: wireframe → style tile → build → gate → owner review → skill.
Needed: the eight references in one Mobbin collection (four links do not open via the API), references for stats,
team and testimonials, image 1 (design lab) first, headline choice, client-logo permission.

## Design system site in shadcn's format (owner, 30 Nov)
Rebuild apps/design-system (today a Vite site, 7 pages) as a Next.js + MDX docs site like ui.shadcn.com/docs/components,
both brands. Per component: Preview|Code with copy, install command, examples, live states, props, accessibility,
do/don't, Figma. Groups: Get started, Foundations, ~40 Components, 18 Website sections, Patterns, Templates. Doubles as a
shadcn registry (`npx shadcn add https://<ds>/r/<item>.json`). Figma: brand-library Figma tokens as variables, "Copy for
Figma" SVG per preview, html.to.design page import; Code Connect later. Built in the same pass as Home: each component
made in @aid/ui-react, documented, then used.
