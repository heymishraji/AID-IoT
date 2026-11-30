# 27 · Home-page conventions of IoT and tech brands (30 Nov 2026)

22 home pages captured at 1440 px (captures kept out of the repo). Owner asked to follow the industry convention instead of leading with data.

# Home-page conventions: IoT / industrial-tech brands (captured 2026-11-30)

Method: Playwright, Chromium, 1440x900 first viewport (plus 390x844 for 6), cookie banners dismissed where a button matched,
page text read from the DOM. Headlines are exact as rendered. "First 5 sections" come from H2/H3 order in the DOM, so
carousel slides and cookie dialogs are skipped. Where a site blocked the bot or 404'd, it is listed under "Not captured".
All shots are in `refs/conv-<slug>.png` (mobile: `-m.png`). Sample: 22 sites captured (19 IoT/industrial, 3 contrast).

## Not captured (bot-blocked or moved)
Siemens (human-check wall), Dyson (Cloudflare block), Honeywell and ABB (timeout, bot-blocked), Cisco IIoT (path 404), Bosch IoT
(old URL redirects to "Manufacturing Co-Intelligence", used instead), Jio IoT product page (404; Jio Business home used).
Substitutes added: AWS IoT, Ubiquiti UniFi, Schneider India, Apple at Work, Logitech for Business.

## Per-site table (IoT, telematics, platforms)

Key: PHOTO = product on neutral/installed context; LIFE = people/place/lifestyle photo or video; ILLUS = abstract/3D/illustration; UI = dashboard screenshot; NUM = numbers in first viewport.

