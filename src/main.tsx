import { startRipple } from './ripple';
import { startReveal } from './reveal';
import WhatsAppButton from './components/WhatsAppButton';
import ErrorBoundary from './components/ErrorBoundary';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

const app = (
  <StrictMode>
    <BrowserRouter>
      <ErrorBoundary><App /></ErrorBoundary>
    </BrowserRouter>
  </StrictMode>
);

const root = document.getElementById('root')!;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

// Separate root: the toggle is not part of the prerendered HTML.
createRoot(document.body.appendChild(document.createElement('div'))).render(<WhatsAppButton />);
startReveal();
startRipple();

// After a new deployment, an open tab may ask for files that no longer exist: reload once.
window.addEventListener('vite:preloadError', event => {
  try {
    if (Date.now() - Number(sessionStorage.getItem('reloaded-at')) < 30000) return;
    sessionStorage.setItem('reloaded-at', String(Date.now()));
  } catch { return; }
  event.preventDefault();
  window.location.reload();
});
