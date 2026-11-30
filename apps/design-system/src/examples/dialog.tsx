import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Input, Label } from '@aid/ui-react';

export const meta = { title: 'Dialog', group: 'Overlays', description: 'A focused task that must be finished or cancelled before going back. Keep it short.' };

export function Default() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Rename device</Button></DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>Rename device</DialogTitle><DialogDescription>The new name shows on every dashboard.</DialogDescription></DialogHeader>
        <div className="grid gap-2"><Label htmlFor="dlg-name">Name</Label><Input id="dlg-name" defaultValue="Furnace 2 bridge" /></div>
        <DialogFooter><DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose><Button>Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
