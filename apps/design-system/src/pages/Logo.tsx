import type { ReactNode } from 'react';
import { AidLockup, AidMark, MARK_COLOURS, MARK_GEOMETRY, cn, type AidBrand } from '../doc/ui';
import { DoDont, H3, Note, P, Page, Preview, Section, Spec } from '../doc/Doc';
import original from '../original-mark.png';
import { LogoApplications } from './Applications';

const name = (b: AidBrand) => (b === 'aid-iot' ? 'AID IoT' : 'AID Defence');

/** The mark drawn with its construction guides: skeleton, node radius, gap and link width. */
function Construction({ brand }: { brand: AidBrand }) {
  const g = MARK_GEOMETRY[brand].regular;
  const n = g.nodes;
  const r = n[0].r;
  return (
    <svg viewBox="-6 -4 132 124" className="h-auto w-full max-w-sm" role="img" aria-label={`${name(brand)} construction: equilateral skeleton, three equal nodes, equal gaps, links of equal width`}>
      <defs><pattern id={`grid-${brand}`} width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0H0V4" fill="none" stroke="var(--border)" strokeWidth="0.3" /></pattern></defs>
      <rect x="-6" y="-4" width="132" height="124" fill={`url(#grid-${brand})`} />
      {g.links.map((l) => <path key={l.key} d={l.d} fill={MARK_COLOURS[l.key as keyof typeof MARK_COLOURS]} opacity="0.35" />)}
      {n.map((c) => <circle key={c.key} cx={c.cx} cy={c.cy} r={c.r} fill={MARK_COLOURS[c.key as keyof typeof MARK_COLOURS]} opacity="0.35" />)}
      <path d={`M${n[0].cx} ${n[0].cy}L${n[1].cx} ${n[1].cy}L${n[2].cx} ${n[2].cy}Z`} fill="none" stroke="var(--foreground)" strokeWidth="0.6" strokeDasharray="2 2" />
      {n.map((c) => <circle key={`g${c.key}`} cx={c.cx} cy={c.cy} r={c.r + (brand === 'aid-iot' ? 5 : 5)} fill="none" stroke="var(--primary)" strokeWidth="0.6" strokeDasharray="1.5 1.5" />)}
      <g fill="var(--foreground)" fontSize="5" fontFamily="var(--font-data)">
        <text x={n[0].cx + r + 2} y={n[0].cy - 4}>node r = 9.5</text>
        <text x={n[0].cx + r + 2} y={n[0].cy + 4} fill="var(--primary)">gap = 5</text>
        <text x="38" y="113">skeleton: equilateral, side 88</text>
        <text x="74" y="60">link width 13</text>
        <text x="40" y="91">base 6 % thinner</text>
      </g>
    </svg>
  );
}

