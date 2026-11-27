import { useEffect, useState } from 'react';
import type { Alert, Convoy, LinkSummary, Route, Vehicle } from './types';

/**
 * SAMPLE DATA for the concept. A fictional sector with invented places, call signs and registrations; no real
 * locations, units or deployments. Times are relative to now so the screen always looks live.
 */

export const routes: Route[] = [
  { id: 'R-A', name: 'Route Amber', from: 'Base Kilo', to: 'FOB Delta', lengthKm: 212, corridorM: 300,
    path: [[80, 548], [170, 512], [250, 478], [326, 410], [418, 368], [498, 334], [560, 276], [640, 236], [722, 204], [802, 152], [904, 92]],
    halts: [{ id: 'A1', name: 'CP-1 Ridge gate', km: 38, kind: 'checkpoint' }, { id: 'A2', name: 'H-2 Fuel halt', km: 96, kind: 'halt', plannedMin: 20 },
      { id: 'A3', name: 'CP-3 River bridge', km: 151, kind: 'checkpoint' }, { id: 'A4', name: 'CP-4 Pass road', km: 186, kind: 'checkpoint' }] },
  { id: 'R-B', name: 'Route Birch', from: 'Depot North', to: 'Range Echo', lengthKm: 148, corridorM: 250,
    path: [[118, 112], [206, 152], [298, 186], [376, 248], [452, 300], [538, 352], [618, 428], [700, 478], [762, 524]],
    halts: [{ id: 'B1', name: 'CP-1 Mill junction', km: 34, kind: 'checkpoint' }, { id: 'B2', name: 'H-2 Rest area', km: 82, kind: 'halt', plannedMin: 30 },
      { id: 'B3', name: 'CP-3 Range gate', km: 124, kind: 'checkpoint' }] },
  { id: 'R-C', name: 'Route Cedar', from: 'Railhead Sierra', to: 'Post Lima', lengthKm: 96, corridorM: 250,
    path: [[952, 582], [884, 544], [818, 520], [758, 470], [700, 444], [642, 420], [588, 404], [536, 410]],
    halts: [{ id: 'C1', name: 'CP-1 Level crossing', km: 28, kind: 'checkpoint' }, { id: 'C2', name: 'CP-2 Canal road', km: 58, kind: 'checkpoint' },
      { id: 'C3', name: 'H-3 Handover', km: 86, kind: 'handover', plannedMin: 15 }] },
  { id: 'R-D', name: 'Route Delta', from: 'Base Kilo', to: 'Range Echo', lengthKm: 131, corridorM: 300, path: [], halts: [] },
];

const V = (callSign: string, convoyId: string, routeKm: number, speedKmh: number, ageS: number, bearer: Vehicle['bearer'], extra: Partial<Vehicle> = {}): Vehicle => ({
  id: callSign, callSign, convoyId, routeKm, speedKmh, ageS, bearer, headingDeg: 45, fuelPct: 48 + ((Number(callSign.slice(-2)) * 17 + Number(callSign.slice(1, 3))) % 44),
  registration: `${callSign.slice(1, 3)}B ${4100 + Number(callSign.slice(-2)) * 37}`,
  sidc: 'SFGPEVUL------', deviceIds: [`NVT-${callSign.replace(/\D/g, '')}`, `OBD-${callSign.replace(/\D/g, '')}`], ...extra,
});

export const initialVehicles: Vehicle[] = [
  V('C17-01', 'C-17', 132.4, 38, 3, 'cellular'), V('C17-02', 'C-17', 131.7, 38, 5, 'cellular'), V('C17-03', 'C-17', 131.0, 37, 4, 'lora'),
  V('C17-04', 'C-17', 126.2, 36, 190, 'satcom', { fuelPct: 31 }), V('C17-05', 'C-17', 125.5, 36, 6, 'lora'),
  V('C21-01', 'C-21', 41.8, 42, 2, 'cellular'), V('C21-02', 'C-21', 41.2, 42, 7, 'cellular'), V('C21-03', 'C-21', 40.6, 43, 3, 'lora'), V('C21-04', 'C-21', 40.0, 42, 9, 'lora'),
  V('C24-01', 'C-24', 79.6, 0, 4, 'cellular', { halted: { sinceMin: 11, planned: false } }), V('C24-02', 'C-24', 77.0, 0, 540, 'none', { halted: { sinceMin: 14, planned: false } }),
  V('C24-03', 'C-24', 79.1, 0, 8, 'cellular', { halted: { sinceMin: 11, planned: false } }), V('C24-04', 'C-24', 78.6, 0, 5, 'lora', { halted: { sinceMin: 11, planned: false } }),
];

/** Expected report interval by bearer (seconds): freshness is judged against it. */
export const intervalOf = (b: Vehicle['bearer']) => ({ cellular: 10, lora: 15, satcom: 60, none: 10 }[b]);

