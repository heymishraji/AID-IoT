import { Button, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@aid/ui-react';

export const meta = { title: 'Sheet', group: 'Overlays', description: 'Details beside a list without leaving it. Focus returns to the row when it closes.' };

export function Default() {
  return (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline">Open device details</Button></SheetTrigger>
      <SheetContent>
        <SheetHeader><SheetTitle>Furnace 2 bridge</SheetTitle><SheetDescription>Last reading 12 seconds ago.</SheetDescription></SheetHeader>
        <div className="grid gap-2 px-4 text-sm"><p>Temperature: 942 °C</p><p>Link: 4G</p></div>
      </SheetContent>
    </Sheet>
  );
}
