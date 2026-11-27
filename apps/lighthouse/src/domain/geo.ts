import type { Route } from './types';

/** Concept geometry: a route's path in map units, and the point at a distance along it. Production uses MapLibre + turf. */
const segLen = (a: [number, number], b: [number, number]) => Math.hypot(b[0] - a[0], b[1] - a[1]);

export function pathLength(path: [number, number][]) {
  let L = 0;
  for (let i = 1; i < path.length; i++) L += segLen(path[i - 1], path[i]);
  return L;
}

/** Point and heading at `km` along the route (clamped to its ends). */
export function pointAtKm(route: Route, km: number): { x: number; y: number; angle: number } {
  const p = route.path;
  const target = (Math.max(0, Math.min(km, route.lengthKm)) / route.lengthKm) * pathLength(p);
  let run = 0;
  for (let i = 1; i < p.length; i++) {
    const l = segLen(p[i - 1], p[i]);
    if (run + l >= target) {
      const t = (target - run) / l;
      return { x: p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, y: p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t, angle: Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]) };
    }
    run += l;
  }
  const a = p[p.length - 2], b = p[p.length - 1];
  return { x: b[0], y: b[1], angle: Math.atan2(b[1] - a[1], b[0] - a[0]) };
}

/** SVG path data for the route from km `a` to km `b`. */
export function subPath(route: Route, a: number, b: number) {
  const steps = 48;
  const pts = Array.from({ length: steps + 1 }, (_, i) => pointAtKm(route, a + ((b - a) * i) / steps));
  return pts.map((q, i) => `${i ? 'L' : 'M'}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ');
}
