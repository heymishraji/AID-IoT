import { Marker, MarkerContent } from '@aid/ui-react';

export const meta = { title: 'Marker', group: 'Data display', description: 'A quiet label in a stream, such as a date between messages.' };

export function Default() {
  return (
    <div className="grid w-80 gap-4">
      <Marker variant="separator"><MarkerContent>Today</MarkerContent></Marker>
      <Marker variant="border"><MarkerContent>Readings resumed at 14:02</MarkerContent></Marker>
    </div>
  );
}
