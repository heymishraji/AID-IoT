import { Button, ButtonGroup, ButtonGroupSeparator } from '@aid/ui-react';
import { IconChevronDown } from '@tabler/icons-react';

export const meta = { title: 'Button group', group: 'Actions', description: 'Related actions joined into one control, such as an action and its menu.' };

export function Default() {
  return (
    <ButtonGroup>
      <Button variant="outline">Export</Button>
      <ButtonGroupSeparator />
      <Button variant="outline" size="icon" aria-label="More export options"><IconChevronDown /></Button>
    </ButtonGroup>
  );
}
