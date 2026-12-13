import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from './supabase';
import { estUneParole, type CleDeParole } from './chantier';
import type { Apparence } from '../components/avatar/apparence';

/**
 * Le chantier en direct : qui est là, qui vient de poser, qui parle.
 *
 * Comme sur l'île (ileEnDirect.ts), un canal par famille et rien en base. Les
 * planches, elles, sont dans le journal : le message « une planche » dit
 * seulement de le relire. Sans direct, le pont se construit quand même.
 *
 * Une parole voyage par sa clé, jamais par son texte : on ne peut rien
 * afficher d'autre que les phrases prévues.
 */
export type Present = { apparence?: Apparence };
const DUREE_PAROLE = 4000;

/**
 * @param moi l'enfant au chantier, ou null pour regarder de loin qui y est
 * (la page Île) sans y être compté.
 */
export function useChantierEnDirect(parentId: string | null, moi: string | null, apparence?: Apparence, surPlanche?: () => void) {
  const [presents, setPresents] = useState<Map<string, Present>>(() => new Map());
  const [paroles, setParoles] = useState<Map<string, CleDeParole>>(() => new Map());
  const canal = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const minuteurs = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const planche = useRef(surPlanche);
  planche.current = surPlanche;
  const tenue = useRef(apparence);
  tenue.current = apparence;

  const montrer = useCallback((enfant: string, cle: CleDeParole) => {
    setParoles((m) => new Map(m).set(enfant, cle));
    clearTimeout(minuteurs.current.get(enfant));
    const taire = () =>
      setParoles((m) => {
        const n = new Map(m);
        n.delete(enfant);
        return n;
      });
    minuteurs.current.set(enfant, setTimeout(taire, DUREE_PAROLE));
  }, []);

  useEffect(() => {
    if (!parentId) return;
    const ch = supabase.channel(`chantier-famille-${parentId}`, {
      config: { private: true, broadcast: { self: false }, presence: { key: moi ?? `regarde-${Math.random()}` } },
    });
    ch.on('presence', { event: 'sync' }, () => {
      const etat = ch.presenceState<Present>();
      setPresents(new Map(Object.entries(etat).map(([cle, vus]) => [cle, { apparence: vus[0]?.apparence }])));
    })
      .on('broadcast', { event: 'planche' }, () => planche.current?.())
      .on('broadcast', { event: 'parole' }, ({ payload }) => {
        const p = payload as { enfant?: unknown; cle?: unknown } | undefined;
        if (typeof p?.enfant === 'string' && estUneParole(p.cle)) montrer(p.enfant, p.cle);
      })
      .subscribe((etat) => {
        if (etat !== 'SUBSCRIBED') return;
        if (moi) void ch.track({ apparence: tenue.current });
        // Une planche a pu être posée pendant qu'on n'écoutait pas.
        planche.current?.();
      });
    canal.current = ch;
    const enCours = minuteurs.current;
    return () => {
      canal.current = null;
      for (const t of enCours.values()) clearTimeout(t);
      setPresents(new Map());
      setParoles(new Map());
      void supabase.removeChannel(ch);
    };
  }, [parentId, moi, montrer]);

  const envoyer = useCallback((event: string, payload: Record<string, unknown>) => {
    if (canal.current?.state === 'joined') void canal.current.send({ type: 'broadcast', event, payload });
  }, []);
  const dire = useCallback(
    (cle: CleDeParole) => {
      if (!moi) return;
      montrer(moi, cle);
      envoyer('parole', { enfant: moi, cle });
    },
    [moi, montrer, envoyer],
  );
  const annoncerPlanche = useCallback(() => envoyer('planche', {}), [envoyer]);

  return { presents, paroles, dire, annoncerPlanche };
}
