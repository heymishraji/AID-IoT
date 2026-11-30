import { Badge } from '@aid/ui-react';
import { IconCircleCheck } from '@tabler/icons-react';

export const meta = { title: 'Badge', group: 'Data display', description: 'A short label on a card or row. For a live state (online, delayed) use StateBadge, which always pairs colour with a word.' };

export function Variants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>New</Badge>
      <Badge variant="secondary">Industrial</Badge>
      <Badge variant="outline">Modbus RTU</Badge>
      <Badge variant="destructive">Recalled</Badge>
    </div>
  );
}

export function WithIcon() {
  return <Badge variant="secondary"><IconCircleCheck /> On GeM</Badge>;
}
