import { useState } from 'react';
import { PARTNER_LOGOS, PartnerLogoMark, PartnerLogoReel, Pattern, Shade, presetsFor, type ShaderPreset } from '@aid/ui-react/web';
import { NUANCES } from '../doc/brands';
import { Button, Label, Switch, Tabs, TabsContent, TabsList, TabsTrigger, cn, type AidBrand } from '../doc/ui';
import { DoDont, Note, P, Page, Section, Spec } from '../doc/Doc';
import { CodeBlock } from '../doc/Code';

const img = (n: string) => `./web/img/${n}-1080.webp`;

/* ---------------------------------------------------------------- Principles */
const isD = (b: AidBrand) => b === 'aid-defence';
const brandName = (b: AidBrand) => (isD(b) ? 'AID Defence' : 'AID IoT');

/** The brand's values for the shared playbook's slots, shown at the top of each website page. */
function BrandValues({ brand, slots }: { brand: AidBrand; slots: string[] }) {
  return (
    <Note>{brandName(brand)}: {NUANCES.filter((r) => slots.includes(r.slot)).map((r) => <span key={r.slot} className="block"><strong>{r.slot}.</strong> {isD(brand) ? r.defence : r.iot}{r.status.includes('NEW') && isD(brand) ? ' (awaiting approval)' : ''}</span>)}</Note>
  );
}

