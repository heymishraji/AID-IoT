import { Label, Switch } from '@aid/ui-react';

export const meta = { title: 'Switch', group: 'Forms', description: 'A setting that applies at once and can be undone. No Save button needed.' };

export function Default() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2"><Switch id="sw-1" defaultChecked /><Label htmlFor="sw-1">Alert by SMS</Label></div>
      <div className="flex items-center gap-2"><Switch id="sw-2" /><Label htmlFor="sw-2">Alert by email</Label></div>
      <div className="flex items-center gap-2"><Switch id="sw-3" disabled /><Label htmlFor="sw-3">Alert by call (coming next)</Label></div>
    </div>
  );
}
