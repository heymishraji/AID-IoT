import { AspectRatio } from '@aid/ui-react';

export const meta = { title: 'Aspect ratio', group: 'Layout', description: 'Keeps media at a fixed shape (3:2 photos, 16:10 hero) so the page does not jump while images load.' };

export function Default() {
  return (
    <div className="w-80">
      <AspectRatio ratio={3 / 2} className="grid place-items-center rounded-xl bg-muted text-sm text-muted-foreground">3 : 2</AspectRatio>
    </div>
  );
}
