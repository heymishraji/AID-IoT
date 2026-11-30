import { Avatar, AvatarFallback, AvatarImage } from '@aid/ui-react';

export const meta = { title: 'Avatar', group: 'Data display', description: 'A person or team, with initials when there is no photo.' };

export function Default() {
  return (
    <div className="flex gap-3">
      <Avatar><AvatarImage src="" alt="" /><AvatarFallback>AM</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>RK</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>SS</AvatarFallback></Avatar>
    </div>
  );
}
