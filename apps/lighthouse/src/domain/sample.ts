import { useEffect, useState } from 'react';
import type { Alert, Attention, Device, Journey, Link, LngLat, Vehicle } from './types';

/**
 * SAMPLE DATA for the concept: invented journeys, call signs and devices on real civilian roads between public cities.
 * No real units, bases or movements. Times are relative to the viewer's clock so the screen always looks live.
 */

/** Current time in India as decimal hours (e.g. 14.5 = 14:30 IST). */
export function istHour(d = new Date()) {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(d);
  return Number(p.find((x) => x.type === 'hour')!.value) + Number(p.find((x) => x.type === 'minute')!.value) / 60;
}
const NOW = istHour();
/** A time relative to now, in hours (may run past midnight; displays wrap to 24 h). */
const at = (deltaH: number) => NOW + deltaH;

/** The signed-in officer's regiment: devices, journeys and alerts are scoped to it (sample name). */
export const REGIMENT = 'Alpha Transport Regiment (sample)';
/** Completed journeys in the last 7 days, for the summary. */
export const completedWeek = { total: 12, onTime: 11 };

export const journeys: Journey[] = [
  { id: 'J-1026', from: 'Delhi', to: 'Agra', lengthKm: 233, status: 'halted', commander: 'Capt. R. Sethi', maxSpreadKm: 2,
    path: [[77.30, 28.55], [77.32, 28.41], [77.33, 28.14], [77.44, 27.79], [77.67, 27.49], [78.01, 27.18]],
    checkpoints: [{ name: 'Delhi', at: 0, kind: 'start' }, { name: 'Palwal', at: 0.27, kind: 'checkpoint' }, { name: 'Kosi Kalan', at: 0.5, kind: 'halt' }, { name: 'Mathura', at: 0.7, kind: 'checkpoint' }, { name: 'Agra', at: 1, kind: 'end' }],
    departHour: at(-3.2), arriveHour: at(2.1), etaHour: at(2.6), vehicleIds: ['Charlie 1', 'Charlie 2', 'Charlie 3', 'Charlie 4'] },
  { id: 'J-1024', from: 'Delhi', to: 'Jaipur', lengthKm: 268, status: 'moving', commander: 'Maj. A. Rathore', maxSpreadKm: 2,
    path: [[77.13, 28.59], [77.03, 28.46], [76.94, 28.36], [76.62, 28.19], [76.28, 27.89], [76.20, 27.70], [75.96, 27.39], [75.79, 26.92]],
    checkpoints: [{ name: 'Delhi', at: 0, kind: 'start' }, { name: 'Manesar', at: 0.16, kind: 'checkpoint' }, { name: 'Behror', at: 0.5, kind: 'halt' }, { name: 'Shahpura', at: 0.82, kind: 'checkpoint' }, { name: 'Jaipur', at: 1, kind: 'end' }],
    departHour: at(-3.6), arriveHour: at(1.4), etaHour: at(1.77), vehicleIds: ['Alpha 1', 'Alpha 2', 'Alpha 3', 'Alpha 4', 'Alpha 5'] },
  { id: 'J-1025', from: 'Ambala', to: 'Delhi', lengthKm: 201, status: 'moving', commander: 'Capt. N. Iyer', maxSpreadKm: 2,
    path: [[76.78, 30.38], [76.88, 29.97], [76.99, 29.69], [76.97, 29.39], [77.02, 28.99], [77.16, 28.70]],
    checkpoints: [{ name: 'Ambala', at: 0, kind: 'start' }, { name: 'Karnal', at: 0.38, kind: 'checkpoint' }, { name: 'Panipat', at: 0.55, kind: 'halt' }, { name: 'Sonipat', at: 0.8, kind: 'checkpoint' }, { name: 'Delhi', at: 1, kind: 'end' }],
    departHour: at(-1.3), arriveHour: at(2.9), etaHour: at(2.85), vehicleIds: ['Bravo 1', 'Bravo 2', 'Bravo 3', 'Bravo 4'] },
  { id: 'J-1023', from: 'Alwar', to: 'Delhi', lengthKm: 164, status: 'completed', commander: 'Lt. S. Rao', maxSpreadKm: 2,
    path: [[76.60, 27.55], [76.62, 27.80], [76.80, 28.10], [77.03, 28.46], [77.13, 28.59]],
    checkpoints: [{ name: 'Alwar', at: 0, kind: 'start' }, { name: 'Delhi', at: 1, kind: 'end' }],
    departHour: at(-8.5), arriveHour: at(-4.6), etaHour: at(-4.7), vehicleIds: [] },
  { id: 'J-1027', from: 'Hisar', to: 'Delhi', lengthKm: 172, status: 'planned', commander: 'Lt. K. Bhat', maxSpreadKm: 2,
    path: [[75.72, 29.15], [76.14, 28.79], [76.61, 28.89], [77.02, 28.75], [77.13, 28.65]],
    checkpoints: [{ name: 'Hisar', at: 0, kind: 'start' }, { name: 'Delhi', at: 1, kind: 'end' }],
    departHour: at(1.2), arriveHour: at(5.2), vehicleIds: [] },
  { id: 'J-1028', from: 'Jaipur', to: 'Ajmer', lengthKm: 135, status: 'planned', commander: 'Capt. M. Das', maxSpreadKm: 2,
    path: [[75.79, 26.92], [75.30, 26.70], [74.64, 26.45]],
    checkpoints: [{ name: 'Jaipur', at: 0, kind: 'start' }, { name: 'Ajmer', at: 1, kind: 'end' }],
    departHour: at(3.4), arriveHour: at(6.3), vehicleIds: [] },
];

