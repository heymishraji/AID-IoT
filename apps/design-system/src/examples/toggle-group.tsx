import { ToggleGroup, ToggleGroupItem } from '@aid/ui-react';

export const meta = { title: 'Toggle group', group: 'Actions', description: 'Picks a view or range of the same content (today, week, month). Tabs change panels; toggles change a view.' };

export function Default() {
  return (
    <ToggleGroup type="single" defaultValue="day" variant="outline" aria-label="Range">
      <ToggleGroupItem value="day">Today</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  );
}

export function Multiple() {
  return (
    <ToggleGroup type="multiple" defaultValue={['4g']} aria-label="Links">
      <ToggleGroupItem value="4g">4G</ToggleGroupItem>
      <ToggleGroupItem value="wifi">Wi-Fi</ToggleGroupItem>
      <ToggleGroupItem value="eth">Ethernet</ToggleGroupItem>
    </ToggleGroup>
  );
}
