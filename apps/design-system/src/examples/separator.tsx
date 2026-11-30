import { Separator } from '@aid/ui-react';

export const meta = { title: 'Separator', group: 'Layout', description: 'A thin line between groups. Prefer space; use a line only where space alone is not enough.' };

export function Default() {
  return (
    <div className="w-72 text-sm">
      <p className="font-medium">IIoT Bridge</p>
      <p className="text-muted-foreground">Industrial protocol gateway</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4"><span>Modbus</span><Separator orientation="vertical" /><span>RS-485</span><Separator orientation="vertical" /><span>4G</span></div>
    </div>
  );
}