| Site (slug) | Hero headline (exact) | First screen shows | CTAs | Nav | First sections in order |
|---|---|---|---|---|---|
| Samsung Business India (samsung-in) | "Galaxy Z Fold8 Ultra \| Fold8" (slide 1 of 4; page H1 "Samsung Business") | LIFE+PHOTO: hands holding phones; carousel | Buy now, Learn more | Shop, Mobile, Displays, System air conditioners, Computing, Integrated Offering / Insights, Support, Partners, For Consumer | Hero carousel; "Tailored for your industry"; "What are you looking for?" (category tiles); Galaxy promo; Air-conditioning solutions |
| SmartThings (smartthings) | "Your home saves energy" | LIFE with phone/tablet UI inside the photo | Learn more, App Download | Shop, Mobile, TV & AV, Appliances... (Samsung global); sub-nav: App, Shop now, Explore | Hero; partner logos; "Your home saves energy"; "How to register your devices"; "Shop SmartThings" |
| Bosch Manufacturing Co-Intelligence (bosch-ci) | "Manufacturing Co-Intelligence" (kicker: "The Next Leap in Operational Performance") | ILLUS: glowing particle brain on black | Contact us | Solutions, Performance Domains, Resources, Company, Contact | Hero; "Real improvement ... scales from shopfloor to value chain"; Latest news; Customer quotes; "Agentic AI with Bosch Production Know-How" |
| Advantech (advantech) | "Built for the edge. Proven in production." | ILLUS: dotted globe + bar glow; no product | Watch Video, Get Resources | Products, Solutions, Services, Partners, Support, About Us, Contact / eStore, WISE-Marketplace | Hero; News and Insights; "Where Edge AI Runs"; "What Our Customers Achieved"; "Watch Solutions in Action" |
| Teltonika Telematics (teltonika) | "FLEET TELEMATICS" | PHOTO: three GPS trackers on a plinth; 3-slide carousel | Discover more, Contact us | Products, Solutions, Support, Resources, About us / Contact us | Hero; "Helping your business" (industry tiles); "Product catalog"; Telematics journal; "Why choose us" |
| Milesight (milesight) | Rotating slide titles ("New 4G Solar-Powered ANPR Cameras", "WT103 Smart Radiator Thermostat"...) | PHOTO in context: solar camera at a car park; 6-tab slide rail | Contact, Online Demo | IoT Products, AI Cameras, Solutions, Success Stories, Support, Partners, Company | Hero rail; "Make Sensing Matter: From Sensors to Cameras, and More" (product-family tiles); "Find Your Use Cases"; customer stories; contact form |
| Particle (particle) | "Application infrastructure for intelligent devices" | Text on dark gradient + customer logos (Halliburton, P&G, Goodyear, Jacuzzi, Trek) | Try the live demo; Contact sales | Platform, Supported devices, Solutions, Developers, Pricing / Try demo, Contact sales | Hero + logos; "Order your Tachyon now!" (product promo); "Ship software to hardware"; connectivity; "Machine data..." |
| Samsara (samsara) | "OPERATOR GRADE. PROVEN IN THE FIELD." | LIFE: aerial video of a container yard; logos strip (DHL, Home Depot, Ecolab) | Email field + "Check our prices" | Products, Solutions, Resources, About, Pricing / Check our prices | Hero; logo strip; "Cut fuel costs from every angle" (product feature + map UI); "Built different. Proven where it counts."; "Work together. Run better." |
| Tuya (tuya) | "Create AI-Driven Smart Products innovatively" | ILLUS: 3D cube stack with icons; stray stats on cubes (99.99%, 2.8s) | Watch Now, Contact Us, Developer Platform | Platform, Solutions, Developers, Services & Support, Company | Hero; "Chosen and trusted by around 5,800 global customers"; "Smart product, from idea to reality, made simple"; "Interact with global ecosystems"; "Develop AI-driven products" |
| Hitachi (hitachi) | "Digitalizing infrastructure" | LIFE: server-hall photo (video) | Learn more | Products & Solutions, About Us, Newsroom, Investor Relations, Sustainability, Careers | Hero; "Hitachi Highlights" (news cards) x all below: earnings, forum, tech stories |
| Tata Communications MOVE (tata-comm) | "Unify devices, connectivity and intelligence for integrated IoT solutions" | LIFE+ILLUS: woman at a touch wall, circuit overlay, dark | Discover Our IoT Fabric, Schedule A Conversation | Products, Resources, Experience Now / Careers, Investors, Contact Us | Hero; "Count on us for proven results" (numbers); product tiles; insights |
| Airtel IoT (airtel-iot) | "Simplify and scale your connected device ecosystem" (sub: "80 million connected devices are already on Airtel IoT.") | ILLUS over LIFE: hexagon icon network on a blurred photo; one count in subline | Talk To An Expert | Solutions, Products, Insights, Partners / Individual, Business, Investor | Hero; case study banner; "Exclusive features"; "Impact delivered" (numbers); customer stories; "IoT products designed to transform your business" |
| Jio Business (jio-iot; IoT page 404) | "Transform how you work or do business" | LIFE: school group photo carousel | Check Smart School program; Request a callback | Discover, Plans, Services, Segments, Resources, Contact Us | Hero carousel; Internet Leased Line; Business Broadband Max; "Empowering enterprises..."; "Tailored to transform" |
| iTriangle (itriangle) | "THE LARGEST GLOBAL TRANSPORTATION TELEMATICS COMPANY FROM INDIA" | Black screen with one claim (video not loaded) | none in view | Home, About Us, Products & Solutions, Support Hub, Contact Us | Hero claim; cloud mobility platform; key focus areas; major clients; end-to-end solution; devices for every vertical |
| Fleetx (fleetx) | "The Intelligence Layer For The Physical Operations" | Text on black + broken logo strip | Request a demo; Watch product demo | Products, Industries, Resources, Company / Log in, Schedule a demo | Hero; "Five products. One AI Engine"; count-up stats (K+, B+, M+, %); testimonials; trusted-by |
| LocoNav (loconav) | "The Future of Fleet Operations Management is Here" | LIFE: aerial depot photo + NUM strip (25+ industries, 50+ countries, 1Bn+ data points daily) | Request a Demo | Products, Solutions, Resources, Company | Hero; "Advanced Video Telematics"; "Monitor All Your Assets"; "Protect Your Vehicles and Cargo"; "Enhance Your Fuel Economy" |
| Intangles (intangles) | "The future of predictive maintenance" | PHOTO: cut-out truck, light background | Start a conversation | Solutions, Industries, Resources, Technology, About Us / Login | Hero; "Protect your fleet's health with ... all-in-one predictive analytics platform" with 75% / 10% / 30% stats; Technology |
| Schneider Electric India (schneider) | "Advancing Energy Tech" | Gradient/placeholder hero; category tab chips ("Low Voltage Products", "Industrial Automation...") with product cards under it | Learn more, Explore Solutions | Products, Software, Services, Solutions, Homeowner, Support, Company | Hero; "Explore our low-voltage product categories" (product cards); links; sustainability award; Software, Services; industries |
| AWS IoT (aws-iot) | "AWS Internet of Things" (sub: "Unlock your IoT data and accelerate business growth") | Text + explainer video (not a UI) | Create account | Discover AWS, Products, Solutions, Pricing, Resources; sub-nav: Overview, IoT Services, IoT Solutions, IoT Partners, Customers | Hero; "Why AWS IoT?"; "Benefits"; "AWS IoT Services"; "Possibilities with AWS IoT" |
| Ubiquiti UniFi (ubiquiti) | "Building the Future of IT. License Free" | UI: full dashboard screenshots on devices + rack hardware | Store (nav) | Cloud Gateways, Switching, WiFi, Physical Security, Door Access, Integrations | Hero with product-category tabs; Brand principles; Trusted by; "Networking, Physical Security, and More - Unified" |

