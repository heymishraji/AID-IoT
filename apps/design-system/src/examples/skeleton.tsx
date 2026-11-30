import { Skeleton } from '@aid/ui-react';

export const meta = { title: 'Skeleton', group: 'Feedback', description: 'The shape of content that is loading, so the layout does not jump when it arrives.' };

export function Default() {
  return (
    <div className="flex items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="grid gap-2"><Skeleton className="h-4 w-56" /><Skeleton className="h-4 w-40" /></div>
    </div>
  );
}
