import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { supabase } from './supabase';
import type { Position } from './ile';
import type { Apparence } from '../components/avatar/apparence';
import { apparenceValide, caseValide, equipementValide, estUnePhrase, objetsPortes, type Equipement, type Phrase } from './village';

/**
 * Une salle en direct : l'île d'un ami, ou le grand village.
 *
 * Les canaux sont PRIVÉS : c'est la base qui dit qui entre (peut_entrer), pas
 * cette page. Et comme on y croise d'autres familles, tout ce qui en arrive
 * passe par les filtres de lib/village.ts avant d'être montré.
 *
 * On envoie où l'on va, pas chaque pas : au village, les autres téléphones
 * refont le chemin eux-mêmes, et une promenade coûte un seul message.
 */

/** Ce qu'un enfant dit de lui en entrant : un numéro de surnom, sa classe, ses habits. */
export type Habit = { surnom: number; rang: number | null; apparence: Apparence; equipement: Equipement };
export type Ici = { pos: Position; vers: Position; marche: boolean };
export type EtatDeSalle = 'ouvre' | 'ouverte' | 'fermee';

const DUREE_PHRASE = 4000;
/** Au-delà, un téléphone modeste ramerait ; les autres restent comptés. */
const MAX_PRESENTS = 40;
const FICHE = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

const emballer = (h: Habit) => ({ s: h.surnom, r: h.rang, a: h.apparence, e: objetsPortes(h.equipement) });
function deballer(brut: unknown): Habit {
  const b = (brut && typeof brut === 'object' ? brut : {}) as Record<string, unknown>;
  return {
    surnom: Number.isInteger(b.s) ? (b.s as number) : 0,
    rang: Number.isInteger(b.r) && (b.r as number) >= 1 && (b.r as number) <= 6 ? (b.r as number) : null,
    apparence: apparenceValide(b.a),
    equipement: equipementValide(b.e),
  };
}

