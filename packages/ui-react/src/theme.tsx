import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';

/** Colour mode. `auto` follows the operating system (light or dark); `night` is chosen, never automatic. */
export type Mode = 'auto' | 'light' | 'dark' | 'night';
export type Density = 'comfortable' | 'compact';

interface ThemeValue {
  brand: string;
  mode: Mode;
  /** The mode actually showing: `auto` resolved against the OS. */
  resolvedMode: Exclude<Mode, 'auto'>;
  density: Density;
  setMode: (m: Mode) => void;
  setDensity: (d: Density) => void;
  /** Changes after the attributes are on <html>: use it as a dependency when reading token values (readToken). */
  appliedKey: string;
}

const ThemeContext = createContext<ThemeValue | null>(null);

const prefersDark = () => typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;

/**
 * Puts the brand, mode and density on <html> (data-brand, data-mode, data-density), which is all the
 * brand library's CSS needs. One provider at the root of the app; read it anywhere with useTheme().
 */
export function ThemeProvider({ brand, defaultMode = 'auto', defaultDensity = 'comfortable', storageKey, children }: {
  brand: string;
  defaultMode?: Mode;
  defaultDensity?: Density;
  /** Remember the viewer's mode and density in localStorage under this key. */
  storageKey?: string;
  children: ReactNode;
}) {
  const saved = (() => {
    if (!storageKey) return null;
    try { return JSON.parse(localStorage.getItem(storageKey) ?? 'null') as { mode?: Mode; density?: Density } | null; } catch { return null; }
  })();
  const [mode, setMode] = useState<Mode>(saved?.mode ?? defaultMode);
  const [density, setDensity] = useState<Density>(saved?.density ?? defaultDensity);
  const [osDark, setOsDark] = useState(prefersDark);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const on = () => setOsDark(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const [applied, setApplied] = useState('');
  useLayoutEffect(() => {
    const el = document.documentElement;
    el.dataset.brand = brand;
    el.dataset.mode = mode;
    el.dataset.density = density;
    const resolved = mode === 'auto' ? (osDark ? 'dark' : 'light') : mode;
    el.style.colorScheme = resolved === 'light' ? 'light' : 'dark';
    if (storageKey) { try { localStorage.setItem(storageKey, JSON.stringify({ mode, density })); } catch { /* storage unavailable */ } }
    setApplied(`${brand}:${resolved}:${density}`);
  }, [brand, mode, density, osDark, storageKey]);

  const value = useMemo<ThemeValue>(() => ({
    brand, mode, density, setMode, setDensity, appliedKey: applied,
    resolvedMode: mode === 'auto' ? (osDark ? 'dark' : 'light') : mode,
  }), [brand, mode, density, osDark, applied]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const v = useContext(ThemeContext);
  if (!v) throw new Error('useTheme() needs a <ThemeProvider> above it.');
  return v;
}

/**
 * Reads a token's current value from CSS (after mode switches), for canvas libraries such as maps, charts
 * and milsymbol. Pass a token name without the `--aid-` prefix: readToken('status-serious-fill'). Recompute when
 * useTheme().appliedKey changes.
 */
export function readToken(name: string, el: Element = document.documentElement): string {
  return getComputedStyle(el).getPropertyValue(`--aid-${name}`).trim();
}
