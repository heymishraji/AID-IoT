import { Input, Label } from '@aid/ui-react';

export const meta = { title: 'Input', group: 'Forms', description: 'One line of text. Always with a visible label; the placeholder is an example, never the label.' };

export function Default() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="in-company">Company</Label>
      <Input id="in-company" placeholder="For example, Shree Forgings" />
    </div>
  );
}

export function States() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Input placeholder="Disabled" disabled aria-label="Disabled" />
      <Input placeholder="name@company.in" aria-invalid aria-label="Email with an error" defaultValue="name@company" />
      <Input type="file" aria-label="Attach a drawing" />
    </div>
  );
}
