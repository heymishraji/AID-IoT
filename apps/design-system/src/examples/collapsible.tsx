import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from '@aid/ui-react';
import { IconSelector } from '@tabler/icons-react';

export const meta = { title: 'Collapsible', group: 'Disclosure', description: 'Hides detail until asked for, such as the full spec under a product.' };

export function Default() {
  return (
    <Collapsible className="w-80 rounded-lg border p-4">
      <div className="flex items-center justify-between"><p className="text-sm font-medium">Full specification</p><CollapsibleTrigger asChild><Button variant="ghost" size="icon-sm" aria-label="Show specification"><IconSelector /></Button></CollapsibleTrigger></div>
      <CollapsibleContent className="mt-3 grid gap-1 text-sm text-muted-foreground"><p>Power: 12–24 V DC</p><p>Logging: micro-SD</p><p>Enclosure: DIN rail</p></CollapsibleContent>
    </Collapsible>
  );
}
