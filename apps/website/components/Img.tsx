/* Responsive picture: AVIF and WebP at three widths, made by scripts/images.py. Static export, so no next/image server. */
const WIDTHS = [640, 1080, 1600];
const BASE = process.env.NEXT_PUBLIC_BASE ?? '';

export function Img({ name, alt, priority = false, thumb = false }: { name: string; alt: string; priority?: boolean; thumb?: boolean }) {
  const set = (ext: string) => WIDTHS.map((w) => `${BASE}/images/${name}-${w}.${ext} ${w}w`).join(', ');
  const sizes = thumb ? '144px' : '(min-width: 1024px) 90vw, 100vw';
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img src={`${BASE}/images/${name}-${thumb ? 640 : 1080}.webp`} alt={alt} width={1600} height={1067}
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />
    </picture>
  );
}
