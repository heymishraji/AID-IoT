# AID IoT · Information architecture (v1.1, 29 November 2026)

The structure of the AID IoT website: what pages exist, how people reach them, and what each page says first.
Built from the leadership answers (questionnaire reviewed 10 November 2026; most answers still open, used as the base),
the current site's content (inventoried in the AID workspace, research 24), the competitor audit and
Mobbin study (AID workspace research 16 and 17), and the brand skill (`skills/aid-iot-brand/SKILL.md` §4–§5).
Rule of thumb: **problem first, product second, specification third.** Every page answers, in this order:
what goes wrong, how AID IoT catches it, what it is made of, what to do next.

## 1. What changes from today's site

| Today | New site | Why |
|---|---|---|
| 21 flat product tabs on the home page | 5 families, written as the problem each solves | An operations head looks for "my fleet", not "VFMS-O" |
| Products, store, courses, vending, PCB work and the parent company's other brand share one menu | Only AID IoT's five families; everything else leaves the site | One story, one audience |
| Generic slogan and four "services" | One working day at one operation, shown with sample data | Prove by demonstration |
| 8–10 sections of specification on product pages | Plain summary first, specs one level down, datasheet download | Plain first, engineering one level down |
| No About, Customers, Resources, Support, Careers | All five exist (with honest placeholders until content exists) | The missing trust layer |
| Three inboxes, two forms, dead links | One enquiry flow ("Tell us the problem"), one inbox shown, no dead links | Correct and consistent |

**Leaves the AID IoT site:** the parent company's other brand and all its products and logos; store (132 SKUs);
courses and training; vending; PCB milling and design services; contract manufacturing; visitor management;
marine fuel. Each gets a redirect to its own home or a polite 410 page, decided at launch.

## 2. Sitemap

Leadership's lead products for the next year (answer 3.4): IIoT Bridge, embedded engineering services, and completed
projects such as the ultrasonic-cleaner controller; Cortex is the client platform (3, "keep the name"). AidFresh,
vending and visitor management are scrapped; AID ERP is an internal tool; fuel management and the army OBD work belong
to the parent company's other brand. Industries that matter most (5.8): logistics, manufacturing, utilities, smart cities.

```
/                                    Home: one working day at one operation
/solutions                           Four families (hub)
  /solutions/industrial-connectivity   Read the machines you already run (lead family)
  /solutions/fleet-assets              Know where every vehicle is, and how its engine is doing
  /solutions/embedded-engineering      Make your own product connected: circuit, firmware, assembly in India
/cortex                              The platform: see, manage and analyse every device (also the log-in)
/products                            All products, filterable by family
  /products/iiot-bridge                Industrial protocol gateway (flagship; may be renamed to something conversational)
  /products/ethernet-bridge            Headless gateway
  /products/iot-edge-lite              Edge board for integrators and equipment makers
  /products/vehicle-tracker            Name to be decided; NavIC appears only as a technology it uses
  /products/obd                        On-board diagnostics
  /products/gnss-tracker               Battery-powered tracker with modem and GNSS (in development; "coming")
  /products/ultrasonic-controller      Embedded controller for ultrasonic cleaners (technical name to be decided)
/industries
  /industries/logistics  ·  /industries/manufacturing  ·  /industries/utilities  ·  /industries/smart-cities
/customers                           Named clients once cleared (leadership: "we should be able to name our clients")
/resources                           Datasheets, guides
/support                             Log in to Cortex, raise a ticket, device status, returns
/about                               Who we are, Make in India (we design our circuits and assemble everything ourselves)
/careers                             Linked to LinkedIn (hiring is a 24-month goal)
/contact                             "Tell us the problem" flow · /contact/thanks
/legal/privacy · /legal/terms
```
Product URLs stay flat; family membership shows in breadcrumbs (`Solutions / Industrial Connectivity / IIoT Bridge`).

## 3. Navigation

