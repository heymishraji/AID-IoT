import { ScrollArea, Separator } from '@aid/ui-react';

export const meta = { title: 'Scroll area', group: 'Layout', description: 'A region that scrolls on its own, with a styled scrollbar, such as a device list beside a map.' };

const DEVICES = Array.from({ length: 24 }, (_, i) => `Bridge ${String(i + 1).padStart(2, '0')}`);

export function Default() {
  return (
    <ScrollArea className="h-56 w-56 rounded-lg border">
      <div className="p-4">
        <p className="mb-3 text-sm font-medium">Devices</p>
        {DEVICES.map((d) => <div key={d}><p className="text-sm">{d}</p><Separator className="my-2" /></div>)}
      </div>
    </ScrollArea>
  );
}
