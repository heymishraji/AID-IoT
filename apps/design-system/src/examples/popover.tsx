import { Button, Input, Label, Popover, PopoverContent, PopoverTrigger } from '@aid/ui-react';

export const meta = { title: 'Popover', group: 'Overlays', description: 'A small panel anchored to a control, for quick settings that do not need a dialog.' };

export function Default() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button variant="outline">Set limit</Button></PopoverTrigger>
      <PopoverContent className="w-64">
        <div className="grid gap-2"><Label htmlFor="pop-lim">Alert above (°C)</Label><Input id="pop-lim" defaultValue="900" /></div>
      </PopoverContent>
    </Popover>
  );
}
