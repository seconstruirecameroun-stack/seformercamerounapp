import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './supabase';

/**
 * La session gardée sur l'appareil, lue tout de suite.
 *
 * `getSession` attend le réseau quand le jeton a plus d'une heure : toute
 * l'app restait alors sur « Ouverture de la session… ». On affiche donc la
 * page avec la session gardée. Les lectures de la base attendent d'elles-mêmes
 * le jeton neuf, et une session refusée renvoie à la connexion.
 */
export function sessionGardee(): Session | null {
  try {
    const cle = (supabase.auth as unknown as { storageKey?: string }).storageKey;
    const s = cle ? (JSON.parse(localStorage.getItem(cle) ?? 'null') as Session | null) : null;
    return s?.user?.id && s.access_token && s.refresh_token ? s : null;
  } catch {
    return null;
  }
}

const SessionContext = createContext<{ session: Session | null; ready: boolean }>({
  session: null,
  ready: false,
});

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(sessionGardee);
  const [ready, setReady] = useState(() => session !== null);

  useEffect(() => {
    // Sans réseau, un jeton périmé revient vide alors que la session tient
    // toujours : seule une vraie déconnexion renvoie à la connexion.
    const recevoir = (s: Session | null) => setSession(s ?? sessionGardee());
    supabase.auth.getSession().then(({ data }) => {
      recevoir(data.session);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, next) => (event === 'SIGNED_OUT' ? setSession(null) : recevoir(next)));
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <SessionContext.Provider value={{ session, ready }}>{children}</SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
