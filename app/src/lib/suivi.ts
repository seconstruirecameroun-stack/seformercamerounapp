import { useQuery } from '@tanstack/react-query';
import { supabase } from './supabase';
import { useEnvois, type Envoi } from './envois';
import { DELAI, estTombe, lectureCoincee, peutEtreEnCours } from './lecture';

/**
 * Où en est chaque cours ajouté, de la photo à la relecture.
 *
 * L'envoi se lit sur ce téléphone, tout le reste dans la base : un cours
 * envoyé depuis le salon se suit aussi depuis le bureau.
 */

export type LeconSuivie = {
  id: string;
  titre: string;
  matiere: string | null;
  questions: number;
  /** Les notions qui n'ont pas encore leurs questions. */
  manquantes: number;
  etat: 'ecriture' | 'prete' | 'manque';
};

export type CoursSuivi = {
  batch: string;
  prenom: string | null;
  /** null : le compte des pages n'est plus connu ici. */
  pages: number | null;
  etat: 'envoi' | 'panne' | 'lecture' | 'a_lire' | 'echec' | 'lu';
  message: string | null;
  lecons: LeconSuivie[];
};

export type DocSuivi = {
  id: string;
  batch_id: string | null;
  stage: string;
  created_at: string;
  children: { first_name: string } | null;
};
export type LeconLue = {
  id: string;
  title: string;
  created_at: string;
  subjects: { label: string } | null;
  documents: { batch_id: string | null; children: { first_name: string } | null } | null;
  notions: Array<{ status: string; items: Array<{ count: number }> | null }>;
};

type Signes = { enCours: (id: string) => boolean; tombe: (id: string) => boolean; coincee: (b: string, le: string) => boolean };

export function suivreLecon(l: LeconLue, maintenant: number, s: Pick<Signes, 'enCours' | 'tombe'>): LeconSuivie {
  const compte = (n: LeconLue['notions'][number]) => n.items?.[0]?.count ?? 0;
  const questions = l.notions.filter((n) => n.status !== 'rejected').reduce((t, n) => t + compte(n), 0);
  const manquantes = l.notions.filter((n) => compte(n) === 0).length;
  const recente = maintenant - Date.parse(l.created_at) < DELAI;
  const etat =
    manquantes === 0 ? 'prete' : s.enCours(l.id) || (recente && !s.tombe(l.id)) ? 'ecriture' : 'manque';
  return { id: l.id, titre: l.title, matiere: l.subjects?.label ?? null, questions, manquantes, etat };
}

export function assembler(
  envois: Envoi[],
  docs: DocSuivi[],
  lecons: LeconLue[],
  maintenant: number,
  s: Signes,
): CoursSuivi[] {
  const cours = new Map<string, CoursSuivi>();
  for (const l of lecons) {
    const batch = l.documents?.batch_id ?? l.id;
    const c = cours.get(batch) ?? {
      batch,
      prenom: l.documents?.children?.first_name ?? null,
      pages: null,
      etat: 'lu' as const,
      message: null,
      lecons: [],
    };
    c.lecons.push(suivreLecon(l, maintenant, s));
    cours.set(batch, c);
  }
  for (const d of docs) {
    const batch = d.batch_id ?? d.id;
    const c = cours.get(batch);
    if (c && c.etat !== 'lu') {
      c.pages = (c.pages ?? 0) + 1;
      continue;
    }
    cours.set(batch, {
      batch,
      prenom: d.children?.first_name ?? null,
      pages: 1,
      etat:
        d.stage === 'echec' || (d.stage === 'en_lecture' && s.coincee(batch, d.created_at))
          ? 'echec'
          : d.stage === 'importe' && !s.enCours(batch)
            ? 'a_lire'
            : 'lecture',
      message: null,
      // Une relecture demandée : les leçons d'avant attendent d'être remplacées.
      lecons: [],
    });
  }
  // L'envoi en route sait mieux que la base où il en est.
  for (const e of envois) {
    const c = cours.get(e.id);
    if (e.etat === 'fini') {
      if (c) c.message = e.message;
      continue;
    }
    if (e.etat === 'lecture' && c && c.etat !== 'a_lire') continue;
    cours.set(e.id, {
      batch: e.id,
      prenom: e.prenom,
      pages: e.pages.length,
      etat: e.etat,
      message: e.message,
      lecons: [],
    });
  }
  return [...cours.values()];
}

const DEUX_JOURS = 2 * 24 * 3600 * 1000;

export function useSuivi() {
  const envois = useEnvois();
  const q = useQuery({
    queryKey: ['validation', 'suivi'],
    queryFn: async () => {
      const [d, l] = await Promise.all([
        supabase
          .from('documents')
          .select('id, batch_id, stage, created_at, children(first_name)')
          .in('stage', ['importe', 'en_lecture', 'echec'])
          // Un vieil échec a déjà été remplacé par une autre photo.
          .gt('created_at', new Date(Date.now() - DEUX_JOURS).toISOString())
          .order('created_at', { ascending: false }),
        supabase
          .from('lessons')
          .select(
            'id, title, created_at, subjects(label), documents(batch_id, children(first_name)), ' +
              'notions(status, items(count))',
          )
          .eq('status', 'pending')
          .order('created_at', { ascending: false }),
      ]);
      if (d.error ?? l.error) throw d.error ?? l.error;
      return { docs: d.data as unknown as DocSuivi[], lecons: l.data as unknown as LeconLue[] };
    },
    staleTime: 0,
    refetchInterval: (r) => {
      const x = r.state.data;
      if (!x) return false;
      const vifs = assembler(envois, x.docs, x.lecons, Date.now(), SIGNES);
      return vifs.some((c) => c.etat === 'lecture' || c.lecons.some((l) => l.etat === 'ecriture')) ? 5_000 : false;
    },
  });
  const cours = q.data || envois.length > 0
    ? assembler(envois, q.data?.docs ?? [], q.data?.lecons ?? [], Date.now(), SIGNES)
    : [];
  return { cours, charge: !q.isLoading, erreur: q.error };
}

const SIGNES: Signes = { enCours: peutEtreEnCours, tombe: estTombe, coincee: lectureCoincee };
