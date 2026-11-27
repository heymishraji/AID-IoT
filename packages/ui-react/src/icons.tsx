import type { ComponentType, SVGProps } from 'react';
import {
  IconAlertTriangle, IconAntennaBars5, IconAntennaBarsOff, IconArrowsSort, IconBattery1, IconBattery2, IconBell,
  IconBellOff, IconBellRinging, IconBook, IconBroadcast, IconBroadcastOff, IconBuilding, IconCalendarEvent, IconCheck,
  IconChevronDown, IconChevronRight, IconClipboardCheck, IconClock, IconCloud, IconCode, IconComponents, IconCpu,
  IconCrosshair, IconDeviceMobile, IconDeviceSim, IconDotsVertical, IconEngine, IconFence, IconFilter, IconFlag,
  IconGasStation, IconGauge, IconHelp, IconHistory, IconHourglass, IconIcons, IconKeyboard, IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand, IconLock, IconLogout, IconMap2, IconMapPin, IconMapPins, IconMaximize, IconMoon,
  IconMoonStars, IconNavigation, IconPalette, IconPlayerPlay, IconPlus, IconRadar, IconRadio, IconRoute, IconRouter,
  IconSatellite, IconSatelliteOff, IconSearch, IconServer, IconSettings, IconShield, IconShieldLock, IconSos, IconStack2,
  IconSun, IconTruck, IconUsers, IconUserShield, IconWifi, IconWifiOff, IconX, IconZoomIn, IconZoomOut, IconAccessible,
} from '@tabler/icons-react';

type Glyph = ComponentType<{ size?: number | string; stroke?: number | string; className?: string } & Omit<SVGProps<SVGSVGElement>, 'stroke' | 'ref'>>;

/**
 * AID glyphs: product hardware and concepts Tabler does not draw. Same grid and stroke as Tabler
 * (24 × 24, round caps and joins, stroke = currentColor) so they sit in one set.
 */
const aid = (paths: JSX.Element): Glyph => function AidGlyph({ size = 24, stroke = 2, className, ...rest }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} {...rest}>{paths}</svg>
  );
};

