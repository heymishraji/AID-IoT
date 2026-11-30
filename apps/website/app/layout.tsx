import type { Metadata, Viewport } from 'next';
import './globals.css';
import './home.css';

export const metadata: Metadata = {
  title: 'AID IoT · Connected systems, engineered around your problem',
  description: 'AID IoT designs and develops IoT devices, firmware and software in India: ready solutions for machines and fleets, and engineering for your own connected product.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FFFFFF' }; // audit:ignore (meta tag needs a literal)

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-brand="aid-iot" data-mode="light" data-density="comfortable">
      <head>
        {/* Enables the enter animation only when scripts run; without JS every section is simply visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
