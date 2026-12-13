import type { QueryClient } from '@tanstack/react-query';
import { supabase } from './supabase';
import { chargerTableauDeBord } from './dashboard';
import { compositionsDeLEnfant } from './composition';
import { lireNotions } from './paliers';

/**
 * Les lectures que plusieurs pages partagent, et qu'on peut donc faire en
 * avance : pendant qu'un enfant cherche son prénom, son accueil se prépare.
 */

export const requeteEnfant = (childId: string) => ({
  queryKey: ['child', childId],
  queryFn: async () => {
    const { data, error } = await supabase.from('children').select('id, first_name, avatar').eq('id', childId).single();
    if (error) throw error;
    return data as { id: string; first_name: string; avatar: string | null };
  },
});

export const requeteRang = (childId: string) => ({
  // Une clé à elle : la page d'accueil charge l'enfant SANS sa classe sous
  // ['child', id], et la leçon reprenait cette version en cache — sans
  // rang. KLEIN avait alors le clavier au lieu des lettres mobiles, et pas
  // sa course. Deux requêtes aux champs différents ne partagent pas une clé.
  queryKey: ['child-rang', childId],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('children')
      // Le rang de la classe décide de la façon d’écrire une réponse —
      // étiquettes aux petites classes, clavier ensuite. Le charger ici
      // évite une requête de plus au moment de poser la question.
      .select('id, first_name, avatar, classes(rank)')
      .eq('id', childId)
      .single();
    if (error) throw error;
    return data;
  },
});

export const requeteLecon = <T,>(lessonId: string) => ({
  queryKey: ['lesson-bundle', lessonId],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('lessons')
      .select(
        'id, title, summary, lang, illustration, subject_id, subjects(label), ' +
          'notions(id, kind, statement, sort_order, illustration, parent_id, lesson_id, status, created_at, ' +
          'explanations(id, register, body, notion_id, parent_id, status, created_at)), ' +
          'videos(id, external_url, poster_url, duration_s, status, lesson_id, parent_id, manifest, voice_preset, storage_path, created_at)',
      )
      .eq('id', lessonId)
      .maybeSingle();
    if (error) throw error;
    return data as unknown as T | null;
  },
});

/** L'accueil d'un enfant. Déjà lu il y a moins de trente secondes : rien ne repart. */
export function avancerEnfant(client: QueryClient, childId: string) {
  void client.prefetchQuery(requeteEnfant(childId));
  void client.prefetchQuery({ queryKey: ['tableau', childId], queryFn: () => chargerTableauDeBord(childId) });
  void client.prefetchQuery({ queryKey: ['compositions', childId], queryFn: () => compositionsDeLEnfant(childId) });
}

export function avancerLecon(client: QueryClient, childId: string, lessonId: string) {
  void client.prefetchQuery(requeteRang(childId));
  void client.prefetchQuery(requeteLecon(lessonId));
  // Les questions aussi : « Jouer » s'ouvre alors sans attendre.
  lireNotions(lessonId).catch(() => {});
}
