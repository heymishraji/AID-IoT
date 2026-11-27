import { Data, Panel, StatusPill, type StatusLevel } from '@aid/ui-react';

const HEURISTICS: [string, number, string][] = [
  ['Visibility of system status', 1, 'No clock, no data age, no NavIC / LoRa / SatCom state. "Live 2 / Total 6" hides four silent units; "Ping 0" means nothing.'],
  ['Match with the real world', 1, 'A commuter map (metro, hospitals, EV chargers), a clip-art truck, "Journey" and "Configs" instead of convoy, call sign, link.'],
  ['User control and freedom', 2, 'Show Names, fullscreen and day tabs exist; no convoy filter or focus, no home in the navigation.'],
  ['Consistency and standards', 1, '"LightHouse", "Lighthouse", "AidIot", "Navic", "Lora". Red means "Alarms 0", ">60" and progress dots.'],
  ['Error prevention', 2, 'Locks on Satellite and LoRa config are good; "Add device" sits in the operational menu.'],
  ['Recognition rather than recall', 2, 'Unlabelled truck; truncated journey names; three charts repeat the same rows.'],
  ['Flexibility and efficiency', 1, 'No filters, saved views, shortcuts or multi-convoy layout.'],
  ['Aesthetic and minimalist design', 1, 'A quarter of the scrolled screen empty; all-zero charts fill the right column.'],
  ['Error recognition and recovery', 1, 'Zero, no data, stale and link down all look like "0".'],
  ['Help and documentation', 1, 'No legend, help, or explanation of the locks; only a version badge.'],
];

const MEASURED: [string, string][] = [
  ['Contrast', '15 of 30 text styles fail 4.5:1. Every status-coloured value fails: KPI values 2.64 to 4.35, the amber speed value 2.09, map labels 2.2 to 3.4.'],
  ['Toggle', 'White thumb on a white card measures 1.00:1; the track 2.68:1 (needs 3:1). Its state cannot be seen.'],
  ['Type size', 'Smallest text about 8 px (chart axes, chart values, map labels). Seven sizes; card titles inconsistent.'],
  ['Targets', 'Hamburger, mute, gear, locate, calendar and filter icons are 10 to 16 px; the largest control about 29 px. Standard: 44 px.'],
  ['Layout', '25% of the viewport empty under the map; sidebar 20% of the width; gaps 14 px but 7 px between speed tiles; three or four corner radii; card edges 1.07:1.'],
  ['Clipping', 'Journey names cut on the left in three charts ("irney_name_test"); the "Sat" chip cut at the card edge; map labels cut at every edge; version badge over a card.'],
];

const ISSUES: { p: 'P0' | 'P1'; title: string; why: string; answer: string; where: string }[] = [
  { p: 'P0', title: 'The map is not the picture, and it is a civilian map', why: 'The map is the job. Hospitals and metro stations compete with tracks; an unlabelled truck needs a tap to identify; online tiles fail air-gapped and leak the area of interest.',
    answer: 'Picture panel leads the screen: neutral terrain and grid, no civilian points of interest, routes with travelled and planned parts, halts, a restricted area, tactical symbols with call signs. Old positions fade with a dashed ring and say their age; lost ones are hollow with a solid ring.', where: 'Operations › Picture' },
  { p: 'P0', title: 'No night mode, no classification marking', why: 'A white screen ruins dark adaptation and light discipline in a vehicle; unmarked screens break handling rules.',
    answer: 'Light, dark and night from one token set, one tap in the app bar. Night is dim and red-shifted, status keeps its word and shape. Classification bar top and bottom on every screen.', where: 'App bar › display mode; frame' },
  { p: 'P0', title: 'System status is invisible or ambiguous', why: 'A quietly stale picture is worse than none; muted alarms can be missed.',
    answer: 'App bar: IST and Zulu clock, "Updated 3 s ago" (turns to old or lost), NavIC fix count, devices per link. Situation line: reporting, old and lost counts. Alarm sound off is a timed warning banner, not an icon.', where: 'App bar; Operations › Situation' },
  { p: 'P1', title: 'Navigation mixes operating with administering', why: 'Watching and reacting share a menu with "Add device" and link config; more mis-taps, more load.',
    answer: 'Rail grouped by job: Operate (Picture, Convoys, Alerts, Schedule), Assets (Devices, Locations), System (Links, Users, Settings). "Add" becomes a button inside each list. Current place marked; rail collapses to icons.', where: 'Rail' },
  { p: 'P1', title: 'Charts and colour carry no meaning', why: 'Three charts keyed by raw IDs make the reader cross-match rows; red for "nothing wrong" trains people to ignore red.',
    answer: 'One convoy roster, worst first: the convoy line (route strip plus order of march) with ETA, next halt, speed and data age. Colour only for state, always with a word or shape. Speed chart only in convoy detail, with the limit marked.', where: 'Operations › Convoys' },
];

