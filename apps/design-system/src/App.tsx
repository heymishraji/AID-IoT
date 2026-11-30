import { useEffect, useState, type ComponentType } from 'react';
import { AidLockup, AidMark, Icon, ToggleGroup, ToggleGroupItem, TooltipProvider, cn, type AidBrand } from './doc/ui';
import { Overview } from './pages/Overview';
import { Using } from './pages/Using';
import { Logo } from './pages/Logo';
import { Loader } from './pages/Loader';
import { Accessibility, Colour, Iconography, IllustrationPage, Layout, Typography } from './pages/Foundations';
import { Components } from './pages/Components';
import { Patterns } from './pages/Patterns';
import { HomeBlocks, PartnerLogos, PatternPage, PhotoFinish, Shaders, WebPrinciples } from './pages/Web';
import { ComponentDoc } from './pages/ComponentDoc';
import { Brands } from './pages/Brands';
import { GROUP_ORDER, REGISTRY } from './doc/registry';

export const BrandContext = { current: 'aid-iot' as AidBrand };

const NAV: { group: string; pages: { id: string; label: string; C: ComponentType<{ brand: AidBrand }> }[] }[] = [
  { group: 'Get started', pages: [{ id: 'overview', label: 'Overview', C: Overview }, { id: 'using', label: 'Using the system', C: Using }, { id: 'brands', label: 'Two brands, one system', C: Brands }] },
  { group: 'Brand', pages: [{ id: 'logo', label: 'Logo', C: Logo }, { id: 'loader', label: 'Loader', C: Loader }, { id: 'colour', label: 'Colour', C: Colour }, { id: 'typography', label: 'Typography', C: Typography }, { id: 'iconography', label: 'Iconography', C: Iconography }, { id: 'illustration', label: 'Illustration', C: IllustrationPage }] },
  { group: 'Foundations', pages: [{ id: 'layout', label: 'Layout and spacing', C: Layout }, { id: 'accessibility', label: 'Accessibility', C: Accessibility }] },
  { group: 'Website', pages: [{ id: 'web', label: 'Web principles', C: WebPrinciples }, { id: 'blocks', label: 'Home page blocks', C: HomeBlocks }, { id: 'shaders', label: 'Shaders', C: Shaders }, { id: 'photo-finish', label: 'Photo finish', C: PhotoFinish }, { id: 'pattern', label: 'Brand pattern', C: PatternPage }, { id: 'partner-logos', label: 'Partner logos', C: PartnerLogos }] },
  { group: 'Components', pages: [{ id: 'components', label: 'Choosing a component', C: Components }, { id: 'patterns', label: 'Operations patterns', C: Patterns }] },
  // One page per component, from src/examples (shadcn docs format). Grouped by meta.group.
  ...GROUP_ORDER.map((group) => ({
    group,
    pages: REGISTRY.filter((e) => e.meta.group === group).map((e) => ({ id: `components/${e.slug}`, label: e.meta.title, C: () => <ComponentDoc entry={e} /> })),
  })).filter((g) => g.pages.length),
];
const ALL = NAV.flatMap((g) => g.pages);
const route = () => { const h = location.hash.replace(/^#\/?/, ''); const id = h.startsWith('components/') ? h.split('/').slice(0, 2).join('/') : h.split('/')[0] || 'overview'; return ALL.some((p) => p.id === id) ? id : 'overview'; };

export function App() {
  const [page, setPage] = useState(route);
  const [brand, setBrand] = useState<AidBrand>('aid-iot');
  const [menu, setMenu] = useState(false);
  useEffect(() => { const on = () => { setPage(route()); setMenu(false); window.scrollTo(0, 0); }; addEventListener('hashchange', on); return () => removeEventListener('hashchange', on); }, []);
  useEffect(() => { document.documentElement.dataset.brand = brand; BrandContext.current = brand; }, [brand]);
  const current = ALL.find((p) => p.id === page)!;
  useEffect(() => { document.title = `${current.label} · AID design system`; }, [current]);
  const Current = current.C;

  return (
    <TooltipProvider>
      <a href="#content" className="sr-only z-50 rounded-md bg-card px-3 py-2 text-sm shadow focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/90 px-4 backdrop-blur md:px-6">
        <button type="button" className="grid size-9 place-items-center rounded-md hover:bg-accent md:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}><Icon name="more" /></button>
        <a href="#/overview" className="flex items-center gap-3 rounded-md" aria-label="AID design system home"><span className="sm:hidden"><AidMark brand={brand} size={28} /></span><span className="hidden sm:inline-flex"><AidLockup brand={brand} height={28} /></span><span className="hidden border-l pl-3 text-sm text-muted-foreground sm:inline">Design system</span></a>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden text-sm text-muted-foreground lg:inline">Showing</span>
          <ToggleGroup type="single" variant="outline" size="sm" value={brand} onValueChange={(v) => v && setBrand(v as AidBrand)} aria-label="Brand">
            <ToggleGroupItem value="aid-iot" aria-label="AID IoT"><span className="sm:hidden">IoT</span><span className="hidden sm:inline">AID IoT</span></ToggleGroupItem><ToggleGroupItem value="aid-defence" aria-label="AID Defence"><span className="sm:hidden">Defence</span><span className="hidden sm:inline">AID Defence</span></ToggleGroupItem>
          </ToggleGroup>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-[1400px]">
        <nav aria-label="Design system" className={cn('fixed inset-y-16 left-0 z-20 w-64 shrink-0 overflow-y-auto border-r bg-background px-3 py-6 md:sticky md:top-16 md:block md:h-[calc(100dvh-4rem)]', menu ? 'block' : 'hidden')}>
          {NAV.map((g) => (
            <div key={g.group} className="mb-6">
              <p className="px-3 pb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">{g.group}</p>
              <ul className="flex flex-col gap-0.5">
                {g.pages.map((p) => (
                  <li key={p.id}><a href={`#/${p.id}`} aria-current={p.id === page ? 'page' : undefined}
                    className={cn('flex min-h-9 items-center rounded-md px-3 text-sm hover:bg-accent', p.id === page ? 'bg-card font-medium text-foreground shadow-xs ring-1 ring-border' : 'text-muted-foreground')}>{p.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <p className="px-3 text-xs text-muted-foreground">v0.2 · 30 Nov 2026 · 59 components</p>
        </nav>
        <main id="content" tabIndex={-1} className="min-w-0 flex-1 outline-none"><Current brand={brand} /></main>
      </div>
    </TooltipProvider>
  );
}
