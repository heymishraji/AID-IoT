import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from '@aid/ui-react';

export const meta = { title: 'Dropdown menu', group: 'Overlays', description: 'More actions behind one button. Put the destructive action last, after a separator.' };

export function Default() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="outline">Device actions</Button></DropdownMenuTrigger>
      <DropdownMenuContent className="w-52">
        <DropdownMenuLabel>Furnace 2 bridge</DropdownMenuLabel>
        <DropdownMenuItem>Rename <DropdownMenuShortcut>R</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem>Update firmware</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Remove</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
