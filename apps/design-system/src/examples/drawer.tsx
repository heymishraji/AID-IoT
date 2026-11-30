import { Button, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@aid/ui-react';

export const meta = { title: 'Drawer', group: 'Overlays', description: 'A panel from the bottom on phones, where a dialog would feel cramped.' };

export function Default() {
  return (
    <Drawer>
      <DrawerTrigger asChild><Button variant="outline">Filter</Button></DrawerTrigger>
      <DrawerContent>
        <DrawerHeader><DrawerTitle>Filter devices</DrawerTitle><DrawerDescription>Show only what needs attention.</DrawerDescription></DrawerHeader>
        <DrawerFooter><Button>Show 3 devices</Button><DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose></DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
