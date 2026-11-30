import { Toggle } from '@aid/ui-react';
import { IconMap } from '@tabler/icons-react';

export const meta = { title: 'Toggle', group: 'Actions', description: 'A two-state button, such as showing a layer on a map.' };

export function Default() {
  return (
    <div className="flex gap-2">
      <Toggle aria-label="Show routes" defaultPressed><IconMap /> Routes</Toggle>
      <Toggle variant="outline" aria-label="Show geofences">Geofences</Toggle>
      <Toggle disabled aria-label="Traffic">Traffic</Toggle>
    </div>
  );
}
