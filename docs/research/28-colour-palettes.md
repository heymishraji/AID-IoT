# 28 · Colour palettes: IoT peers, multicolour-logo brands, premium references (30 Nov 2026)

41 sites measured (computed styles + dominant colours). Owner found the cream + copper palette dull; this is the evidence for the palette options board.

# Colour research for AID IoT: evidence for a more premium light palette

Captured 2026-11-30, Chromium 1440x900, light mode only. Colours are computed styles (`getComputedStyle`) plus k-means (k=10, merged within RGB distance 40, areas under 1% dropped) on the first-viewport screenshot. Screenshots: `refs/col-<slug>.png` (41 files). Extraction scripts: `grab.js`, `dom.py`, `gen.py`; raw data `data-<slug>.json`.

Caveats. (1) "Dominant" includes photography, so it tells you what the first screen looks like, not the UI palette; use the Background/Action columns for UI. (2) Eight sites did not render (bot walls): honeywell, abb, siemens, mastercard, ebay, dyson, framework, and bang-olufsen (cookie wall). Those rows say so; anything labelled "knowledge" is from memory, not measured. (3) Several sites open with a dark hero (Cisco, Samsara, Rivian, Tata, Particle, Fleetx); the table records the hero and the page below. (4) Hex values for brand colours that the extractor could only see in screenshots are marked "~".


## Group A. IoT / industrial