/** Vehicle tracker: a sealed box with a position fix. */
const VehicleTracker = aid(<><rect x="4" y="9" width="16" height="11" rx="2" /><path d="M12 13.5v.01" /><path d="M12 13.5m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0" /><path d="M8 9v-2a4 4 0 0 1 8 0v2" /></>);
/** Belt pager: a small body-worn unit with a clip. */
const BeltPager = aid(<><rect x="6" y="6" width="12" height="15" rx="2" /><path d="M9 3h6v3" /><path d="M9 10h6" /><path d="M9 13h4" /><path d="M10 18h4" /></>);
/** PTT handheld: a push-to-talk radio with antenna and grille. */
const PttHandheld = aid(<><rect x="7" y="7" width="10" height="14" rx="2" /><path d="M9 7v-4" /><path d="M10 11h4" /><path d="M10 14h4" /><path d="M10 17h4" /><path d="M17 11h1.5" /></>);
/** SatCom unit: a terminal with a dish. */
const SatcomUnit = aid(<><rect x="4" y="15" width="16" height="6" rx="1.5" /><path d="M7 18h.01" /><path d="M8 12a5 5 0 0 1 8 -6l-8 6z" /><path d="M12 9l3 -3" /><path d="M10.5 12.5l-.5 2.5" /></>);
/** LoRa link: a node with long-range arcs. */
const Lora = aid(<><path d="M12 12m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" /><path d="M8.5 8.5a5 5 0 0 0 0 7" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13" /><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13" /></>);
/** LoRa link lost. */
const LoraOff = aid(<><path d="M8.5 8.5a5 5 0 0 0 0 7" /><path d="M15.5 8.5a5 5 0 0 1 .9 5.4" /><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13" /><path d="M18.5 5.5a9.2 9.2 0 0 1 2 8" /><path d="M3 3l18 18" /></>);
/** OBD device: the vehicle diagnostics connector. */
const ObdDevice = aid(<><path d="M4 8h16l-2 9h-12z" /><path d="M8 11h.01" /><path d="M12 11h.01" /><path d="M16 11h.01" /><path d="M9.5 14h.01" /><path d="M14.5 14h.01" /></>);
/** NavIC fix: the regional constellation over a position. */
const NavicFix = aid(<><path d="M12 13m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M12 15v6" /><path d="M3 9c3 -4 15 -4 18 0" /><path d="M6 4.5h.01" /><path d="M12 3h.01" /><path d="M18 4.5h.01" /></>);
/** Convoy: vehicles in order of march. */
const Convoy = aid(<><rect x="2" y="10" width="5" height="5" rx="1" /><rect x="9.5" y="10" width="5" height="5" rx="1" /><rect x="17" y="10" width="5" height="5" rx="1" /><path d="M2 19h20" /><path d="M19 17l2 2l-2 2" /></>);
/** Geofence: a fenced zone. */
const Geofence = aid(<><path d="M4 7l6 -3l9 3l1 9l-8 4l-8 -4z" strokeDasharray="2 3" /><path d="M12 11m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M12 13v3" /></>);
/** Halt: a planned stop on a route. */
const Halt = aid(<><path d="M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0" /><path d="M9 9v6" /><path d="M15 9v6" /></>);

/**
 * The icon vocabulary of AID product UI, by meaning. Use the name, never the Tabler component directly, so the
 * set can change in one place. Tabler Icons (MIT) for everything it draws; AID glyphs for the rest.
 */
export const icons = {
  // Places and navigation
  picture: IconMap2, convoys: Convoy, alerts: IconBell, schedule: IconCalendarEvent, devices: IconCpu,
  locations: IconMapPins, links: IconBroadcast, users: IconUsers, settings: IconSettings, help: IconHelp,
  audit: IconClipboardCheck, system: IconComponents, handoff: IconCode, book: IconBook, palette: IconPalette, iconset: IconIcons,
  collapse: IconLayoutSidebarLeftCollapse, expand: IconLayoutSidebarLeftExpand, logout: IconLogout,
  // Hardware and links
  vehicleTracker: VehicleTracker, beltPager: BeltPager, pttHandheld: PttHandheld, satcomUnit: SatcomUnit, obd: ObdDevice,
  navic: NavicFix, lora: Lora, loraOff: LoraOff, satellite: IconSatellite, satelliteOff: IconSatelliteOff,
  cellular: IconAntennaBars5, cellularOff: IconAntennaBarsOff, broadcast: IconBroadcast, broadcastOff: IconBroadcastOff,
  wifi: IconWifi, wifiOff: IconWifiOff, sim: IconDeviceSim, server: IconServer, cloud: IconCloud, router: IconRouter,
  radio: IconRadio, radar: IconRadar, mobile: IconDeviceMobile,
  // Vehicle and route
  vehicle: IconTruck, route: IconRoute, halt: Halt, geofence: Geofence, fence: IconFence, waypoint: IconMapPin,
  heading: IconNavigation, speed: IconGauge, fuel: IconGasStation, engine: IconEngine, battery: IconBattery2,
  batteryLow: IconBattery1, crosshair: IconCrosshair, flag: IconFlag, building: IconBuilding,
  // State and time
  warning: IconAlertTriangle, sos: IconSos, shield: IconShield, secure: IconShieldLock, role: IconUserShield,
  lock: IconLock, clock: IconClock, age: IconHourglass, history: IconHistory, replay: IconPlayerPlay,
  alarmOn: IconBellRinging, alarmOff: IconBellOff,
  // Actions
  check: IconCheck, close: IconX, add: IconPlus, search: IconSearch, filter: IconFilter, sort: IconArrowsSort,
  more: IconDotsVertical, next: IconChevronRight, expandDown: IconChevronDown, fullscreen: IconMaximize,
  zoomIn: IconZoomIn, zoomOut: IconZoomOut, layers: IconStack2, keyboard: IconKeyboard, accessibility: IconAccessible,
  // Modes
  light: IconSun, dark: IconMoon, night: IconMoonStars,
} satisfies Record<string, Glyph>;

export type IconName = keyof typeof icons;

/** Names of the AID-drawn glyphs (shown as such in the icon reference). */
export const aidGlyphs: IconName[] = ['vehicleTracker', 'beltPager', 'pttHandheld', 'satcomUnit', 'obd', 'navic', 'lora', 'loraOff', 'convoys', 'geofence', 'halt'];

/**
 * One icon. Decorative by default (aria-hidden); give it `label` when it is the only thing that carries the meaning.
 * Sizes: sm 16 (inline with caption text), md 20 (controls, default), lg 24 (alone).
 */
export function Icon({ name, size = 'md', label, className }: { name: IconName; size?: 'sm' | 'md' | 'lg'; label?: string; className?: string }) {
  const C = icons[name] as Glyph;
  const px = { sm: 16, md: 20, lg: 24 }[size];
  const cls = ['aid-icon', size !== 'md' && `aid-icon--${size}`, className].filter(Boolean).join(' ');
  return label
    ? <C size={px} stroke={1.75} className={cls} role="img" aria-label={label} />
    : <C size={px} stroke={1.75} className={cls} aria-hidden="true" focusable="false" />;
}
