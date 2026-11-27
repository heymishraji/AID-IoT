import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@aid/brand-library/core/fonts/fonts.css';
import '@aid/brand-library/dist/all.css'; // every brand, so the site can switch between AID IoT and AID Defence
import './index.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
