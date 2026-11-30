import { Progress } from '@aid/ui-react';

export const meta = { title: 'Progress', group: 'Feedback', description: 'How far a known task has got, such as a firmware update. Say what is happening in words next to it.' };

export function Default() {
  return (
    <div className="grid w-72 gap-2 text-sm">
      <div className="flex justify-between"><span>Updating firmware</span><span className="text-muted-foreground">62%</span></div>
      <Progress value={62} aria-label="Firmware update" />
    </div>
  );
}
