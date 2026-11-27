import { useEffect, useState } from 'react';
import {
  Avatar, AvatarFallback, Badge, Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
  DropdownMenuTrigger, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, Icon, Input, Kbd, Separator, Sidebar,
  SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge,
  SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger, TooltipProvider, type IconName,
} from '@aid/ui-react';
import { initialAlerts, useLive } from './domain/sample';
import { Dashboard } from './screens/Dashboard';
import { Illustrations } from './screens/Illustrations';
import { DesignSystem } from './screens/DesignSystem';
import { Doc } from './screens/Doc';
import { Illustration } from './illustrations/Illustration';
import brief from '../../../docs/studies/lighthouse-dashboard/UX-BRIEF.md?raw';
import references from '../../../docs/research/12-dashboard-references.md?raw';
import audit from '../../../docs/studies/lighthouse-dashboard/AUDIT.md?raw';
import handoff from '../HANDOFF.md?raw';
import mapSpec from '../../../docs/studies/lighthouse-dashboard/MAP-SPEC.md?raw';

type Place = { id: string; label: string; icon: IconName };
const NAV: { group: string; items: Place[] }[] = [
  { group: 'Operations', items: [{ id: 'dashboard', label: 'Dashboard', icon: 'system' }, { id: 'map', label: 'Live map', icon: 'picture' }, { id: 'journeys', label: 'Journeys', icon: 'route' }, { id: 'schedule', label: 'Schedule', icon: 'schedule' }, { id: 'alerts', label: 'Alerts', icon: 'alerts' }] },
  { group: 'Fleet', items: [{ id: 'vehicles', label: 'Vehicles', icon: 'vehicle' }, { id: 'devices', label: 'Devices', icon: 'vehicleTracker' }, { id: 'locations', label: 'Locations', icon: 'waypoint' }] },
  { group: 'Administration', items: [{ id: 'links', label: 'Communication links', icon: 'satellite' }, { id: 'config', label: 'Configuration', icon: 'settings' }, { id: 'users', label: 'Users and roles', icon: 'users' }] },
  { group: 'For our review', items: [{ id: 'brief', label: 'UX brief', icon: 'book' }, { id: 'research', label: 'Reference research', icon: 'search' }, { id: 'audit', label: 'Audit of current app', icon: 'audit' }, { id: 'illustrations', label: 'Illustration styles', icon: 'palette' }, { id: 'maps', label: 'Map providers', icon: 'picture' }, { id: 'system', label: 'Design system', icon: 'iconset' }, { id: 'handoff', label: 'Developer handoff', icon: 'handoff' }] },
];
const ALL = NAV.flatMap((g) => g.items);
const placeFromHash = () => { const id = location.hash.replace(/^#\/?/, '') || 'dashboard'; return ALL.some((p) => p.id === id) ? id : 'dashboard'; };

/**
 * The AID Defence mark (owner decision 2026-11-27): the Facet geometry, links cut sharp and square to each corner,
 * in the original AID colours the founders keep. Source: packages/brand-library/brands/aid-defence/assets/logo/.
 */
function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={className}>
      <path d="M44.8 36.33L21.68 76.38L28.03 87.38L57.5 36.33Z" fill="#37A955" />
      <path d="M98.32 76.38L75.2 36.33L62.5 36.33L91.97 87.38Z" fill="#4687F3" />
      <path d="M36.88 102.71L83.12 102.71L89.47 91.71L30.53 91.71Z" fill="#FF9B06" />
      <circle cx="60" cy="21" r="8.5" fill="#FF9B06" /><circle cx="16" cy="97.21" r="8.5" fill="#4687F3" /><circle cx="104" cy="97.21" r="8.5" fill="#37A955" />
    </svg>
  );
}

