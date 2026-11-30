import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, Button } from '@aid/ui-react';

export const meta = { title: 'Alert dialog', group: 'Overlays', description: 'Confirms an action that is hard to undo. Name the action on the button, never just "OK".' };

export function Default() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="destructive">Remove device</Button></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader><AlertDialogTitle>Remove Furnace 2 bridge?</AlertDialogTitle><AlertDialogDescription>Its history stays in reports, but it stops sending readings.</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Keep it</AlertDialogCancel><AlertDialogAction>Remove device</AlertDialogAction></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
