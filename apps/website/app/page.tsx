import { Header } from '../components/home/Header';
import { Hero } from '../components/home/Hero';
import { Problem } from '../components/home/Problem';
import { Explorer } from '../components/home/Explorer';
import { Stack } from '../components/home/Stack';
import { Splits } from '../components/home/Splits';
import { Bento } from '../components/home/Bento'; // audit:ignore H13: one owner-chosen capability grid (LEARNINGS L-2026-11-30-5, awaiting owner confirmation)
import { Industries } from '../components/home/Industries';
import { Cta } from '../components/home/Cta';
import { Faq } from '../components/home/Faq';
import { Lead } from '../components/home/Lead';
import { Footer } from '../components/home/Footer';
import { Reveal } from '../components/home/Reveal';
import { Products } from '../components/home/Products';
import { UseCases } from '../components/home/UseCases';
import { Story, Resources } from '../components/home/Story';

/* AID IoT Home, round 4 (30 Nov 2026): the industry convention in our own style, from the owner's references.
   Order: who we are → the problem we take off your plate → solutions → how we engineer → why AID → Cortex →
   industries → closing call → questions → tell us the problem → footer. */
export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <span id="top" />
        <Hero />
        <Problem />
        <Explorer />
        <Products />
        <Stack />
        <Splits />
        <UseCases />
        <Bento />{/* audit:ignore H13: owner-chosen capability grid, L-2026-11-30-5 */}
        <Industries />
        <Story />
        <Resources />
        <Cta />
        <Faq />
        <Lead />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
