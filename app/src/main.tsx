import React from 'react';
import { createRoot } from 'react-dom/client';
import { MutationCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { sessionGardee } from './lib/auth';
import { avancerPage } from './lib/pages';
import { brancherMemoire, oublier } from './lib/memoire';
import { supabase } from './lib/supabase';
import { quandEcrit } from './lib/ecritures';
import { oublierLecons } from './lib/dashboard';
import { oublierNotions } from './lib/paliers';
import { VerrouHorsEspaceParent } from './components/PinGate';
import Rattrapage, { PageDeSecours } from './components/Rattrapage';
import { rechargerApresMiseEnLigne } from './lib/version';
import './index.css';

const queryClient = new QueryClient({
  // Seul le parent passe par des mutations : il publie, corrige, change une
  // classe. Ce que l'enfant voit des leçons se relit donc après chacune.
  mutationCache: new MutationCache({
    onSuccess: () => {
      oublierLecons();
      oublierNotions();
      for (const cle of ['tableau', 'aventure-lecons', 'lesson-bundle', 'fratrie', 'images'])
        void queryClient.invalidateQueries({ queryKey: [cle] });
    },
  }),
  defaultOptions: {
    queries: { staleTime: 30_000, gcTime: 24 * 3600 * 1000, retry: 1, refetchOnWindowFocus: false },
  },
});

// Ce qui ne bouge que quand on l'écrit : l'app prévient elle-même alors, et
// revenir sur une page dans les cinq minutes ne redemande rien à la base.
for (const cle of ['tableau', 'aventure-lecons', 'lesson-bundle', 'fratrie', 'child', 'child-rang', 'child-epreuve', 'enfant-prenom', 'aventure-enfant', 'classes'])
  queryClient.setQueryDefaults([cle], { staleTime: 5 * 60_000 });

// Une réponse est écrite : les compteurs se relisent, une fois pour plusieurs.
let aRelire: ReturnType<typeof setTimeout> | undefined;
const enfantsARelire = new Set<string>();
quandEcrit((childId) => {
  enfantsARelire.add(childId);
  clearTimeout(aRelire);
  aRelire = setTimeout(() => {
    for (const id of enfantsARelire)
      for (const cle of ['tableau', 'points', 'images', 'manches', 'seances-ile'])
        void queryClient.invalidateQueries({ queryKey: [cle, id] });
    void queryClient.invalidateQueries({ queryKey: ['duel'] });
    void queryClient.invalidateQueries({ queryKey: ['pont'] });
    enfantsARelire.clear();
  }, 400);
});

// Le paquet de la page demandée part avant même le premier dessin.
avancerPage(window.location.pathname);

let compte = sessionGardee()?.user.id ?? null;
brancherMemoire(queryClient, __VERSION__, () => compte);
supabase.auth.onAuthStateChange((evenement, session) => {
  const neuf = session?.user.id ?? null;
  // Un autre compte, ou plus de compte : rien du précédent ne doit rester.
  if (evenement === 'SIGNED_OUT' || (compte && neuf && neuf !== compte)) oublier(queryClient);
  if (neuf || evenement === 'SIGNED_OUT') compte = neuf;
});

// Enregistré au démarrage et non à la demande : c'est lui qui rend l'app
// installable sur l'écran d'accueil, et l'icône posée là est le premier des
// rappels. L'échec n'empêche rien — sur un navigateur qui n'en veut pas,
// l'app marche comme avant.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.addEventListener('message', (e) => {
    if (e.data === 'version-prete') window.__versionPrete = true;
  });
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
