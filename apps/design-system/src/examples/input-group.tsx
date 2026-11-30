import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from '@aid/ui-react';
import { IconSearch } from '@tabler/icons-react';

export const meta = { title: 'Input group', group: 'Forms', description: 'An input with icons, units or a button attached, so they read as one control.' };

export function Default() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupAddon><IconSearch /></InputGroupAddon>
        <InputGroupInput placeholder="Search devices" aria-label="Search devices" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="65" aria-label="Speed limit" />
        <InputGroupAddon align="inline-end"><InputGroupText>km/h</InputGroupText></InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="name@company.in" aria-label="Email" />
        <InputGroupAddon align="inline-end"><InputGroupButton variant="secondary">Send</InputGroupButton></InputGroupAddon>
      </InputGroup>
    </div>
  );
}
