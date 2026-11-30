import { useState } from 'react';
import { Calendar } from '@aid/ui-react';

export const meta = { title: 'Calendar', group: 'Forms', description: 'Picks a date or a range on a month grid. Pair with a Popover for a date field.' };

export function Default() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 10, 30));
  return <Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={new Date(2026, 10, 1)} className="rounded-lg border" />;
}
