import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@aid/ui-react';

export const meta = { title: 'Chart', group: 'Data display', description: 'Recharts themed by tokens. One question per chart; label it in words.' };

const DATA = [{ day: 'Mon', alerts: 4 }, { day: 'Tue', alerts: 2 }, { day: 'Wed', alerts: 7 }, { day: 'Thu', alerts: 3 }, { day: 'Fri', alerts: 1 }];
const config = { alerts: { label: 'Alerts', color: 'var(--chart-1)' } } satisfies ChartConfig;

export function Default() {
  return (
    <ChartContainer config={config} className="h-48 w-full max-w-md">
      <BarChart data={DATA}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="alerts" fill="var(--color-alerts)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