export function App() {
  const [place, setPlace] = useState(placeFromHash);
  const [alerts, setAlerts] = useState(initialAlerts);
  const { vehicles, now, lastUpdateS } = useLive();
  useEffect(() => {
    const on = () => { setPlace(placeFromHash()); window.scrollTo(0, 0); };
    addEventListener('hashchange', on); return () => removeEventListener('hashchange', on);
  }, []);
  const current = ALL.find((p) => p.id === place)!;
  useEffect(() => { document.title = `${current.label} · Lighthouse`; }, [current]);
  const waiting = alerts.filter((a) => !a.acknowledgedBy).length;
  const acknowledge = (id: string) => setAlerts((as) => as.map((a) => (a.id === id ? { ...a, acknowledgedBy: 'You' } : a)));

  return (
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" asChild>
                  <a href="#/">
                    <span className="grid size-8 place-items-center rounded-lg border bg-card"><Mark className="size-6" /></span>
                    <span className="grid leading-tight"><span className="font-semibold">Lighthouse</span><span className="text-xs text-muted-foreground">AID Defence</span></span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            {NAV.map((g) => (
              <SidebarGroup key={g.group}>
                <SidebarGroupLabel>{g.group}</SidebarGroupLabel>
                <SidebarMenu>
                  {g.items.map((p) => (
                    <SidebarMenuItem key={p.id}>
                      <SidebarMenuButton asChild isActive={place === p.id} tooltip={p.label}>
                        <a href={`#/${p.id === 'dashboard' ? '' : p.id}`}><Icon name={p.icon} /><span>{p.label}</span></a>
                      </SidebarMenuButton>
                      {p.id === 'alerts' && waiting > 0 && <SidebarMenuBadge className="font-data">{waiting}</SidebarMenuBadge>}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            ))}
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <SidebarMenuButton size="lg">
                      <Avatar className="size-8 rounded-lg"><AvatarFallback className="rounded-lg">PR</AvatarFallback></Avatar>
                      <span className="grid leading-tight"><span className="font-medium">Nk. P. Rao</span><span className="text-xs text-muted-foreground">Duty officer</span></span>
                      <Icon name="expandDown" className="ml-auto size-4" />
                    </SidebarMenuButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent side="top" align="start" className="w-56">
                    <DropdownMenuLabel>Signed in as duty officer</DropdownMenuLabel>
                    <DropdownMenuItem><Icon name="settings" />Preferences</DropdownMenuItem>
                    <DropdownMenuItem><Icon name="help" />Help and shortcuts</DropdownMenuItem>
                    <DropdownMenuItem><Icon name="book" />About Lighthouse <span className="ml-auto font-data text-xs text-muted-foreground">v0.2 concept</span></DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem><Icon name="logout" />Sign out</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-1 h-4!" />
            <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
              <span className="text-muted-foreground">{NAV.find((g) => g.items.includes(current))!.group}</span>
              <Icon name="next" className="size-3.5 text-muted-foreground" />
              <span className="truncate font-medium">{current.label}</span>
            </nav>
            <div className="ml-auto flex items-center gap-2">
              <div className="relative hidden md:block">
                <Icon name="search" className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input aria-label="Search journeys, vehicles and devices" placeholder="Search journeys, vehicles, devices" className="h-8 w-72 bg-card pl-8" />
                <Kbd className="absolute top-1/2 right-2 -translate-y-1/2">⌘K</Kbd>
              </div>
              <Badge variant="outline" className="hidden gap-1.5 bg-card sm:inline-flex"><span className="size-1.5 rounded-full bg-ok" />Sample data</Badge>
            </div>
          </header>

          <main id="main" className="flex-1">
            {place === 'dashboard' && <Dashboard vehicles={vehicles} alerts={alerts} onAcknowledge={acknowledge} now={now} lastUpdateS={lastUpdateS} />}
            {place === 'brief' && <Doc source={brief} />}
            {place === 'research' && <Doc source={references} />}
            {place === 'audit' && <Doc source={audit} />}
            {place === 'handoff' && <Doc source={handoff} />}
            {place === 'maps' && <Doc source={mapSpec} />}
            {place === 'illustrations' && <Illustrations />}
            {place === 'system' && <DesignSystem />}
            {!['dashboard', 'brief', 'research', 'audit', 'handoff', 'maps', 'illustrations', 'system'].includes(place) && (
              <div className="p-6">
                <Empty className="border bg-card">
                  <EmptyHeader>
                    <EmptyMedia><Illustration name="planned" className="h-24 w-auto" /></EmptyMedia>
                    <EmptyTitle>{current.label} comes after the dashboard</EmptyTitle>
                    <EmptyDescription>This concept covers the dashboard. The place is in the navigation so the structure can be reviewed in our session.</EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent><Button asChild><a href="#/">Back to the dashboard</a></Button></EmptyContent>
                </Empty>
              </div>
            )}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