| Site | Background | Surface | Text | Primary / action | Accents / section colours | Dominant (1st viewport, % area) | Note |
|---|---|---|---|---|---|---|---|
| samsung-business | #ffffff | #f7f7f7 | #000000 | #000000 pill; #2189ff cookie | none; product photography | #f4f4f4(48) #201b1e(8) #d2c4cd(7) #a88f95(6) #58484f(5) | White canvas, black pills, product is the colour. |
| siemens | not captured (bot block): CAPTCHA page only (white, orange #ff9902 button) |  | #000000 | #ff9902 / black text | Siemens petrol/orange pair known, unverified | #ffffff(97) | Only the bot-check page loaded; do not cite as evidence. |
| bosch | #ffffff | #2e3033 (dark band) | #000000 | black text links | teal/blue-violet gradient artwork only | #fefefe(56) #041a28(30) #316186(3) #a0867c(3) #6f473e(2) | White, black type, colour only in campaign art (hero dark #041a28). |
| honeywell | not captured (bot block) |  |  |  |  | #fefefe(100) | Timed out twice; not captured. |
| schneider | #f0f1f2 / #ffffff | #fcfcfc | #000000 / #333333 | green pill (seen in screenshot; ~#3dcd58) | single green; dark #090b0c hero | #eeeff0(19) #67726b(14) #8a8c8c(13) #a7a9a9(11) #434947(11) | One brand green on grey-white; the single-hue discipline AID could mirror with its green. |
| abb | not captured (bot block) |  |  |  |  | #fefefe(100) | Edge block; not captured. |
| cisco | #000000 hero / #f2f5f7 | #071829 navy | #ffffff on dark | white pill on black | navy #071829; blue glow art | #000000(49) #fefdfe(20) #161719(7) #dddde2(5) #b5b9c5(5) | Hero is black with light-ribbon art; page below is cool grey-white. |
| advantech | #ffffff | #e1eefa / #f2f2f2 | #000000 | #004280 (hover #336899) | dark navy #01284d band; black footer | #1c3f64(31) #175991(15) #49677c(11) #fefefe(9) #b47854(8) | Corporate blue, white page, photo-led hero; the industrial-default look. |
| teltonika | #ffffff | #f7f9fb | #000000 / #181818 | #0061fc blue (white text) | navy #001a77, #20293a bands | #b5bcce(46) #fefefe(21) #21232c(9) #4a4853(3) #888fa8(3) | Product-photo hero, blue CTA, navy bands; very standard. |
| milesight | #ffffff | #f0f1f4 / #f5f5f5 | #333333 | #0d58c9 blue | #30c58e green chip; black band | #fefefe(29) #1a58aa(14) #153e76(11) #5498ea(9) #dce1e7(8) | White/blue catalogue look with one green accent; cluttered, product renders do the colour. |
| particle | #000b11 dark hero (page #ffffff below) | #080808 | #ffffff / #00334f | cyan #0dc6e0 accents | teal gradient #086e82-#0dc6e0 | #000b11(19) #123f4f(11) #086e82(8) #0dc6e0(7) #d4d9dd(4) | IoT platform goes dark + cyan; the cliche AID should avoid. |
| samsara | #ffffff nav; #1c1917 hero | #f5f4f1 / #eae8e3 | #1c1917 warm black | #feae0f amber, dark text (#1c1917 on it ~9:1) | #403d37, #221f1b warm blacks | #fefefe(19) #2e2824(16) #e9e7e2(15) #615851(6) #c2b8af(5) | Industrial IoT leader: warm near-black + one amber. Premium comes from the black, not from cream. |
| tuya | #ffffff | #f6f8fa | #131415 | #1890ff link; hero violet #883afe | full violet hero band #883afe | #883afe(37) #010101(14) #a470fb(13) #fdfefe(11) #51494a(2) | Whole-hero saturated violet with lime accent word; loud, not premium. |
| tata-comm | #040a0e | #101010 | #ffffff | sky blue #00aaff text/link | teal-blue glow art #13b0e4 | #060b0d(28) #514436(13) #451b15(8) #62645b(7) #0a364b(3) | Dark with neon-blue headline; not light. |
| airtel-business | #ffffff (hero panel #dadfe7) | #f3f4f7 | #29313d / #374150 | #101418 (near-black pill) | none; navy-slate #192539 art | #fefffe(39) #192539(14) #47617a(7) #a2b4c5(4) #936e84(4) | Telco goes near-black buttons on cool grey; red logo absent from UI. |
| fleetx | #010509 (near-black) | #f1f0ee | #ffffff | white pill / #010509; gradient blue-violet #593af9 headline word | #8a2be2 / #1976d2 / #2e7d32 on cards | #010509(48) #eeeeed(7) #593af9(6) #6f7074(2) | Dark SaaS look; blue-violet gradient accent; competitor, not light. |
| loconav | #ffffff | #f4f8fa | #061238 navy / #131a30 | #3bb3c3 teal (white text, ~2.3:1 fails AA) | navy band #061238; teal #006e7f | #131a30(26) #3d4b55(16) #606666(10) #fefefe(9) #797f81(5) | Closest India fleet-IoT peer: navy + teal on photo hero. Teal CTA with white text fails AA. |

## Group B. Multicolour-logo brands

| Site | Background | Surface | Text | Primary / action | Accents / section colours | Dominant (1st viewport, % area) | Note |
|---|---|---|---|---|---|---|---|
| google | #ffffff | #f3f5fa / #f8f9fa | #202124 / #5f6368 | #e8f0fe bg + #1967d2 text (tonal) | black feature band; imagery carries colour | #000000(41) #270b05(12) #fbfbf8(9) #742107(4) #af3d0e(4) | Logo colours live in the wordmark and imagery only; UI is white + one blue. |
| google-cloud | #ffffff | #eff2f7 / #dcf1ff | #212226 / #5f6368 | #1a73e8-type blue pill; tonal #c2d7fa | dark cards #121317 with gradient art | #fefefe(55) #040407(19) #393249(7) #2d62a8(5) #808e9c(2) | Four-colour mark is tiny; everything else white, grey, one blue. |
| microsoft | #ffffff | #f2f2f2; tints #dceef8 #e7e2f6 | #0e1726 / #17253d (navy-black) | #0078d4 | pastel bands blue #dceef8, lilac #e7e2f6 | #f7f8f0(54) #e1d3e1(3) #a9d8f8(2) #1566ac(2) #bba7c7(2) | Four-square logo never recoloured; ink is navy-black; pastel tints per product. |
| azure | #f7f7f7 / #ffffff | #f4fafd | #262626 / #0e1726 | #0078d4 | navy #002948 band; rainbow gradient hero art | #100f3e(29) #f0f6fa(18) #070e91(16) #3d3267(10) #ecc933(7) | Spectrum only in the hero artwork; buttons stay one blue. |
| slack | #ffffff | #ffffff cards, soft shadow | #000000 / #1d1d1d | #730394 aubergine-violet (white text) | aubergine band #481a54; 4 logo colours in illustrations | #fefefe(81) #310b3f(5) #732883(3) #dcd7e1(2) #c1bbc1(2) | Four-colour hash retired from UI; brand aubergine does the work. |
| figma | #ffffff | #ffffff | #000000 | #000000 pill | lime #f0f455, sage #90b4ac inside showcased work | #fefefe(46) #90b4ac(14) #d7d7d4(9) #f0f455(8) #181a18(7) | Five-colour mark kept out of UI; colour appears only in user content. |
| mastercard | not captured (bot block) (Access Denied) |  |  |  |  | #ffffff(98) | Edge block; knowledge only: UI off-white, orange used sparingly, circles stay in logo. |
| ebay | not captured (bot block) (error page) |  |  |  |  | #ffffff(50) #e9765b(5) #6a272e(1) | Error page; knowledge only: white UI, one blue for actions, four logo hues unused in UI. |
| android | #ffffff | #f1f3f4 | #202124 / #5f6368 | #202124 black pill | none; product photography | #fefefe(63) #19191e(10) #48474e(5) #8f898b(4) #c1bcbd(3) | Green robot only in logo; buttons neutral black. |
| instagram | #ffffff | #ffffff | #000000 | gradient-outline pill, black text | gradient (yellow-pink-violet) only on logo + CTA outline | #fffefe(89) #97847b(3) #0c0c0c(3) #615851(2) #bfb2b2(1) | Spectrum is a signature gradient, used on 2 elements. |
| mozilla | #210340 deep violet (hero) | #ffffff lower sections | #ffffff | yellow pill (screenshot); #7543e3 nav button | violet #6134af, orange #f07b1f in illustration | #3d1273(22) #edd8ee(18) #6134af(13) #210340(9) #845ccf(7) | Brand violet band + yellow CTA; Firefox orange only in the fox art. |
| windows | #ffffff | #f2f2f2; peach band #ffeede | #000000 | #001968 navy (white text) | pale blue bloom art, peach band | #fefefe(44) #d2d3d7(18) #a8b8d1(9) #dae7fe(6) #6a789b(4) | Four-pane logo blue; page white; one navy button. |
| nbcuniversal | #000000 | #030712 | #ffffff | none | violet glow #5b0767 behind division logos | #000000(59) #5b0767(9) #74217b(6) #2f0231(5) #b4a3b7(1) | Six-colour feather appears only inside division logos; page is black. |

## Group C. Premium references

| Site | Background | Surface | Text | Primary / action | Accents / section colours | Dominant (1st viewport, % area) | Note |
|---|---|---|---|---|---|---|---|
| stripe | #ffffff | #f8fafd / #e5edf5 | #0d1738 navy-ink | #533afd violet-blue | navy band #0d1738; orange/peach gradient art #fc7030 | #fefefe(42) #bdbeea(6) #eddbd9(4) #766dfc(4) #f7c2ac(3) | Cool near-white, navy ink, one saturated action hue, warm gradient as garnish. |
| linear | #08090a (dark; Linear also ships light) | #0f1011 | #f7f8f8 / #8a8f98 | #e5e5e6 light pill | none; near-monochrome | #08090a(47) #424445(3) #e6e6e6(1) #898a8b(1) | Dark-first; included for restraint and type, not for light mode. |
| apple | #ffffff | #f5f5f7 / #e8e8ed | #1d1d1f | #0071e3 (links and pills) | black bands; colour = product | #f4f4f6(64) #412b2f(5) #b0b8b9(4) #958078(3) #d2d4d1(2) | Neutral cool-ish grey #f5f5f7, ink #1d1d1f, exactly one blue. |
| nothing | #f4f4f4 / #ffffff (store picker overlay) | #d8d9d9 | #040404 / #595a5a | #ffc700 yellow button (picker); black pills | black #040404 bands; red dot signature (known) | #2e2e2e(24) #d5d5d5(19) #5e5631(8) #575859(6) #8d8d8d(1) | Monochrome grey + black, one signal yellow in this capture. |
| teenage-engineering | #000000 |  | #f1f2f2 |  | orange signature (known; not in this viewport) | #000000(66) #5b5662(6) #847f8e(6) #3e353b(5) #242124(5) | Black + off-white mono type; dark only. |
| framework | not captured (bot block) (blank) |  |  |  |  | #ffffff(100) | Blank render; knowledge: white, black, one purple-ish accent. |
| rivian | #ffffff nav; photo hero | #f2f2f2 / #ececec | #151515 | #ffaa00 amber, black text | black #000 / #212121 bands | #2c2621(22) #f1f1f1(14) #c3c5c7(13) #0f0c0a(11) #68573f(7) | Amber CTA with black text on photography; one hue. |
| vercel | #fafafa | #ffffff | #171717 / #4d4d4d | #171717 black | none (colour in product shots) | #f9f9f9(86) #c1c2c2(2) #a5a5a6(1) | Pure neutral: near-white, near-black, one grey step. |
| bang-olufsen | not captured (bot block) (cookie wall) | #fafafa | #191817 warm black | black | #060daa blue band spotted in sections | #fefefe(19) #050504(18) #4d4d4c(10) #262320(8) #a2a4a2(3) | Cookie modal covered the page; sections show ivory/black with a lone cobalt band. |
| dyson | not captured (bot block) (Cloudflare block) | #ebebeb | #404040 | #0051c3 link |  | #ffffff(63) #a5a3a3(5) #ac2f31(1) | Blocked; knowledge: white + one product-colour (fuchsia/copper/nickel) |
| ather | #f7f7f7 / #ffffff | #f5f4f5 | #191919 | #191919 and white pills | black bands; no UI hue | #0c0f05(23) #302c0f(22) #554b1b(16) #fbfcfb(7) #9a9471(6) | Full-bleed photo, zero UI colour. Indian EV peer; premium via restraint. |

## Synthesis

### 1. What premium light-mode sites have in common
Measured in the tables above (Apple, Stripe, Vercel, Android, Google, Figma, Microsoft, Samsung, Samsara):
- **Background is white or a cool/neutral near-white.** Apple #ffffff with #f5f5f7 bands (hue 240, 11% sat), Stripe #ffffff with #f8fafd, Vercel #fafafa (0% sat), Android/Google #ffffff with #f1f3f4 / #f8f9fa. Nobody in the premium set uses a yellow-tinted cream; the warmest is Samsara's #f5f4f1 (hue 45, 17% sat) and it is a band under a warm near-black, not the page.
- **Ink is near-black, not brown or mid-grey.** #1d1d1f (Apple), #171717 (Vercel), #202124 (Google/Android), #1c1917 (Samsara), #0d1738 navy-ink (Stripe), #0e1726 (Microsoft). Body text is one step lighter (#4d4d4d, #5f6368), still above 6:1.
- **One action hue, or none.** Apple #0071e3, Stripe #533afd, Microsoft #0078d4, Slack #730394; or black pills (Android, Figma, Vercel, Samsung, Airtel). Never two competing action colours.
- **Accent hues: one to two on the page.** The rest of the colour sits in photography, product renders or a gradient garnish. Saturation is high but area is small (under 5% of the screen).
- **Where colour lives:** (a) the primary button, (b) a single deep brand band (Stripe navy #0d1738, Slack aubergine #481a54, Loconav navy #061238), (c) imagery. Not in card fills, borders, headings or icon sets.
- **Contrast is large**: ink to background is 16:1 to 19:1 everywhere, so the page looks crisp; hierarchy comes from weight and size, not from tinted greys.
- **Industrial/IoT peers split in two:** dark-mode SaaS (Samsara hero, Particle, Fleetx, Tata, Cisco) and white-plus-corporate-blue catalogues (Advantech #004280, Teltonika #0061fc, Milesight #0d58c9, Loconav navy + teal). The slot "light, neutral, confident, three-hue logo used properly" is empty among direct competitors.

### 2. Strategies multicolour-logo brands use
1. **Neutral shell; logo colours stay in the logo and the content.** Google, Android, Figma (five colours, yet UI is black and white; colour appears only in showcased work), NBCUniversal (black page, hues only inside division logos). Easiest to keep premium; weakest as a brand-colour system.
2. **One logo hue promoted to the action colour; the others retired from UI.** Microsoft and Windows (blue #0078d4 / navy), Azure, Google Cloud (blue), eBay (knowledge: blue). Slack promotes a derived brand hue (aubergine) rather than any logo colour.
3. **Each hue owns a product line or category, applied as pale tints plus a deep text shade.** Microsoft's per-product bands (#dceef8 blue, #e7e2f6 lilac) and Windows' peach #ffeede; Google Workspace-style tonal chips (#e8f0fe on #1967d2). Best fit for AID's product families.
4. **Hues appear in illustration and icon sets only.** Slack's hash colours in app art, Microsoft Copilot/Office icons, Google Cloud gradient cards. UI chrome stays neutral.
5. **Spectrum as a garnish: gradient used on one or two elements.** Instagram gradient on logo and CTA outline, Azure rainbow hero art, Mozilla violet-to-orange fox art, Stripe peach/orange gradient art. Works only with a very restrained neutral around it.
6. **Dark brand band as the single "loud" moment** (Slack aubergine, Stripe navy, Mozilla violet, Loconav navy). Combine with strategy 2 or 3.

### 3. Why warm cream + copper + warm grey reads dull
Numbers (current UI vs references):
- **Everything is one hue family.** Cream #FAF6F1 is hue 33, copper #A74F21 hue 21, warm greys sit near 30 to 40. There is no hue contrast anywhere, so the eye has nothing to land on. Premium sets pair a neutral with a *different-hue* action (Apple white + blue, Stripe white + violet, Samsara warm black + amber).
- **Copper is a dark mid-tone, not a signal.** #A74F21 is lightness 39%, saturation 67%: it reads brown. AID's own logo orange #FF9A04 is lightness 51%, saturation 100%. Contrast is fine (5.16:1 on cream, AA passes), so the problem is vividness and hue, not accessibility. The same hex family is why it feels "autumn/craft" rather than "technology".
- **Cream signals paper, craft and hospitality, not precision.** Measured premium tech pages use pure white or neutral/cool greys (Apple, Vercel, Google, Android). Samsung, Siemens, Bosch, Schneider, Airtel all use white. Cream is chosen by lifestyle brands, which is the wrong cue for IoT hardware.
- **Low-chroma warm greys flatten the hierarchy.** Warm grey text on cream is typically 4.5 to 7:1, whereas the references run 16 to 19:1 for headings and 7 to 10:1 for body; the page looks washed out even when AA-compliant.
- **The logo's three hues (orange, green, blue) are absent.** The UI shows one brown while the logo is cheerful and saturated; the brand and the page do not feel like one system. Multicolour-logo brands in group B either promote one logo hue (strategy 2) or give each hue a job (strategy 3), they do not replace the hues with a derived brown.
- **Indian-market context:** Airtel Business, Tata and Samsung India use black/near-black pills on white; Loconav and Fleetx use navy/black. A cream+copper page also differs from peers, but in the "boutique" direction, not the "premium technology" one.

### 4. Four candidate palettes for AID IoT (light mode)
All text pairs are WCAG AA or better (ratios computed with the WCAG formula). The logo hexes are never changed; where the logo colour fails as text or button fill, a deeper "ink" shade of the same hue is used and the pure logo hex is kept for fills, dots, charts and graphic use (ink text sits on it).

**Direction 1: Cool Paper (Apple + Stripe + Google).** One blue action; orange and green are accents. Calm, trustworthy, most "premium software".

| Role | Hex | Check |
|---|---|---|
| Background | #FFFFFF | |
| Surface | #F5F7FA | |
| Ink | #0B1220 | 18.7:1 on white |
| Secondary text | #475467 | 7.7:1 on white, 7.2 on surface |
| Line | #E3E8EF | decorative |
| Primary action | #1F5FD9 (hue 219, the logo blue deepened) | white text 5.7:1 |
| Accent orange | #FF9A04 fill; text shade #9A5400 | ink on fill 8.8:1; shade 5.8:1 on white |
| Accent green | #37A955 fill; text shade #1D6B3A | ink on fill 6.2:1; shade 6.5:1 |
| Accent blue tint | #E8F0FE with #1E40AF text | 7.6:1 |
Evidence: Apple (#fff/#f5f5f7/#1d1d1f/#0071e3), Stripe (#f8fafd, navy ink, one action hue), Google (tonal #e8f0fe), Vercel. Use orange for emphasis (a highlight word, a status dot), not for buttons.

**Direction 2: Ink and Signal (Samsara + Rivian + Vercel + Android).** Neutral near-white, black pills as actions, orange as the one loud signal, the other two logo hues as data and category dots only. Most "industrial hardware".

| Role | Hex | Check |
|---|---|---|
| Background | #FAFAF9 | (hue 60, 2% chroma: neutral, not cream) |
| Surface | #FFFFFF | |
| Ink | #1C1917 | 16.7:1 on background |
| Secondary text | #57534E | 7.3:1 on background |
| Line | #E7E5E4 | decorative |
| Primary action | #1C1917 pill, white text | 16.7:1 |
| Signal accent | #FF9A04 (hero highlights, dark bands, active states) | ink on it 8.2:1; on #1C1917 8.2:1 |
| Accent green | #37A955 / text #166534 | 7.1:1 on white |
| Accent blue | #4586F3 / link text #1B4DB1 | 7.3:1 on background |
Evidence: Samsara (#1c1917 + #feae0f, #f5f4f1 band), Rivian (#ffaa00 with black text), Vercel/Android/Figma black pills. Risk: the black pill makes the logo hues feel secondary; mitigate by using all three as thin top-borders on product cards.

**Direction 3: Navy Bands (Stripe + Slack + Loconav + Azure).** White pages with deep navy brand bands; orange action on navy, blue action on white. The most distinctive "brand moment" while still light-mode.

| Role | Hex | Check |
|---|---|---|
| Background | #FFFFFF | |
| Surface | #F4F6F9 | |
| Ink | #0E1B33 | 17.2:1 on white |
| Secondary text | #3A4556 | 9.7:1 on white (#5B6472 is 5.5:1 on surface, minimum) |
| Line | #DDE3EC | decorative |
| Brand band | #0A1730 with white text | 17.8:1 |
| Primary action (on white) | #1D4ED8 | white text 6.7:1 |
| Primary action (on navy band) | #FF9A04 fill, #0A1730 text | 8.4:1 |
| Accents on navy | green #37A955 (5.9:1), blue #4586F3 (5.1:1), pale text #A8B3C7 (8.4:1) | |
| Accents on white | text shades #9A5400, #1D6B3A | 5.8, 6.5 |
Evidence: Stripe navy #0d1738, Slack aubergine #481a54 band, Loconav navy #061238 (with the caution that its teal CTA fails AA), Azure navy #002948. Navy bands are not "dark mode"; they are section colour inside a light page.

**Direction 4: Product Tints (Microsoft + Google Workspace + Windows).** White base with one deep ink action, and each AID product family owns a hue as pale tint plus a dark text shade. Most faithful to the three-colour logo.

| Role | Hex | Check |
|---|---|---|
| Background | #FFFFFF | |
| Surface | #F7F8FA | |
| Ink | #101828 | 16.7:1 on surface |
| Secondary text | #475467 | 7.2:1 on surface |
| Line | #E4E7EC | decorative |
| Primary action | #1D4ED8 | white text 6.7:1 |
| Orange family (e.g. vehicles, fleets) | tint #FFF3E0, text #9A3412 (6.7:1), fill #FF9A04 | |
| Green family (e.g. cold chain, Fresh) | tint #E6F4EA, text #166534 (6.3:1), fill #37A955 | |
| Blue family (e.g. platform, IIoT Bridge) | tint #E8F0FE, text #1E40AF (7.6:1), fill #4586F3 | |
Evidence: Microsoft pastel bands #dceef8 / #e7e2f6 with a single #0078d4 button; Windows #ffeede band; Google tonal chips. Rule: a hue is allowed only as tint, thin rule, icon or chart fill, never as a button.

### Recommended reading of the evidence
- Dropping cream and copper is supported by every premium reference. Directions 1 and 3 are closest to "premium and trustworthy"; 2 is closest to "industrial hardware"; 4 is the most explicit use of the logo's three hues.
- Practical hybrid supported by the data: Direction 1 or 4 for the page, Direction 3's navy band as the single loud section, Direction 2's black pill as the secondary button.
- Do not use the raw logo blue #4586F3 (3.5:1) or green #37A955 (3.0:1) or orange #FF9A04 (2.1:1) as text or white-text button fills; they fail AA on white.

## Next steps (and why)
1. Render directions 1 to 4 as the real AID IoT home page and one product page at 1440 and 390 px, side by side, because swatches mislead; the owner chooses by seeing them in use.
2. Choose one action-colour rule (blue, black or orange-on-navy) before touching tokens, since it decides button, link and focus colours everywhere.
3. Then update the token source once and let it propagate; add the AA pairs above as automated contrast checks in `npm run check`.
