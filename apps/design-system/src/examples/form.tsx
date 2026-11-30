import { useForm } from 'react-hook-form';
import { Button, Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage, Input } from '@aid/ui-react';

export const meta = { title: 'Form', group: 'Forms', description: 'Field layout wired to react-hook-form: validation messages appear under the field, in words.' };

export function Default() {
  const form = useForm<{ email: string }>({ defaultValues: { email: '' } });
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(() => {})} className="grid w-full max-w-sm gap-4">
        <FormField control={form.control} name="email" rules={{ required: 'Enter your work email.', pattern: { value: /@/, message: 'That does not look like an email address.' } }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Work email</FormLabel>
              <FormControl><Input placeholder="name@company.in" {...field} /></FormControl>
              <FormDescription>We send the datasheet here.</FormDescription>
              <FormMessage />
            </FormItem>
          )} />
        <Button type="submit">Send datasheet</Button>
      </form>
    </Form>
  );
}
