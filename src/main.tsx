import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';
import { MoradaProvider } from './lib/store';
import { ThemeProvider } from './lib/theme';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <MoradaProvider>
        <App />
        <Toaster position="top-center" />
      </MoradaProvider>
    </ThemeProvider>
  </StrictMode>
);
