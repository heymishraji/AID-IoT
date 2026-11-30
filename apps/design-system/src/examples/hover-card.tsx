import { Button, HoverCard, HoverCardContent, HoverCardTrigger } from '@aid/ui-react';

export const meta = { title: 'Hover card', group: 'Overlays', description: 'A preview on hover for sighted mouse users. The same detail must be reachable by click.' };

export function Default() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild><Button variant="link">IIoT Bridge</Button></HoverCardTrigger>
      <HoverCardContent className="w-72 text-sm"><p className="font-medium">IIoT Bridge</p><p className="text-muted-foreground">Industrial protocol gateway. Modbus · RS-485 · RS-232 · 12–24 V DC.</p></HoverCardContent>
    </HoverCard>
  );
}
