'use client';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@aid/ui-react';
import { IconArrowRight } from '@tabler/icons-react';

/* Questions buyers ask (Beside pattern). Every answer is a fact from the current site or the leadership answers. */
const QA = [
  { q: 'Do we have to replace our machines?', a: 'No. IIoT Bridge reads the controllers you already run over Modbus RTU, RS-485 and RS-232, so the machines on your floor stay as they are.' },
  { q: 'What happens when the network drops?', a: 'The bridge switches between 4G, Wi-Fi and Ethernet. If every link is down it keeps logging to a micro-SD card and sends the readings, in order, when the link returns.' },
  { q: 'Who owns the data?', a: 'You do. Cortex shows it to your team, and the same data reaches your own systems through REST, MQTT and webhooks.' },
  { q: 'Can you build a device for our own product?', a: 'Yes. We design the circuit, write the firmware, build the cloud and app, and assemble in India. Tell us the problem and an engineer will scope it with you.' },
  { q: 'Where are your products made?', a: 'We design our circuits and assemble every product in India, at our base in Dwarka, Delhi.' },
  { q: 'Which industries do you work with?', a: 'Mostly logistics, manufacturing, utilities and smart-city infrastructure. If your problem is elsewhere, ask anyway.' },
  { q: 'How do we start?', a: 'Tell us the problem. An engineer replies within one working day, visits if it helps, and proposes a small pilot on one site before anything larger.' },
];

export function Faq() {
  return (
    <section className="h-sec faq" aria-labelledby="faq-title">
      <div className="h-wrap faq-grid">
        <div className="faq-left">
          <h2 id="faq-title" className="h-h2">Your questions, answered. <span className="h-two">Ask us anything else.</span></h2>
          <a className="h-btn h-btn--ink" href="#contact">Tell us the problem <IconArrowRight size={18} stroke={2} aria-hidden /></a>
        </div>
        <Accordion type="single" collapsible defaultValue="q0" className="faq-list">
          {QA.map((x, i) => (
            <AccordionItem key={x.q} value={`q${i}`} className="faq-item">
              <AccordionTrigger className="faq-q">{x.q}</AccordionTrigger>
              <AccordionContent className="faq-a"><p>{x.a}</p></AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
