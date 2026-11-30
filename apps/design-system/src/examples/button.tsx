import { Button, Spinner } from '@aid/ui-react';
import { IconArrowRight, IconDownload, IconPlus } from '@tabler/icons-react';

export const meta = { title: 'Button', group: 'Actions', description: 'Starts an action. One primary button per view; outline, secondary and ghost carry the rest in order of importance.' };

export function Default() {
  return <Button>Tell us the problem <IconArrowRight /></Button>;
}

export function Variants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="destructive">Remove device</Button>
    </div>
  );
}

export function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add device"><IconPlus /></Button>
    </div>
  );
}

export function States() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>Disabled</Button>
      <Button disabled><Spinner /> Sending</Button>
      <Button variant="outline"><IconDownload /> Datasheet</Button>
    </div>
  );
}
