# 24 · Current public site: content inventory (for the AID IoT website rebuild)

Crawled 2026-11-29 with curl (server HTML, Next.js bundles, `sitemap.xml`, JSON-LD). British English.
Purpose: list every piece of content on the live public site, decide what the new AID IoT brand site keeps,
moves one level down or cuts, and show where each kept item lives in the new sitemap.

> Reminder from `CLAUDE.md`: aid-iot.com is a domain reference only, not a design or positioning reference.
> This document records content and facts. It does not record design or positioning to copy.

## 0. Where the site actually is

| Address requested | Result |
|---|---|
| `https://aid-iot.in` | HTTP 200, a 114-byte page whose script sends you to `/lander`. That is a **GoDaddy parked-domain page** (`window._trfd … ap:"parking"`, assets from `img1.wsimg.com/parking-lander`). There is no site content on aid-iot.in. |
| `https://www.aid-iot.in` | Same parked page. |
| `https://aid-iot.com` → `https://www.aid-iot.com/` | **The live site.** Next.js app, 163 URLs in `sitemap.xml` (31 content pages and 132 store product pages). Everything below comes from here. |
| `https://fleet.aid-iot.com` (named on the AID-Auto page as the fleet portal) | **Could not load**: the proxy returned 502 and the host did not answer. |
| `https://iot-a-sync.sincgrid.com` (documentation link on the IOTA-SYNC store page) | Loads (200). Not crawled: a separate "SincGrid" domain. |
| `/about`, `/careers`, `/blog`, `/solutions`, `/products/obd` | **404.** No About, Careers, Blog, Solutions, Case studies or OBD page exists. The store footer links to "About AID-IOT", "Our Lab" and "Careers", but every one of those links goes to `/`. |

Marks used in sections 2 and 3: **KEEP** means the item is core to the problem-first story and the five families.
**MOVE** means it belongs one level down (a product page, docs, resources or support). **CUT** means it is
off-brand, duplicated, a store, course or unrelated item, outdated, or belongs to the sibling brand.

---

## 1. Site map as found

