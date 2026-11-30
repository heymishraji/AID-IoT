import { Button, DirectionProvider } from '@aid/ui-react';

export const meta = { title: 'Direction', group: 'Layout', description: 'Sets reading direction for components that need it (right-to-left languages).' };

export function Default() {
  return (
    <DirectionProvider dir="ltr">
      <div className="flex gap-2"><Button variant="outline">Back</Button><Button>Next</Button></div>
    </DirectionProvider>
  );
}
