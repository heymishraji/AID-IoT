import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@aid/ui-react';

export const meta = { title: 'Carousel', group: 'Data display', description: 'A row of items people swipe through. Only for browsing; never hide key content in it.' };

export function Default() {
  return (
    <Carousel className="w-full max-w-xs">
      <CarouselContent>
        {['IIoT Bridge', 'Ethernet Bridge', 'IoT Edge Lite', 'OBD device'].map((t) => (
          <CarouselItem key={t}><Card><CardContent className="grid aspect-[3/2] place-items-center text-sm font-medium">{t}</CardContent></Card></CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
