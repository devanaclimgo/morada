import { StrictMode } from 'react';
import { Outlet } from '@tanstack/react-router';
import { Toaster } from 'sonner';
import { MoradaProvider } from './lib/store';
import { ThemeProvider } from './lib/theme';
import App from './App';

export default function RootComponent() {
  return (
    <StrictMode>
      <ThemeProvider>
        <MoradaProvider>
          <App />
          <Outlet />
          <Toaster position="top-center" />
        </MoradaProvider>
      </ThemeProvider>
    </StrictMode>
  );
}