const dev = (vid: string, n: number, link: Link, lastSeenS: number, batteryPct?: number): Device[] => [
  { id: `NVT-${n}`, kind: 'tracker', vehicleId: vid, reportIntervalS: link === 'satcom' ? 60 : 10, lastSeenS, link, batteryPct },
  { id: `OBD-${n}`, kind: 'obd', vehicleId: vid, reportIntervalS: 30, lastSeenS: Math.min(lastSeenS, 25), link },
];
const V = (callSign: string, journeyId: string, progress: number, speedKmh: number, ageS: number, link: Link, fuelPct: number, extra: Partial<Vehicle> = {}, n = 400): Vehicle => ({
  id: callSign, callSign, kind: 'truck', journeyId, progress, speedKmh, ageS, link, fuelPct, devices: dev(callSign, n, link, ageS, 80), ...extra,
});

export const initialVehicles: Vehicle[] = [
  V('Alpha 1', 'J-1024', 0.574, 46, 3, 'cellular', 64, {}, 401), V('Alpha 2', 'J-1024', 0.571, 46, 5, 'cellular', 58, {}, 402),
  V('Alpha 3', 'J-1024', 0.568, 45, 4, 'lora', 61, { kind: 'tanker' }, 403), V('Alpha 4', 'J-1024', 0.553, 44, 190, 'satcom', 18, {}, 404),
  V('Alpha 5', 'J-1024', 0.550, 44, 6, 'lora', 52, { kind: 'recovery' }, 405),
  V('Bravo 1', 'J-1025', 0.321, 52, 2, 'cellular', 77, {}, 411), V('Bravo 2', 'J-1025', 0.318, 52, 7, 'cellular', 73, {}, 412),
  V('Bravo 3', 'J-1025', 0.315, 51, 3, 'lora', 70, { kind: 'utility' }, 413), V('Bravo 4', 'J-1025', 0.312, 51, 9, 'lora', 69, {}, 414),
  V('Charlie 1', 'J-1026', 0.452, 0, 4, 'cellular', 55, { haltedMin: 14 }, 421), V('Charlie 2', 'J-1026', 0.441, 0, 540, 'none', 49, { haltedMin: 14, devices: dev('Charlie 2', 422, 'none', 540, 11) }, 422),
  V('Charlie 3', 'J-1026', 0.450, 0, 8, 'cellular', 53, { haltedMin: 14, kind: 'tanker' }, 423), V('Charlie 4', 'J-1026', 0.448, 0, 5, 'lora', 57, { haltedMin: 14 }, 424),
];

