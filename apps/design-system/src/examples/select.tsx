import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@aid/ui-react';

export const meta = { title: 'Select', group: 'Forms', description: 'One choice from a longer list. Under six options, prefer Radio group so all choices are visible.' };

export function Default() {
  return (
    <Select>
      <SelectTrigger className="w-64" aria-label="Industry"><SelectValue placeholder="Choose your industry" /></SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Industries</SelectLabel>
          <SelectItem value="logistics">Logistics</SelectItem>
          <SelectItem value="manufacturing">Manufacturing</SelectItem>
          <SelectItem value="utilities">Utilities</SelectItem>
          <SelectItem value="cities">Smart cities</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function Disabled() {
  return (
    <Select disabled>
      <SelectTrigger className="w-64" aria-label="Disabled"><SelectValue placeholder="Disabled" /></SelectTrigger>
      <SelectContent><SelectItem value="a">A</SelectItem></SelectContent>
    </Select>
  );
}
