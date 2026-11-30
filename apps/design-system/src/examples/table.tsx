import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, StatusDot } from '@aid/ui-react';

export const meta = { title: 'Table', group: 'Data display', description: 'Rows people compare. Numbers right-aligned in the data face; state as a word plus colour. On phones, show cards instead.' };

export function Default() {
  return (
    <Table>
      <TableCaption>Readings from the last minute.</TableCaption>
      <TableHeader><TableRow><TableHead>Device</TableHead><TableHead>State</TableHead><TableHead className="text-right">Temperature</TableHead></TableRow></TableHeader>
      <TableBody>
        <TableRow><TableCell>Furnace 1</TableCell><TableCell><StatusDot tone="ok">Normal</StatusDot></TableCell><TableCell className="text-right font-data">612 °C</TableCell></TableRow>
        <TableRow><TableCell>Furnace 2</TableCell><TableCell><StatusDot tone="danger">Above limit</StatusDot></TableCell><TableCell className="text-right font-data">942 °C</TableCell></TableRow>
        <TableRow><TableCell>Furnace 3</TableCell><TableCell><StatusDot tone="warn">Delayed</StatusDot></TableCell><TableCell className="text-right font-data">598 °C</TableCell></TableRow>
      </TableBody>
    </Table>
  );
}
