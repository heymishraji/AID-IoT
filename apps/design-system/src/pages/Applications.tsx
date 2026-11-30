import type { ReactNode } from 'react';
import { AidLockup, AidMark, cn, type AidBrand } from '../doc/ui';

/*
 * Both brands' marks in use, in one place (owner, 2026-11-30): app icon, favicon, brand icon, on a product, on a
 * T-shirt. Always both brands side by side, whatever the brand switch says, so the family and the difference read
 * together. Marks come from AidMark (generated geometry); nothing is redrawn or recoloured.
 */
const BRANDS: { b: AidBrand; name: string; product: string; device: string }[] = [
  { b: 'aid-iot', name: 'AID IoT', product: 'Cortex', device: 'IIoT Bridge' },
  { b: 'aid-defence', name: 'AID Defence', product: 'Lighthouse', device: 'NAVIC vehicle tracker' },
];

function Tile({ label, children, className, wide }: { label: string; children: ReactNode; className?: string; wide?: boolean }) {
  return (
    <figure className={cn('flex flex-col gap-2', wide && 'xl:col-span-2')}>
      <div className={cn('flex min-h-52 items-center justify-center gap-6 overflow-hidden rounded-xl border p-6', className)}>{children}</div>
      <figcaption className="text-sm text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

/** App icon: the mark centred on a white squircle with 22% corner radius; a dark variant for Defence field devices. */
function AppIcon({ b, dark }: { b: AidBrand; dark?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className={cn('grid size-24 place-items-center rounded-[22%] shadow-[0_8px_24px_-8px_rgb(0_0_0/.35)] ring-1 ring-black/5', dark ? 'bg-[#141414]' : 'bg-white')}><AidMark brand={b} size={58} /></span>
      <span className="text-xs text-muted-foreground">{b === 'aid-iot' ? 'Cortex' : 'Lighthouse'}</span>
    </div>
  );
}

/** Browser tab with the favicon at 16 px, plus the 32 px and 180 px (touch) masters. */
function Favicon({ b, title }: { b: AidBrand; title: string }) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-end gap-1 rounded-t-lg bg-muted px-2 pt-2">
        <span className="flex min-w-0 items-center gap-2 rounded-t-md bg-background px-3 py-2 text-xs shadow-xs"><AidMark brand={b} size={16} /><span className="truncate">{title}</span><span className="ml-2 text-muted-foreground">×</span></span>
        <span className="flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground">New tab</span>
      </div>
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-2"><span className="grid size-4 place-items-center"><AidMark brand={b} size={16} /></span>16</span>
        <span className="flex items-center gap-2"><AidMark brand={b} size={32} />32</span>
        <span className="flex items-center gap-2"><span className="grid size-12 place-items-center rounded-xl border bg-white"><AidMark brand={b} size={32} /></span>180 touch</span>
      </div>
    </div>
  );
}

/** Brand icon: the round social avatar and a profile header. */
function BrandIcon({ b, name }: { b: AidBrand; name: string }) {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-lg border bg-background">
      <div className={cn('h-16', b === 'aid-iot' ? 'bg-[linear-gradient(120deg,var(--aid-palette-signal-200),var(--aid-color-mark-orange-500))]' : 'bg-[linear-gradient(120deg,#2a2d31,#0e1012)]')} />
      <div className="flex items-end gap-3 px-4 pb-4">
        <span className="-mt-8 grid size-16 place-items-center rounded-full border-4 border-background bg-white shadow-sm"><AidMark brand={b} size={36} /></span>
        <span className="grid leading-tight"><span className="text-sm font-semibold">{name}</span><span className="text-xs text-muted-foreground">{b === 'aid-iot' ? 'IoT design and development · New Delhi' : 'Defence systems · New Delhi'}</span></span>
      </div>
    </div>
  );
}

