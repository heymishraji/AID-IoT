import { toast } from 'sonner';
import { Button, Toaster } from '@aid/ui-react';

export const meta = { title: 'Toast (Sonner)', group: 'Feedback', description: 'A brief confirmation that disappears on its own. Never for something people must act on.' };

export function Default() {
  return (
    <>
      <Toaster />
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => toast('Enquiry sent', { description: 'We reply within one working day.' })}>Show toast</Button>
        <Button variant="outline" onClick={() => toast.success('Datasheet sent to your email')}>Success</Button>
        <Button variant="outline" onClick={() => toast.error('Could not send. Check your connection.')}>Error</Button>
      </div>
    </>
  );
}