The main navigation is the same on every page: **Home · What we do (#services) · Our Products (#products, a mega-menu)
· Industries (#industries) · Store · Login · Contact Us**.
The mega-menu has these groups:

- **Education**: Education Overview, Drone Designing, Drone Pilot, IdeaLab FDP, PCB Milling Machine
- **Industry**: OBD (no link), Vending Machine, IIoT Bridge, AID-Auto, IoT Edge Lite, Ethernet Bridge
- **Defence**: Defence, NavIC CMS, AID-Fuel, AID-Fuel-Marine, TrackNet, VMS-O, VFMS-O, Visitor Management

The footer is the same on every page:

- **Industries**: Defence, Industry 4.0, Healthcare, Education
- **Products**: IoT Gateway, AID-Fuel, NAVIC, OBD, Vending Machine
- **Info**: Contact Us, Privacy Policy, Shipping & Refund, Terms & Conditions
- **Contact**: email, India HQ, Canada
- **Newsletter** sign-up

| # | URL | Purpose | Sections, in order |
|---|---|---|---|
| 1 | `/` | Home | Hero "Connecting the Dots to Build a Smarter, More Connected World" (CTAs "View IoT Solutions" and "Talk to Expert", both going to #contact) → three tiles ("Realtime data for accurate insights", "Data Privacy: Your data belongs to you", "Connectivity around world") → **Our Services** (Embedded Systems, IoT Hardware Design, Cloud & SaaS Platforms, Data, Analytics & Automation) → **Our Products** (a tab strip of 21 tabs, see §2.2) → **Our top collaborators** logo marquee → **Industries** (Defense, Industry 4.0, Monitoring Solutions) → **Contact** ("Have a problem? We design, deploy, and scale the solution." with a form) → footer |
| 2 | `/contact` | Contact | "Contact Us" intro → Call / Email → Our Offices (India Head Office, Canada Branch Office) → "Request a Quote" form (Full Name, Work Email, Phone, Company, Subject, Details) |
| 3 | `/products/industrial/iiot-bridge` | IIoT Bridge product page | Hero → Challenge (4) → How we help (4) → Architecture (4 modes) → Core features (6 pillars) → Specs (Hardware, Communication, Network, Power & Storage, plus 4 Ops cards) → Use cases (8) → "Built for" → Contact |
| 4 | `/products/industrial/iot-edge-lite` | IoT Edge Lite board | Overview → Communication → Onboard peripherals → Board overview → Hardware specs → I/O & ports → Programming & deployment → Contact |
| 5 | `/products/industrial/ethernet-bridge` | Ethernet Bridge | Overview → Application-layer bridge → Interfaces → Built for the field → Hardware → Specs → Contact |
| 6 | `/products/industrial/aid-auto` | AID-Auto driver-sobriety interlock | Overview → Two sensors → Key highlights → How it works → Comparison table → Fleet management → Specs → note on Indian mandate → Contact |
| 7 | `/products/industrial/aidfresh` | AidFresh per-item freshness / FEFO | Hero → Problem (4) → How it works (6 steps) → AidSeal → AidScan app → AidCloud architecture → AidSeal at a glance → AidLogger → Roadmap |
| 8 | `/products/aid-erp` | AID-ERP | Hero with mock dashboard → Case study → Platform modules (4 tabs) → Supported peripherals (the list appears twice) → Use cases (4) |
| 9 | `/industries` | Titled "Industries", but the content is **on-demand contract manufacturing** | Hero "Your product. Built in India. Delivered to the world." → One partner / Speed-Quality-Cost → Industry 4.0 × AIoT → Capabilities (Metal, Plastics, Electronics, Engineering) → PCB design teaser → "Industrial hardware we've already shipped" (5 cards) → Process (5 steps) → Industries we power (5) |
| 10 | `/services/pcb-design` | PCB design service | Hero → Capabilities (9) → Process (6) → Technology → Standards & tooling → Selected work (4) → Part of a whole system |
| 11 | `/vending` | Smart vending controller | Challenge → How we help → How it works (4 steps) → Core features → Business benefits |
| 12 | `/education` | Education hub | Hero → Six disciplines → Drone (3 programmes) → Software (SolidWorks, KiCad, TraceCraft) → Advanced (Robotics, AI/ML, TinyML, SDR) → Coursework → Outcomes → Who it's for → Related (store, PCB) |
| 13 | `/education/training/drone-designing` | 2-day workshop | Overview → Agenda → Hands-on → Outcomes → Audience |
| 14 | `/education/training/drone-pilot` | 3-day pilot course | Overview → Curriculum → Flight training → Outcomes → Audience |
| 15 | `/education/training/idealab-fdp` | 5-day faculty development programme | Overview → Equipment → Build journey → Outcomes → For institutions |
| 16 | `/education/pcb` | TraceCraft PCB-milling CAM software | Challenge → How we help → How it works → Core features → Business benefits |
| 17 | `/store` (+132 `/store/product/*`) | E-commerce for components and development boards | Hero "Components, boards & kits for builders who ship." → Categories (13) → product grid → store footer (Shop, Company, Support, Resources, all linking to `/`) |
| 18 | `/newsletter` | Newsletter sign-up | Subscriber stats → Subscribe → What's inside |
| 19 | `/newsletter/archive` | Archive | 3 issues (Dec, Nov and Oct 2025); every "Read Full Issue" link is `#` |
| 20 | `/privacy`, `/privacy/erp-mobile`, `/terms`, `/shipping-refund` | Legal | Standard policies. `/terms` is store-template text; the ERP app policy was last updated 22 Oct 2026 |
| 21 | `/defence` | Defence hub (**sibling brand**) | Hero → Arsenal (9 systems) → Anti-drone demo → R&D → Sovereignty / Why us → Contact |
| 22 | `/defence/navic-cms` | NavIC convoy management (**sibling brand**) | Challenge → How we help → How it works → Core features → Variants → Security |
| 23 | `/products/defence/aidfuel` | AID-Fuel depot fuel automation (**defence-framed**) | Overview → Problem → Architecture (5 layers) → NavIC integration → Security → Constraint node → Apps (FSMS, DEPOT, RAVEN, QUEST) → Strengths |
| 24 | `/products/defence/aidfuel-marine` | Marine AI fuel optimisation | Overview → Challenge → System → Modules (6) → Engine → Benefits → Markets |
| 25 | `/products/defence/tracknet` | Offline LoRa-mesh people and asset tracking | Overview → Architecture → Use cases (5) → Flow → Hardware → Dashboard → Requirements → Software → Specs |
| 26 | `/products/defence/vms-o` | Offline vehicle management | Challenge → Architecture → How it works → Capabilities → Integration → Security → Deployment |
| 27 | `/products/defence/vfms-o` | Offline fuel monitoring | Challenge → How it works → Capabilities → Alerting → Integration → Security → Deployment |
| 28 | `/products/defence/vms` | Visitor Management (PIAM) | Hero → Featured work → Features → Supported hardware (listed twice) → Applications |
| — | `/login` | Login (disallowed in robots.txt) | Not crawled |

**Not found:** About, Team, Careers, Blog, Case studies, Customers, Resources/Docs, Support, Pricing, OBD page and the NAVIC vehicle-tracking page.

---

## 2. Full content inventory

### 2.1 Company facts

| Item | Exact wording and source | Mark | Reason |
|---|---|---|---|
| Legal name | "Inordinate Industrial Innovations Pvt Ltd" (JSON-LD on `/`, `/terms`, `/privacy/erp-mobile`). The store footer says "© 2026 AID-IOT Pvt Ltd." | KEEP (About, legal footer) | The parent company must appear, but the spelling conflicts: `CLAUDE.md` and `PRODUCT-FACTS.md` say "Innovation" (singular), the site says "Innovations", and the store invents "AID-IOT Pvt Ltd". **The owner must confirm the registered name.** |
| Brand name in use | "AID-IoT", "AID-IOT" and "AID-IoT" all appear, sometimes on one page | KEEP, normalised to **AID IoT** | One spelling everywhere. |
| Founding year | Not stated anywhere | n/a | Gap: needed for About. |
| Team size | Not stated | n/a | Gap. |
| Head office | "India — HQ · BP-5, MLU Plots, DDA, Bindapur, Pocket-3, Dwarka, Delhi - 110059" (footer, `/contact`, `/privacy`, `/shipping-refund`) | KEEP (Contact, About) | Real address. |
| Second office | "Canada — Branch Office · 7880 22 Sideroad, Acton ON, L7J 2M1, Canada" (footer, `/contact`) | KEEP (Contact), pending confirmation | The owner should confirm it is still active. |
| Third location claimed | "Designed and assembled in our Bengaluru lab." / "Fast shipping From our Bengaluru warehouse" (`/store`, `/store/product/*`) | CUT | Contradicts the Delhi HQ. It looks like template copy. |
| Opening hours | JSON-LD: Mon–Fri 09:30–18:30. The store says "Real engineers - 9 am - 7 pm IST" | MOVE (Support, Contact) | Pick one set of hours. |
| Response time | "Our team in Dwarka, Delhi typically responds within one business day." (`/contact`) | KEEP (Contact) | A useful service promise. |
| Languages | JSON-LD `availableLanguage: en, hi` | MOVE (Contact or Support) | A minor fact. |
| Certifications | None for AID IoT products. Store: "256-bit SSL - PCI-DSS". Defence page: "MIL-STD-810G AIS-140 IP67 EMI/EMC …" | Defence claims: CUT (sibling brand). AIS-140: see §2.2 | No commercial certifications are stated. Gap: AIS-140 (a vehicle-tracker requirement in India), CE and BIS should be confirmed. |
| Awards, patents | Defence page only: "multiple fielded contracts and IP filings" | CUT (sibling brand) | — |
| "Made in India" | "MADE IN INDIA" and "Proudly designed & made in India" (`/products/industrial/aid-auto`). "100% indigenous hardware and software" (`/vending`). "Hardware controlled 100% in-house — both silicon and firmware" (`/products/industrial/iiot-bridge`) | KEEP (About, product pages) | A credible proof point when stated once and plainly. The "silicon" claim needs checking: does AID design its own chips? |
| Org description (meta and JSON-LD) | "AID-IoT designs and ships indigenous IoT hardware, gateways, and software for industrial, defense, vending, and PCB-prototyping applications." | CUT | Mixes in the sibling brand, vending and PCB work. Rewrite around the three problem areas. |
| Slogan | "Connecting the Dots to Build a Smarter, More Connected World" / "Connecting dots for a smarter, more connected world through intelligent IoT solutions." | CUT | Generic. It is not problem-first. |
| Contact line | "Have a problem? We design, deploy, and scale the solution." | KEEP (as a seed for the closing CTA) | Problem-first in spirit. |

### 2.2 Products and solutions

The home page tab strip lists 21 tabs, in order: IIoT Bridge, AID-Auto, AidFresh, AID-Fuel, AID-Fuel-Marine, TrackNet,
VMS-O, VFMS-O, IoT Edge Lite, Ethernet Bridge, Defence, NavIC CMS, NAVIC, OBD, Education, Drone Designing,
Drone Pilot, IdeaLab FDP, Vending Machine, PCB Milling, AID-ERP.

#### IIoT Bridge (`/products/industrial/iiot-bridge`) — **KEEP**, Industrial Connectivity (the flagship)
- What it is: "One device between your end application and the AID-IOT dashboard." It takes "Modbus, RS-485, RS-232 and analog field devices" to the AID IoT dashboard "over cellular, Wi-Fi, BLE or Ethernet. Edge logging, OTA control, and a software stack customisable as per your requirement."
- Home card wording: "Industrial Protocol Gateway & Edge Connectivity — Bridge legacy machines to the cloud. Translate Modbus, OPC-UA, CAN, and MQTT with edge intelligence and zero-trust security." **OPC-UA and zero-trust do not appear on the product page, and CAN is listed there only as optional. The two pages contradict each other.**
- Hero stats: NIC "4G · Wi-Fi · BLE · LAN"; Protocols "Modbus · RS-485 · RS-232"; Power "12–24 V DC"; Modes "Cloud · App · Edge".
- Challenge: Stranded sensor data · Brittle connectivity · No edge intelligence · Closed boxes.
- How we help: "A bridge built for plants, not pilots." Industrial protocols end-to-end ("RS-232, dual RS-485, dual Modbus and multi-drop networking"); carrier-grade connectivity ("4G/2G cellular, Wi-Fi, BLE, and Ethernet LAN with automatic failover"); edge logging ("Local micro-SD store, on-board RTC and timestamped event log — reconciled to cloud on reconnect"); software ("AID-IOT dashboard, Android/Windows apps, REST, MQTT, Webhooks, custom Lambdas — or your own").
- Four modes: Cloud-Direct Control, Android/Windows App, Offline/Edge Logger, Custom Hybrid.
- Six pillars: on-board peripherals (OLED, RTC, LEDs, buzzer), local storage and maintenance, industrial communication bus, universal network interface, modular expansion, cloud and custom software.
- Specs: OLED; 2× addressable RGB; RTC; optional DIN rail; RS-232 · 2× RS-485; "2× Modbus RTU stacks, multi-drop"; USB Type-C OTG; optional UART, One-Wire, CAN bus / OBD2; 4G/2G nano-SIM; Wi-Fi 2.4 GHz and BLE; Ethernet RJ-45; optional GPS; configurable carrier priority; 12–24 V DC; micro-SD; optional RFID/NFC and camera; "IP-rated industrial housing" (no IP number given).
- Ops: live status, pen-drive dump, offline reconciliation, bring-your-own-app integration.
- Use cases: "Where the bridge is already earning its keep … eight live deployment patterns". These are furnace automation, VFD speed control, PID controller master, mobile tower maintenance, industrial scales and thermal print, SCADA-compatible aggregation, industrial weather stations and barcode scanner master.
- "BUILT FOR Industrial automation engineers · IoT system integrators · operations managers · CTOs sourcing edge-bridge hardware."
- Marks: the problem statements and use cases are **KEEP** (Solutions/Industrial Connectivity and Industries/Factories). The specs and modes are **MOVE** (product page and datasheet).

#### IoT Edge Lite (`/products/industrial/iot-edge-lite`) — **MOVE**, a component of Industrial Connectivity / Connected Machines
- "One small board. Every protocol you need." It is "a compact, dual-core edge node built for sensor interfacing and end-of-line deployments."
- Stats: "240 MHz Dual-core Xtensa LX7"; "12–40 V Wide DC input"; "27 GPIO out of the box"; 16 MB flash and 8 MB PSRAM; 0–60 °C; 25.4 × 60 mm; 5 V @ 2 A.
- Comms: RS485 ×2, isolated RS232, Ethernet 10/100, USB 2.0 OTG, UART ×3, I²C ×2, SPI ×2; Wi-Fi b/g/n, BLE 5 mesh, 4G LTE, 2G GSM.
- Peripherals: 0.96" OLED, addressable LEDs, RTC, microSD, USB A and C, 27 GPIO, logic-level converters, relay drivers up to 2.5 A.
- Ports: 8-channel LED PWM, 2× 12-bit 20-channel SAR ADC, 2× I²S. Programming over USB-C and signed OTA.
- CTA "Get a sample board".
- Spec error: "Dimensions 25.4 × 60 mm (2.95 × 3.54 in)". The inch figures do not match the millimetres.
- Mark: MOVE to a product page with a datasheet. This is an OEM and integrator board; operations heads do not buy it directly.

#### Ethernet Bridge (`/products/industrial/ethernet-bridge`) — **MOVE**, Industrial Connectivity
- "The bridge between your product and what the customer needs." It is "a headless, display-free gateway that sits at the application layer". It offers Ethernet, Wi-Fi and BT, RS485/RS232 and USB HID; "7–24 V Wide DC input"; "4 MB Onboard flash logging (no SD)"; "Customisable as per requirement".
- Home card: "Headless, display-free gateway for PSAP COTS". PSAP is unexplained jargon and should be cut.
- Mark: MOVE to a product page.

#### AID-Auto (`/products/industrial/aid-auto`) — **KEEP**, Fleet & Mobility
- "MADE IN INDIA · PRE-IGNITION SOBRIETY GATEWAY · Only a sober driver starts the engine." It "pairs an evidential fuel-cell breath test with a continuous cabin sensor and a cellular link. Impaired starts are blocked at the source — and every test reaches your fleet desk in near real time."
- Hero chips: "Fuel-cell evidential breath accuracy" · "Fail-safe start-permit ignition interlock" · "SIM-linked every event on your fleet portal".
- It has two units: an active fuel-cell breath test (the ignition gate) and a passive MOS cabin sniffer (context only). "Hybrid by design. Only the active breath test can permit or block a start."
- Highlights: "Block an impaired start before ignition · Evidential fuel-cell breath accuracy · Fail-safe interlock — only ever prevents starting · Tamper- and bypass-evident by design · Every test logged with timestamp & location · Real-time alerts to your fleet desk · Remote threshold config & log retrieval · Proudly designed & made in India".
- Fleet: "Pass, fail or abort — with timestamp and location — reaches the AID-IOT fleet portal in near real time". "Fleet connectivity portal · fleet.aid-iot.com".
- Specs: 4G LTE; "Never interrupts a running engine"; open-circuit and tamper detection; deep sleep.
- Note: "The start-permit ignition interlock is an optional add-on. There is presently no statutory mandate in India compelling alcohol interlocks on private vehicles".
- Breadcrumb error: the page sits under **"Industrial"**, although the product is fleet.
- Marks: the story and outcome are KEEP. The sensor comparison table and specs are MOVE (product page). "Evidential-grade" needs substantiation, and a calibration standard should be cited.

#### AidFresh (`/products/industrial/aidfresh`) — **KEEP**, Cold Chain
- "Per-item freshness, from receiving to pick. Every item gets its own scannable, tamper-proof shelf-life label — so picking follows First-Expiry-First-Out automatically. A retrofit layer over your warehouse. No rip-and-replace."
- Stats: "1 label per item, not per pallet" · "FEFO enforced automatically" · "~48% of waste recoverable" · "AidSeal at receiving" · "NavIC time locked". The problem section adds: "Expired stock is written off whole — yet roughly 48% was recoverable with earlier action." **No source is given for 48%.**
- Components: **AidSeal**, the sealing and labelling unit ("NavIC-synced trusted time"; "Per-supplier rolling code"; "Prints on TVS thermal printer"; "GS1 AIs for SKU, batch/lot, mfg date and expiry"). **AidScan**, the app ("Open source · Flutter / Android"; four roles: Manager, Supplier, Picker, Disposal; "geo-tagged, tamper-proof punch"). **AidCloud**, the backend ("Validates rolling codes · stores tamper-proof chain of custody · runs AI dynamic discounting"; integrates with your inventory system over an API). **AidLogger**, the in-transit temperature logger ("Continuous in-transit logging", "Excursion alerts").
- Roadmap: "NOW Per-item freshness + FEFO · NEXT Inventory system integration · +3 MONTHS AidLogger — in-transit temperature · +6 MONTHS Indoor navigation · +9 MONTHS AI dynamic discounting". The AidLogger section is therefore describing a product that **is not available yet**.
- Mock data: "SKU 80213", "Bin A-14", "Order #4471" and geo "12.9716°N, 77.5946°E" (Bengaluru) are illustrations, not claims.
- Marks: KEEP the problem framing and the receive-to-pick story; it is the core of Cold Chain. MOVE the component detail and roadmap to product pages. NavIC here is only the Indian satellite time source, so it can stay as a spec line, but it must never be linked to NavIC CMS.

#### AID-ERP (`/products/aid-erp`) — **KEEP**, Business Software
- "AID-ERP System. Inventory. Attendance. Operations. A secure, comprehensive Enterprise Resource Planning (ERP) platform for inventory management, workforce attendance, financial tracking, and operational intelligence — built for organizations of any scale." Home card: "Secure, Offline-First Enterprise Resource Planning".
- Case study: "Managing 5,000+ SKUs with Zero Stock Variance … a multi-site enterprise eliminated inventory discrepancies, automated attendance compliance, and digitized financial reporting within 2 weeks of deployment." "Implemented across 5 operational branches, managing over 5,000 SKUs with 100% auditable stock punch registers". "0% Variance Stock pilferage eliminated". **The client is not named, and "Download Case Study" points to #contact.**
- Mock dashboard: "aid-erp v1.0.3", "Active Staff 1,250", "Stock Level 92%", "Revenue (MTD) ₹84.5K", "INVENTORY (1,250 SKUs)". These read as fake live numbers.
- Modules: Smart Inventory Management (Auto-Reorder, Safety Stock Alerts, Multi-Warehouse, Demand Forecasting) · Workforce Attendance & Scheduling · Financial Ledger & Receipts · Automated Stock Control.
- Peripherals: Lenovo Tab M10 / Samsung Tab A9; Honeywell Orbit; Inateck; Epson TM-T82III; TSC TE244; "SincGrid IoT Weight Gateway … (±5g accuracy)". The peripheral block is rendered twice.
- Use cases: Warehouse & Distribution; Field Operations & Remote Sites; Enterprise & Multi-Branch; Workforce & Attendance. Each "Read More" has no link.
- Mobile app: "AID-IOT-ERP" (`com.aid_iot.erp_mobile`), described on `/privacy/erp-mobile`.
- Marks: the outcome story and case study are KEEP, once the client is confirmed. Modules and peripherals are MOVE. The mock KPIs are CUT.

#### NAVIC — "NavIC-Powered Vehicle Tracking System" (home tab only, no page) — **KEEP the capability, rename it**, Fleet & Mobility
- "Real-time tracking, geofencing, route history, and emergency alerts with reliable performance." `/industries` calls it "NavIC VTS — NavIC-powered vehicle tracking with geofencing and live alerts."
- Mark: KEEP the vehicle tracker as the core of Fleet & Mobility. **Do not name it "NAVIC" on AID IoT pages**: the name collides with the sibling brand's NAVIC CMS (open item in `PRODUCT-FACTS.md`). NavIC can appear as a supported positioning system in the specs.

#### OBD — "On-Board Diagnostics Suite" (home tab and footer link only, no page) — **KEEP**, Fleet & Mobility
- "Monitor vehicle health, diagnostics, and performance insights for proactive maintenance."
- Mark: KEEP. It needs a real page. The footer link goes to `/#products`.

#### Fuel monitoring for fleets (AID-Fuel and VFMS-O, both filed under Defence)
- `/industries` describes AID-Fuel as "Capacitive sensing + analytics to detect theft and recover diesel spend." That is a commercial fleet problem.
- The pages themselves are written for defence depots and sovereign networks: "sovereign private network", "FSMS command dashboard", "fielded with the Indian armed forces".
- Mark: the pages as written are **CUT (sibling brand)**. Open question for the owner: is there a commercial fleet fuel-monitoring product (tank sensor with fill and drain alerts) for Fleet & Mobility? If so, rewrite it from scratch without the defence framing.

#### Services on the home page (#services)
- Embedded Systems, IoT Hardware Design, Cloud & SaaS Platforms, and "Data, Analytics & Automation (Real-Time Data Insights …)".
- Mark: **MOVE** to Platform (cloud, dashboard, analytics) and to a single "custom engineering" line on About or Contact. As a top-level "services" block they are generic and capability-first.

#### Other products
- **Vending Machine controller** (`/vending`): "Turn Your Vending Machines Into Smart, Revenue Generating Assets"; "100% indigenous hardware and software"; "Open for third-party integrations & white-labelling". Mark: **CUT**, because vending stays off the brand site.
- **TraceCraft PCB milling software** (`/education/pcb`): "Mill PCBs from a Gerber file. One app, end to end. Desktop CAM + GRBL cockpit". Mark: **CUT** (PCB milling stays off the site).
- **PCB Design Services** (`/services/pcb-design`): "2–16+ Layer designs", "IPC-class", "Fab-ready"; IPC-2221/2152/6012/A-610/7351. Mark: **CUT** from the brand site, as an off-family service. At most, keep one line under "custom engineering".
- **On-demand manufacturing** (`/industries`): "1 Single partner, every stage" · "25+ Manufacturing processes" · "0 Third parties in the middle". Capabilities include CNC, extrusion, injection moulding, SMT and "Solar System Design", "Contract Staffing". Mark: **CUT**. It is a contract-manufacturing pitch on an IoT brand site.
- **Visitor Management** (`/products/defence/vms`): "Enterprise-Grade Visitor Management … 100% indigenous Physical Identity and Access Management (PIAM)". It sits under Defence and lists Corporate, Industrial, Residential and Defense applications. Mark: **CUT** for now (filed as defence and not one of the five families). The owner can decide whether it belongs in Business Software later.
- **AID-Fuel-Marine** (`/products/defence/aidfuel-marine`): "6–12% Voyage fuel reduction target", "24×7 Onboard inference & advisory", "IMO EEXI / CII compliant outputs". Mark: **CUT** (filed under Defence and outside the three problem areas). Owner to confirm.

#### Sibling brand: AID Defence — all **CUT**, reason "sibling brand"
- `/defence`: "Built in India, for the next battlefield. Loitering munitions, ISR drones, layered counter-UAS, NavIC convoy ops, smart munitions and radar … fielded with the Indian armed forces." "7 Systems fielded" · "100% Indigenous IP" · "MOD Built for Indian armed forces · MoD programmes". Arsenal: Kamikaze Fixed-Wing, Tactical Quadcopter, Anti-Drone System, Drone Detector, NavIC CMS, VMS-O, VFMS-O, Autonomous Grenade Assist, X-Band Surveillance Radar; Remote Controlled Weapon Station.
- `/defence/navic-cms`: "Convoy intelligence, even when the network goes dark." "5 radios", "AES-256 GCM end-to-end · YubiKey login", "Self-hosted".
- `/products/defence/aidfuel`: "Zero Manual data entry", "5-yr Immutable audit trail", "1,000 Offline-cached transactions", "100% indigenous".
- `/products/defence/tracknet`: "50+ Person tags per locality", "1–5 km Per-hop LoRa range", "30 s Default update interval".
- `/products/defence/vms-o`: "0 SIMs", "AES-256", "Weeks Of offline log autonomy".
- `/products/defence/vfms-o`: "Know every litre. Catch every drain."
- Home "Defense" industry card, the footer "Defence" and "NAVIC" links, the mega-menu Defence group, and the **"Ministry of Defence" collaborator logo**.

### 2.3 Industries mentioned

| Industry | Where | Mark | Reason |
|---|---|---|---|
| Industry 4.0 / manufacturing ("Our industrial solutions enhance the overall efficiency of manufacturing facilities …") | `/` | KEEP → Industries/Factories | Core problem area. |
| Monitoring Solutions ("Remote monitoring of logs, device states, alerts, and OTA updates …"; its "Know More" has no link) | `/` | MOVE → Platform | This is a platform capability, not an industry. |
| Defence / Defense | `/`, footer, `/industries` | CUT | Sibling brand. |
| Healthcare ("smart wearables and real-time monitoring systems") | footer, home bundle | CUT | No product behind it. |
| Education ("We nurture and train the next generation of engineers …") | footer, home bundle | CUT | Courses stay off the site. |
| Automotive ("Telematics, OBD diagnostics, and in-cabin sensing for connected fleets.") | `/industries` | KEEP → Industries/Fleet operators (transport and logistics) | Matches Fleet & Mobility. |
| Aerospace, Drone, Construction & Infrastructure | `/industries` | CUT | Contract-manufacturing sectors, or no AID IoT product. |
| Warehousing and distribution (AidFresh, AID-ERP use cases) | product pages | KEEP → Industries/Cold chain & warehousing | Core. |
| Telecom towers (IIoT Bridge use case "Mobile tower maintenance") | IIoT Bridge | MOVE → Industries/Factories & sites, as a use case | Real use case, but not a top-level industry. |
| Maritime (AID-Fuel-Marine "Six maritime segments") | marine page | CUT | Outside the families. |

### 2.4 Clients and partners (home "Our top collaborators", logos only, no context)

| Name | Mark | Reason |
|---|---|---|
| Precision | KEEP → Customers, if the owner confirms the relationship and permission | Who they are and what was delivered is not stated. |
| Jetone | KEEP → Customers, if confirmed | Same. |
| BigBasket | KEEP → Customers, if confirmed | A strong cold-chain and warehousing proof, if real. It needs a one-line outcome. |
| Ministry of Defence | CUT | Sibling brand. |
| IIT Delhi | MOVE → About (research partners), if confirmed | Academic, not a customer proof for operations heads. |
| IIT Jammu | MOVE → About, if confirmed | Same. |
| KHub | MOVE → About, if confirmed | Same. |

The logos are labelled "collaborators", so the relationship is ambiguous. **None has a case study, quote or outcome.**

### 2.5 Every number or claim (verbatim)

| Claim | URL | Mark | Reason |
|---|---|---|---|
| "eight live deployment patterns customers can drop in with little or no custom firmware" | /products/industrial/iiot-bridge | KEEP (Industrial Connectivity) | Real use cases. |
| "Where the bridge is already earning its keep." | same | KEEP | Implies live deployments; get named examples. |
| "Hardware controlled 100% in-house — both silicon and firmware" | same | KEEP, after verification | Check the word "silicon". |
| "240 MHz Dual-core", "12–40 V", "27 GPIO", "0 – 60 °C", "25.4 × 60 mm" | /products/industrial/iot-edge-lite | MOVE (datasheet) | Specs. Fix the inch conversion. |
| "7–24 V", "4 MB Onboard flash logging" | /products/industrial/ethernet-bridge | MOVE | Specs. |
| "Fuel-cell evidential breath accuracy", "Fail-safe start-permit ignition interlock", "Every test logged with timestamp & location" | /products/industrial/aid-auto | KEEP (Fleet) | Outcome claims; "evidential" needs a standard. |
| "There is presently no statutory mandate in India compelling alcohol interlocks on private vehicles" | same | MOVE (product FAQ) | Honest context, one level down. |
| "~48% of waste recoverable" / "roughly 48% was recoverable with earlier action" | /products/industrial/aidfresh | KEEP only with a source | Unsourced. |
| "1 label per item, not per pallet", "FEFO enforced automatically" | same | KEEP (Cold Chain) | Clear outcome. |
| "+3 MONTHS AidLogger … +6 MONTHS Indoor navigation … +9 MONTHS AI dynamic discounting" | same | MOVE (product roadmap), or CUT | Relative dates go stale. |
| "Managing 5,000+ SKUs with Zero Stock Variance", "within 2 weeks of deployment", "5 operational branches", "100% auditable stock punch registers", "0% Variance Stock pilferage eliminated" | /products/aid-erp | KEEP (Customers, Business Software), if verified | The client is unnamed and there is no downloadable study. |
| "Active Staff 1,250", "Stock Level 92%", "Revenue (MTD) ₹84.5K", "aid-erp v1.0.3" | same | CUT | Mock UI numbers read as claims. |
| "±5g accuracy" (SincGrid IoT Weight Gateway) | same | MOVE | A peripheral spec; it is also a third brand name (SincGrid). |
| "1 Single partner, every stage", "25+ Manufacturing processes", "0 Third parties in the middle" | /industries | CUT | Contract manufacturing. |
| "Not slideware. These are AID-IOT products designed, built, and deployed" | /industries | CUT | Its list mixes in defence products. |
| "2–16+ layers", "3 / 3 mil", "±10%" impedance | /services/pcb-design | CUT | Off-family service. |
| "6 Disciplines", "14 Coursework lessons", "100% Hands-on, no slideware" | /education | CUT | Courses. |
| "2 days ~6.5 hrs each", "10 Guided sessions"; "3 days", "4 Supervised flight stages"; "5 days", "6 Equipment stations" | /education/training/* | CUT | Courses. |
| "1,247 + Subscribers", "1,156 Active", "47 Unsubscribed", "98% Open Rate" | /newsletter | CUT | Implausible: 1,156 + 47 ≠ 1,247, and a 98% open rate is unrealistic. It reads as placeholder data. |
| "99% of our orders are shipped within 48 Hours", "standard warranty of minimum 15 Days", "2 days time" to report damage | /shipping-refund | CUT (store policy) | Store only. |
| "14-day returns", "256-bit SSL - PCI-DSS" | /store | CUT | Conflicts with the 2-day and 15-day rules in the policy. |
| "Secure 256-bit Encryption" (quote form) | /contact | MOVE (form microcopy) | Fine as a form reassurance. |
| "Your data belongs to you" | / | KEEP (Platform: data ownership) | A good principle; it needs substance one level down. |
| "6–12% Voyage fuel reduction target" | /products/defence/aidfuel-marine | CUT | Filed under Defence. |
| "7 Systems fielded", "100% Indigenous IP", TrackNet, VMS-O and AID-Fuel figures | defence pages | CUT | Sibling brand. |

Claims about customers served, devices deployed, years in business or uptime: **none appear anywhere on the site.**

### 2.6 Testimonials
- The rendered pages show none.
- The home JavaScript bundle contains a `TestimonialsSection` with **lorem-ipsum placeholders**: "Serhiy Hipskyy, CEO Universal", "Justus Menke, CEO Eronaman" and "Britain Eriksen, CEO Universal" ("On the other hand, we denounce with righteous indignation…").
- Mark: **CUT**. Placeholder copy must never ship. Real testimonials are a gap.

### 2.7 Contact details

| Detail | Where | Mark |
|---|---|---|
| Phone India **+91-9870183306** | every footer, /contact, JSON-LD (sales), privacy pages | KEEP (Contact, footer) |
| Phone Canada **+1-437-551-5139** | footer, /contact | KEEP, if the office is confirmed |
| **hi@aid-iot.com** | footer, /contact, JSON-LD, privacy (ERP data-deletion requests) | KEEP, as the single general address |
| **hello@aid-iot.com** | mailto links for brochure and enquiry requests on the Defence, NavIC CMS, VMS-O, VFMS-O, PCB design, Education and drone pages | CUT (or merge into hi@) | Second general inbox. |
| **Sales@aid-iot.com** | AID-Auto "Request brochure" mailto | MOVE (sales routing behind the form) |
| **contact@aid-iot.com** | /terms | CUT (or merge) | Third general inbox. |
| India HQ: BP-5, MLU Plots, DDA, Bindapur, Pocket-3, Dwarka, Delhi – 110059 (geo 28.61167, 77.06662) | footer, /contact, JSON-LD | KEEP |
| Canada branch: 7880 22 Sideroad, Acton ON, L7J 2M1, Canada | footer, /contact | KEEP, if confirmed |
| Hours: Mon–Fri 09:30–18:30 (JSON-LD); store says 9 am – 7 pm IST | — | MOVE (Support), one value |
| WhatsApp | **none found** | Gap: common for Indian B2B, so decide whether to add it |
| Forms | Home "Send Message" (name, company, email, phone, subject, message); /contact "Request a Quote" (Full Name, Work Email, Phone, Company, Subject, Details); newsletter | KEEP one enquiry form (Contact); CUT the newsletter |
| Fleet portal: fleet.aid-iot.com | /products/industrial/aid-auto | MOVE (Support / log in). **Could not load.** |
| Login: /login | header | MOVE (Support / customer log-in link) |

### 2.8 Social links
- LinkedIn: `https://www.linkedin.com/company/aid-iot`. It appears only in JSON-LD `sameAs`; there is no visible icon. Mark: KEEP (footer).
- X/Twitter handle `@AID_IOT`, in the `twitter:creator` meta only. Mark: KEEP if the account is active; owner to confirm.
- No Instagram, YouTube, Facebook or WhatsApp links exist. The bundle has a "Youtube Video" component, and TraceCraft has a "Watch Demo" button with no target.

### 2.9 Store and e-commerce (all **CUT**: the store stays off the brand site)
- `/store`: "Components, boards & kits for builders who ship. Field-tested electronics from the AID-IOT lab". It has 13 categories (Development Boards, Resistors, Miscellaneous, Capacitors, Integrated Circuits, Displays, Sensors, Connectors, Prototyping, Kits & Bundles, Transistors & MOSFETs, Diodes, Modules).
- It has 132 product pages. They are mostly commodity parts (LEDs, resistors, capacitors, 555 timers, LM-series op-amps, jumper wires, JST connectors and so on).
- AID-made boards in the store:
  - IOTA-SYNC (Rs 8,100, V1 Rs 10,100, V2 Rs 13,600; all out of stock; docs at iot-a-sync.sincgrid.com)
  - AkshayaPatra CPLD Development Platform (price on request)
  - MSP430 NPETL Kit (Rs 3,200, down from Rs 4,500)
  - ESP32-S3 Experiment Board (Rs 1,200)
  - Arduinodaya (Rs 3,200)
  - Swayam components kit set 2
  - ProGrid USB-to-serial converter
  - Glow Heart Pendant
  - SDR
- Third-party boards: Arduino Nano (Rs 450) and CY8CKIT-059 (Rs 3,000).
- Store chrome: Orders, Account, Wishlist, "Add to quote" and "Add to cart". The footer columns Shop, Company, Support and Resources all link to `/`.
- Recommendation: if the store continues, it needs its own subdomain, linked at most from Support.

### 2.10 Education and courses (all **CUT**: courses stay off the brand site)
- `/education`: six disciplines (Drones & UAV, Robotics, AI/ML, Edge AI/TinyML, SDR & Wireless, Engineering Software); software taught: SolidWorks, KiCad and TraceCraft ("IN-HOUSE"); browser coursework ("MQTT Telemetry Core 24 min"); "Job-ready skills across the whole stack"; "Institutions — Colleges partnering with AID-IOT".
- Drone Designing (2-day workshop, ArduPilot / Mission Planner), Drone Pilot (3-day, "AID-IOT training certificate of participation"), IdeaLab FDP (5-day faculty programme), and the home "Education IoT Lab Platform" tab.

### 2.11 Other services (CUT)
- On-demand manufacturing (`/industries`), PCB design services, the vending controller, TraceCraft and the newsletter (an archive of 3 issues with dead links).
- The terms page is generic e-commerce boilerplate ("Section 1 - ONLINE STORE TERMS").

---

## 3. Mark summary

| Item | Mark | One-line reason |
|---|---|---|
| IIoT Bridge (story, use cases) | KEEP | Flagship of Industrial Connectivity; it already states problems. |
| IIoT Bridge specs and modes | MOVE | Datasheet detail. |
| IoT Edge Lite | MOVE | Integrator board; it sits below the problem story. |
| Ethernet Bridge | MOVE | Integrator gateway; product page only. |
| AID-Auto | KEEP | A distinctive Fleet & Mobility safety outcome. |
| AID-Auto comparison table, specs, mandate note | MOVE | Product-page depth. |
| Vehicle tracker (today's "NAVIC" VTS tab) | KEEP, renamed | Core of Fleet & Mobility; the name collides with the sibling brand. |
| OBD diagnostics suite | KEEP | Core of Fleet & Mobility; it needs a real page. |
| AidFresh (story, FEFO outcome) | KEEP | Core of Cold Chain. |
| AidSeal, AidScan, AidCloud, AidLogger detail and roadmap | MOVE | Product and component pages. |
| AID-ERP (outcome, case study) | KEEP | Core of Business Software. |
| AID-ERP modules and peripherals | MOVE | Product page. |
| AID-ERP mock KPIs | CUT | Fake numbers. |
| Home services block (Embedded, Hardware, Cloud & SaaS, Data & Analytics) | MOVE | Platform page plus one "custom engineering" line. |
| "Monitoring Solutions" (logs, alerts, OTA) | MOVE | Platform capability. |
| "Your data belongs to you" | KEEP | Platform principle. |
| Connected Machines family | — | **There is no content today.** Remote machine monitoring needs writing; the IIoT Bridge use cases (furnace, VFD, PID, scales) are the nearest source. |
| Fleet fuel monitoring (theft and drain alerts) | Open | The pages are defence-framed (CUT); the owner should confirm whether a commercial version exists. |
| Vending Machine | CUT | Vending stays off the site. |
| TraceCraft / PCB milling | CUT | PCB milling stays off the site. |
| PCB design services | CUT | Off-family service. |
| On-demand manufacturing (`/industries`) | CUT | Contract manufacturing, not AID IoT. |
| Visitor Management | CUT | Filed under defence and not in the families (owner may revisit). |
| AID-Fuel-Marine | CUT | Filed under defence and outside the problem areas. |
| Defence hub, NavIC CMS, AID-Fuel, TrackNet, VMS-O, VFMS-O, Ministry of Defence logo, "Defense" industry | CUT | **Sibling brand.** |
| Education hub, drone courses, IdeaLab FDP, IoT lab platform | CUT | Courses stay off the site. |
| Store (132 SKUs, dev boards) | CUT | Store stays off the site. |
| Newsletter and archive | CUT | Placeholder stats and dead issues. |
| Testimonials (lorem ipsum) | CUT | Placeholders. |
| Healthcare, Aerospace, Drone, Construction industries | CUT | No product behind them. |
| Tagline "Connecting the Dots…" | CUT | Generic, not problem-first. |
| Bengaluru lab/warehouse | CUT | Contradicts the Delhi HQ. |
| hello@, contact@ inboxes | CUT (merge) | One public inbox. |
| Customer logos Precision, Jetone, BigBasket | KEEP (if confirmed) | Proof for operations heads. |
| IIT Delhi, IIT Jammu, KHub | MOVE | About / partners. |
| Phone, HQ address, hi@, LinkedIn | KEEP | Contact essentials. |
| Canada office, @AID_IOT | KEEP if confirmed | Needs a check. |
| Login, fleet portal | MOVE | Support / customer log-in. |
| Legal pages | MOVE | Footer; rewrite without the store-only terms. |

---

## 4. Problems with the current information structure

1. **Two brands in one site.** Defence (munitions, counter-UAS, "next battlefield") sits in the same navigation as vending machines and LED resistors. Six of the 21 home product tabs and 8 of the 28 content pages are defence. The org description itself says "industrial, defense, vending, and PCB-prototyping". This breaks the "one engine, separate identities" rule.
2. **Product-first, not problem-first.** The home page leads with an abstract slogan and four generic "services". Products are then presented as **21 flat tabs** with no grouping by need, so an operations head cannot find "my fleet" or "my cold store". Real problems are written well on the product pages (IIoT Bridge "Industrial data is everywhere — and nowhere", AidFresh "Shelf-life is invisible at the item level") but are buried one click down.
3. **Wrong labels and wrong parents.**
   - `/industries` is actually a contract-manufacturing pitch.
   - AID-Auto (fleet) and AidFresh (cold chain) sit under the breadcrumb "Industrial".
   - VMS (visitor management) and AID-Fuel-Marine sit under "Defence".
   - PCB Design Services sits under "Industries".
   - TraceCraft sits under both "Our Products › Education" and "Education".
   - The footer "Education" link goes to `/education/pcb`, and the footer "IoT Gateway" is the IIoT Bridge under another name.
4. **Duplication and inconsistent naming.**
   - The brand is spelt "AID-IoT", "AID-IOT" and "AID IoT".
   - The legal name appears as "Innovations", while the repo says "Innovation".
   - The IIoT Bridge appears as "IIoT Bridge", "IIOT Bridge" and "IoT Gateway".
   - "NAVIC" is both the sibling's convoy system and an IoT vehicle tracker.
   - The AID-ERP peripheral block and the VMS hardware block are each rendered twice.
   - Two contact forms with different fields.
   - Three public inboxes: hi@, hello@ and contact@ (plus Sales@).
5. **Dead ends and placeholders.**
   - OBD and NAVIC have tabs and footer links but no pages.
   - "Monitoring Solutions — Know More" and the ERP "Read More" links have no targets.
   - "Download Case Study" goes to #contact; newsletter issues link to `#`; "Watch Demo" has no target.
   - The store footer has 15 links to `/`, and the About, Careers and Blog pages are 404s.
   - Lorem-ipsum testimonials sit in the bundle; the newsletter stats do not add up.
   - Both home hero CTAs ("View IoT Solutions" and "Talk to Expert") jump to the contact form.
6. **Contradictory claims.**
   - The IIoT Bridge home card promises "OPC-UA, CAN … zero-trust", which the product page does not.
   - The AID-Fuel summary on `/industries` (capacitive theft detection) does not match its product page (defence depot automation).
   - The store's Bengaluru lab and warehouse versus the Delhi HQ.
   - The store's "14-day returns" versus the policy's 2-day reporting window and 15-day warranty.
   - The Edge Lite mm-to-inch conversion is wrong.
7. **Missing trust layer.** There is no About, team, founding year, customer stories, deployment numbers, certifications for commercial products, Careers, Resources/Docs or Support. The collaborator logos carry no context, and one of them (Ministry of Defence) belongs to the sibling brand.
8. **Overload on single pages.** Product pages run to 8–10 sections of engineer-level spec, for example the AID-Fuel "Ten reasons" plus five security layers, or the AID-Auto 10-row comparison table. There is no plain-language summary before the detail, and no datasheet download to move the detail out.
9. **Unrelated commerce mixed into the brand.** The store (132 SKUs of commodity parts), courses, vending and PCB milling share the header and the same "Login". That dilutes the AID IoT story, and the terms page is store boilerplate for the whole site.
10. **Stale-prone content.** Relative roadmap dates ("+3 MONTHS"), newsletter issues from 2025 and "2026 collection" store copy will all date.

---

## 5. Mapping every KEEP and MOVE item to the new sitemap

| Item | Mark | New home | Notes |
|---|---|---|---|
| "Have a problem? We design, deploy, and scale the solution." | KEEP | Home (closing CTA), Contact | Seed line, to rewrite. |
| Three problem areas: fleet, cold chain, factories | KEEP | Home (three doors) | Built from the AID-Auto, AidFresh and IIoT Bridge challenge copy. |
| IIoT Bridge challenge and "plants, not pilots" story | KEEP | Solutions/Industrial Connectivity | Lead problem copy. |
| IIoT Bridge product detail, 4 modes, specs, Ops cards | MOVE | Products/IIoT Bridge (+ datasheet in Resources) | |
| IIoT Bridge 8 use cases | KEEP | Solutions/Industrial Connectivity; Industries/Factories; Solutions/Connected Machines (furnace, VFD, PID, scales) | Seed for Connected Machines. |
| "Mobile tower maintenance" use case | MOVE | Industries/Factories & remote sites (use-case card) | |
| IoT Edge Lite | MOVE | Products/IoT Edge Lite (+ datasheet) | Listed under Industrial Connectivity and Connected Machines. |
| Ethernet Bridge | MOVE | Products/Ethernet Bridge (+ datasheet) | Drop "PSAP COTS". |
| AID-Auto story and outcome | KEEP | Solutions/Fleet & Mobility (driver safety) | |
| AID-Auto two-sensor detail, comparison, specs, mandate note | MOVE | Products/AID-Auto; FAQ in Support | |
| Vehicle tracker (renamed from NAVIC VTS) | KEEP | Solutions/Fleet & Mobility; Products/Vehicle tracker | NavIC only as a positioning spec. |
| OBD diagnostics suite | KEEP | Solutions/Fleet & Mobility; Products/OBD | Page must be written. |
| Fleet portal (fleet.aid-iot.com) | MOVE | Platform (fleet portal); Support (log in) | Could not load; confirm it is live. |
| AidFresh story, FEFO outcome, "1 label per item" | KEEP | Solutions/Cold Chain; Industries/Cold chain & warehousing | |
| "~48% of waste recoverable" | KEEP only with a source | Solutions/Cold Chain | Cut it if no source is found. |
| AidSeal, AidScan, AidCloud, AidLogger | MOVE | Products/AidFresh, with component sections (AidLogger shown as "coming") | Honest maturity badges. |
| AidFresh roadmap | MOVE | Products/AidFresh (dated roadmap) or Resources | Absolute dates, not "+3 months". |
| AID-ERP outcome story | KEEP | Solutions/Business Software | |
| AID-ERP case study (5,000+ SKUs, 5 branches, 2 weeks, 0% variance) | KEEP if verified | Customers (case study); teaser on Solutions/Business Software | Name the client, or label it anonymised. |
| AID-ERP modules, peripherals, use cases | MOVE | Products/AID-ERP | |
| AID-IOT-ERP mobile app and privacy policy | MOVE | Products/AID-ERP (app section); Support/legal | |
| Home services: Cloud & SaaS, Data, Analytics & Automation, Monitoring Solutions (logs, alerts, OTA) | MOVE | Platform | One platform story beneath all five families. |
| "Your data belongs to you" | KEEP | Platform (data ownership); Home (proof strip) | Needs substance: hosting, export, retention. |
| Embedded Systems / IoT Hardware Design (custom engineering) | MOVE | About ("How we build") or Contact ("Custom requirement?") | One line, not a nav item. |
| "Made in India" / in-house hardware and firmware | KEEP | About; Home proof strip | Verify the "silicon" claim. |
| Precision, Jetone, BigBasket logos | KEEP if confirmed | Customers; Home logo strip | Each needs a one-line outcome. |
| IIT Delhi, IIT Jammu, KHub | MOVE | About (partners and ecosystem) | |
| Automotive / transport and logistics industry | KEEP | Industries/Fleet operators | |
| Industry 4.0 / manufacturing | KEEP | Industries/Factories | |
| Warehousing and cold chain | KEEP | Industries/Cold chain & warehousing | |
| Legal name, HQ address | KEEP | About; footer; Contact | Confirm the spelling. |
| Canada branch | KEEP if confirmed | Contact; About | |
| Phone +91-9870183306, hi@aid-iot.com | KEEP | Contact; footer | |
| +1-437-551-5139 | KEEP if confirmed | Contact | |
| Sales@aid-iot.com | MOVE | Contact (form routing, not shown) | |
| Response promise "within one business day" | KEEP | Contact | |
| Opening hours, languages | MOVE | Support; Contact | One set of hours. |
| Enquiry form (single version) | KEEP | Contact; per-page CTA | Merge the two forms. |
| "Secure 256-bit Encryption" form note | MOVE | Contact (form microcopy) | |
| Login / customer portals | MOVE | Support (log-in links) | |
| LinkedIn, @AID_IOT | KEEP | Footer | |
| Privacy, terms (rewritten), shipping only if the store stays | MOVE | Footer / Support | |
| Careers | — | Careers | **No content exists.** Needs writing. |
| Resources (datasheets, docs) | — | Resources | **No content exists.** Datasheets come out of the MOVE spec blocks above. |

---

## Gaps to raise with the owner (one round, no mid-way questions to the CEO)
1. Registered legal name: "Innovation" or "Innovations".
2. Whether the Canada office and @AID_IOT are active.
3. Whether Precision, Jetone and BigBasket are customers, and what was delivered to each.
4. The client and permission for the AID-ERP case study.
5. A source for "~48%".
6. Whether a commercial fleet fuel-monitoring product exists.
7. The final name for the vehicle tracker (to replace "NAVIC").
8. What content exists for Connected Machines.
9. Founding year, team size, deployment numbers, and AIS-140/BIS/CE status.
10. Whether WhatsApp should be offered.
11. Whether fleet.aid-iot.com is live.

## Next steps
1. **Owner answers the gap list above.** Every KEEP claim in §5 depends on these facts, and the new site must not repeat unverified numbers.
2. **Draft the new sitemap and nav from §5** (Home → five Solutions families → Products → Industries → Platform → Customers → Resources → Support → About → Careers → Contact), using the `site-architecture` skill and the AID IoT brand skill. The mapping table is the input, so this is the natural next step.
3. **Write problem-first copy for the three home doors** (fleet, cold chain, factories), reusing the challenge copy kept above. That copy already exists in raw form and only needs tightening, so it is the cheapest proof of the new direction.
4. **Plan the separation**: point the defence pages to the AID Defence brand site and the store and education pages to their own subdomain, before launch. The AID IoT site must not carry them, and redirects avoid broken links and lost search ranking.