## Contrast: non-IoT B2B hardware

| Site | Headline | First screen | CTAs | Nav | Sections |
|---|---|---|---|---|---|
| Apple at Work (apple-business) | "Apple at Work" | LIFE: four photos of working people holding the devices | none in view | Store, Mac, iPad, iPhone, Watch, Vision, AirPods... | Hero; "Business is better with Mac. Facts."; "New and noteworthy"; "Hardware and software that work as one"; "Real companies. Real transformation." |
| Logitech for Business (logitech-biz) | "NEW LOGIC OF WORK" (visible line: "Smarter spaces. Sharper meetings. Stronger teams.") | LIFE: video of a meeting room with product in use | Contact sales; Design your space | Shop, Software & Services, Resources, Partners / Products, Solutions, Resources | Hero; "71% of the Global 500 use Logitech" (one stat); "Simple, smart, sustainable solutions"; "Designed for ..."; solutions |
| Samsung Business | see above | LIFE+PHOTO | | | Included as third contrast (non-IoT hardware) |

Mobile (390x844) captures: samsara, particle, teltonika, airtel-iot, loconav, apple-business. All collapse nav to burger + logo; headline,
single primary CTA and image stack vertically; Airtel moves the image above the headline; LocoNav stacks stats under the CTA.

## Synthesis

### 1. Dominant first-screen pattern (22 sites)
Headline plus one big image or video plus one or two CTAs. Image type, counted by what actually fills the screen:
- Real photography of product, installation, people or place: 12 (Samsung, SmartThings, Teltonika, Milesight, Samsara, Hitachi, Jio, LocoNav, Intangles, Tata, Apple, Logitech).
  Of these, product shown as the subject: 4 (Teltonika, Milesight, Intangles, Samsung); people/place as the subject: 8.
- Abstract tech illustration, 3D, glowing globe/brain/network: 5 (Bosch, Advantech, Tuya, Airtel, AWS) - the "generic IoT" look.
- Text only (headline and logos, no visual): 3 (Particle, Fleetx, iTriangle).
- Gradient/placeholder with category chips: 1 (Schneider).
- Dashboard/UI as the hero: 1 (Ubiquiti; SmartThings embeds a phone UI inside a lifestyle photo).
- Live data or live telemetry on the first screen: 0.
- Numbers in the first viewport: 2 (LocoNav 3-stat strip under the CTA; Airtel one "80 million" subline). Numbers as the headline: 0.
  Stats live in section 2-4 on Tuya, Fleetx, Intangles, Tata, Airtel, Logitech.
- Customer logo strip within or just under the hero: 5 (Particle, Samsara, Fleetx, Tuya, Samsung partners row).
Verdict on the owner's view: CONFIRMED for numbers, live data and technical readouts (none lead; 2 of 22 carry a number at all, none as the main message).
PARTLY CORRECTED on "one simple clean visual": most leaders use a full-bleed photo or video, not a diagram, and the abstract-illustration route
(5 of 22, mostly big platform/telecom brands) is common but is exactly the generic look the owner already rejected. Dashboards appear only where
the product IS software (Ubiquiti), and usually from section 2 down (Samsara's map UI, Fleetx's products). Also: a vague headline is common
("Operator grade. Proven in the field.", "Advancing Energy Tech", "Built for the edge") and the page then makes the visitor scroll to learn the offer;
the sites that state the offer in the first screen (Teltonika "Fleet Telematics", Intangles "predictive maintenance", Milesight product rail,
Airtel "IoT Connectivity" tag) are clearer.

