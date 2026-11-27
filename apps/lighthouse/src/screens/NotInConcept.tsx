import { Button, EmptyState, Icon } from '@aid/ui-react';
import type { Place } from '../App';

const PLANNED: Record<string, string[]> = {
  convoys: ['All convoys as convoy lines, filterable by status, route and commander', 'Create a convoy: route, vehicles, devices, halts, gap limit, commander', 'Movement plan and pre-move checks (every tracker reporting before departure)'],
  alerts: ['Full alert log with filters (convoy, kind, level, acknowledged or cleared)', 'Acknowledge with a note, assign, clear; every action attributed and kept', 'Flood view: grouped alerts when more than 10 arrive in 10 minutes'],
  schedule: ['Week and day view of planned movements', 'Departure readiness per convoy', 'Conflicts: the same vehicle or route booked twice'],
  devices: ['One list for every device: NavIC trackers, OBD, PTT handhelds, belt pagers, SatCom units, with a type filter', 'Health columns: last seen, last fix, link, battery, firmware', '"Add device" is a button here, not a menu item'],
  locations: ['Bases, checkpoints and halts', 'Areas with rules: restricted, slow zone, handover', 'Draw and edit areas on the map'],
  links: ['LoRa gateways and SatCom terminals: state, coverage, traffic', 'Configuration behind a role check, with change history'],
  users: ['People, roles and what each role can see and change', 'Sign-in and audit history'],
  settings: ['Classification marking for this deployment', 'Map source (offline tiles), units, time zones, alarm sound rules', 'Report intervals and freshness thresholds per device type'],
};

export function NotInConcept({ place }: { place: Place }) {
  return (
    <div className="page">
      <EmptyState title={`${place.label} is not part of this concept`}
        action={<Button icon="picture" onClick={() => { location.hash = '#/'; }}>Back to the operations picture</Button>}>
        The v1 concept covers the operations dashboard. This place keeps its spot in the navigation so the structure can be reviewed. Planned contents:
      </EmptyState>
      <ul className="planned">{(PLANNED[place.id] ?? []).map((t) => <li key={t}><Icon name="next" size="sm" />{t}</li>)}</ul>
    </div>
  );
}
