import { Alert, AlertDescription, AlertTitle } from '@aid/ui-react';
import { IconAlertTriangle, IconInfoCircle } from '@tabler/icons-react';

export const meta = { title: 'Alert', group: 'Feedback', description: 'A message that stays on the page until the situation changes. Use a toast only for confirmations that can disappear.' };

export function Default() {
  return (
    <Alert className="max-w-lg">
      <IconInfoCircle />
      <AlertTitle>Firmware 2.4 is ready</AlertTitle>
      <AlertDescription>Bridges update overnight. Readings keep logging while they restart.</AlertDescription>
    </Alert>
  );
}

export function Destructive() {
  return (
    <Alert variant="destructive" className="max-w-lg">
      <IconAlertTriangle />
      <AlertTitle>Furnace 2 is above its limit</AlertTitle>
      <AlertDescription>942 °C against a limit of 900 °C. Assigned to the shift supervisor.</AlertDescription>
    </Alert>
  );
}
