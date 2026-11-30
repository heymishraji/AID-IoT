'use client';
import { useEffect } from 'react';

/* Adds .is-in to [data-reveal] elements as they enter the viewport (once). Content is visible without JS:
   the hidden starting state only applies under html.js, set by an inline script in the layout. */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('svg').forEach((s) => { (s as SVGSVGElement).pauseAnimations?.(); (s as SVGSVGElement).setCurrentTime?.(0); });
    }
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}
