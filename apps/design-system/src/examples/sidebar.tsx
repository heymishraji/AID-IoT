import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from '@aid/ui-react';
import { IconBell, IconLayoutDashboard, IconRouter } from '@tabler/icons-react';

export const meta = { title: 'Sidebar', group: 'Navigation', description: 'The main navigation of an app such as Cortex. Collapses to icons on small screens.' };

export function Default() {
  return (
    <SidebarProvider className="min-h-0 w-64 overflow-hidden rounded-lg border">
      <Sidebar collapsible="none" className="w-full">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Cortex</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem><SidebarMenuButton isActive><IconLayoutDashboard /> Overview</SidebarMenuButton></SidebarMenuItem>
                <SidebarMenuItem><SidebarMenuButton><IconRouter /> Devices</SidebarMenuButton></SidebarMenuItem>
                <SidebarMenuItem><SidebarMenuButton><IconBell /> Alerts</SidebarMenuButton></SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
