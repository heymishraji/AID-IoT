import { Label, RadioGroup, RadioGroupItem } from '@aid/ui-react';

export const meta = { title: 'Radio group', group: 'Forms', description: 'One choice from a short list (2 to 5) that people should see all at once.' };

export function Default() {
  return (
    <RadioGroup defaultValue="4g" aria-label="Connection">
      <div className="flex items-center gap-2"><RadioGroupItem value="4g" id="rg-4g" /><Label htmlFor="rg-4g">4G</Label></div>
      <div className="flex items-center gap-2"><RadioGroupItem value="wifi" id="rg-wifi" /><Label htmlFor="rg-wifi">Wi-Fi</Label></div>
      <div className="flex items-center gap-2"><RadioGroupItem value="eth" id="rg-eth" /><Label htmlFor="rg-eth">Ethernet</Label></div>
    </RadioGroup>
  );
}
