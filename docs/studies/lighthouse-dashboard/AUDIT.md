# Lighthouse dashboard · UX audit (current staging build, v3.1.0)

_2026-11-27 · Impeccable critique · Method: dual-agent (A: design review · B: pixel measurement of the screenshots).
The Impeccable detector reads markup or a URL; it was not run, because we had screenshots only and the staging site is
a live system. B measured contrast, sizes, spacing and clipping from the pixels instead._

Target: two iPad Safari screenshots of the Lighthouse home screen (top, and scrolled down), shared by the owner. The
screenshots are not committed: the repo is public and they show a staging address and test data. Scripts and crops of
the measurement: kept out of the repo (session scratchpad).

## Verdict
**13/40, Poor.** It works as a CRUD back office with a map on it; it fails as a command picture. Rename "Navic
Device List" to "Vehicle List" and it could be any delivery-fleet SaaS: stock Material admin template, pastel KPI
tiles, generic bar charts, a consumer map of central Delhi with hospitals and metro stations, one grey clip-art truck.

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 1 | No last-update time, no clock, no NavIC/LoRa/SatCom link state. "Live 2 / Total 6" hides four silent units. "Ping 0" means nothing. Mute icon state unexplained. |
| 2 | Match with the real world | 1 | Commuter map (metro, hospitals, EV chargers), no tactical symbols, "Journey"/"Configs"/"Ping" instead of convoy, call sign, link. |
| 3 | User control and freedom | 2 | Show Names, fullscreen, day tabs exist; no convoy filter or focus, no "home" in the nav. |
| 4 | Consistency and standards | 1 | "LightHouse"/"Lighthouse"/"AidIot", "Navic", "Lora". Red means "Alarms 0", ">60" and progress dots. |
| 5 | Error prevention | 2 | Padlocks on Satellite/LoRa config are good; "Add device" items sit in the operational menu. |
| 6 | Recognition rather than recall | 2 | Unlabelled truck; truncated journey names; three charts repeat the same rows. |
| 7 | Flexibility and efficiency | 1 | No filters, saved views, shortcuts or multi-convoy layout. |
| 8 | Aesthetic and minimalist design | 1 | A quarter of the scrolled screen is empty; all-zero charts fill the right column; civilian map noise. |
| 9 | Error recognition and recovery | 1 | Zero, no data, stale and link-down all look like "0". |
| 10 | Help and documentation | 1 | No legend, help or explanation of locks; only a version badge. |

Cognitive load: 6 of 8 checks fail (single focus, chunking, grouping, hierarchy, minimal choices, working memory,
progressive disclosure). The sidebar shows 15+ options; the header has 5 controls of which only the gear reads as one.

## Measured (pixels, CSS px at 2×)
- **Contrast:** 15 of 30 text styles fail 4.5:1. Every status-coloured value fails: KPI values 2.64 (green "2"),
  3.76 (red), 3.82 (blue), 4.35 (purple); Speed values 3.63 / **2.09** (amber) / 4.30; fuel pill 3.57; chart values
  3.82; Journey Progress axis 4.34; version badge 4.37; map labels 2.2 to 3.4.
- **Toggle invisible:** white thumb on white card 1.00:1; track 2.68:1 (needs 3:1).
- **Smallest text ≈ 8 px** (chart axes, chart values, map labels). Seven type sizes; card titles inconsistent.
- **Targets:** hamburger, mute, gear, locate, calendar, filter icons are 10 to 16 px; largest control ≈ 29 px. None
  meets the 44 px standard; several fail WCAG 2.5.8 (24 px) unless spacing saves them.
- **Layout:** 25% of the viewport empty under the map when scrolled; sidebar takes 20% of the width; card gaps 14 px
  but Speed tiles 7 px; card padding 8.5 / 10.5 / 13 px; 3 to 4 corner radii; card edges 1.07:1 against the page.
- **Clipping:** journey names cut on the left in three charts ("irney_name_test"), "Sat" chip cut at the card edge,
  map labels cut at every edge, version badge overlapping a card and the viewport edge.

## Priority issues
1. **[P0] The map is not the picture, and it is a civilian map.** Half-width, ends above an empty void; Ola Maps POIs
   (hospitals, metro, fuel); an unlabelled truck with no call sign, heading, age of fix or status. Online tiles will
   not render air-gapped and send area-of-interest requests to a third party (OPSEC).
   *Fix:* map as the main canvas; self-hosted, desaturated operational base map (POIs stripped, grid, scale, north);
   tactical symbols with call signs on by default; route and halts drawn; symbols fade with age of fix.
2. **[P0] No night mode, no classification marking.** White UI kills dark adaptation and light discipline in a vehicle;
   unmarked screens and screenshots break handling rules.
   *Fix:* light, dark and night from one token set, one tap in the app bar; classification bar top and bottom, always
   visible, configurable per deployment, dimmed (not removed) at night.
3. **[P0] System status is invisible or ambiguous.** No clock, no data age, no link state; zero looks like failure;
   muted alarms are an icon.
   *Fix:* app-bar status: IST and Zulu clock, "updated 8 s ago" turning amber or red when stale, NavIC / LoRa / SatCom
   link counts; fleet health as "reporting · stale · lost"; muted alarms as a timed banner; every widget has empty,
   stale and error states.
4. **[P1] Navigation mixes operating with administering.** Add-device and config items beside operational views;
   Alerts under "Utilities"; Fleet Command Center buried; no current-place highlight; gear duplicates Configs.
   *Fix:* rail grouped by job (Operate: Picture, Convoys, Alerts, Schedule · Assets: Devices, Locations · System:
   Links, Users, Settings); "Add" is a button inside each list; one devices list with a type filter.
5. **[P1] Charts and colour carry no meaning.** Three bar charts keyed by raw journey IDs, no units, a 0% bar drawn at
   the far end in red; pastel colours by decoration so red marks "nothing wrong".
   *Fix:* one convoy roster (one row per convoy: status, progress, ETA, next halt, speed in km/h, data age, link);
   colour only for state (red act now, amber attention), always with a word or shape; zero alarms are quiet.

## Personas
- **Convoy commander at night in a moving vehicle:** white screen ruins night vision; small clustered controls for a
  gloved hand on a bumpy road; cannot see "is everyone with me, what is next".
- **Command-post operator, many convoys, 8-hour shift:** no alert queue or acknowledge; cannot tell a stopped convoy
  from a silent one; half the screen empty.
- **Power user:** no filter, search or focus; overview to detail needs a sidebar trip.
- **Accessibility-dependent:** colour-only meaning, failing contrast, sub-44 px targets, unlabelled marker.
- **Stress tester:** long names break three charts differently; zero equals failure; clipped chips.

## What is worth keeping
Text labels on every nav item; the overview strip at the top (position right, content wrong); Show Names, fullscreen,
padlocks on sensitive config, a clear selected day and a plain empty-state sentence.

## How the concept answers it
The v1 concept (`apps/lighthouse/`) maps each finding to a change; the table is on the Audit page of the app.

## Next steps
1. Review the v1 concept against this list in the meeting. Why: the concept is the proposed answer to every P0 and P1.
2. Confirm the classification scheme and symbology standard (APP-6 / MIL-STD-2525) with the customer. Why: the
   concept uses placeholders for both, and they change symbols and banners.
3. Decide the offline map source. Why: P0 1 depends on it, and it is a procurement and licensing question.
