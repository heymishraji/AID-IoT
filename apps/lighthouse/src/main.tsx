import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// The AID design system: self-hosted fonts, AID Defence tokens (every mode), core components, application components.
import '@aid/brand-library/core/fonts/fonts.css';
import '@aid/brand-library/dist/aid-defence/css/tokens.css';
import '@aid/brand-library/core/components/components.css';
import '@aid/brand-library/core/components/app.css';
import './styles.css';
import { ThemeProvider } from '@aid/ui-react';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider brand="aid-defence" defaultMode="dark" storageKey="lighthouse-theme">
      <App />
    </ThemeProvider>
  </StrictMode>,
);
