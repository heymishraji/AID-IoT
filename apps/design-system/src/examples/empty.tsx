import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@aid/ui-react';
import { IconRouter } from '@tabler/icons-react';

export const meta = { title: 'Empty', group: 'Feedback', description: 'Nothing to show yet: say why, and offer the next step.' };

export function Default() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon"><IconRouter /></EmptyMedia>
        <EmptyTitle>No devices yet</EmptyTitle>
        <EmptyDescription>Add your first IIoT Bridge and its readings appear here within a minute.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button>Add a device</Button></EmptyContent>
    </Empty>
  );
}
