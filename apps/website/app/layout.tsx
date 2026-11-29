import type { Metadata, Viewport } from 'next';
import './globals.css';
import './home.css';

export const metadata: Metadata = {
  title: 'AID IoT · Connected systems, understood first',
  description: 'AID IoT designs and builds sensors, gateways and software for cold chains, fleets and factories in India, shaped to the problem you actually have.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FAF6F1' }; // audit:ignore (meta tag needs a literal)

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-brand="aid-iot" data-mode="light" data-density="comfortable">
      <body>{children}</body>
    </html>
  );
}
