import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet, Input, Switch } from '@aid/ui-react';

export const meta = { title: 'Field', group: 'Forms', description: 'Lays out a label, control, help text and error the same way everywhere. Use it for every form.' };

export function Default() {
  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend>Your details</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="f-name">Name</FieldLabel>
          <Input id="f-name" placeholder="Your name" />
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="f-phone">Phone or email</FieldLabel>
          <Input id="f-phone" aria-invalid defaultValue="98100" />
          <FieldError>Enter a full phone number or an email address.</FieldError>
        </Field>
        <Field orientation="horizontal">
          <Switch id="f-wa" />
          <FieldLabel htmlFor="f-wa">Reply on WhatsApp</FieldLabel>
        </Field>
        <FieldDescription>We reply within one working day.</FieldDescription>
      </FieldGroup>
    </FieldSet>
  );
}
