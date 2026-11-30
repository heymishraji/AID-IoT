'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
export { C, mix } from './shade-colors';

/*
 * Shade: the one way the site uses GPU shaders (Paper Shaders, Apache-2.0, pinned 0.0.82).
 * - Colours come from the brand library's generated values, so a brand change reaches every shader.
 * - A shader mounts only near the viewport and unmounts when far away (few WebGL contexts, no work off screen).
 * - Calm by rule (owner, 2026-11-30): slow (speed 0.08 to 0.12), soft, low contrast. Behind text, every shader colour
 *   stays within about 15% of the surface it sits on, so text contrast is the same as on the plain surface.
 * - Reduced motion: the shader renders one still frame. No WebGL or before mount: the CSS fallback shows.
 */
const load = (name: string) => dynamic(() => import('@paper-design/shaders-react').then((m) => (m as unknown as Record<string, React.ComponentType<Record<string, unknown>>>)[name]), { ssr: false });
const SHADERS = {
  MeshGradient: load('MeshGradient'),
  Dithering: load('Dithering'),
  Waves: load('Waves'),
  GrainGradient: load('GrainGradient'),
  LiquidMetal: load('LiquidMetal'),
};
type Kind = keyof typeof SHADERS;

export function Shade({ kind, params, className, fallback, style }: { kind: Kind; params: Record<string, unknown>; className?: string; fallback?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '300px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const S = SHADERS[kind];
  return (
    <div ref={ref} className={className} aria-hidden style={{ background: fallback, ...style }}>
      {on && <S {...params} speed={still ? 0 : (params.speed ?? 0.1)} style={{ width: '100%', height: '100%' }} />}
    </div>
  );
}