const SEV: Record<string, StatusLevel> = { P0: 'serious', P1: 'caution' };

export function Audit() {
  const total = HEURISTICS.reduce((s, h) => s + h[1], 0);
  return (
    <div className="page prose-page">
      <section className="lede">
        <p className="lede__score"><Data strong>{total}/40</Data> <span>Poor</span></p>
        <div>
          <h2>The current dashboard works as a back office with a map on it. It does not work as a command picture.</h2>
          <p>Impeccable critique of the staging build (v3.1.0) from two iPad screenshots, 27 Nov 2026. Two independent assessments: a design review (Nielsen heuristics, cognitive load, personas) and a pixel measurement of contrast, sizes, spacing and clipping. The automated detector needs markup or a URL, so it did not run on screenshots, and the live staging system was not scanned. Screenshots are not published here; they show a staging address and test data.</p>
        </div>
      </section>

      <Panel title="Five priority issues, and how v1 answers each" flush>
        <div className="aid-table-wrap" role="region" aria-label="Priority issues and answers" tabIndex={0}>
          <table className="aid-table issues">
            <thead><tr><th>Priority</th><th>Issue</th><th>Why it matters</th><th>v1 concept</th></tr></thead>
            <tbody>{ISSUES.map((i) => (
              <tr key={i.title}>
                <td><StatusPill level={SEV[i.p]}>{i.p}</StatusPill></td>
                <td><strong>{i.title}</strong></td>
                <td>{i.why}</td>
                <td>{i.answer} <span className="where">See: {i.where}</span></td>
              </tr>))}</tbody>
          </table>
        </div>
      </Panel>

      <div className="two">
        <Panel title="Heuristic scores (0 to 4)" meta={`${total} of 40`} flush>
          <div className="aid-table-wrap" role="region" aria-label="Heuristic scores" tabIndex={0}>
            <table className="aid-table">
              <thead><tr><th>Heuristic</th><th className="aid-table__num">Score</th><th>Key issue</th></tr></thead>
              <tbody>{HEURISTICS.map(([h, s, k]) => <tr key={h}><td>{h}</td><td className="aid-table__num"><Data strong>{s}</Data></td><td>{k}</td></tr>)}</tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Measured from the screenshots">
          <dl className="measured">{MEASURED.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p className="note">Cognitive load: 6 of 8 checks fail. The sidebar shows more than 15 options at once; the header has five controls and only the gear reads as one.</p>
        </Panel>
      </div>

      <div className="two">
        <Panel title="Who it fails">
          <ul className="bullets">
            <li><strong>Convoy commander at night, in a moving vehicle.</strong> A white screen ruins night vision; small clustered controls for a gloved hand; cannot see "is everyone with me, what is next".</li>
            <li><strong>Command-post operator, many convoys, 8-hour shift.</strong> No alert queue or acknowledge; a stopped convoy looks like a silent one; half the screen empty.</li>
            <li><strong>Power user.</strong> No filter, search or focus; overview to detail needs a trip through the menu.</li>
            <li><strong>Low vision or colour-blind user.</strong> Colour-only meaning, failing contrast, targets under 44 px, an unlabelled marker.</li>
          </ul>
        </Panel>
        <Panel title="Worth keeping">
          <ul className="bullets">
            <li>Text labels on every navigation item.</li>
            <li>An overview at the top: the position is right, the content was wrong.</li>
            <li>Show Names, fullscreen, locks on sensitive configuration, a clear selected day, a plain empty-state sentence.</li>
          </ul>
        </Panel>
      </div>
    </div>
  );
}
