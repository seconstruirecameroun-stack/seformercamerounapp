import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import type { Essai } from '../../lib/aventure';
import type { CleCircuit } from '../../lib/circuits';
import type { LeconPourTirage } from '../../lib/composition';

/**
 * Ce que lisent la liste des circuits et la page d'un circuit. Les mêmes
 * clés des deux côtés : passer de l'une à l'autre ne relit rien.
 */

export type LeconDeLAventure = LeconPourTirage & { titre: string; matiere: string; date: string | null };
export type Parcours = Essai & { portes: number; circuit: CleCircuit };

type EnfantClasse = { first_name: string; class_id: string | null; classes: { rank: number; code: string } | null };

export function useEnfantEtFrere(childId: string | undefined) {
  const enfant = useQuery({
    queryKey: ['aventure-enfant', childId],
    enabled: Boolean(childId),
    queryFn: async () => {
      const { data, error } = await supabase.from('children').select('first_name, class_id, classes(rank, code)').eq('id', childId!).single();
      if (error) throw error;
      return data as unknown as EnfantClasse;
    },
  });
  const fratrie = useQuery({
    queryKey: ['fratrie', childId],
    enabled: Boolean(childId),
    queryFn: async () => {
      const { data, error } = await supabase.from('children').select('id, first_name').neq('id', childId!).order('created_at');
      if (error) throw error;
      return (data ?? []) as Array<{ id: string; first_name: string }>;
    },
  });
  return { enfant, fratrie, frere: fratrie.data?.[0] ?? null };
}

/** Tous les cours de sa classe qui ont des questions ; chaque circuit prend les siens (leconsDuCircuit). */
export function useLeconsDeLAventure(classId: string | null | undefined) {
  return useQuery({
    queryKey: ['aventure-lecons', classId],
    enabled: Boolean(classId),
    queryFn: async (): Promise<LeconDeLAventure[]> => {
      const { data, error } = await supabase
        .from('lessons')
        .select('id, title, taught_on, subjects(label), notions(id, status, items(id, level, status))')
        .eq('status', 'approved')
        .eq('class_id', classId!);
      if (error) throw error;
      type Brut = {
        id: string;
        title: string;
        taught_on: string | null;
        subjects: { label: string } | { label: string }[] | null;
        notions: Array<{ id: string; status: string; items: Array<{ id: string; level: number; status: string }> | null }> | null;
      };
      return ((data ?? []) as unknown as Brut[])
        .map((l) => ({
          id: l.id,
          titre: l.title,
          matiere: (Array.isArray(l.subjects) ? l.subjects[0]?.label : l.subjects?.label) ?? 'Autres cours',
          date: l.taught_on,
          notions: (l.notions ?? [])
            .filter((n) => n.status === 'approved')
            .map((n) => ({ id: n.id, items: (n.items ?? []).filter((i) => i.status === 'approved') }))
            .filter((n) => n.items.length > 0),
        }))
        .filter((l) => l.notions.length > 0);
    },
  });
}

export function useParcours(enfants: string[], pret: boolean) {
  return useQuery({
    queryKey: ['aventures', ...enfants],
    enabled: pret,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('aventures')
        .select('child_id, distance, portes, fautes, circuit, created_at')
        .in('child_id', enfants)
        .order('created_at', { ascending: false })
        .limit(500);
      if (error) throw error;
      return (data ?? []) as Parcours[];
    },
  });
}
