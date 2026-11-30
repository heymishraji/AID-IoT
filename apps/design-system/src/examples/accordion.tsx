import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@aid/ui-react';

export const meta = { title: 'Accordion', group: 'Disclosure', description: 'Questions and answers people open one at a time, such as an FAQ.' };

export function Default() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-lg">
      <AccordionItem value="a"><AccordionTrigger>Do you make the hardware yourselves?</AccordionTrigger><AccordionContent>We design the circuits, firmware and software, and assemble in India.</AccordionContent></AccordionItem>
      <AccordionItem value="b"><AccordionTrigger>Will it work with my old machines?</AccordionTrigger><AccordionContent>If they speak Modbus RTU, RS-485 or RS-232, the IIoT Bridge can read them.</AccordionContent></AccordionItem>
      <AccordionItem value="c"><AccordionTrigger>Who owns the data?</AccordionTrigger><AccordionContent>You do. Cortex hands it to your systems through REST, MQTT and webhooks.</AccordionContent></AccordionItem>
    </Accordion>
  );
}
