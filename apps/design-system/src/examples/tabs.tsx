import { Tabs, TabsContent, TabsList, TabsTrigger } from '@aid/ui-react';

export const meta = { title: 'Tabs', group: 'Navigation', description: 'Panels of one page. Keeps context while switching between related views.' };

export function Default() {
  return (
    <Tabs defaultValue="bridge" className="w-full max-w-lg">
      <TabsList><TabsTrigger value="bridge">IIoT Bridge</TabsTrigger><TabsTrigger value="tracking">Vehicle tracking</TabsTrigger><TabsTrigger value="cortex">Cortex</TabsTrigger></TabsList>
      <TabsContent value="bridge" className="text-sm text-muted-foreground">One box between your machines and your dashboard.</TabsContent>
      <TabsContent value="tracking" className="text-sm text-muted-foreground">Where every vehicle is, and how its engine is doing.</TabsContent>
      <TabsContent value="cortex" className="text-sm text-muted-foreground">Every device in one place.</TabsContent>
    </Tabs>
  );
}
