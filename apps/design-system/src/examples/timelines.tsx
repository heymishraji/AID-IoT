import { MilestoneTrack, ScheduleTimeline, Timeline } from '@aid/ui-react';

export const meta = { title: 'Milestone track and timelines', group: 'AID patterns', description: 'Progress along a route, what happened in order, and a day of activity with "now" marked.' };

export function Milestones() {
  return <div className="w-full"><MilestoneTrack stops={[{ label: 'Delhi', at: 0 }, { label: 'Manesar', at: 0.16 }, { label: 'Behror', at: 0.5, kind: 'halt' }, { label: 'Jaipur', at: 1 }]} progress={0.57} tone="ok" labels="all" /></div>;
}

export function Events() {
  return <Timeline className="w-full" items={[{ id: '1', time: '14:41', title: 'Furnace 2 went above its limit', icon: 'warning', tone: 'danger' }, { id: '2', time: '13:55', title: 'Firmware updated', icon: 'check', tone: 'ok' }]} />;
}

export function Schedule() {
  return <ScheduleTimeline className="w-full" now={13.5} from={6} to={22} rows={[{ id: 'a', label: 'Shift A', start: 6, end: 14, state: 'done' }, { id: 'b', label: 'Shift B', start: 14, end: 22, state: 'planned' }, { id: 'c', label: 'Maintenance', start: 11, end: 15, state: 'active' }]} />;
}
