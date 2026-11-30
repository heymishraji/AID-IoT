import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@aid/ui-react';
import { IconRefresh } from '@tabler/icons-react';

export const meta = { title: 'Tooltip', group: 'Overlays', description: 'Names an icon-only button on hover and focus. Never hide information people need only in a tooltip.' };

export function Default() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild><Button variant="outline" size="icon" aria-label="Refresh readings"><IconRefresh /></Button></TooltipTrigger>
        <TooltipContent>Refresh readings</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