### 2. What the second section usually is
Of the 19 IoT/industrial sites, second section after the hero is: offer categories/product families 7 (Samsung "What are you looking for?", Milesight
"From Sensors to Cameras", Teltonika product/industry tiles, Schneider product categories, Samsara product feature, LocoNav product capabilities, Fleetx
"Five products"); proof (customer logos, results, case study, numbers) 6 (Tata, Airtel, Tuya, Advantech, Bosch quotes, Intangles stats);
industry/solution grid 3 (Samsung "Tailored for your industry", Teltonika "Helping your business", Jio Segments); news/other 3 (Hitachi, AWS "Why", iTriangle platform).
Offers or solutions come before proof on the sites that sell hardware; proof comes first on platform/telecom sites.
Typical full order: hero, trust strip, offer categories, solutions by industry, proof/stats, customer stories, resources/news, final contact CTA.

### 3. Nav conventions
- 4-7 top-level items. Most common words (approximate, from the nav text read per site): Products, Solutions, Resources, Company/About in a clear majority; Support, Partners, Pricing, Industries in a minority.
- One filled primary button at right, always a conversation not a purchase: Contact / Request a demo / Talk to an expert / Schedule a conversation / Start a conversation (a clear majority). Login or Sign in sits beside it (6).
- Hardware sellers add Support and a store/buy link (Samsung, Teltonika, Advantech eStore, Ubiquiti Store); software sellers add Pricing or Developers.
- Mega-menus under Products and Solutions; sticky; hamburger below ~900 px with logo + one icon or two.
- Logo left, nav centre or left, utility right. Region/language switch where multinational (Samsung, Teltonika, Tuya, Advantech).

### 4. Five patterns AID should follow
1. Name the category in the headline, plain: "Fleet Telematics" (Teltonika), "The future of predictive maintenance" (Intangles), "IoT Connectivity" tag (Airtel). Say what AID makes before saying why it is good.
2. Lead with real product or in-situ photography, one hero visual only: Teltonika (trackers on a plinth), Milesight (camera at a car park), Intangles (truck cut-out); these read in under a second and stay clean on mobile.
3. Put offer categories directly under the hero as visual tiles (product family, industry), 3-6 of them: Milesight, Teltonika, Samsung "What are you looking for?", Schneider chips. For AID: Machine gateways, Vehicle trackers, Embedded engineering, Cortex platform.
4. One primary CTA wording a conversation ("Talk to an expert", "Request a demo") duplicated in nav and hero, plus one quiet secondary: Airtel, LocoNav, Intangles, Tata, Fleetx.
5. Keep proof as a thin strip after the offer, not the opener: customer logos or 3 stats at most (Samsara, Particle, LocoNav strip, Logitech one stat). Show UI/dashboards in section 2+ as a supporting "see it work" shot (Samsara map, Ubiquiti, SmartThings), cropped to one clear screen.
Extra, from contrast sites: Apple and Logitech show people using the product at work, with a short plain sentence of what it is; photography of the customer's context lands better than device cutaways.

### 5. Three patterns to avoid
1. Abstract glowing-network / globe / brain / cube imagery as the whole hero (Bosch, Advantech, Tuya, Airtel, AWS): it says "IoT" but not what the company has, and every vendor looks the same.
2. Slogan headlines that hide the offer ("Operator grade. Proven in the field.", "Advancing Energy Tech", "Digitalizing infrastructure", "The Intelligence Layer For The Physical Operations"): the visitor has to scroll to learn the product. Also avoid superlatives as headline (iTriangle "largest ... from India").
3. Number strips, live-looking data or dense dashboard screenshots in the first viewport (LocoNav's stats, Ubiquiti's full UI, Tuya cube stats): they raise load and clutter and compete with the one-line answer to "what do you sell". Also avoid a carousel as the hero (Samsung, Teltonika, Jio, Milesight): slide 1 is all most visitors see and it hides the offer behind autoplay.

### Caveats
Single snapshot at 1440 and 390, India-locale IP via proxy for some sites; hero carousels may show other slides at other times; iTriangle's video had not loaded; Fleetx logos failed to load. Evidence is screenshots plus DOM text, not analytics, so "what visitors want" is inferred from what leading brands choose, not measured.