```
Utility bar:  Support · Log in to Cortex · +91 98701 83306
Main:   [AID IoT]  Solutions ▾  Industries ▾  Cortex  Customers  Resources  Company ▾   [Tell us the problem]
```
- **Solutions ▾** three families, each with its job in one line and the products inside it.
- **Industries ▾** logistics, manufacturing, utilities, smart cities.
- **Cortex** the platform page; its log-in sits in the utility bar.
- **Company ▾** About, Careers, our GeM profile (leadership 5.5: showcase it), Contact.
- Footer: families, industries, support, company, the Dwarka address, the legal line
  "© Inordinate Industrial Innovations Private Limited" (leadership 2.3), and one line about the sister brand
  (leadership 2.2: a small connection is welcome; the website carries it, the brand library does not).
- Mobile: one full-screen sheet, families first, the call to action pinned at the bottom, phone number visible.

## 4. Hierarchy inside each page type

Order is fixed for the first three blocks; later blocks may drop.

| Page | 1 (first screen) | 2 | 3 | Then |
|---|---|---|---|---|
| Home | Promise + the system working (sample data) + "Tell us the problem" | One working day: six moments across fleet, cold chain and plant | What we make: five families | Built for Indian conditions · How we work · Close |
| Family | The problem in the reader's words + what changes | How it works (sense, connect, decide) with the real product drawn | Products in the family | Proof · Industries · FAQ · Close |
| Product | Name + one-line job + the device drawn + install sentence + 4–6 key figures | What it does for you | Take it apart (exploded line drawing) | Specs table + datasheet · Compliance · FAQ · Close |
| Industry | The industry's problems (3) | Recommended families and products | A story (when cleared) | Compliance · Close |
| Platform | One dashboard for every device | Alerts, reports, remote updates | Data ownership | Integrations · For engineers |
| Contact | "Tell us the problem": one question first | Context (optional) | Contact details | Reply promise: within one working day |

## 5. Home: what goes where

| Block | Source | Kept as |
|---|---|---|
| First screen | New | "Catch the problem at 10:42, not at closing time." A furnace reading via IIoT Bridge, the alert on a phone, a truck with a healthy OBD check (all sample data) |
| 06:00 Shift opens | Cortex | Every machine and vehicle as the night left it, gaps filled from the edge log |
| 08:30 Trucks leave | OBD device, vehicle tracker | Engine check, then the route, logging through weak signal |
| 10:42 The climax | IIoT Bridge (furnace automation use case; Modbus; micro-SD edge logging; 4G/Wi-Fi/Ethernet) | The bridge drawn exploded; sense, connect, decide, done |
| 14:10 Exceptions | Cortex, tracker, OBD, IIoT Bridge | Three exceptions in plain words with actions |
| 16:20 Embedded engineering | Leadership 3, 3.4 (ultrasonic-cleaner controller) | Design, firmware and assembly in India |
| 18:00 Day close | Cortex | The day's report |
| What we make | Families | Four rows (three families plus Cortex), CAD line drawings |
| Built for India | IIoT Bridge failover and logging; Make in India (leadership 1.5) | Three points |
| How we work | Strategy + leadership 5.7 (deals lost through poor follow-up) | Understand, pilot, scale, keep you posted |
| Close | Current site: "responds within one business day"; phone; hi@aid-iot.com | "Tell us about your day." |

## 6. Facts to confirm before launch
1. Vehicle tracker name; IIoT Bridge rename; ultrasonic-controller technical name.
2. Which clients can be named, and for what (leadership 4.2 says yes in principle).
3. GeM profile link (to be fixed first, leadership 5.5).
4. Certifications: none today; CE under consideration (4.1). Nothing is claimed until held.
5. Pilot terms and the project-status promise.
6. AID-Auto (breath-test interlock) and the Ethernet Bridge / IoT Edge Lite boards: on the current site but not on
   leadership's product list. Kept off the home page until confirmed.
7. PCB milling machine and the electronics store: leadership values them, but AID IoT "never does" EdTech or trading
   (1.4); they stay off the AID IoT site, under the parent company, until decided.
