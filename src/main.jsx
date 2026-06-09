// Entry shim. This project uses TanStack Start, which owns the real entry
// (see src/start.ts and src/router.tsx). The route at src/routes/index.tsx
// renders <App />, so this file is kept only to mirror the requested folder
// structure and works as a plain React entry if you ever swap in a Vite-only
// setup.
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

const el = typeof document !== 'undefined' ? document.getElementById('root') : null;
if (el) createRoot(el).render(<App />);
