'use client';
import { lazy, Suspense, useEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react';
import type { ShaderKind, ShaderPreset } from './shader-presets';

/*
 * Shade: the one way AID pages use GPU shaders (Paper Shaders, Apache-2.0, pinned 0.0.82).
 * - Mounts only near the viewport and unmounts when far away (few WebGL contexts, no work off screen).
 * - Reduced motion: one still frame. No WebGL, or before mount: the preset's CSS fallback shows.
 * - Decorative: aria-hidden. Never put text contrast in the shader's hands; see shader-presets.ts.
 */
type Any = ComponentType<Record<string, unknown>>;
const load = (name: ShaderKind) => lazy(() => import('@paper-design/shaders-react').then((m) => ({ default: (m as unknown as Record<string, Any>)[name] })));
const CACHE: Partial<Record<ShaderKind, Any>> = {};
const get = (k: ShaderKind) => (CACHE[k] ??= load(k));

export function Shade({ preset, className, style }: { preset: ShaderPreset; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = ref.current; if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '300px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const S = get(preset.kind);
  const speed = still ? 0 : ((preset.params.speed as number | undefined) ?? 0.1);
  return (
    <div ref={ref} className={className} aria-hidden style={{ background: preset.fallback, ...style }}>
      {on && <Suspense fallback={null}><S {...preset.params} speed={speed} style={{ width: '100%', height: '100%' }} /></Suspense>}
    </div>
  );
}
