import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root')!;
// index.html ships prerendered semantic markup for crawlers and answer engines.
// Mounting replaces it with the live app, so the two never coexist.
rootEl.replaceChildren();

createRoot(rootEl).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
);
