import { StatCard, StatusBar } from '@aid/ui-react';

export const meta = { title: 'Stat card', group: 'AID patterns', description: 'Answers one summary question: a count plus its breakdown, never a bare number.' };

export function Default() {
  return (
    <div className="w-full max-w-sm">
      <StatCard title="Devices reporting" icon="vehicleTracker" value="24/26" unit="bridges and trackers" href="#" linkLabel="View">
        <StatusBar segments={[{ value: 24, tone: 'ok', label: 'reporting' }, { value: 1, tone: 'warn', label: 'delayed' }, { value: 1, tone: 'danger', label: 'no data' }]} />
      </StatCard>
    </div>
  );
}
