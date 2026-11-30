import { Checkbox, Label } from '@aid/ui-react';

export const meta = { title: 'Checkbox', group: 'Forms', description: 'Turns one option on or off within a form that is saved later. For a setting that applies at once, use Switch.' };

export function Default() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2"><Checkbox id="cb-1" defaultChecked /><Label htmlFor="cb-1">Modbus RTU</Label></div>
      <div className="flex items-center gap-2"><Checkbox id="cb-2" /><Label htmlFor="cb-2">RS-232</Label></div>
      <div className="flex items-center gap-2"><Checkbox id="cb-3" disabled /><Label htmlFor="cb-3">CAN (not supported)</Label></div>
    </div>
  );
}
