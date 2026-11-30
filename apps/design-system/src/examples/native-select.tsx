import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@aid/ui-react';

export const meta = { title: 'Native select', group: 'Forms', description: 'The browser\'s own select, styled. Best on phones and in long forms where the native picker is faster.' };

export function Default() {
  return (
    <NativeSelect aria-label="Baud rate" defaultValue="9600">
      <NativeSelectOptGroup label="Common">
        <NativeSelectOption value="9600">9600</NativeSelectOption>
        <NativeSelectOption value="19200">19200</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOption value="115200">115200</NativeSelectOption>
    </NativeSelect>
  );
}
