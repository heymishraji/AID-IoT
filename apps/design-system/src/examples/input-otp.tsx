import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@aid/ui-react';

export const meta = { title: 'Input OTP', group: 'Forms', description: 'A one-time code, each digit in its own box. Paste fills every box.' };

export function Default() {
  return (
    <InputOTP maxLength={6} aria-label="One-time code">
      <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
    </InputOTP>
  );
}
