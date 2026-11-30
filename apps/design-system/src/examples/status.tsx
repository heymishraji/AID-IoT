import { Freshness, StateBadge, StatusDot } from '@aid/ui-react';

export const meta = { title: 'Status dot, state badge, freshness', group: 'AID patterns', description: 'State always as a word plus colour, so it survives without colour. Freshness says how old data is, in words.' };

export function Default() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-4"><StatusDot tone="ok">Reporting</StatusDot><StatusDot tone="warn">Delayed</StatusDot><StatusDot tone="danger">No data</StatusDot></div>
      <div className="flex flex-wrap gap-2"><StateBadge tone="ok" icon="vehicle">On plan</StateBadge><StateBadge tone="warn" icon="warning">Late 12 min</StateBadge></div>
      <div className="flex flex-wrap gap-4"><Freshness seconds={2} /><Freshness seconds={40} /><Freshness seconds={540} /></div>
    </div>
  );
}
