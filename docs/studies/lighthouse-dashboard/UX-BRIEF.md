# Lighthouse dashboard · UX brief (draft 2, for the working session)

_2026-11-27. Written before redesigning. Replaces the v1 concept's assumptions. Light mode only for the first release._

## 1. What the dashboard is for
Lighthouse is the software of the NAVIC convoy management system. It already does many jobs (plan journeys, register
devices, configure satellite and LoRa links, manage locations, raise alerts). The **dashboard is the one place that
brings all Lighthouse activity together**, so the person on duty can answer, in under ten seconds:

> **"Is everything that should be moving, moving as planned, and does anything need me now?"**

Everything on the dashboard must help answer that question, or lead to the page that does. Deep work (planning a
journey, configuring a link, editing a device) happens on its own page; the dashboard links there.

## 2. Who uses it, and what each needs from the dashboard
The AID Defence strategy names four audiences as hypotheses (decision-maker, technical evaluator, field user,
procurement). For the Lighthouse software the people at the screen are these five. **Assumption: to confirm with the
customer.**

| Persona | Where and when | The question they bring | What the dashboard gives them |
|---|---|---|---|
| **Duty officer** (command post; primary user) | Desk, 8-hour shift, large screen, watches all movements | "Is anything going wrong right now, and what do I do about it?" | Alerts first, then every active journey with its health; one click to the detail |
| **Movement planner** (transport officer) | Office, plans days ahead | "What leaves today and tomorrow, and is it ready (vehicles, devices, crew)?" | Today's schedule on a timeline; readiness of planned journeys |
| **Senior officer** (decision-maker, non-technical) | Glances between meetings, often on an iPad | "Are today's movements on track? Anything I should know?" | One summary line and four numbers that need no explanation |
| **System administrator / technician** | Workshop or office | "Which trackers, OBD units or links are failing, and since when?" | Device health with the reason (offline, low battery, no fix, engine fault) |
| **Convoy commander** (in the vehicle, tablet) | Moving vehicle, gloves, glare | "Where is my convoy, is everyone with me, what is next?" | Not this screen: a focused Journey view for one convoy (linked from the dashboard) |

## 3. The questions, ranked
1. Does anything need action now? (alerts not yet acknowledged, by severity)
2. Are active journeys on plan? (progress, delay, next checkpoint, convoy together or split)
3. Can I trust what I see? (are devices reporting; how old is the data)
4. Where is everything? (map)
5. What is coming up today? (schedule, readiness)
6. What needs maintenance? (device and vehicle exceptions)
7. How did we do? (completed journeys, on-time rate: for the senior officer and reports)

The layout follows this order: top to bottom, left to right.

## 4. Every element of the current dashboard, questioned