export function useSalle(
  sujet: string | null,
  moi: { fiche: string; habit: Habit } | null,
  { depart, cote, cachees }: { depart: Position; cote: number; /** Ceux que l'enfant a signalés : il ne les voit plus. */ cachees?: ReadonlySet<string> },
) {
  const [presents, setPresents] = useState<Map<string, Habit>>(() => new Map());
  /** Tous ceux vus depuis l'entrée : on peut signaler quelqu'un qui vient de partir. */
  const [vus, setVus] = useState<Map<string, Habit>>(() => new Map());
  const [places, setPlaces] = useState<Map<string, Ici>>(() => new Map());
  const [phrases, setPhrases] = useState<Map<string, Phrase>>(() => new Map());
  const [etat, setEtat] = useState<EtatDeSalle>('ouvre');
  const canal = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const minuteurs = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const ici = useRef<Ici>({ pos: depart, vers: depart, marche: false });
  const habit = useRef(moi?.habit);
  habit.current = moi?.habit;
  const fiche = moi?.fiche ?? null;

  const montrer = useCallback((qui: string, cle: Phrase) => {
    setPhrases((m) => new Map(m).set(qui, cle));
    clearTimeout(minuteurs.current.get(qui));
    minuteurs.current.set(
      qui,
      setTimeout(
        () =>
          setPhrases((m) => {
            const n = new Map(m);
            n.delete(qui);
            return n;
          }),
        DUREE_PHRASE,
      ),
    );
  }, []);

  useEffect(() => {
    if (!sujet || !fiche) return;
    setEtat('ouvre');
    const ch = supabase.channel(sujet, { config: { private: true, broadcast: { self: false }, presence: { key: fiche } } });
    const dire = () => {
      const { pos, vers, marche } = ici.current;
      void ch.send({ type: 'broadcast', event: 'ici', payload: { f: fiche, x: pos.x, y: pos.y, X: vers.x, Y: vers.y, m: marche } });
    };
    let attente: ReturnType<typeof setTimeout> | undefined;
    ch.on('presence', { event: 'sync' }, () => {
      const tous = Object.entries(ch.presenceState<Record<string, unknown>>()).filter(([cle]) => FICHE.test(cle));
      const gens = new Map(tous.map(([cle, v]) => [cle, deballer(v[0])]));
      setPresents(gens);
      setVus((m) => new Map([...m, ...gens].slice(-MAX_PRESENTS)));
      // Qui est parti ne laisse pas sa place derrière lui.
      setPlaces((m) => ([...m.keys()].every((c) => gens.has(c)) ? m : new Map([...m].filter(([c]) => gens.has(c)))));
    })
      .on('presence', { event: 'join' }, ({ key }) => {
        // Quelqu'un arrive : on lui dit où l'on est, sans répondre tous à la même seconde.
        if (key === fiche) return;
        clearTimeout(attente);
        attente = setTimeout(dire, 150 + Math.random() * 700);
      })
      .on('broadcast', { event: 'ici' }, ({ payload }) => {
        const p = (payload ?? {}) as Record<string, unknown>;
        const pos = caseValide(p.x, p.y, cote);
        const vers = caseValide(p.X, p.Y, cote);
        if (typeof p.f !== 'string' || !FICHE.test(p.f) || p.f === fiche || !pos || !vers) return;
        const qui = p.f;
        setPlaces((m) => (m.size > 200 ? m : new Map(m).set(qui, { pos, vers, marche: p.m === true })));
      })
      .on('broadcast', { event: 'phrase' }, ({ payload }) => {
        const p = (payload ?? {}) as Record<string, unknown>;
        if (typeof p.f === 'string' && FICHE.test(p.f) && p.f !== fiche && estUnePhrase(p.c)) montrer(p.f, p.c);
      })
      .subscribe((e) => {
        if (e === 'SUBSCRIBED') {
          setEtat('ouverte');
          if (habit.current) void ch.track(emballer(habit.current));
          dire();
        } else if (e === 'CHANNEL_ERROR' || e === 'TIMED_OUT') setEtat('fermee');
      });
    canal.current = ch;
    const enCours = minuteurs.current;
    return () => {
      canal.current = null;
      clearTimeout(attente);
      for (const t of enCours.values()) clearTimeout(t);
      setPresents(new Map());
      setVus(new Map());
      setPlaces(new Map());
      setPhrases(new Map());
      void supabase.removeChannel(ch);
    };
  }, [sujet, fiche, cote, montrer]);

  /** Où je suis, et où je vais. Rien ne repasse par l'état de la page. */
  const bouger = useCallback(
    (pos: Position, vers: Position, marche: boolean) => {
      ici.current = { pos, vers, marche };
      // Avant d'être entré, rien ne part : la place est dite à l'arrivée.
      if (canal.current?.state === 'joined' && fiche)
        void canal.current.send({ type: 'broadcast', event: 'ici', payload: { f: fiche, x: pos.x, y: pos.y, X: vers.x, Y: vers.y, m: marche } });
    },
    [fiche],
  );
  const dernier = useRef(0);
  const parler = useCallback(
    (cle: Phrase) => {
      // Une phrase par seconde : toucher vite ne noie pas les autres.
      if (!fiche || Date.now() - dernier.current < 1000) return;
      dernier.current = Date.now();
      montrer(fiche, cle);
      if (canal.current?.state === 'joined') void canal.current.send({ type: 'broadcast', event: 'phrase', payload: { f: fiche, c: cle } });
    },
    [fiche, montrer],
  );

  const autres = useMemo(
    () =>
      [...presents]
        .filter(([cle]) => cle !== fiche && !cachees?.has(cle))
        .map(([cle, h]) => ({ fiche: cle, habit: h, ici: places.get(cle) ?? null, phrase: phrases.get(cle) ?? null })),
    [presents, places, phrases, fiche, cachees],
  );

  const croises = useMemo(() => [...vus].filter(([cle]) => cle !== fiche && !cachees?.has(cle)).map(([cle, h]) => ({ fiche: cle, habit: h })), [vus, fiche, cachees]);

  return { etat, croises, nombre: autres.length + 1, autres: autres.slice(0, MAX_PRESENTS), maPhrase: (fiche && phrases.get(fiche)) || null, bouger, parler };
}

/** Regarder de loin qui est où, sans y être compté : pour « Sur son île » et « Au village ». */
export function useQuiEstLa(sujets: string[]) {
  const [la, setLa] = useState<Map<string, string[]>>(() => new Map());
  const liste = sujets.join(' ');
  useEffect(() => {
    if (!liste) return;
    const canaux = liste.split(' ').map((sujet) => {
      const ch = supabase.channel(sujet, { config: { private: true, presence: { key: 'regarde-' + Math.random().toString(36).slice(2) } } });
      ch.on('presence', { event: 'sync' }, () => {
        const gens = Object.keys(ch.presenceState()).filter((c) => FICHE.test(c));
        setLa((m) => new Map(m).set(sujet, gens));
      }).subscribe();
      return ch;
    });
    return () => {
      for (const ch of canaux) void supabase.removeChannel(ch);
      setLa(new Map());
    };
  }, [liste]);
  return la;
}