/** On a product: AID IoT on a light DIN-rail enclosure label; AID Defence laser-etched on a dark rugged case. */
function Product({ b, device }: { b: AidBrand; device: string }) {
  if (b === 'aid-iot') {
    return (
      <svg viewBox="0 0 320 200" className="h-auto w-full max-w-sm" role="img" aria-label={`AID IoT mark printed on the front label of the ${device}`}>
        <defs>
          <linearGradient id="enc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBFBFA" /><stop offset="1" stopColor="#E4E3E0" /></linearGradient>
          <linearGradient id="encSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D9D8D4" /><stop offset="1" stopColor="#C9C8C3" /></linearGradient>
        </defs>
        <ellipse cx="160" cy="186" rx="130" ry="9" fill="#000" opacity=".12" />
        <path d="M262 32 L290 46 L290 170 L262 182 Z" fill="url(#encSide)" />
        <rect x="30" y="32" width="232" height="150" rx="14" fill="url(#enc)" stroke="#CFCDC8" />
        <rect x="52" y="54" width="188" height="86" rx="6" fill="#fff" stroke="#E2E1DD" />
        <foreignObject x="64" y="70" width="60" height="56"><div style={{ display: 'grid', placeItems: 'center', height: '100%' }}><AidMark brand={b} size={46} /></div></foreignObject>
        <text x="132" y="92" fontSize="15" fontWeight="600" fill="#141414" fontFamily="var(--font-sans)">IIoT Bridge</text>
        <text x="132" y="110" fontSize="9" fill="#5b5b5b" fontFamily="var(--font-data)">RS-485 · 4G · 12–24 V DC</text>
        <g fill="#141414" opacity=".75">{[0, 1, 2, 3].map((i) => <rect key={i} x={60 + i * 22} y="156" width="14" height="10" rx="2" />)}</g>
        <circle cx="226" cy="161" r="4" fill="#3FA34D" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 200" className="h-auto w-full max-w-sm" role="img" aria-label={`AID Defence mark laser-etched on the case of the ${device}`}>
      <defs><linearGradient id="rug" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3A3D40" /><stop offset="1" stopColor="#1A1C1E" /></linearGradient></defs>
      <ellipse cx="160" cy="186" rx="130" ry="9" fill="#000" opacity=".18" />
      <path d="M48 30 H272 L290 48 V164 L272 182 H48 L30 164 V48 Z" fill="url(#rug)" />
      <path d="M58 44 H262 L274 56 V156 L262 168 H58 L46 156 V56 Z" fill="none" stroke="#55595D" strokeWidth="1.5" />
      <foreignObject x="70" y="72" width="64" height="64"><div style={{ display: 'grid', placeItems: 'center', height: '100%', color: '#B9BEC2' }}><AidMark brand={b} size={52} paint="mono" /></div></foreignObject>
      <text x="146" y="96" fontSize="14" fontWeight="600" fill="#D5D9DC" fontFamily="var(--font-sans)">AID Defence</text>
      <text x="146" y="114" fontSize="9" fill="#9AA0A5" fontFamily="var(--font-data)">NAVIC TRACKER · IP67</text>
      <text x="146" y="128" fontSize="9" fill="#9AA0A5" fontFamily="var(--font-data)">S/N 0412-2026</text>
      {[[40, 40], [280, 40], [40, 172], [280, 172]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#606468" />)}
    </svg>
  );
}

/** T-shirt: chest mark, left side. AID IoT on white cotton; AID Defence one-colour on black. */
function Tee({ b }: { b: AidBrand }) {
  const dark = b === 'aid-defence';
  return (
    <svg viewBox="0 0 300 300" className="h-56 w-auto" role="img" aria-label={`${dark ? 'Black' : 'White'} T-shirt with the ${dark ? 'AID Defence' : 'AID IoT'} mark on the chest`}>
      <defs>
        <linearGradient id={`tee-${b}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dark ? '#2B2D30' : '#FFFFFF'} /><stop offset="1" stopColor={dark ? '#18191B' : '#ECEBE8'} /></linearGradient>
      </defs>
      <path d="M104 26 L66 40 L18 82 L46 128 L76 110 L76 282 L224 282 L224 110 L254 128 L282 82 L234 40 L196 26 C188 46 170 56 150 56 C130 56 112 46 104 26 Z" fill={`url(#tee-${b})`} stroke={dark ? '#0d0e0f' : '#D6D4CF'} strokeWidth="1.5" />
      <path d="M104 26 C112 46 130 56 150 56 C170 56 188 46 196 26" fill="none" stroke={dark ? '#45484c' : '#CFCCC6'} strokeWidth="5" />
      <path d="M76 110 L76 150 M224 110 L224 150" stroke={dark ? '#0d0e0f' : '#E0DED9'} strokeWidth="1" />
      <foreignObject x="170" y="78" width="40" height="40"><div style={{ display: 'grid', placeItems: 'center', height: '100%', color: '#E8EAEC' }}><AidMark brand={b} size={34} paint={dark ? 'mono' : 'colour'} /></div></foreignObject>
    </svg>
  );
}

export function LogoApplications() {
  return (
    <div className="grid gap-8">
      {BRANDS.map(({ b, name, product, device }) => (
        <div key={b} className="grid gap-4">
          <div className="flex items-center gap-3"><AidLockup brand={b} height={24} /></div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Tile label="App icon: mark on a white squircle; dark variant for field devices" className="bg-muted/40"><AppIcon b={b} /><AppIcon b={b} dark /></Tile>
            <Tile label="Favicon: 16 px small master in the tab, 32 px and 180 px touch icon" className="bg-card"><Favicon b={b} title={`${product} · ${name}`} /></Tile>
            <Tile label="Brand icon: round avatar for social profiles and sign-in" className="bg-card"><BrandIcon b={b} name={name} /></Tile>
            <Tile wide label={b === 'aid-iot' ? `On a product: printed front label of the ${device}` : `On a product: laser-etched, one colour, on the ${device}`} className="bg-muted/40"><Product b={b} device={device} /></Tile>
            <Tile label={b === 'aid-iot' ? 'T-shirt: full-colour chest mark on white' : 'T-shirt: one-colour mark on black'} className="bg-muted/40"><Tee b={b} /></Tile>
          </div>
        </div>
      ))}
    </div>
  );
}
