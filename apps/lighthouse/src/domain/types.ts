/**
 * Lighthouse data contracts (v0.2, proposal for the back-end team).
 * Shapes the UI reads. The Java back end owns them: mirror each as a DTO, store in MongoDB (collection noted), and
 * push changes to the UI over WebSocket or SSE. Device telemetry arrives through AWS IoT Core (MQTT) and Amazon SQS.
 * Wire format: ISO 8601 UTC times, WGS84 [longitude, latitude], km, km/h, litres, percent.
 */

export type Iso = string;
export type LngLat = [number, number];

/** How a device's last message arrived. */
export type Link = 'cellular' | 'lora' | 'satcom' | 'none';

/** Collection `devices`. Position fix, link and power are separate facts. */
export interface Device {
  id: string;                         // "NVT-0412"
  kind: 'tracker' | 'obd' | 'ptt' | 'pager' | 'satcom';
  vehicleId?: string;
  reportIntervalS: number;            // expected interval; freshness is judged against it
  lastSeenS: number;                  // seconds since the last message (computed at send time)
  link: Link;
  batteryPct?: number;
}

/** Collection `vehicles` (latest derived state written by the back end). */
export interface Vehicle {
  id: string;
  callSign: string;                   // "Alpha 3": what operators say on the radio
  kind: 'truck' | 'tanker' | 'utility' | 'recovery';
  journeyId?: string;
  progress: number;                   // 0–1 along the journey's route
  speedKmh: number;
  fuelPct?: number;                   // from OBD; absent when no OBD unit
  ageS: number;                       // seconds since the last position
  link: Link;
  devices: Device[];
  haltedMin?: number;                 // stationary for this long, away from a planned halt
}

export interface Checkpoint { name: string; at: number; kind: 'start' | 'checkpoint' | 'halt' | 'end' }

/** Collection `journeys` (a planned movement of vehicles along a route). */
export interface Journey {
  id: string;                         // "J-1024"
  from: string;
  to: string;
  path: LngLat[];                     // GeoJSON LineString coordinates in production
  lengthKm: number;
  checkpoints: Checkpoint[];
  status: 'planned' | 'moving' | 'halted' | 'completed';
  departHour: number;                 // today, decimal hours IST (concept); ISO times in production
  arriveHour: number;                 // planned arrival
  etaHour?: number;                   // current estimate
  commander: string;
  vehicleIds: string[];
  maxSpreadKm: number;                // allowed distance between first and last vehicle
}

/** Collection `alerts`. Raised by back-end rules. Acknowledge and clear are separate; both are audited. */
export interface Alert {
  id: string;
  level: 'critical' | 'warning' | 'info';
  kind: 'unplannedHalt' | 'noSignal' | 'late' | 'spread' | 'overspeed' | 'offRoute' | 'lowFuel' | 'lowBattery' | 'engineFault' | 'sos';
  journeyId?: string;
  vehicleId?: string;
  title: string;
  where?: string;
  minutesAgo: number;
  repeats: number;
  acknowledgedBy?: string;
}

/** A thing to fix that is not urgent: maintenance and device health. */
export interface Attention {
  id: string;
  icon: 'fuel' | 'battery' | 'engine' | 'broadcastOff' | 'sim';
  tone: 'warn' | 'danger';
  title: string;
  detail: string;
  journeyId?: string;
}
