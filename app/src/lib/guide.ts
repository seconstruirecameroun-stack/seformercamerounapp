import { useQuery } from '@tanstack/react-query';
import { supabase } from './supabase';

/**
 * Ce que le parent a déjà fait.
 *
 * Le guide ne demande jamais « avez-vous compris ? » : une leçon se coche
 * quand le geste a vraiment eu lieu, lu dans la base. Un parent qui a publié
 * son premier cours sans ouvrir le guide la trouve donc déjà cochée.
 */

const CLE_RAPPORT = 'klassamy-rapport-lu';

/** Seule trace gardée sur le téléphone : lire n'écrit rien en base. */
export function noterRapportLu() {
  try {
    localStorage.setItem(CLE_RAPPORT, '1');
  } catch {
    /* stockage bloqué : la leçon restera à faire, sans gêner le reste */
  }
}

function rapportLu(): boolean {
  try {
    return localStorage.getItem(CLE_RAPPORT) === '1';
  } catch {
    return false;
  }
}

async function combien(requete: PromiseLike<{ count: number | null; error: unknown }>): Promise<number> {
  const { count, error } = await requete;
  if (error) throw error;
  return count ?? 0;
}

const compter = (table: string) => supabase.from(table).select('id', { count: 'exact', head: true });

export function useGuide() {
  return useQuery({
    queryKey: ['guide'],
    queryFn: async () => {
      const [enfants, documents, publiees, compositions, rappels, code] = await Promise.all([
        combien(compter('children')),
        combien(compter('documents')),
        combien(compter('lessons').eq('status', 'approved')),
        combien(compter('compositions')),
        combien(compter('push_subscriptions')),
        supabase.rpc('parent_pin_is_set').then(({ data }) => data === true),
      ]);
      const lues = documents > 0
        ? await combien(compter('lessons').eq('status', 'approved').not('document_id', 'is', null))
        : 0;
      // La démonstration est une leçon publiée que personne n'a relue : il en
      // faut au moins deux pour conclure sans document.
      const publie = lues > 0 || publiees > 1;
      return [enfants > 0, documents > 0 || publie, publie, rapportLu(), compositions > 0, code || rappels > 0];
    },
  });
}
