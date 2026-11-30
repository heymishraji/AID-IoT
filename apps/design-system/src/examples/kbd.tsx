import { Kbd, KbdGroup } from '@aid/ui-react';

export const meta = { title: 'Kbd', group: 'Data display', description: 'Shows a keyboard key or shortcut.' };

export function Default() {
  return <p className="text-sm text-muted-foreground">Search with <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup></p>;
}
