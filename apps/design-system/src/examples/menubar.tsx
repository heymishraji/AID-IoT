import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from '@aid/ui-react';

export const meta = { title: 'Menubar', group: 'Navigation', description: 'An application menu bar for dense desktop tools (Cortex), not for websites.' };

export function Default() {
  return (
    <Menubar>
      <MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>New report <MenubarShortcut>Ctrl N</MenubarShortcut></MenubarItem><MenubarSeparator /><MenubarItem>Export CSV</MenubarItem></MenubarContent></MenubarMenu>
      <MenubarMenu><MenubarTrigger>View</MenubarTrigger><MenubarContent><MenubarItem>Map</MenubarItem><MenubarItem>List</MenubarItem></MenubarContent></MenubarMenu>
    </Menubar>
  );
}