export function WebPrinciples({ brand }: { brand: AidBrand }) {
  return (
    <Page eyebrow="Website" title="Web principles" lead={<>How AID web pages are built: the shared playbook behind the Home page (<code>core/web/WEB-PLAYBOOK.md</code>), written so the next page and any agent can follow it. Both brands inherit every rule below; the box shows {brandName(brand)}'s own values.</>}>
      <BrandValues brand={brand} slots={['Primary CTA', 'Action colour', 'Disclosure', 'Imagery', 'Partner logos', 'Signature motion', 'Playful element', 'Lead block']} />
      <Section id="rules" title="The rules" why="Most of these came from the owner's reviews of the Home page; the reason column says why each one holds.">
        <Spec head={['Rule', 'Why']} rows={[
          ['First screen follows the industry: a category headline, one real photograph, two actions, then proof. No live data or numbers in the hero.', 'Visitors decide in seconds what kind of company this is. Familiar structure, our own style.'],
          ['White page, the brand\'s text colour, and one action colour (AID IoT: Signal Orange with ink text; AID Defence: Glacier 700 with white text).', 'One action colour makes the next step obvious.'],
          ['One primary action per view. Everything else is secondary, outline or a link.', 'Two orange buttons side by side compete; one wins.'],
          ['Concentric radii: outer radius = inner radius + padding (media 12 px, card 8 px, control 4 px).', 'Nested corners that do not share a centre look slightly wrong even when nobody can say why.'],
          ['Generous space: section padding 5 to 10 rem; each section clearly defined, consistent in rhythm, distinct in content.', 'Dense engineering information needs room to breathe; space is what makes it look considered.'],
          ['One dark band per page (industries). One patterned surface per viewport at most.', 'Contrast is a resource: used once, it marks the moment; used everywhere, it is noise.'],
          ['Every photo gets the photo finish; text on a photo gets its own scrim.', 'No flat stock look; and contrast never depends on what the photo happens to show.'],
          ['Shaders are calm but rich, one hue family per surface, never behind body text without a scrim.', 'Movement and colour make the page feel alive without costing legibility.'],
          ['Internal notes never appear on a page (credits, "to be confirmed", "sample").', 'Pages are for visitors; status lives in docs/plans/<page>-content-notes.md.'],
          ['Every width from 360 to 1920 px works with no sideways scroll; 16 px minimum text and 44 px targets on phones.', 'Most first visits are on a phone; WCAG 2.2 AA is the minimum.'],
          ['Motion: content rises in once as it enters (data-reveal); reduced motion shows everything at rest and pauses loops.', 'Motion guides attention; it must never be required to understand the page.'],
          ['Finish gate before showing: audit, then deslop, impeccable and Apple design reviews; fix, then show.', 'Catches the generic and the broken before the owner has to.'],
        ]} />
      </Section>
      <Section id="radii" title="Concentric radii" why="The inner shape keeps the same centre as the outer one: inner radius = outer radius minus the padding between them.">
        <DoDont items={[
          { kind: 'do', example: <div className="rounded-[20px] border bg-muted p-3"><div className="rounded-[8px] border bg-card p-2"><div className="rounded-[4px] bg-primary px-4 py-2 text-sm text-primary-foreground">Action</div></div></div>, text: 'Outer 20, padding 12, inner 8; inner 8, padding 4, button 4.' },
          { kind: 'dont', example: <div className="rounded-[20px] border bg-muted p-3"><div className="rounded-[20px] border bg-card p-2"><div className="rounded-[20px] bg-primary px-4 py-2 text-sm text-primary-foreground">Action</div></div></div>, text: 'The same radius at every level: inner corners look bloated and the gaps uneven.' },
        ]} />
      </Section>
      <Section id="source" title="Where it lives">
        <P>Tokens: <code>@aid/brand-library</code>. Components: <code>@aid/ui-react</code>. Web layer (pattern, shaders, partner logos, photo finish): <code>@aid/ui-react/web</code> and <code>@aid/ui-react/web.css</code>. The skill that builds pages: <code>aid-iot-brand</code> (SKILL.md and LEARNINGS.md). Change a token or preset once and the website and this site both change.</P>
      </Section>
    </Page>
  );
}

/* ---------------------------------------------------------------- Shaders */
const presetList = (b: AidBrand): { id: string; title: string; preset: ShaderPreset; text: 'ink' | 'white'; scrim?: boolean }[] => {
  const p = presetsFor(b);
  return [
    { id: 'cta', title: `cta: the light call-to-action band (${isD(b) ? 'glacier mesh' : 'Signal mesh'})`, preset: p.cta, text: 'ink' },
    { id: 'darkBand', title: `darkBand: the one dark band (${isD(b) ? 'graphite metal' : 'black metal'})`, preset: p.darkBand, text: 'white', scrim: true },
    { id: 'stage', title: 'stage: behind a product render', preset: p.stage, text: 'ink' },
    { id: 'tile', title: 'tile: a feature tile', preset: p.tile, text: 'ink' },
  ];
};

export function Shaders({ brand }: { brand: AidBrand }) {
  const PRESETS = presetList(brand);
  return (
    <Page eyebrow="Website" title="Shaders" lead={<>Live GPU backgrounds (Paper Shaders, Apache-2.0) used as approved presets, by role: <code>cta</code>, <code>darkBand</code>, <code>stage</code>, <code>tile</code>. Same rules for both brands, each in its own hue family. Showing <strong>{brandName(brand)}</strong>{isD(brand) ? ' (presets defined 30 Nov 2026, awaiting approval)' : ''}.</>}>
      <Section id="rules" title="Rules" why="From the owner's reviews: calm must not mean dull, and colour must never cost legibility.">
        <Spec head={['Rule', 'Why']} rows={[
          ['Speed 0.06 to 0.12. Reduced motion renders one still frame.', 'Movement you notice, then forget.'],
          ['One hue family per surface. Never blend orange with green or blue directly.', 'Orange plus green mixes to khaki; orange plus blue to grey.'],
          ['Light presets carry ink text; dark presets carry white text over a scrim (opacity .55 metal).', 'Contrast is set by the surface, never left to a moving highlight.'],
          ['Mount near the viewport only; fall back to the CSS gradient without WebGL.', 'Few GPU contexts, no work off screen, nothing breaks without WebGL.'],
        ]} />
      </Section>
      {PRESETS.map((p) => (
        <Section key={p.id} id={p.id} title={p.title} why={p.preset.note}>
          <Tabs defaultValue="preview" className="gap-3">
            <TabsList><TabsTrigger value="preview">Preview</TabsTrigger><TabsTrigger value="code">Code</TabsTrigger></TabsList>
            <TabsContent value="preview">
              <div className={cn('relative isolate overflow-hidden rounded-xl border', 'aspect-[16/7]')}>
                <Shade key={brand + p.id} preset={p.preset} className="absolute inset-0" />
                {p.scrim && <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_10_10/.7),rgb(10_10_10/.25)_45%,rgb(10_10_10/.55))]" />}
                {(
                  <div className={cn('relative grid h-full content-center gap-2 p-8', p.text === 'white' ? 'text-white' : 'text-[var(--aid-color-text-primary)]')}>
                    <p className="max-w-[18ch] text-3xl font-semibold tracking-tight">Make your next product connected.</p>
                    <p className={cn('max-w-[48ch]', p.text === 'white' ? 'text-white/80' : 'text-[var(--aid-color-text-secondary)]')}>Text sits on the surface colour the preset was designed for.</p>
                  </div>
                )}
              </div>
            </TabsContent>
            <TabsContent value="code">
              <CodeBlock code={`import { Shade, presetsFor } from '@aid/ui-react/web';\n\n<section className="relative isolate overflow-hidden">\n  <Shade preset={presetsFor('${brand}').${p.id}} className="absolute inset-0" />\n  …content…\n</section>\n\n// Preset (packages/ui-react/src/web/shader-presets.ts)\n${JSON.stringify({ kind: p.preset.kind, params: p.preset.params }, null, 2)}`} />
            </TabsContent>
          </Tabs>
        </Section>
      ))}
      <Section id="dont" title="What we stopped doing">
        <DoDont items={[
          { kind: 'do', example: <div className="h-28 w-full rounded-lg" style={{ background: presetsFor(brand).cta.fallback }} />, text: isD(brand) ? 'One family: glacier from pale to mid. Reads calm and cool.' : 'One family: Signal Orange from pale to full. Reads warm and clean.' },
          { kind: 'dont', example: <div className="h-28 w-full rounded-lg bg-[linear-gradient(120deg,#ffd29a,#c3e5cc_50%,#c3d8f0)]" />, text: 'Orange, green and blue blended: muddy and dull (the owner rejected it).' },
        ]} />
      </Section>
    </Page>
  );
}

