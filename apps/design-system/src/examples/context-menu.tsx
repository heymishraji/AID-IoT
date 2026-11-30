import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from '@aid/ui-react';

export const meta = { title: 'Context menu', group: 'Overlays', description: 'Right-click actions in desktop tools. Always offer the same actions somewhere visible too.' };

export function Default() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-32 w-72 place-items-center rounded-lg border border-dashed text-sm text-muted-foreground">Right-click here</ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>Open details</ContextMenuItem>
        <ContextMenuItem>Copy device ID</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Remove</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
