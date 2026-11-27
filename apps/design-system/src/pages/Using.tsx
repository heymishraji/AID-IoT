import type { AidBrand } from '../doc/ui';
import { H3, Note, P, Page, Section, Spec } from '../doc/Doc';

const code = (s: string) => <pre className="overflow-x-auto rounded-xl border bg-card p-4 text-[13px] leading-relaxed"><code>{s}</code></pre>;

export function Using(_: { brand: AidBrand }) {
  return (
    <Page eyebrow="Get started" title="Using the system" lead="Three audiences use this system: designers, developers and AI agents. Each starts in a different place but ends on the same tokens and components.">
      <Section id="developers" title="Developers" why="React + TypeScript with Tailwind v4. The components are shadcn/ui, so anything you know about shadcn applies.">
        {code(`/* index.css */
@import "tailwindcss";
@import "@aid/ui-react/theme.css";          /* shadcn variables ← AID tokens */
@source "../../../packages/ui-react/src";

// main.tsx: fonts and one brand's tokens first
import '@aid/brand-library/core/fonts/fonts.css';
import '@aid/brand-library/dist/aid-defence/css/tokens.css';
import './index.css';
// <html data-brand="aid-defence" data-mode="light">

import { Button, Card, StateBadge, AidMark, Icon } from '@aid/ui-react';`)}
        <Spec head={['Rule', 'Why']} rows={[
          ['Use theme classes only (bg-card, text-muted-foreground, bg-ok-soft); never hex values', 'A brand change happens once, in the brand library'],
          ['Keep shadcn source unedited; change looks in theme.css', 'Components can be updated from shadcn without losing our changes'],
          ['A missing component goes into @aid/ui-react on shadcn\'s rules (data-slot, cn, cva)', 'Products stay consistent and new parts look native'],
          ['Icons by meaning: <Icon name="satellite" />', 'The icon set can change in one place'],
        ]} />
      </Section>
      <Section id="designers" title="Designers">
        <P>Work from the tokens, not from screenshots. The brand library exports Figma variables (<code>dist/&lt;brand&gt;/figma/variables.json</code>) with light mode and two densities; the components follow shadcn's anatomy, so shadcn Figma kits map one to one. Logos come from <code>brands/&lt;brand&gt;/assets/logo/</code>.</P>
        <H3>Before handing over a design</H3>
        <ul className="list-disc pl-5 text-sm leading-7"><li>Every colour is a token; state colours only for state.</li><li>Every state has a word or icon as well as colour.</li><li>Text contrast 4.5:1, targets 24 px (44 px on touch).</li><li>Empty, loading, error and stale states drawn.</li></ul>
      </Section>
      <Section id="agents" title="AI agents" why="The system is written so an agent can follow it without guessing.">
        <P>Agents start at <code>AGENTS.md</code> in each package, then the brand's <code>DESIGN.md</code> and <code>VOICE.md</code>. Every rule on this site states its reason; when a case is not covered, apply the reason.</P>
        <Note>Prompt to give an agent: "Build with @aid/ui-react (shadcn/ui themed by AID tokens). Theme classes only, no hex. State = word + colour. Read packages/ui-react/AGENTS.md first."</Note>
      </Section>
    </Page>
  );
}
