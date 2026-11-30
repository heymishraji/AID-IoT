import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@aid/ui-react';

export const meta = { title: 'Navigation menu', group: 'Navigation', description: 'Site navigation with panels. The website header uses this pattern for its mega menus.' };

export function Default() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[420px] grid-cols-2 gap-2 p-3">
              {['IIoT Bridge', 'Vehicle tracking', 'Cortex', 'Engineering services'].map((t) => (
                <li key={t}><NavigationMenuLink href="#"><span className="font-medium">{t}</span></NavigationMenuLink></li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem><NavigationMenuLink href="#">Customers</NavigationMenuLink></NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
