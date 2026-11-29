# 23 — Imagery sources for the AID IoT website

Date: 2026-11-29. Status: research, not yet approved. Scope: AID IoT only (AID Defence imagery is a separate brief).

The owner finds the current AI images low quality and wants premium, editorial imagery: documentary feel, natural
light, real texture, calm composition with room for text, and a warm palette that sits on copper and warm off-white
(#FAF6F1). This report shortlists free photographs we can use now and names paid or curated sources for later.

## 1. Method

1. **Search.** Unsplash and Pexels were searched through their public search and photo pages (web search plus page
   fetches). No unofficial or internal endpoints were used. Queries covered Indian highways and trucks, cold storage,
   frost, dairy, fish and ice, tea estates, Indian factories and workshops, lathes, control panels, junction boxes,
   circuit boards, copper wire, soldering, warehouses, conveyors, solar and fields.
2. **Licence filter.** Only photos marked "Free to use under the Unsplash License" or the free Pexels licence were
   taken. All Unsplash+ (premium, mostly Getty-supplied) results were excluded.
3. **Download.** We downloaded 81 candidates at 2400 px width from the public CDNs (`images.unsplash.com/photo-<id>?w=2400&q=80&fm=jpg`
   and `images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=2400`). Each one was checked
   as a real JPEG over 100 KB; all passed.
4. **Review.** Every image was viewed on contact sheets, then again at larger size. We cut anything clichéd, poorly
   lit or exposed, colour-graded teal and orange, blue-tinted or clinical, carrying a legible brand, logo, shop sign
   or number plate, or showing a recognisable face prominent enough to need a model release.
5. **Result.** 22 kept, 7 held in reserve and 52 rejected. The files are in the session scratchpad (not committed):
   `/tmp/claude-0/-home-user-AID-IoT/5bcacdeb-e8a8-5978-913e-3d601a57404e/scratchpad/imagery-candidates/`
   (kept files at the top level, plus `reserve/` and `rejected/`). They need to be moved into the repo or an asset
   store before the scratchpad is cleared.

**Licence notes, applying to all rows below.**
- **Unsplash Licence:** free commercial use with no attribution required. It does not allow selling unaltered
  copies, and it does not allow building a competing photo service.
- **Pexels Licence:** free commercial use with no attribution required. It does not allow selling unaltered copies,
  implying endorsement by an identifiable person or brand, or redistributing the photos as a stock library.
- **Releases:** neither site supplies model or property releases. Any photo with a recognisable person, private
  property or a trademark carries that risk for us, not for the site.
- **Credits:** we credit photographers anyway in a site credits page. It costs nothing and is good practice.

## 2. Kept set (22)

India = shot in India according to the photo page. Placeless = no location that matters.

| File | Source | Photographer | Licence | Section | Why it is distinctive |
|---|---|---|---|---|---|
| `fleet-rajasthan-night-aerial.jpg` | https://www.pexels.com/photo/aerial-photo-of-road-with-vehicle-traveling-during-nighttime-56743/ | Mayur Patel | Pexels | **Home hero** (fleet) | Sukher, Rajasthan: a highway at blue hour drawn as one copper line through dark hills. It reads as a route on a map, which is exactly what we sell, and leaves a large calm sky for a headline. Low resolution in the shadows, so use it with a dark overlay rather than full bleed on 4K. |
| `fleet-foggy-road.jpg` | https://unsplash.com/photos/a-foggy-road-with-a-barn-in-the-distance-p5X6HbA4DB0 | Bhuban Narzari | Unsplash | Home hero (alternative) / CTA band | Meghalaya highway in fog. Two thirds of the frame is soft white, which suits #FAF6F1 type panels. Quiet and unstaged; "the road ahead" without a truck cliché. |
| `cold-tea-munnar-fog.jpg` | https://www.pexels.com/photo/green-tea-plantation-in-fog-23234989/ | Ameer Mohamed | Pexels | Cold chain (origin) / mobile hero | Munnar tea estate in mist; portrait format with a large empty sky. Shows where perishable supply chains start. The most "editorial magazine" frame in the set. |
| `fleet-tenkasi-egrets.jpg` | https://www.pexels.com/photo/trucks-and-egrets-in-lush-tenkasi-landscape-36436051/ | Aravind P.S | Pexels | Fleet | Tenkasi, Tamil Nadu: two Indian trucks resting in paddy fields with egrets in the foreground and a hazy sky above. A small subject in a big landscape, so not a "truck on a sweep". Plates are not legible at the published size. |
| `fleet-wheels-night.jpg` | https://www.pexels.com/photo/a-moving-truck-12788115/ | Nandhu Kumar | Pexels | Fleet (detail) / OBD and vehicle systems | Kochi: a low-angle close crop of a moving truck's chassis and tyres under warm marker lights. Tactile and real. Close to the vehicle data story without showing a dashboard. |
| `cold-milk-pour-can.jpg` | https://www.pexels.com/photo/white-foamy-liquid-in-milk-can-8064112/ | Los Muertos Crew | Pexels | Cold chain (dairy) | Fresh milk in steel cans, side-lit, dark and warm: Dutch-still-life light. Placeless (location not stated), but the steel can is universal to Indian dairy collection. Faint text on a can in the corner; crop or retouch it. |
| `cold-diu-ice-boat.jpg` | https://www.pexels.com/photo/people-standing-by-a-boat-14438781/ | Ankit Rainloure | Pexels | Cold chain (fisheries, the "first mile") | Diu Port, India: ice blocks being loaded onto a fishing boat. Real Indian cold chain in daylight, not a stock reefer. The figures are small; no release concern at banner size, but do not crop in tight on faces. |
| `cold-fish-ice-kerala.jpg` | https://www.pexels.com/photo/fresh-fish-on-ice-at-pulpatta-market-38594894/ | Jinshu Pulpatta | Pexels | Cold chain (detail) / texture | Pulpatta, Kerala market: sardines on crushed ice, crisp macro detail. Makes "temperature matters" physical. The palette is cool, so pair it with copper type and warm surfaces. |
| `cold-frozen-fish.jpg` | https://unsplash.com/photos/frozen-fish-is-stacked-in-metal-storage-containers--rmA0xZAdhY | Bastian Ragas | Unsplash | Cold chain (cold room) | Steel cages of frozen stock inside a cold store, in muted neutral light. An honest cold-room interior without the sterile blue LED look. Tall format for side panels. |
| `cold-dairy-punjab.jpg` | https://www.pexels.com/photo/photograph-of-cows-eating-12369706/ | Bazidpuria Click | Pexels | Cold chain (dairy farm) / about | Katehra, Punjab: a symmetrical cow shed with painted pillars and natural light. Indian, documentary, with strong one-point perspective. Wide format suits a full-width band. |
| `texture-frost-pattern.jpg` | https://unsplash.com/photos/abstract-pattern-of-frost-on-a-surface-N8Nbm8I7cuA | Michał Bielejewski | Unsplash | Texture (cold chain section backgrounds) | Frost crystals in soft grey-blue: a quiet field for text or a duotone. Use it desaturated or in a copper duotone, not as a bright blue. |
| `factory-lathe-shavings.jpg` | https://unsplash.com/photos/old-industrial-lathe-machine-with-metal-shavings-G_XmzeIiwMY | Zoshua Colah | Unsplash | Factory (IIoT Bridge "brownfield") | An old Indian lathe buried in brass and steel swarf. This is the real machine our gateway retrofits: the "connect the machines you already have" story. Warm metal tones suit copper. |
| `factory-workshop-man.jpg` | https://unsplash.com/photos/man-standing-in-a-cluttered-industrial-workshop-OX3fv8D6QAk | Zoshua Colah | Unsplash | Factory / about | An Indian fabrication shop with a CNC table, chain hoist and window light. Documentary, not posed. The worker is visible at mid-distance: **release concern** for hero or advertising use, so use it in-page at moderate size, or crop him out. |
| `factory-textile-hallway.jpg` | https://www.pexels.com/photo/a-man-in-blue-long-sleeves-standing-at-the-hallway-8246487/ | Rajesh Kumar Verma | Pexels | Factory (scale) | An Indian spinning mill: a long symmetrical aisle with a figure seen from behind. Order, scale and calm. No face is shown. Fluorescent light is slightly cool; warm it in grading. |
| `factory-terminal-blocks.jpg` | https://unsplash.com/photos/electrical-wires-connected-with-yellow-terminal-blocks-zmZR_8trbE0 | Valentin Zickner | Unsplash | Factory (installation) / support | Wires in terminal blocks in a raw wall box, in a pale plaster palette. The unglamorous truth of installation: it fits a "we install it" or service story. Close to the brand off-white. |
| `platform-pcb-gold.jpg` | https://unsplash.com/photos/circuit-board-with-gold-pathways-CANL3bzp6wU | Manuel | Unsplash | Platform / hardware / texture | A flat macro of copper and gold PCB traces: almost exactly the brand copper. It works as a pattern background, a section divider or a crop behind spec tables. Square, so it crops in any direction. |
| `platform-soldering-hands.jpg` | https://www.pexels.com/photo/close-up-of-hands-repairing-circuit-board-with-precision-37340089/ | Bulat843 | Pexels | Platform / about ("we build our own hardware") | Weathered hands working on a relay board, shallow focus. Hands, not faces, so there is no release issue. Warm and human. Shows engineering without the pointing-at-screen cliché. |
| `texture-copper-coil.jpg` | https://unsplash.com/photos/a-coil-of-copper-wire-on-a-table-TqueZSSAloY | Guille B | Unsplash | Texture / hardware band | A coil of copper wire, macro, warm specular light. A literal brand-material image; ideal for 3D or scroll parallax layers. |
| `texture-orange-cables.jpg` | https://unsplash.com/photos/bright-orange-cables-or-hoses-arranged-in-parallel-lines-lXAb_GGrOBk | Kay Nauwelaerts | Unsplash | Texture / CTA band | Parallel orange cables: a graphic, rhythmic frame. Sits on the copper accent and reads as "connection" without network-line clichés. |
| `texture-device-pole.jpg` | https://unsplash.com/photos/a-weathered-white-device-mounted-on-a-dark-pole-UJ9DJ64Fr9A | Reza Jomepour | Unsplash | Platform / "devices in the field" | A weathered enclosure on a pole, black and white, minimal, with huge negative space. Stands in for "our box, out in the weather". Keep it monochrome. |
| `about-field-powerlines.jpg` | https://unsplash.com/photos/a-person-standing-in-a-field-under-power-lines-i3Gy7ijzF_s | Shruti Singh | Unsplash | About / home (India context) | Wheat field, pylons and one tiny figure, under a warm hazy sky. Infrastructure meeting rural India. Calm, with a big quiet top half. |
| `warehouse-pallets.jpg` | https://unsplash.com/photos/a-warehouse-filled-with-lots-of-boxes-and-pallets-28b8xlTT5t4 | Ashley | Unsplash | Fleet / logistics / ERP | A narrow warehouse aisle with a reach truck at the end: one-point perspective with soft, even light. The truck carries a small maker's name; retouch it before any hero use. |

### Reserve (7)

These are usable, but weaker or duplicates. The files are in `reserve/`.

| File | Source | Photographer | Note |
|---|---|---|---|
| `fleet-nashik-fog-truck.jpg` | https://unsplash.com/photos/a-white-truck-in-the-dark-29ltSTWhnXE | Nilay Patel | A truck dissolving into monsoon fog at night (Nashik). Moody, but dark teal, which is off palette. Night or alert screens only. |
| `fleet-town-road-aerial.jpg` | https://unsplash.com/photos/aerial-view-of-a-town-with-a-long-road-LZXxTJcjv3A | Zoshua Colah | A drone view of an Indian town and highway. Good for coverage maps; bright and slightly busy. |
| `factory-control-panel-concrete.jpg` | https://unsplash.com/photos/electrical-control-panel-on-concrete-wall-qg-hkr2_LLA | Sirius Harrison | Switchgear on raw concrete with one warm bulb. Good texture, but a small panel brand. |
| `factory-roll-forming.jpg` | https://unsplash.com/photos/metal-roll-forming-machine-in-factory-JYzPqRKuhn4 | Divaris Shirichena | Steel rollers in repetition, shallow focus. Blue frames fight copper; grade them down. |
| `factory-machinery-rails.jpg` | https://unsplash.com/photos/rows-of-industrial-machinery-with-rails-and-moving-parts-Pj4pztwxvQo | Loveleen Cherub | Monochrome machinery pattern. A good duotone base. |
| `about-brick-field.jpg` | https://www.pexels.com/photo/bricks-drying-in-haroa-brick-field-india-29546409/ | Dibakar Roy | Haroa, West Bengal: a sea of drying bricks. Strong Indian texture, but a loose fit for the brand story. |
| `about-field-rows.jpg` | https://unsplash.com/photos/a-large-field-with-rows-of-plants-in-it-UByBBiSZAyc | Dishant Clicks | Mulched rows under a hazy sun. Grey and low contrast. |

## 3. Rejected (52), and why

| Reason | Count | Examples |
|---|---|---|
| Legible brand, logo, sign or number plate | 10 | Ashok Leyland grille (`fleet-rusty-headlights`), Schneider relays (`factory-panel-relays`), "Best Truckens" container, "SD Express" trucks, JCB on a trailer, Vivanta hotel sign on a night highway, a fuel-brand forecourt, "ICE" boxes, crate maker names, ice-cream brand in a frost freezer |
| Generic stock look or cliché | 11 | Blue-lit automated racking (the "blue server room" look), sterile conveyor hall, US semi at sunset in teal and orange, red and blue glowing PCB macros, rainbow wire bundles, crops under a postcard blue sky |
| Prominent faces needing a release | 4 | Market vendor portrait (`cold-market-onions`), man milking a buffalo, smiling worker shots from the textile series, figure in a cold room |
| Poor light, low quality or snapshot feel | 12 | Solar panels behind a fence, Nagpur switch box, Ahmedabad plant with green cast, plastics factory interior, dark truck on a rural road, roadside dumper |
| Off brief or wrong place | 9 | Snowy North American logistics park, Norwegian harbours, sanitary-ware factory, crates in snow, metal storage-unit corridor |
| Duplicates or weaker of a pair | 6 | Second lathe frame, second frosty window, second PCB, colourful truck at dawn (plate and badge legible) |

The Pexels "Indian factory worker" results were almost all one producer's (EqualStock) staged, smiling textile series.
That is exactly the stock-worker look the brief rules out, so none of it was taken.

## 4. Premium and curated sources for later

Prices below are indicative list prices as of late 2026. Confirm them before buying.

| Source | What makes it different | Pricing model | Licence notes |
|---|---|---|---|
| **Stocksy United** (stocksy.com) | An artist-owned co-op with a tight edit. Documentary and editorial look, the least "stock" of the paid libraries. Strong on hands, textures and light. | Per image, roughly US$125 (small) to US$500+ (XL). Extended licences cost extra. | Royalty-free. Model and property releases are held for commercial images. Extended licence needed for merchandise or more than 500k print runs. |
| **Offset** (Shutterstock) | Hand-picked work from editorial and fine-art photographers, including strong South Asian collections. Assignment-grade quality. | Per image, about US$250–500 (enhanced licence options). | Releases supplied. "Enhanced" licence covers unlimited print and merchandise. |
| **Getty Images Creative — India collections / iStock** | The deepest library of Indian industry, logistics and agriculture. Getty Creative has more authentic Indian work than iStock. | Getty: per image, about US$175–575 by size, or Premium Access plans. iStock: credits or subscription from about US$10–40 per image. | Royalty-free or rights-ready. Releases held. Some "editorial use only" images cannot be used in marketing, so check the flag on every one. |
| **Unsplash+** | Free-Unsplash aesthetics plus Getty-supplied industrial and India content. Several cold-store and logistics frames from this search were premium. | Subscription, about US$10–16/month billed annually. | Unsplash+ licence: commercial use, releases covered by Unsplash's legal protection, no attribution required. |
| **Images Bazaar** (imagesbazaar.com) | The largest India-specific stock house. Indian models, Indian factories, farms and offices. The look is more commercial, so pick carefully. | Per image (₹ pricing, about ₹5,000–25,000 by size) or packs. | Releases for Indian models held. Good for any people shots we need to clear properly. |
| **Twenty20 / Envato Elements** | Twenty20 was the Instagram-style crowd library; it has been folded into Envato. Elements is an unlimited subscription. | Envato Elements: about US$16.50/month, unlimited downloads. | Licence covers one "registered project" per download. Releases vary, so check each item. Quality is mixed. |
| **Death to Stock** | Small, art-directed monthly packs shot by real photographers. Anti-stock tone, good for texture and mood. | Membership, about US$15/month or yearly. | Commercial use allowed. No resale as stock. Releases for people shots in their packs. |
| **Moment** (Moment / Getty) | Photographer-led and travel-documentary in tone. Good for Indian landscapes and roads. | Sold through Getty / iStock at per-image prices. | As Getty. |
| **Magnum / Panos / Reportage by Getty** | Real documentary photography of Indian work and industry, for an About page or campaign gravitas. | Rights-managed, quoted per use. Expensive. | Usually editorial only. Commercial use must be negotiated and released. |
| **Commissioned shoot (India)** | The only route to our own products installed in real reefers, cold rooms and factories, with releases. The strongest option for hero imagery. | Day rate: an Indian documentary or industrial photographer at about ₹40k–1.5 lakh per day, plus releases and travel. | We own the usage (write a buy-out into the contract). Collect model and property releases on site. |
| **Cosmos.so** (inspiration only) | A visual bookmarking board with a quiet, editorial user base. Best for building the AID IoT mood board. | Free. | Inspiration only, not a licence. |
| **Savee / Are.na** (inspiration only) | Savee: a design-led curation feed. Are.na: research-style channels, good for "industrial still life" and "documentary India" references. | Free, or about US$5–7/month for pro features. | Inspiration only. Never lift images from them. |

## 5. Art-direction rules learned

What made the kept photos feel premium and the rejected ones feel like stock. These are written as rules an agent can apply.

1. **One subject, lots of air.** Keep frames where the subject fills under 30 % of the frame and there is a calm
   field (sky, fog, plaster, frost) for type. *Do:* the Rajasthan highway, Munnar fog, the device on a pole.
   *Don't:* busy factory floors where every inch is machinery.
2. **Light has a direction and a source.** Window light, marker lamps, low sun, haze. *Don't:* flat overhead
   fluorescent light, flash, or LED-blue racking.
3. **Warm or neutral grade, never teal and orange, never blue tech.** The cool subjects (ice, frost, fish) are kept
   only when the grade is grey-neutral, and are paired with copper type or a duotone.
4. **Real materials beat screens.** Copper, steel swarf, crushed ice, plaster, rubber cable. No dashboards, no
   holograms, no glowing networks. The product UI is shown as UI, not faked into photos.
5. **Hands, backs and small figures, not faces.** This removes the release risk, and reads as documentary rather
   than staged. *Don't:* smiling workers looking at camera, or people pointing at screens.
6. **India by evidence, not by cliché.** Paddy fields, tea estates, painted cow-shed pillars, a Diu ice jetty, an old
   lathe. *Don't:* use highly decorated "Horn OK Please" trucks as the hero (they become a tourist cliché), and never
   with legible plates or badges.
7. **Repetition and one-point perspective signal "system".** Mill aisles, warehouse aisles, cow-shed pillars, cable
   rows. This is a good visual metaphor for a platform without drawing a network.
8. **Show the brownfield truthfully.** Old machines and raw wall boxes are what we connect. Gritty is fine if it is
   well lit.
9. **No legible third-party marks.** Retouch plates, badges and signs, or reject the frame.
10. **Grade the set as one.** Use one shared look across every page: lift the blacks slightly, pull saturation
    down 10–20 %, warm the white balance towards #FAF6F1, and add optional film grain. Copper duotone for textures.

## 6. Gaps the free libraries cannot fill

Free libraries have nothing usable for these, and they need a shoot or paid stock:
- Reefer trucks in India at a depot at dawn
- An Indian cold-room door with frost
- Our own GPS or OBD unit installed
- A gateway on a DIN rail in an Indian panel
- A dairy chilling centre
- A pharma cold store

## Next steps

1. **The owner picks a hero and a direction from the 22 kept images** (about 15 minutes). The art-direction rules
   only become real once one image is chosen and the grade is set around it.
2. **Move the kept and reserve files into an asset store and grade them as one set.** Copy them to
   `apps/<website>/public/images/` or a brand asset folder, write a short `CREDITS.md`, and apply one
   LUT or grade (rule 10). The scratchpad is temporary, and an ungraded mix of sources looks like stock.
3. **Add an imagery section to the AID IoT brand skill** (rules 1–10, with do and don't examples). This is the
   single source of truth for builders and agents, so the rules must live there before more pages are made.
4. **Plan a one-to-two-day commissioned shoot in India** for the gaps in section 6, with releases. The product
   cannot be shown in context any other way, and hero imagery of our own kit is the strongest premium signal.
5. **If budget allows before the shoot, license 3–5 images from Stocksy or Getty Creative India** for the cold-room
   and reefer gaps. This bridges the launch with released, premium imagery.
