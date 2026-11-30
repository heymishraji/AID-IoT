import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from '@aid/ui-react';

export const meta = { title: 'Command', group: 'Overlays', description: 'Search across actions and pages from the keyboard (Ctrl K).' };

export function Default() {
  return (
    <Command className="max-w-sm rounded-lg border">
      <CommandInput placeholder="Search devices and actions" />
      <CommandList>
        <CommandEmpty>Nothing found.</CommandEmpty>
        <CommandGroup heading="Devices"><CommandItem>Furnace 2 bridge</CommandItem><CommandItem>Truck DL 1C 4471</CommandItem></CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions"><CommandItem>Add a device <CommandShortcut>Ctrl N</CommandShortcut></CommandItem><CommandItem>Export readings</CommandItem></CommandGroup>
      </CommandList>
    </Command>
  );
}
