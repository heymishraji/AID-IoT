import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@aid/ui-react';

export const meta = { title: 'Resizable', group: 'Layout', description: 'Panels people can resize, such as a list beside a map. Keyboard: focus the handle and use the arrow keys.' };

export function Default() {
  return (
    <ResizablePanelGroup direction="horizontal" className="min-h-48 max-w-lg rounded-lg border">
      <ResizablePanel defaultSize={40}><div className="grid h-full place-items-center p-6 text-sm">List</div></ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={60}><div className="grid h-full place-items-center p-6 text-sm">Map</div></ResizablePanel>
    </ResizablePanelGroup>
  );
}
