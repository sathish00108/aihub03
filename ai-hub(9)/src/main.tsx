import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { initCacheAndVersionGuard } from './utils/cacheManager';
import './index.css';

initCacheAndVersionGuard();

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <AdminAuthProvider>
      <App />
    </AdminAuthProvider>
  </ErrorBoundary>
);