const at = (minutesFromNow: number) => new Date(Date.now() + minutesFromNow * 60_000).toISOString();

export const convoys: Convoy[] = [
  { id: 'C-24', callSign: 'C-24', status: 'halted', level: 'serious', routeId: 'R-C', vehicleIds: ['C24-01', 'C24-02', 'C24-03', 'C24-04'], commander: 'Capt. R. Sethi', departure: at(-150), eta: at(48), delayMin: 22, maxGapKm: 2 },
  { id: 'C-17', callSign: 'C-17', status: 'moving', level: 'caution', routeId: 'R-A', vehicleIds: ['C17-01', 'C17-02', 'C17-03', 'C17-04', 'C17-05'], commander: 'Maj. A. Rathore', departure: at(-208), eta: at(126), delayMin: 6, maxGapKm: 2 },
  { id: 'C-21', callSign: 'C-21', status: 'moving', level: 'normal', routeId: 'R-B', vehicleIds: ['C21-01', 'C21-02', 'C21-03', 'C21-04'], commander: 'Capt. N. Iyer', departure: at(-58), eta: at(150), delayMin: 0, maxGapKm: 2 },
  { id: 'C-30', callSign: 'C-30', status: 'planned', level: 'standby', routeId: 'R-D', vehicleIds: [], commander: 'Lt. K. Bhat', departure: at(72), maxGapKm: 2 },
];

export const initialAlerts: Alert[] = [
  { id: 'AL-1042', level: 'serious', kind: 'positionLost', convoyId: 'C-24', vehicleId: 'C24-02', title: 'C24-02 stopped off plan and has not reported for 9 min', where: 'km 77 on Route Cedar, 19 km after CP-2', raisedAt: at(-9), count: 3 },
  { id: 'AL-1041', level: 'caution', kind: 'gap', convoyId: 'C-17', vehicleId: 'C17-04', title: 'Gap of 4.8 km between C17-03 and C17-04 (limit 2 km)', where: 'km 126 to 131 on Route Amber', raisedAt: at(-4), count: 1 },
  { id: 'AL-1040', level: 'caution', kind: 'staleFix', convoyId: 'C-17', vehicleId: 'C17-04', title: 'C17-04 on satellite link; last position 3 min old', where: 'km 126 on Route Amber', raisedAt: at(-3), count: 1 },
  { id: 'AL-1036', level: 'caution', kind: 'overspeed', convoyId: 'C-21', vehicleId: 'C21-03', title: 'C21-03 at 64 km/h in a 50 km/h section', where: 'km 31 near CP-1', raisedAt: at(-21), count: 1, acknowledged: { by: 'Nk. P. Rao', at: at(-19), note: 'Spoke to driver on PTT' } },
];

export const links: LinkSummary[] = [
  { bearer: 'cellular', up: 6, total: 13 }, { bearer: 'lora', up: 5, total: 13 }, { bearer: 'satcom', up: 1, total: 4 },
];

/** Lead-vehicle speed over the last 30 minutes (km/h), one sample a minute. */
export const speedHistory: Record<string, number[]> = {
  'C-17': [34, 36, 38, 41, 44, 46, 45, 43, 39, 36, 35, 38, 40, 42, 44, 47, 52, 58, 61, 57, 49, 43, 40, 38, 37, 38, 39, 38, 38, 38],
  'C-21': [0, 0, 12, 24, 31, 36, 40, 42, 44, 45, 43, 41, 42, 44, 46, 48, 51, 55, 64, 58, 50, 46, 44, 43, 42, 42, 43, 42, 42, 42],
  'C-24': [38, 40, 41, 42, 40, 39, 41, 43, 44, 42, 40, 38, 34, 22, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};

/**
 * A live feed for the concept: every second, ages grow; healthy devices "report" on their interval (age back to 0);
 * moving vehicles advance along the route. Stale and lost devices stay silent, so their age keeps climbing.
 */
export function useLiveVehicles() {
  const [vehicles, setVehicles] = useState(initialVehicles);
  useEffect(() => {
    const t = setInterval(() => {
      setVehicles((vs) => vs.map((v) => {
        const silent = v.bearer === 'none' || v.callSign === 'C17-04';
        const interval = intervalOf(v.bearer);
        const age = v.ageS + 1;
        const reports = !silent && age >= interval;
        return { ...v, ageS: reports ? 0 : age, routeKm: v.routeKm + (v.speedKmh / 3600) };
      }));
    }, 1000);
    return () => clearInterval(t);
  }, []);
  // Seconds since the newest report from any device.
  const lastUpdate = Math.min(...vehicles.map((v) => v.ageS));
  return { vehicles, lastUpdate };
}

/** Wall clock that ticks every second. */
export function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  return now;
}
