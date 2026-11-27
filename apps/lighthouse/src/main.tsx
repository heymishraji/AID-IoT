import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// AID design system: self-hosted fonts and the AID Defence tokens from the brand library, then Tailwind + the shadcn theme bridge.
import '@aid/brand-library/core/fonts/fonts.css';
import '@aid/brand-library/dist/aid-defence/css/tokens.css';
import './index.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
