// Formatting for live operational data. One place, so every screen writes ages, times and units the same way.

/** "4 s", "3 min", "2 h 5 min": the age of a reading, from seconds. */
export function formatAge(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h} h ${m % 60} min` : `${h} h`;
}

/** Freshness from age and the expected reporting interval: fresh up to 2×, stale up to 6×, then lost. */
export function freshnessOf(ageSeconds: number, intervalSeconds: number): 'fresh' | 'stale' | 'lost' {
  if (ageSeconds <= intervalSeconds * 2) return 'fresh';
  if (ageSeconds <= intervalSeconds * 6) return 'stale';
  return 'lost';
}

/** 24-hour clock in a time zone: "21:16:42". */
export function formatClock(d: Date, timeZone: string, seconds = true): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', second: seconds ? '2-digit' : undefined, hourCycle: 'h23' }).format(d);
}

/** Numbers with Indian grouping and a unit: formatQty(1234.5, 'km', 1) → "1,234.5 km". */
export function formatQty(n: number, unit: string, digits = 0): string {
  return `${new Intl.NumberFormat('en-IN', { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n)} ${unit}`;
}
