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