export const initialAlerts: Alert[] = [
  { id: 'AL-1042', level: 'critical', kind: 'noSignal', journeyId: 'J-1026', vehicleId: 'Charlie 2', title: 'Charlie 2 has stopped sending its position', where: 'Delhi → Agra · last seen near Kosi Kalan', minutesAgo: 9, repeats: 3 },
  { id: 'AL-1043', level: 'critical', kind: 'unplannedHalt', journeyId: 'J-1026', title: 'Delhi → Agra halted for 14 min, off plan', where: 'Delhi → Agra · 11 km before Kosi Kalan halt', minutesAgo: 14, repeats: 1 },
  { id: 'AL-1041', level: 'warning', kind: 'late', journeyId: 'J-1024', title: 'Running 22 min behind plan', where: 'Delhi → Jaipur · after Behror', minutesAgo: 6, repeats: 1 },
  { id: 'AL-1036', level: 'info', kind: 'overspeed', journeyId: 'J-1025', vehicleId: 'Bravo 3', title: 'Bravo 3 at 64 km/h in a 50 km/h section', where: 'Ambala → Delhi · near Karnal', minutesAgo: 21, repeats: 1, acknowledgedBy: 'Nk. P. Rao' },
];

export const attention: Attention[] = [
  { id: 'AT-1', icon: 'fuel', tone: 'danger', title: 'Alpha 4 · fuel 18%', detail: 'About 95 km of fuel; 120 km to Jaipur. Refuel at Shahpura (70 km)', journeyId: 'J-1024' },
  { id: 'AT-2', icon: 'battery', tone: 'danger', title: 'Tracker NVT-422 · battery 11%', detail: 'Charlie 2 · likely why it stopped reporting', journeyId: 'J-1026' },
  { id: 'AT-3', icon: 'engine', tone: 'warn', title: 'Bravo 2 · engine temperature high', detail: 'OBD fault P0217 · 3 times in the last hour', journeyId: 'J-1025' },
  { id: 'AT-4', icon: 'sim', tone: 'warn', title: 'Alpha 4 · cellular lost, on satellite', detail: 'Position every 60 s instead of 10 s', journeyId: 'J-1024' },
];

/** Lead-vehicle speed for the last 60 minutes, one point a minute (km/h). */
export const speedHistory: Record<string, number[]> = {
  'J-1024': [42, 44, 46, 48, 47, 45, 43, 41, 44, 48, 52, 55, 58, 61, 57, 52, 48, 46, 45, 44, 0, 0, 0, 0, 0, 0, 0, 12, 28, 36, 41, 44, 46, 47, 46, 45, 44, 45, 46, 47, 46, 45, 46, 48, 47, 46, 45, 46, 47, 46, 45, 44, 45, 46, 46, 45, 46, 46, 46, 46],
  'J-1025': Array.from({ length: 60 }, (_, i) => (i < 4 ? i * 10 : 48 + Math.round(6 * Math.sin(i / 4)) + (i === 38 ? 14 : 0))),
  'J-1026': Array.from({ length: 60 }, (_, i) => (i < 44 ? 40 + Math.round(5 * Math.sin(i / 3)) : i < 46 ? 20 : 0)),
};

/** Point along a path at fraction t (planar interpolation, fine at this scale). */
export function pointAt(path: LngLat[], t: number): LngLat {
  const seg = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) { const k = d / seg[i]; return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k]; }
    d -= seg[i];
  }
  return path[path.length - 1];
}

/** Live feed for the concept: ages grow, healthy devices report on time, moving vehicles advance. */
export function useLive() {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => {
      setNow(new Date());
      setVehicles((vs) => vs.map((v) => {
        const silent = v.link === 'none' || v.callSign === 'Alpha 4';
        const interval = v.link === 'satcom' ? 60 : v.link === 'lora' ? 15 : 10;
        const age = v.ageS + 1;
        const j = journeys.find((x) => x.id === v.journeyId);
        const step = j ? v.speedKmh / 3600 / j.lengthKm : 0;
        return { ...v, ageS: !silent && age >= interval ? 0 : age, progress: Math.min(1, v.progress + step) };
      }));
    }, 1000);
    return () => clearInterval(t);
  }, []);
  return { vehicles, now, lastUpdateS: Math.min(...vehicles.map((v) => v.ageS)) };
}

export const hhmm = (h: number) => { const m = Math.round((((h % 24) + 24) % 24) * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
