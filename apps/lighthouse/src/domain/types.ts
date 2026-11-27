/**
 * Lighthouse data contracts (v0.1, proposal for the back-end team).
 * These are the shapes the UI reads. The Java back end owns them: mirror each as a DTO, store in MongoDB
 * (collection noted per type), and push changes to the UI over WebSocket or SSE. Telemetry arrives from
 * devices through AWS IoT Core (MQTT) and is queued on SQS before the back end processes it.
 * All times are ISO 8601 UTC strings on the wire; the UI shows IST and Zulu. Distances in km, speeds in km/h.
 */

export type Iso = string;

/** Severity: the protected six-level status model shared by every AID product. */
export type Level = 'off' | 'standby' | 'normal' | 'caution' | 'serious' | 'critical';

/** How a device's last report reached us. */
export type Bearer = 'cellular' | 'lora' | 'satcom' | 'none';

/** Collection `devices`. One physical unit. Position fix, link and power are separate facts. */
export interface Device {
  id: string;                        // e.g. "NVT-0417"
  kind: 'vehicleTracker' | 'obd' | 'pttHandheld' | 'beltPager' | 'satcomUnit';
  vehicleId?: string;                // fitted to a vehicle, or
  personId?: string;                 // carried by a person (belt pager, PTT)
  firmware: string;
  reportIntervalS: number;           // expected interval; freshness is judged against it
  lastSeen: Iso;                     // last message of any kind (presence)
  lastFix?: Iso;                     // last valid NavIC/GNSS position
  bearer: Bearer;                    // how the last message arrived
  batteryPct?: number;
  signal?: 0 | 1 | 2 | 3 | 4;
}

/** Collection `vehicles`. */
export interface Vehicle {
  id: string;
  callSign: string;                  // "C17-03": what operators say on the radio
  registration: string;
  sidc: string;                      // tactical symbol code (MIL-STD-2525 / APP-6)
  convoyId?: string;
  deviceIds: string[];
  // Latest derived state (written by the back end from telemetry):
  routeKm: number;                   // distance along the planned route
  speedKmh: number;
  headingDeg: number;
  fuelPct?: number;
  ageS: number;                      // seconds since last fix, computed server-side at send time
  bearer: Bearer;
  halted?: { sinceMin: number; planned: boolean };
}

/** A planned stop or checkpoint on a route. */
export interface Halt {
  id: string;
  name: string;                      // "CP-3 Tawi bridge"
  km: number;
  kind: 'checkpoint' | 'halt' | 'handover';
  plannedMin?: number;
}

/** Collection `routes`. The planned route; geometry is a GeoJSON LineString in production. */
export interface Route {
  id: string;
  name: string;
  from: string;
  to: string;
  lengthKm: number;
  corridorM: number;                 // allowed deviation either side of the route
  halts: Halt[];
  /** Concept only: points in map units (production: GeoJSON coordinates, EPSG:4326). */
  path: [number, number][];
}

/** Collection `convoys` (today's "journey"). */
export interface Convoy {
  id: string;
  callSign: string;                  // "C-17"
  status: 'planned' | 'moving' | 'halted' | 'arrived';
  level: Level;                      // worst open condition
  routeId: string;
  vehicleIds: string[];
  commander: string;
  departure: Iso;
  eta?: Iso;
  delayMin?: number;
  maxGapKm: number;                  // limit for spacing between consecutive vehicles
}

/** Collection `alerts`. Raised by back-end rules. Acknowledge and clear are separate, both audited. */
export interface Alert {
  id: string;
  level: Level;
  kind: 'unplannedHalt' | 'positionLost' | 'gap' | 'staleFix' | 'overspeed' | 'corridor' | 'geofence' | 'sos' | 'lowBattery';
  convoyId: string;
  vehicleId?: string;
  title: string;                     // plain sentence: what happened
  where?: string;                    // "km 77, 3 km north of CP-4"
  raisedAt: Iso;
  count: number;                     // repeats escalate one alert instead of adding rows
  acknowledged?: { by: string; at: Iso; note?: string };
  clearedAt?: Iso;
}

/** Link health for the status bar. */
export interface LinkSummary { bearer: Exclude<Bearer, 'none'>; up: number; total: number }
