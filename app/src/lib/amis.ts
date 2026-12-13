import { supabase } from './supabase';

/**
 * Les amis, les fiches et le classement : ce que l'app demande à la base.
 *
 * Les règles (qui voit quoi, quels accords, quelles heures) sont dans
 * supabase/migrations/20261213150000_amis_et_village.sql. Ici on ne fait que
 * demander. Tant que cette base n'est pas en place, chaque lecture échoue et
 * la page Île se montre comme avant, sans la tuile « Mes amis ».
 */

export type Fiche = {
  child_id: string;
  fiche: string;
  code: string;
  surnom: number;
  amis: boolean;
  village: boolean;
  accord_le: string | null;
  heure_debut: number;
  heure_fin: number;
  suspendu: boolean;
  vitrine: unknown;
};

/** Où en est un lien, vu de cet enfant. */
export type Etape = 'ami' | 'mon_parent' | 'envoyee' | 'frappe';
export type Lien = {
  lien: string;
  etat: Etape;
  fiche: string | null;
  prenom: string | null;
  classe: string | null;
  ouverte: boolean;
  apparence: unknown;
  equipement: unknown;
};

export type Place = {
  place: number;
  surnom: number;
  classe: string | null;
  rang: number | null;
  points: number;
  moi: boolean;
  apparence: unknown;
  equipement: unknown;
};
export type Meilleurs = { places: Place[] | null; equipes: Array<{ rang: number; points: number }> | null };

export type Signalement = { child_id: string; cible: string; lieu: 'ile' | 'village'; raison: Raison; created_at: string };
export type Raison = 'embete' | 'peur' | 'autre';

// Les types générés ne connaissent pas encore ces fonctions.
const appeler = async <T>(fonction: string, args: Record<string, unknown>): Promise<T> => {
  const { data, error } = await (supabase.rpc as unknown as (f: string, a: unknown) => PromiseLike<{ data: unknown; error: unknown }>).call(supabase, fonction, args);
  if (error) throw error;
  return data as T;
};
const table = (nom: string) => supabase.from(nom as never) as unknown as ReturnType<typeof supabase.from>;

/** Les fiches de la famille. Celle de l'enfant est créée, fermée, s'il n'en a pas. */
export const requeteFiches = (childId: string) => ({
  queryKey: ['fiches', childId],
  retry: false as const,
  // Un parent qui ouvre ou ferme doit se voir à la page suivante, pas une demi-minute plus tard.
  staleTime: 5_000,
  queryFn: async (): Promise<Fiche[]> => {
    await appeler('ma_fiche', { enfant: childId });
    const { data, error } = await table('fiches').select('child_id, fiche, code, surnom, amis, village, accord_le, heure_debut, heure_fin, suspendu, vitrine');
    if (error) throw error;
    return data as unknown as Fiche[];
  },
});

export const requeteAmis = (childId: string) => ({
  queryKey: ['amis', childId],
  retry: false as const,
  staleTime: 5_000,
  queryFn: () => appeler<Lien[]>('mes_amis', { enfant: childId }),
});

export const requeteVisite = (fiche: string) => ({
  queryKey: ['visite', fiche],
  queryFn: async () => (await appeler<Array<{ prenom: string; vitrine: unknown }>>('ile_a_visiter', { cible: fiche }))[0] ?? null,
});

export const requeteMeilleurs = (childId: string) => ({
  queryKey: ['meilleurs', childId],
  retry: false as const,
  queryFn: () => appeler<Meilleurs | null>('meilleurs_semaine', { enfant: childId }),
});

export const requeteSignalements = {
  queryKey: ['signalements'],
  retry: false as const,
  queryFn: async (): Promise<Signalement[]> => {
    const { data, error } = await table('signalements').select('child_id, cible, lieu, raison, created_at').order('created_at', { ascending: false }).limit(100);
    if (error) throw error;
    return data as unknown as Signalement[];
  },
};

export type ReponseAuCode = 'envoyee' | 'deja' | 'inconnu' | 'soi' | 'famille' | 'plein' | 'trop' | 'ferme';
export const demanderAmi = (childId: string, code: string) => appeler<ReponseAuCode>('demander_ami', { enfant: childId, code_ami: code });
export type ReponseAuLien = 'oui' | 'non' | 'plein' | 'introuvable' | 'enfant_dabord';
export const repondreAmi = (lien: string, qui: 'enfant' | 'parent', oui: boolean) => appeler<ReponseAuLien>('repondre_ami', { lien_id: lien, qui, oui });
export const retirerAmi = (childId: string, lien: string) => appeler<void>('retirer_ami', { enfant: childId, lien_id: lien });
export const changerSurnom = (childId: string) => appeler<number>('changer_surnom', { enfant: childId });
export const changerCode = (childId: string) => appeler<string>('changer_code', { enfant: childId });
export const signaler = (childId: string, fiche: string, lieu: 'ile' | 'village', raison: Raison) =>
  appeler<void>('signaler', { enfant: childId, cible_fiche: fiche, ou_ca: lieu, pourquoi: raison });

export const leverSignalement = (childId: string, fiche: string) => appeler<void>('lever_signalement', { enfant: childId, cible_fiche: fiche });

export async function reglerFiche(childId: string, reglage: Partial<Pick<Fiche, 'amis' | 'village' | 'heure_debut' | 'heure_fin' | 'vitrine'>>) {
  const { error } = await table('fiches').update(reglage as never).eq('child_id', childId);
  if (error) throw error;
}

/** Ce que l'enfant lit après avoir tapé un code. */
export const TEXTE_DU_CODE: Record<ReponseAuCode, string> = {
  envoyee: 'C’est parti ! Ton parent doit dire oui.',
  deja: 'Tu as déjà demandé. Il faut attendre.',
  inconnu: 'Ce code n’ouvre rien. Relis-le avec ton ami.',
  soi: 'C’est ton code à toi ! Donne-le à un ami.',
  famille: 'Vous êtes de la même famille : visite-le !',
  plein: 'Tu as déjà quatre amis. C’est le maximum.',
  trop: 'Assez de codes pour aujourd’hui. Reviens demain.',
  ferme: 'Demande à ton parent d’ouvrir ton île.',
};