| Current element | What it tries to answer | Who needs it | Verdict | Why, and the new form |
|---|---|---|---|---|
| **Live Devices 2** | Are devices online? | Duty officer, admin | **Change** | "2" alone hides that 4 of 6 are silent. New: *Devices reporting* card: 11 of 13, with a bar split into reporting / delayed / offline, and the reason on click. |
| **Total Devices 6** | Fleet size | Admin | **Merge** | Context, not a KPI. Becomes the "of 13" denominator in the card above. |
| **Alarms 0** (red) | Anything wrong? | Duty officer | **Change** | A count without the list forces a trip to another page, and a red zero trains people to ignore red. New: *Open alerts* card (by severity, oldest waiting time) plus the alert list itself on the dashboard, with Acknowledge. Zero is calm and grey. |
| **Ping 0** | Unclear (latency? count? failures?) | Admin at most | **Remove** | No user could say what it means. Device "last seen" moves to device health, where it explains itself. |
| **All device current location** (map) | Where is everything? | All | **Keep, change** | Shows devices, but people think in journeys. New: map of active journeys: route lines, vehicle markers coloured by state, checkpoints; selecting a journey highlights it everywhere. Clean light basemap without shops and hospitals. |
| **Show Names toggle** | Declutter | Duty officer | **Keep, move** | Becomes a map control ("Labels"), on by default for the lead vehicle of each journey. |
| **Locate button** (red target) | Unclear | — | **Replace** | "Fit to journeys" and zoom controls, labelled. |
| **Fullscreen** | Bigger map | Duty officer | **Keep** | Opens the Live map page instead (a dedicated map view). |
| **Schedule** (week tabs, "No journeys for this day") | What is planned? | Planner, duty officer | **Change** | A week of tabs shows one day at a time and is empty most of the time. New: *Today* timeline (00:00 to 24:00, "now" line), each journey a bar: done, in progress, planned. Week and month views live on the Schedule page. |
| **Speed** (>60, >40, Max per journey) | Is anyone speeding? | Duty officer, senior officer | **Change** | Fixed 40/60 thresholds ignore the road; three numbers per journey say little. New: overspeed becomes an *alert* (against the route's limit) and a count in the journey row; speed over time sits in the journey detail. |
| **Fuel** (litres per journey) | Fuel used? Enough fuel? | Planner, admin | **Change** | Litres used is a report figure. What needs action is a vehicle that may not reach the next halt. New: low-fuel vehicles appear in *Needs attention*; fuel used goes to journey detail and reports. |
| **Journey Progress** (% per journey) | How far along? | Duty officer, senior officer | **Keep, change** | The right idea, wrongly drawn (0% plotted at the far end in red). New: the core of the *Active journeys* table: progress track with checkpoints, ETA, delay, convoy spread, data age. |
| **Sidebar: 16 items in 4 groups** | Navigation | All | **Change** | Mixes daily work with set-up. New groups by job: Operations (Dashboard, Live map, Journeys, Schedule, Alerts), Fleet (Vehicles, Devices, Locations), Administration (Communication links, Configuration, Users). "Add …" items become buttons inside their lists. "Fleet Command Center" is merged into Live map. |
| **Header: mute icon** | Alarm sound | Duty officer | **Keep, change** | An icon cannot say whether sound is on. New: a labelled sound control in the alerts panel; when sound is off, a banner says so with a countdown. |
| **Header: flag** | Unclear (language? region?) | — | **Remove** | No function visible. Language, if needed later, goes in the user menu. |
| **Header: "AidIot System Administrator"** | Who am I | All | **Change** | Wrong brand name; takes prime space. New: avatar menu (name, role, settings, sign out). |
| **Header: gear** | Settings | Admin | **Move** | Into Administration › Configuration; one place for settings. |
| **Version badge** (floating) | Support | Admin | **Move** | Into the user menu (About). It covered content. |

## 5. What the data can tell us (and how to show it)
Lighthouse receives, per vehicle: NavIC position, speed, heading and time from the tracker; fuel level, engine state,
odometer and fault codes from the OBD unit; battery and link type (cellular, LoRa, SatCom) from each device; SOS and
PTT from the belt pager and handheld; and the plan (route, checkpoints, times, vehicles) from the journey.

| Raw data | Insight worth showing | Who acts on it | Best visual |
|---|---|---|---|
| Position + plan + time | On time or late, by how much; ETA | Duty officer, senior officer | Progress track with checkpoint dots and an ETA / delay badge |
| Positions of vehicles in one journey | Convoy together, or a vehicle fallen behind | Duty officer, convoy commander | "Spread" value in the row (e.g. 0.8 km), flagged when over the limit |
| Position + route corridor | Off route | Duty officer | Alert, plus the vehicle marked on the map |
| Speed = 0 for N minutes away from a planned halt | Unplanned halt | Duty officer | Alert with duration, ticking |
| Speed vs route limit | Overspeed | Duty officer, senior officer | Alert; count per journey; speed line in detail |
| Last message time per device | Can we trust the picture | Duty officer, admin | Data age next to every live value; device bar: reporting / delayed / offline |
| Battery, link type | Will it keep reporting | Admin, duty officer | Needs attention list; link icon per vehicle |
| Fuel level + distance to next halt | May not reach the halt | Planner, duty officer | Needs attention list with the gap in km |
| OBD fault codes | Vehicle needs maintenance | Admin | Needs attention list, plain-language fault name |
| Plan times | What is coming today | Planner | Today timeline |
| Completed journeys | Reliability over time | Senior officer | "Today: 2 completed, both on time" line; trends on the Reports page |

## 6. Information hierarchy (the new layout)
1. **Header**: page title, today's date, *last update 4 s ago* (trust), search, *New journey* (planner's main action).
2. **Summary row**: four cards, each a question with its answer and breakdown: *Journeys today*, *On schedule*,
   *Devices reporting*, *Open alerts*. Each opens its list.
3. **Main row**: *Live map* (two thirds) next to *Alerts* (one third, newest unacknowledged first, Acknowledge).
4. **Active journeys** table: the operational core, one row per journey, worst first. Click opens the journey panel
   (vehicles, speed, fuel, timeline of events).
5. **Bottom row**: *Today's schedule* timeline next to *Needs attention* (devices and vehicles to fix).

## 7. Deliberately left out of the dashboard
- Per-journey fuel litres and speed histograms: report material, not live decisions (journey detail and Reports).
- Device configuration, satellite and LoRa settings: set-up, not monitoring (Administration).
- Tactical symbology on the dashboard map: the first users are movement and transport staff who read vehicle icons
  faster; symbology stays available as a map style for operations users (open question).
- Dark and night modes: not in the first release (tokens stay ready).

## 8. Visual principles for this release
- **Standard system**: shadcn/ui conventions (Radix primitives, Tailwind, CSS variables), themed with AID Defence
  Graphite & Glacier. Light mode only: light sidebar, white content, hairline borders.
- **Colour only for state** (red = act now, amber = attention, green = fine, grey = idle), always with an icon or a
  word. Glacier for the primary action and selection.
- **Icons** from one set (Tabler), next to text, never alone for meaning. **Vehicle imagery**: vehicle illustrations
  in the journey panel (to be replaced by Figma AI renders once Figma is connected in the session).
- **Every live value shows its age**. Every number has a unit. Names are never truncated without a way to see them.

## 9. Open questions for our session
1. Is "journey" the right word for operators, or "convoy" / "move"? (The current app says journey; kept.)
2. Should the convoy commander's tablet view be part of this release?
3. Speed limits: per route section, or one limit per vehicle class?
4. Which alerts need acknowledgement, and who may acknowledge?
5. Is the map for the dashboard enough, or does the duty officer need a full-screen map wall?
