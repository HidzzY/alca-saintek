import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ContentProvider } from './context/ContentContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ContentProvider>
    <App />
  </ContentProvider>
);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Ignore registration failure on unsupported/restricted origins
    });
  });
}