/** A simple mock surface for "in use" examples. */
function Mock({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <figure className="flex flex-col gap-2">
      <div className={cn('overflow-hidden rounded-xl border bg-card', className)}>{children}</div>
      <figcaption className="text-sm text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export function Logo({ brand }: { brand: AidBrand }) {
  const other: AidBrand = brand === 'aid-iot' ? 'aid-defence' : 'aid-iot';
  return (
    <Page eyebrow="Brand" title="Logo"
      lead={<>AID IoT and AID Defence share one mark, drawn from one construction, in the founders' original colours. The two brands differ in one place only: <strong>how the links end</strong>. Round ends for AID IoT (open, approachable); ends cut square to each node for AID Defence (closed, precise: the "arc reactor"). The switch in the top bar shows every example for either brand.</>}>

      <Section id="family" title="One family, two brands" why="A logo designer separates sister brands with the smallest change that still reads at a glance. Change too much and the family is lost; too little and the brands blur.">
        <div className="grid gap-4 md:grid-cols-2">
          {(['aid-iot', 'aid-defence'] as AidBrand[]).map((b) => (
            <div key={b} className={cn('flex flex-col items-center gap-6 rounded-xl border bg-card p-8', b === brand && 'ring-2 ring-primary/30')}>
              <AidMark brand={b} size={140} title={name(b)} />
              <AidLockup brand={b} height={34} />
              <p className="text-center text-sm text-muted-foreground">{b === 'aid-iot' ? 'Round link ends. Approachable, connected, built to fit the customer.' : 'Ends cut square to each node. Closed, precise, discreet.'}</p>
            </div>
          ))}
        </div>
        <Spec head={['', 'Shared by both', 'AID IoT', 'AID Defence']} rows={[
          ['Skeleton', 'Equilateral triangle, side 88 on a 120 grid', '', ''],
          ['Nodes', 'Three circles, radius 9.5; orange top, blue left, green right', '', ''],
          ['Links', 'Width 13; base 6 % thinner; gap 5 to each node', 'Round ends', 'Ends cut perpendicular to each corner\'s bisector'],
          ['Colours', 'Blue #4687F3, green #37A955, orange #FF9B06 (founders)', '', ''],
          ['Wordmark', '"AID" in Archivo Bold', '"IoT" in Archivo Regular, sentence case', '"DEFENCE" in Archivo SemiBold capitals, tracked +12 %'],
          ['Character', 'Three signals meeting at a fix (NavIC triangulation)', 'Open, friendly, systems that connect', 'Closed, faceted, engineered: the arc-reactor read'],
        ]} />
      </Section>

      <Section id="applications" title="Applications: both brands" why="App icon, favicon, brand icon, on a product and on a T-shirt, for AID IoT and AID Defence together, so the family and the difference read side by side.">
        <LogoApplications />
      </Section>

      <Section id="construction" title="Construction" why="Every measurement comes from one script, so the two marks cannot drift apart. Change the construction, run it, and every file and component updates.">
        <div className="grid gap-4 md:grid-cols-2">
          <Preview caption="AID IoT construction"><Construction brand="aid-iot" /></Preview>
          <Preview caption="AID Defence construction"><Construction brand="aid-defence" /></Preview>
        </div>
        <Note>Source of truth: <code>scripts/aid-mark.py</code> generates the brand files (<code>brands/&lt;brand&gt;/assets/logo/</code>) and the geometry used by the <code>AidMark</code> component. Never edit an SVG by hand.</Note>
      </Section>

      <Section id="polish" title="What the polish changed" why="The original was a soft raster with uneven parts. A redraw keeps everything people recognise (colours, pills, dots, proportion) and fixes what a logo designer would.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Preview caption="Before: the original file (a blurred bitmap inside an SVG)"><img src={original} alt="Original AID mark" width={150} /></Preview>
          <Preview caption="After: the AID IoT redraw, pure vector"><AidMark brand="aid-iot" size={150} /></Preview>
        </div>
        <ul className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
          {['Sharp vector edges at every size (the original was a blurred PNG)', 'Equal gaps between every node and link (they varied)', 'All three nodes the same size, centred on an exact equilateral skeleton', 'Base link 6 % thinner: horizontal strokes look heavier than diagonals', 'Stroke weight kept close to the original pills, so recognition is not lost', 'A small master for 16–23 px: bigger nodes and gaps so the mark does not clog'].map((t) => (
            <li key={t} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />{t}</li>
          ))}
        </ul>
      </Section>

      <Section id="lockups" title="Lockups" why="The mark alone is for small, repeated places (app icons, favicons, product chrome). Wherever the audience may not know us yet, use a lockup so the name is said.">
        <div className="grid gap-4 md:grid-cols-3">
          <Preview caption="Horizontal: the default (headers, documents, signatures)"><AidLockup brand={brand} height={36} /></Preview>
          <Preview caption="Stacked: square spaces (covers, stands, social posts)"><AidLockup brand={brand} height={28} layout="stacked" /></Preview>
          <Preview caption="With product: inside a product (Lighthouse, Signal)"><AidLockup brand={brand} height={30} product={brand === 'aid-defence' ? 'Lighthouse' : 'Signal'} /></Preview>
        </div>
        <P>The descriptor carries each brand's voice. "AID" is always Archivo Bold. AID IoT's "IoT" is sentence case and regular weight, so it reads as part of a friendly name. AID Defence's "DEFENCE" is capitals, semibold and tracked open, sized so its cap height sits on the x-height of "AID": quieter, more formal, never shouting.</P>
      </Section>

      <Section id="colour" title="Colour versions" why="Full colour is the logo. The other versions exist for surfaces where full colour cannot be reproduced or would be lost.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Preview caption="Full colour on light. Use by default." className="min-h-40"><AidMark brand={brand} size={88} /></Preview>
          <Preview tone="dark" caption="Full colour on dark. Use on dark solid colours." className="min-h-40"><AidMark brand={brand} size={88} /></Preview>
          <Preview caption="One colour. One-colour print, stamps, engraving, dense UI." className="min-h-40"><span className="text-foreground"><AidMark brand={brand} size={88} paint="mono" /></span></Preview>
          <Preview tone="dark" caption="Reverse. Photographs and dark colours where full colour fails." className="min-h-40"><AidMark brand={brand} size={88} paint="reverse" /></Preview>
        </div>
      </Section>

      <Section id="space" title="Clear space and minimum size" why="Space around the logo is what makes it look intentional rather than dropped in.">
        <div className="grid gap-4 md:grid-cols-2">
          <Preview caption="Clear space: one node diameter on every side, measured at the size used. Minimum lockup height 28 px on screen, 8 mm in print, so the descriptor stays readable.">
            <div className="relative p-[19px] outline-2 outline-primary/40 outline-dashed"><AidLockup brand={brand} height={32} /></div>
          </Preview>
          <Preview caption="Below 24 px the small master takes over automatically (AidMark does this). Never below 16 px.">
            {[64, 32, 24, 20, 16].map((s) => <span key={s} className="flex flex-col items-center gap-2 text-xs text-muted-foreground"><AidMark brand={brand} size={s} /><span className="font-data">{s} px</span></span>)}
          </Preview>
        </div>
      </Section>

      <Section id="in-use" title="In use" why={`Where the ${name(brand)} logo appears, and in which version. One logo per surface; the most important placement wins.`}>
        <div className="grid gap-5 lg:grid-cols-2">
          <Mock label="Website header: horizontal lockup, 28–32 px high, left aligned">
            <div className="flex items-center gap-6 border-b px-5 py-4"><AidLockup brand={brand} height={28} /><span className="ml-auto hidden gap-4 text-sm text-muted-foreground 2xl:flex"><span>Products</span><span>Solutions</span><span>Company</span></span><span className="ml-auto rounded-md bg-primary px-3 py-1.5 text-sm whitespace-nowrap text-primary-foreground">{brand === 'aid-defence' ? 'Request a briefing' : 'Tell us the problem'}</span></div>
            <div className="h-24 bg-background" />
          </Mock>
          <Mock label="Product sidebar: mark in a 32 px tile, product name beside it. The logo sits once, quietly, at the top.">
            <div className="flex h-44">
              <div className="flex w-48 flex-col gap-2 border-r bg-background p-3">
                <div className="flex items-center gap-2"><span className="grid size-8 place-items-center rounded-lg border bg-card"><AidMark brand={brand} size={22} /></span><span className="grid leading-tight"><span className="text-sm font-semibold">{brand === 'aid-defence' ? 'Lighthouse' : 'Signal'}</span><span className="text-xs text-muted-foreground">{name(brand)}</span></span></div>
                {['Dashboard', 'Journeys', 'Alerts'].map((t, i) => <span key={t} className={cn('rounded-md px-2 py-1.5 text-sm', i === 0 ? 'bg-card shadow-xs' : 'text-muted-foreground')}>{t}</span>)}
              </div>
              <div className="flex-1 bg-background" />
            </div>
          </Mock>
          <Mock label="Browser tab and app icon: small master at 16 px; app icon on a white rounded square">
            <div className="flex items-end gap-6 p-5">
              <div className="flex items-center gap-2 rounded-t-lg border border-b-0 bg-background px-3 py-2 text-xs"><AidMark brand={brand} size={16} />{brand === 'aid-defence' ? 'Lighthouse' : 'Signal'}</div>
              <span className="grid size-16 place-items-center rounded-2xl border bg-white shadow-sm"><AidMark brand={brand} size={40} /></span>
              <span className="grid size-10 place-items-center rounded-xl border bg-white shadow-sm"><AidMark brand={brand} size={24} /></span>
            </div>
          </Mock>
          <Mock label="Letter and report: lockup top left; the parent company only in the footer">
            <div className="flex aspect-[1.6/1] flex-col gap-3 p-6 text-[10px] text-muted-foreground">
              <AidLockup brand={brand} height={20} />
              <div className="mt-2 flex flex-col gap-1.5">{[80, 95, 70, 90, 60].map((w, i) => <span key={i} className="h-1.5 rounded bg-muted" style={{ width: `${w}%` }} />)}</div>
              <span className="mt-auto border-t pt-2">{name(brand)} is a brand of Inordinate Industrial Innovation Pvt Ltd</span>
            </div>
          </Mock>
          <Mock label="Device label: one-colour mark and name, engraved or printed in one ink">
            <div className="flex items-center justify-center p-6"><div className="flex items-center gap-4 rounded-md border-2 border-foreground/80 px-4 py-3"><span className="text-foreground"><AidMark brand={brand} size={36} paint="mono" /></span><span className="grid text-xs leading-tight"><span className="font-semibold">{brand === 'aid-defence' ? 'NAVIC vehicle tracker' : 'Fleet tracker'}</span><span className="font-data">S/N 0412-2026</span><span className="font-data">12–24 V DC · IP67</span></span></div></div>
          </Mock>
          <Mock label="Presentation cover: stacked lockup or mark alone, generous space">
            <div className="flex aspect-video flex-col justify-between bg-[#141619] p-6 text-white">
              <AidMark brand={brand} size={36} />
              <div><p className="text-lg font-semibold">{brand === 'aid-defence' ? 'Lighthouse briefing' : 'Cold chain, understood'}</p><p className="text-xs text-white/70">{name(brand)} · November 2026</p></div>
            </div>
          </Mock>
        </div>
      </Section>

      <Section id="subtle" title="Present, not loud" why="In products, people are working. The brand should be felt in the details and never compete with the task.">
        <ul className="grid gap-3 text-sm sm:grid-cols-2">
          {['Once per screen, top left of the navigation. Never in page headings, cards or empty states.', 'In product chrome, 20–24 px in full colour; in very dense tools, one colour in the muted text colour.', 'On exports and printouts: the mark at 8 mm in the footer, with the classification marking where it applies.', 'The loader can borrow the mark (see Loader); nothing else in the interface animates it.', 'Never place the two brands\' marks together, except in parent-company documents.', 'Do not use the mark as a bullet, pattern or decoration in product UI; it loses its meaning.'].map((t) => (
            <li key={t} className="flex gap-2 rounded-lg border bg-card p-3"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />{t}</li>
          ))}
        </ul>
      </Section>

      <Section id="misuse" title="Misuse" why="The founders keep these colours and this shape; every one of these breaks recognition.">
        <DoDont items={[
          { kind: 'do', example: <AidMark brand={brand} size={80} />, text: 'Use the supplied files or the AidMark component, as they are.' },
          { kind: 'dont', example: <span style={{ filter: 'hue-rotate(160deg)' }}><AidMark brand={brand} size={80} /></span>, text: 'Recolour the mark, even to a brand palette. The colours are fixed.' },
          { kind: 'dont', example: <span className="inline-block" style={{ transform: 'scaleX(1.5)' }}><AidMark brand={brand} size={64} /></span>, text: 'Stretch, squash or rotate it.' },
          { kind: 'dont', example: <span style={{ filter: 'drop-shadow(0 6px 6px rgb(0 0 0 / .45))' }}><AidMark brand={brand} size={80} /></span>, text: 'Add shadows, glows, gradients, outlines or 3D.' },
          { kind: 'dont', example: <span className="flex items-center gap-4"><AidMark brand={brand} size={56} /><AidMark brand={other} size={56} /></span>, text: 'Put both brands\' marks together, or mix their ends in one mark.' },
          { kind: 'dont', example: <span className="flex items-center gap-2"><AidMark brand={brand} size={40} /><span className="text-2xl font-light italic">aid {brand === 'aid-iot' ? 'iot' : 'defense'}</span></span>, text: 'Retype the name, change its case or spelling ("AID Defence", never "Defense").' },
        ]} />
      </Section>

      <Section id="files" title="Files" why="Always take the logo from the brand library, never from a screenshot.">
        <Spec head={['File', 'Use']} rows={[
          [<code>{brand}-mark.svg</code>, 'Full colour, 24 px and up'], [<code>{brand}-mark-small.svg</code>, 'Full colour, 16–23 px'],
          [<code>{brand}-mark-mono.svg</code>, 'One colour (near-black); recolour only to the text colour of the surface'], [<code>{brand}-mark-reverse.svg</code>, 'White, on photographs and dark colours'],
          [<code>&lt;AidMark&gt;, &lt;AidLockup&gt;</code>, 'React components in @aid/ui-react; pick the master by size automatically'],
        ]} />
        <H3>Not yet</H3>
        <P className="text-sm text-muted-foreground">Lockups as outlined SVG and PDF for print (today they are live text in Archivo); the AID IoT mark's final approval; a type designer's check of the AID wordmark spacing.</P>
      </Section>
    </Page>
  );
}
