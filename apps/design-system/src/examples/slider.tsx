import { Slider } from '@aid/ui-react';

export const meta = { title: 'Slider', group: 'Forms', description: 'Picks a value in a range where the exact number matters less than the position, such as an alert threshold.' };

export function Default() {
  return <Slider className="w-72" defaultValue={[65]} max={120} step={5} aria-label="Speed limit" />;
}

export function Range() {
  return <Slider className="w-72" defaultValue={[2, 8]} max={12} step={1} aria-label="Temperature range" />;
}
