import React from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { VerrouHorsEspaceParent } from './components/PinGate';
import Rattrapage, { PageDeSecours } from './components/Rattrapage';
import { rechargerApresMiseEnLigne } from './lib/version';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
  },
});

// Enregistré au démarrage et non à la demande : c'est lui qui rend l'app
// installable sur l'écran d'accueil, et l'icône posée là est le premier des
// rappels. L'échec n'empêche rien — sur un navigateur qui n'en veut pas,
// l'app marche comme avant.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

rechargerApresMiseEnLigne();

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <VerrouHorsEspaceParent />
        <Rattrapage secours={<PageDeSecours />}>
          <App />
        </Rattrapage>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
);
