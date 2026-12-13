import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from './supabase';
import type { Position } from './ile';

/**
 * Les frères sur leurs îles, en direct.
 *
 * Quand deux enfants de la famille sont sur leur île au même moment, chacun
 * voit l'autre marcher chez lui, pas à pas. Les deux îles ont la même carte :
 * une case chez l'un est la même case chez l'autre.
 *
 * Rien ne s'écrit en base. Un canal Supabase Realtime par famille (le compte
 * du parent) : la présence dit qui est sur son île, et chaque pas part en
 * message. Celui qui arrive reçoit tout de suite la position des autres. Le
 * canal est privé : la base n'y laisse entrer que le compte de la famille.
 */

export type EnDirect = { pos: Position; marche: boolean };

type Pas = { childId: string; pos: Position; marche: boolean };

export function useIleEnDirect(parentId: string | null, childId: string | undefined, depart: Position) {
  const [autres, setAutres] = useState<Map<string, EnDirect>>(() => new Map());
  const canal = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const moi = useRef<Pas | null>(null);
  if (childId && moi.current?.childId !== childId) moi.current = { childId, pos: depart, marche: false };

  useEffect(() => {
    if (!parentId || !childId) return;
    const ch = supabase.channel(`ile-famille-${parentId}`, {
      config: { private: true, broadcast: { self: false }, presence: { key: childId } },
    });
    const envoyer = () => {
      if (moi.current) void ch.send({ type: 'broadcast', event: 'pas', payload: moi.current });
    };
    ch.on('broadcast', { event: 'pas' }, ({ payload }) => {
      const p = payload as Pas;
      if (!p?.childId || p.childId === childId) return;
      setAutres((m) => new Map(m).set(p.childId, { pos: p.pos, marche: p.marche }));
    })
      .on('presence', { event: 'join' }, ({ key }) => {
        // Un frère arrive sur son île : il doit voir où l'on est, sans attendre notre prochain pas.
        if (key !== childId) envoyer();
      })
      .on('presence', { event: 'leave' }, ({ key }) => {
        setAutres((m) => {
          if (!m.has(key)) return m;
          const n = new Map(m);
          n.delete(key);
          return n;
        });
      })
      .subscribe((etat) => {
        if (etat === 'SUBSCRIBED') {
          void ch.track({ at: new Date().toISOString() });
          envoyer();
        }
      });
    canal.current = ch;
    return () => {
      canal.current = null;
      void supabase.removeChannel(ch);
    };
  }, [parentId, childId]);

  // Chaque pas part tout de suite. Il ne passe pas par l'état de la page :
  // marcher ne doit rien redessiner d'autre que le personnage.
  const bouger = useCallback(
    (pos: Position, marche: boolean) => {
      if (!childId) return;
      moi.current = { childId, pos, marche };
      if (canal.current?.state === 'joined') void canal.current.send({ type: 'broadcast', event: 'pas', payload: moi.current });
    },
    [childId],
  );

  return { autres, bouger };
}
