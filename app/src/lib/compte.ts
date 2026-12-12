import { useQuery } from '@tanstack/react-query';
import { supabase } from './supabase';

/**
 * Le compte de la famille : l'abonnement, les leçons qui restent, les paiements.
 *
 * Rien ne se décide ici. La base dit ce qui reste et combien cela coûte ; le
 * téléphone l'affiche. C'est aussi la base, et non cet écran, qui refuse une
 * lecture quand la limite est atteinte.
 */

export type Formule = {
  code: string;
  libelle: string;
  detail: string | null;
  prix: number;
  mois: number;
  lecons: number;
};

export type Compte = {
  /** Les paiements ne sont pas ouverts : tout est gratuit, sans limite. */
  gratuit: boolean;
  /** Ce compte peut payer, même si les paiements ne sont pas ouverts à tous. */
  paiement_ouvert: boolean;
  abonne: boolean;
  fin: string | null;
  incluses: number;
  utilisees: number;
  supplement: number;
  restantes: number;
  renouvellement: string | null;
  tarifs: Formule[];
};

export type Paiement = {
  ref: string;
  tarif: string;
  montant: number;
  service: 'MTN' | 'ORANGE';
  numero: string;
  statut: 'attente' | 'paye' | 'echec';
  created_at: string;
};

const TOUT_GRATUIT: Compte = {
  gratuit: true,
  paiement_ouvert: false,
  abonne: false,
  fin: null,
  incluses: 0,
  utilisees: 0,
  supplement: 0,
  restantes: 0,
  renouvellement: null,
  tarifs: [],
};

/** La fonction ou la table n'existe pas encore sur ce serveur. */
const absente = (code: string | undefined) => code === 'PGRST202' || code === 'PGRST205' || code === '42P01';

export function useCompte() {
  return useQuery({
    queryKey: ['compte'],
    queryFn: async (): Promise<Compte> => {
      const { data, error } = await supabase.rpc('mon_compte');
      if (error && !absente(error.code)) throw error;
      return (data as Compte | null) ?? TOUT_GRATUIT;
    },
  });
}

export function usePaiements() {
  return useQuery({
    queryKey: ['compte', 'paiements'],
    queryFn: async (): Promise<Paiement[]> => {
      const { data, error } = await supabase
        .from('paiements')
        .select('ref, tarif, montant, service, numero, statut, created_at')
        .order('created_at', { ascending: false })
        .limit(24);
      if (error && !absente(error.code)) throw error;
      return (data ?? []) as Paiement[];
    },
    // Une confirmation peut arriver pendant que le parent regarde la liste.
    refetchInterval: (q) => (q.state.data?.some((p) => p.statut === 'attente') ? 15_000 : false),
  });
}

export const NOM_DU_SERVICE = { MTN: 'MTN MoMo', ORANGE: 'Orange Money' } as const;

/** « 22 500 FCFA », avec des espaces qui ne se coupent pas en fin de ligne. */
export function francs(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' FCFA';
}

export function dateLongue(d: Date | string): string {
  return new Date(d)
    .toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Douala' })
    .replace(/^1 /, '1er ');
}

/** Même règle que la base : payer en avance prolonge, et le 31 devient le 28. */
export function finApres(fin: string | null, mois: number, maintenant = new Date()): Date {
  const depart = fin && new Date(fin) > maintenant ? new Date(fin) : new Date(maintenant);
  const jour = depart.getUTCDate();
  const r = new Date(depart);
  r.setUTCDate(1);
  r.setUTCMonth(r.getUTCMonth() + mois);
  const dernier = new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth() + 1, 0)).getUTCDate();
  r.setUTCDate(Math.min(jour, dernier));
  return r;
}

/** Neuf chiffres commençant par 6, quelle que soit la façon de les écrire. */
export function numeroValide(saisie: string): string | null {
  const n = saisie.replace(/\D/g, '').replace(/^237(?=\d{9}$)/, '');
  return /^6\d{8}$/.test(n) ? n : null;
}

type Reponse = { statut?: Paiement['statut']; message?: string; erreur?: string };

/** Le code HTTP d'un refus, ou null quand rien n'est revenu du serveur. */
export function codeHttp(e: unknown): number | null {
  const s = (e as { context?: { status?: unknown } })?.context?.status;
  return typeof s === 'number' ? s : null;
}

/** Le refus de lecture, dit comme une étape et non comme une panne. */
export function direLaLimite(e: unknown): unknown {
  return codeHttp(e) === 402
    ? new Error(
        'Vos nouvelles leçons sont utilisées. Les pages sont gardées : prolongez depuis l’onglet Compte, puis relancez la lecture dans « Documents importés ».',
      )
    : e;
}

export async function demanderPaiement(p: {
  ref: string;
  tarif: string;
  service: Paiement['service'];
  numero: string;
}): Promise<{ statut: Paiement['statut']; message?: string }> {
  const { data, error } = await supabase.functions.invoke('paiement', { body: { action: 'payer', ...p } });
  if (error) {
    const code = codeHttp(error);
    // Un refus net avant toute demande. Pour le reste (réseau coupé, délai
    // dépassé), le téléphone a peut-être sonné : on suit au lieu d'affirmer.
    if (code !== null && code >= 400 && code < 500) {
      return { statut: 'echec', message: 'La demande n’a pas pu partir. Réessayez.' };
    }
    return { statut: 'attente' };
  }
  const r = data as Reponse;
  return { statut: r.statut ?? 'attente', message: r.message };
}

/** « inconnu » : le serveur n'a jamais reçu cette demande. */
export async function suivrePaiement(ref: string): Promise<Paiement['statut'] | 'inconnu'> {
  const { data, error } = await supabase.functions.invoke('paiement', { body: { action: 'suivre', ref } });
  if (error) return codeHttp(error) === 404 ? 'inconnu' : 'attente';
  return (data as Reponse).statut ?? 'attente';
}
