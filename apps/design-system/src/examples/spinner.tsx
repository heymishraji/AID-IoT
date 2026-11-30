import { AidLoader, Spinner } from '@aid/ui-react';

export const meta = { title: 'Spinner and loader', group: 'Feedback', description: 'Spinner for a small wait inside a control; the AID loader (the mark drawing itself) for a page or panel that is loading.' };

export function Default() {
  return (
    <div className="flex items-center gap-8">
      <Spinner />
      <AidLoader brand="aid-iot" size={48} />
    </div>
  );
}
