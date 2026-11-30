import { Checkbox, Label } from '@aid/ui-react';

export const meta = { title: 'Label', group: 'Forms', description: 'Names a form control. Click the label to focus or toggle its control.' };

export function Default() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="lb-terms" />
      <Label htmlFor="lb-terms">Send me the datasheet by email</Label>
    </div>
  );
}
