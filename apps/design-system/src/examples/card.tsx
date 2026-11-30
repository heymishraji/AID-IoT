import { Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@aid/ui-react';

export const meta = { title: 'Card', group: 'Layout', description: 'Groups one question with its answer and one action. Card radius 8 px; anything inside uses a smaller radius (concentric).' };

export function Default() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>IIoT Bridge</CardTitle>
        <CardDescription>Reads the controllers you already run over Modbus RTU.</CardDescription>
        <CardAction><Button variant="outline" size="sm">Datasheet</Button></CardAction>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">RS-485 · RS-232 · 4G · Wi-Fi · Ethernet</CardContent>
      <CardFooter><Button className="w-full">Ask about the Bridge</Button></CardFooter>
    </Card>
  );
}