/* ---------------------------------------------------------------- Photo finish */
export function PhotoFinish({ brand }: { brand: AidBrand }) {
  const finish = isD(brand) ? 'aid-photo aid-photo--muted' : 'aid-photo';
  const [on, setOn] = useState(true);
  return (
    <Page eyebrow="Website" title="Photo finish" lead="No flat photos. Every photograph gets a gentle grade, a fine static film grain and a soft edge shade, so photos from different sources read as one set and feel printed rather than pasted.">
      <Section id="compare" title="With and without" why="The grain is felt more than seen; turn it off to compare.">
        <div className="flex items-center gap-2"><Switch id="pf" checked={on} onCheckedChange={setOn} /><Label htmlFor="pf">Photo finish</Label></div>
        <div className="grid gap-4 sm:grid-cols-2">
          {['ind-utilities', 'ind-smartcities'].map((n) => (
            <div key={n} className={cn('overflow-hidden rounded-xl', on && finish)}><img src={img(n)} alt={n === 'ind-utilities' ? 'A technician at a pumping station control panel' : 'A city junction at dusk'} className="aspect-[3/2] w-full object-cover" /></div>
          ))}
        </div>
      </Section>
      <Section id="text-on-photo" title="Text on a photo" why="The scrim sets the contrast, not the photo. Text and buttons sit above the grain so they stay crisp.">
        {isD(brand) && <Note>AID Defence: illustrations only (never real kit or sites), muted with <code>.aid-photo--muted</code>, and captioned for visitors "Illustration, not a real location".</Note>}
        <div className={cn(finish, 'relative isolate overflow-hidden rounded-xl')}>
          <img src={img('hero')} alt="An engineer testing a prototype board at a lab bench" className="aspect-[16/9] w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_10_10/.78),rgb(10_10_10/.55)_38%,rgb(10_10_10/.05)_70%)]" />
          <div className="absolute inset-0 z-[2] grid content-center gap-4 p-8 text-white"><p className="max-w-[16ch] text-3xl font-semibold tracking-tight">Connected systems, engineered around your problem.</p><div><Button>Tell us the problem</Button></div></div>
        </div>
      </Section>
      <Section id="code" title="Code">
        <CodeBlock code={`/* import "@aid/ui-react/web.css" once, after theme.css */\n<div className="aid-photo rounded-xl overflow-hidden">\n  <img src="/images/hero-1080.webp" alt="…" />\n</div>\n\n/* The same grain on a shader section */\n<section className="aid-grain">…</section>`} />
      </Section>
    </Page>
  );
}

