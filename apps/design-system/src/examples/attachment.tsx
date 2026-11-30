import { Attachment, AttachmentContent, AttachmentDescription, AttachmentTitle } from '@aid/ui-react';

export const meta = { title: 'Attachment', group: 'Data display', description: 'A file attached to a form or message, with its state (uploading, done, error).' };

export function Default() {
  return (
    <div className="flex flex-wrap gap-3">
      <Attachment data-state="done"><AttachmentContent><AttachmentTitle>panel-wiring.pdf</AttachmentTitle><AttachmentDescription>1.2 MB</AttachmentDescription></AttachmentContent></Attachment>
      <Attachment data-state="error"><AttachmentContent><AttachmentTitle>site-photo.heic</AttachmentTitle><AttachmentDescription>Could not upload</AttachmentDescription></AttachmentContent></Attachment>
    </div>
  );
}
