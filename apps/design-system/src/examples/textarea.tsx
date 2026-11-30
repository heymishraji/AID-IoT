import { Label, Textarea } from '@aid/ui-react';

export const meta = { title: 'Textarea', group: 'Forms', description: 'Several lines of text, such as describing the problem in a lead form.' };

export function Default() {
  return (
    <div className="grid w-full max-w-md gap-2">
      <Label htmlFor="ta-more">Tell us more (optional)</Label>
      <Textarea id="ta-more" placeholder="Which machines or vehicles, how many sites, and what you would like to see." />
    </div>
  );
}

export function Disabled() {
  return <Textarea className="max-w-md" disabled placeholder="Disabled" aria-label="Disabled" />;
}