/* ---------------------------------------------------------------- Pattern */
export function PatternPage({ brand }: { brand: AidBrand }) {
  const tones = isD(brand) ? (['brand', 'ink', 'brand', 'ink'] as const) : (['ink', 'orange', 'green', 'blue'] as const);
  return (
    <Page eyebrow="Website" title="Brand pattern" lead="The AID node lattice: a triangular grid built from the mark's own geometry, so the texture of the page is the logo, quietly repeated. One pattern, tinted per section, always faded by a mask.">
      <Section id="tones" title="Tones and fades" why="Each section tints the pattern with its family colour; the mask keeps it behind the content.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tones.map((t, i) => (
            <figure key={t + i} className="flex flex-col gap-2"><div className="relative h-40 overflow-hidden rounded-xl border bg-card"><Pattern id={`p-${t}-${i}`} tone={t} fade={(['radial', 'right', 'bottom', 'radial'] as const)[i]} className="absolute inset-0" /></div><figcaption className="text-sm text-muted-foreground">{t}</figcaption></figure>
          ))}
        </div>
      </Section>
      <Section id="flow" title="Flow" why={isD(brand) ? 'AID Defence does not animate the pattern: movement is reserved for its one sequence, "One route, held".' : 'Signals travel along the links on a slow loop. Use once per page at most (the use-case grid); paused under reduced motion.'}>
        <div className="relative h-56 overflow-hidden rounded-xl border bg-card"><Pattern id="p-flow" tone={isD(brand) ? 'brand' : 'green'} fade="right" size={46} flow={!isD(brand)} className="absolute inset-0" /></div>
      </Section>
      <Section id="code" title="Code">
        <CodeBlock code={`import { Pattern } from '@aid/ui-react/web';\n\n<div className="relative">\n  <Pattern id="uses" tone="green" fade="right" size={46} flow className="absolute inset-0" />\n  …content…\n</div>`} />
        <Note>At most one patterned surface per viewport. Never put the pattern behind body text without enough fade.</Note>
      </Section>
    </Page>
  );
}

/* ---------------------------------------------------------------- Partner logos */
export function PartnerLogos({ brand }: { brand: AidBrand }) {
  if (isD(brand)) return (
    <Page eyebrow="Website" title="Partner logos" lead="AID Defence does not show partner or customer logos on public pages. Naming who we work with is a tier 2 or 3 decision in its disclosure model.">
      <Section id="rule" title="Rule (defined 30 Nov 2026, awaiting approval)">
        <P>Show a logo only when leadership has cleared that partner in writing for public use. When cleared, use the same reel and rules as the shared system (one tint, equal optical weight, clean vectors). The hero's proof strip carries cleared company facts instead.</P>
      </Section>
    </Page>
  );
  return (
    <Page eyebrow="Website" title="Partner logos" lead="Collaborator logos as one consistent set: one ink tint, equal optical weight, clean one-colour vectors, in a slow reel that pauses on hover and focus.">
      <Section id="reel" title="Reel"><div className="rounded-xl border bg-card px-4"><PartnerLogoReel /></div></Section>
      <Section id="weight" title="Equal optical weight" why="Sized by equal area, then a small correction: dense marks (a seal, a filled box) come down, marks with fine type go up.">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
          {PARTNER_LOGOS.map((l) => <div key={l.id} className="grid h-32 place-items-center bg-card"><PartnerLogoMark logo={l} /></div>)}
        </div>
      </Section>
      <Section id="rules" title="Rules">
        <Spec head={['Rule', 'Why']} rows={[
          ['One tint for all (ink 700, ink 950 on hover).', 'No single partner\'s colours shout over the others or over our own action colour.'],
          ['Primary mark only; drop tiny tag lines.', 'Small type turns to noise at logo size.'],
          ['Vectors only. Trace with scripts/trace-logo.py; rebuild cleanly when the source is too poor, and ask the partner for their file.', 'A broken edge looks careless at any size.'],
          ['Never a sibling brand\'s logo (Ministry of Defence belongs to AID Defence).', 'Keeps the two brands apart.'],
          ['Founders confirm each relationship before launch.', 'A logo on our page is a claim.'],
        ]} />
        <CodeBlock code={`import { PartnerLogoReel } from '@aid/ui-react/web';\n\n<PartnerLogoReel title="Our collaborators" />`} />
      </Section>
    </Page>
  );
}

