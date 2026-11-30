import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '@aid/ui-react';

export const meta = { title: 'Combobox', group: 'Forms', description: 'Type to filter a long list, then pick one. Use when the list is too long to scan.' };

const PROTOCOLS = ['Modbus RTU', 'Modbus TCP', 'RS-485', 'RS-232', 'MQTT', 'OPC UA', 'CAN'];

export function Default() {
  return (
    <Combobox items={PROTOCOLS}>
      <ComboboxInput placeholder="Find a protocol" aria-label="Protocol" />
      <ComboboxContent>
        <ComboboxEmpty>No protocol found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
