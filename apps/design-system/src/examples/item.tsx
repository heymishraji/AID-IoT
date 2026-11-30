import { Button, Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@aid/ui-react';
import { IconRouter } from '@tabler/icons-react';

export const meta = { title: 'Item', group: 'Data display', description: 'A row with media, text and actions: a device, a file, a person.' };

export function Default() {
  return (
    <Item variant="outline" className="max-w-md">
      <ItemMedia variant="icon"><IconRouter /></ItemMedia>
      <ItemContent><ItemTitle>Furnace 2 bridge</ItemTitle><ItemDescription>Modbus RTU · last reading 12 s ago</ItemDescription></ItemContent>
      <ItemActions><Button variant="outline" size="sm">Open</Button></ItemActions>
    </Item>
  );
}