/* ---------------------------------------------------------------- Home blocks */
const BLOCKS: { id: string; title: string; job: string; ref: string; file: string }[] = [
  { id: 'header', title: 'Header and mega menu', job: 'Find the right solution or industry in one move.', ref: 'Remote', file: 'Header.tsx · nav.ts' },
  { id: 'hero', title: 'Hero and trust row', job: 'Say what kind of company this is, with one real photo, two actions and proof.', ref: 'Amperos', file: 'Hero.tsx' },
  { id: 'problem', title: 'Problem list', job: 'Name the four jobs we take off the client\'s hands.', ref: 'Beside', file: 'Problem.tsx' },
  { id: 'explorer', title: 'Solution explorer', job: 'Compare the ready solutions without leaving the page.', ref: 'Beside (tabs stage)', file: 'Explorer.tsx' },
  { id: 'products', title: 'Products grid', job: 'Every product with its key spec, plus "ask us to adapt".', ref: 'PayPal families', file: 'Products.tsx' },
  { id: 'stack', title: 'Isometric stack', job: 'Show the four layers one team designs, built up by scroll.', ref: 'Zaro', file: 'Stack.tsx' },
  { id: 'splits', title: 'Why AID splits', job: 'Three reasons, each with an honest diagram.', ref: 'Mintlify', file: 'Splits.tsx' },
  { id: 'usecases', title: 'Use-case grid', job: 'Where the IIoT Bridge already works.', ref: 'Card grid', file: 'UseCases.tsx' },
  { id: 'bento', title: 'Cortex bento', job: 'What the platform does, in tiles.', ref: 'Mintlify', file: 'Bento.tsx' },
  { id: 'industries', title: 'Industries (dark band)', job: 'Pick your industry; the page\'s one dark moment.', ref: 'Giga', file: 'Industries.tsx' },
  { id: 'story', title: 'Customer story', job: 'One real outcome in numbers.', ref: 'Zendesk split', file: 'Story.tsx' },
  { id: 'resources', title: 'Resources', job: 'Learn before you buy.', ref: 'Card grid', file: 'Story.tsx (Resources)' },
  { id: 'cta', title: 'Call to action', job: 'Two doors: a ready solution, or engineering.', ref: 'Mintlify', file: 'Cta.tsx' },
  { id: 'faq', title: 'FAQ', job: 'Answer the questions that stop an enquiry.', ref: 'Beside', file: 'Faq.tsx' },
  { id: 'lead', title: 'Lead form and pixel game', job: 'Tell us the problem; a small game in brand colours.', ref: 'Zaro', file: 'Lead.tsx · PixelGame.tsx' },
  { id: 'footer', title: 'Footer', job: 'Everything else, and how to reach a person.', ref: 'Convention', file: 'Footer.tsx' },
];

export function HomeBlocks({ brand }: { brand: AidBrand }) {
  return (
    <Page eyebrow="Website" title="Home page blocks" lead="The sixteen sections of the AID IoT Home page, as reusable blocks for both brands. Each says the job it does, the reference it adapts and where its code lives (apps/website/components/home). Further pages reuse these blocks before inventing new ones.">
      {isD(brand) && <BrandValues brand={brand} slots={['Hero proof strip', 'Products on the page', 'Shader: CTA band', 'Shader: dark band', 'Signature motion', 'Lead block']} />}
      {BLOCKS.map((b, i) => (
        <Section key={b.id} id={b.id} title={`${String(i + 1).padStart(2, '0')} · ${b.title}`} why={<>{b.job} <span className="text-foreground">Reference: {b.ref}. Code: <code>{b.file}</code>.</span></>}>
          <Tabs defaultValue="desktop" className="gap-3">
            <TabsList><TabsTrigger value="desktop">Desktop</TabsTrigger><TabsTrigger value="phone">Phone</TabsTrigger></TabsList>
            <TabsContent value="desktop"><img src={`./web/blocks/${b.id}-d.webp`} alt={`${b.title} at desktop width`} loading="lazy" className="w-full rounded-xl border" /></TabsContent>
            <TabsContent value="phone"><div className="grid place-items-center rounded-xl border bg-muted/40 p-6"><img src={`./web/blocks/${b.id}-m.webp`} alt={`${b.title} at phone width`} loading="lazy" className="max-h-[720px] w-[300px] rounded-lg border object-cover object-top shadow-sm" /></div></TabsContent>
          </Tabs>
        </Section>
      ))}
    </Page>
  );
}
