import { supabase } from './supabase';
import type { ItemRow } from '../types/db';
import {
  BAREMES,
  POINTS_ORAL,
  exercices,
  type Exercice,
  type LeconDEpreuve,
} from './epreuve';

/**
 * La composition : l'épreuve que le parent annonce.
 *
 * Au Cameroun, composer, c'est passer l'épreuve de fin de séquence sur les
 * leçons annoncées par le maître. L'app savait faire réviser une leçon et la
 * valider ; elle ne savait pas faire composer SUR PLUSIEURS LEÇONS À LA
 * FOIS, qui est pourtant la forme que prend l'évaluation à l'école.
 *
 * Ce qu'une composition n'est pas : une manche de validation. La manche
 * exige le sans-faute sur une leçon et certifie au parent qu'elle est sue.
 * La composition, elle, porte sur plusieurs leçons, accepte les fautes, et
 * rend une NOTE. Les deux cohabitent sans se gêner.
 *
 * Ce que le père a tranché, et qui se lit dans tout ce fichier : les
 * réponses d'une composition comptent comme les autres. Étoiles, étapes,
 * images — et une faute sur une leçon déjà validée la remet à valider,
 * exactement comme en révision. C'est le choix exigeant, et le seul qui
 * garde vraie l'affirmation faite au parent.
 */

export type CompositionRow = {
  id: string;
  parent_id: string;
  child_id: string;
  titre: string;
  lessons: string[];
  questions: string[];
  commencee_le: string | null;
  finie_le: string | null;
  justes: number | null;
  created_at: string;
  /**
   * Le mois de la composition, au premier du mois (« 2026-12-01 »), et la
   * matière de l’épreuve. Vides pour les compositions données avant qu’on
   * les range par mois : elles se rangent alors au mois de leur création,
   * sous leur titre.
   */
  mois?: string | null;
  matiere?: string | null;
};

/** Le strict nécessaire pour tirer : des leçons, des notions, des questions. */
export type NotionPourTirage = { id: string; items: Array<{ id: string; level: number }> };
export type LeconPourTirage = { id: string; notions: NotionPourTirage[] };

/**
 * Les barèmes que le parent peut demander : l'épreuve est sur 20, 30 ou 40.
 *
 * Ce sont ceux des copies de l'école. Le barème compte l'oral : une épreuve
 * sur 30 pose donc 26 questions écrites, plus les 4 de la situation problème.
 */
export const TAILLES = BAREMES;

/**
 * Depuis quand une composition a la forme d'une épreuve, avec son oral.
 *
 * Trois compositions ont été passées AVANT : vingt ou trente questions à la
 * file, sans situation problème. Leur note est un compte sur vingt ou sur
 * trente, et elle doit le rester — les afficher sur 24 ou sur 34, comme si
 * elles avaient eu un oral que l'enfant n'a jamais passé, changerait une
 * note déjà rendue. C'est arrivé le soir même du changement, et c'est le
 * père qui aurait vu un 18 sur 20 devenir un 18 sur 24.
 *
 * La forme d'une composition se lit donc sur sa date de création, comme son
 * état se lit sur ses deux autres dates : rien n'est stocké en plus.
 */
export const EPREUVE_DEPUIS = '2026-11-11T19:00:00Z';

/** Les points d'oral de cette composition : quatre, ou aucun pour les anciennes. */
export function pointsOralDe(c: Pick<CompositionRow, 'created_at'>): number {
  return Date.parse(c.created_at) >= Date.parse(EPREUVE_DEPUIS) ? POINTS_ORAL : 0;
}

/** Sur combien cette composition est notée. */
export function totalDe(c: Pick<CompositionRow, 'created_at' | 'questions'>): number {
  return c.questions.length + pointsOralDe(c);
}

/** Combien de questions écrites tirer pour une épreuve sur `bareme` points. */
export function questionsEcritesPour(bareme: number): number {
  return Math.max(0, bareme - POINTS_ORAL);
}

/**
 * Les notions de toutes les leçons, entrelacées.
 *
 * Leçon A, leçon B, leçon C, puis la deuxième notion de A, et ainsi de
 * suite. Prendre les leçons l'une après l'autre donnerait une composition
 * qui épuise la première avant de toucher la deuxième — et un enfant qui
 * abandonne en route n'aurait composé que sur une leçon.
 */
function entrelacer(lecons: LeconPourTirage[]): Array<{ lecon: string; notion: NotionPourTirage }> {
  const sortie: Array<{ lecon: string; notion: NotionPourTirage }> = [];
  const profondeur = Math.max(0, ...lecons.map((l) => l.notions.length));
  for (let i = 0; i < profondeur; i++) {
    for (const l of lecons) {
      const n = l.notions[i];
      if (n) sortie.push({ lecon: l.id, notion: n });
    }
  }
  return sortie;
}

/**
 * Une question de cette notion, à l'étape demandée si elle existe.
 *
 * À défaut, la plus proche : une notion qui n'a pas de question de Défi ne
 * doit pas faire sauter son tour à la leçon entière.
 */
function choisir(
  notion: NotionPourTirage,
  niveau: number,
  pris: Set<string>,
): string | null {
  const libres = notion.items.filter((i) => !pris.has(i.id));
  if (libres.length === 0) return null;
  const tries = [...libres].sort(
    (a, b) => Math.abs(a.level - niveau) - Math.abs(b.level - niveau) || a.id.localeCompare(b.id),
  );
  return tries[0].id;
}

/**
 * Les questions de la composition, tirées des leçons annoncées.
 *
 * Trois règles, et elles sont dans cet ordre de priorité :
 *
 *   on alterne les LEÇONS, pour que la composition porte sur tout ce que le
 *   parent a coché et non sur la première leçon seulement ;
 *
 *   on alterne les NOTIONS, et on ne revient sur une notion déjà
 *   interrogée que lorsque toutes les autres l'ont été. Deux questions sur
 *   la même notion quand une autre n'a rien eu, c'est une épreuve qui
 *   mesure mal ;
 *
 *   on fait tourner les QUATRE ÉTAPES, pour que l'épreuve aille du
 *   reconnaître au transférer, comme une vraie composition.
 *
 * Le tirage est figé à la création : il est écrit dans la ligne, et
 * l'enfant retrouvera les mêmes questions s'il revient.
 */
export function tirerQuestions(lecons: LeconPourTirage[], combien: number): string[] {
  const notions = entrelacer(lecons).filter((n) => n.notion.items.length > 0);
  if (notions.length === 0 || combien <= 0) return [];

  const pris = new Set<string>();
  const sortie: string[] = [];

  for (let tour = 0; sortie.length < combien; tour++) {
    let ajoutes = 0;
    for (const { notion } of notions) {
      if (sortie.length >= combien) break;
      // L'étape tourne avec le RANG de la question posée : la première est
      // de Découverte, la deuxième d'Entraînement, et ainsi de suite.
      const niveau = 1 + (sortie.length % 4);
      const choix = choisir(notion, niveau, pris);
      if (choix) {
        pris.add(choix);
        sortie.push(choix);
        ajoutes += 1;
      }
    }
    // Plus rien à prendre : la composition sera plus courte que demandée,
    // et c'est honnête — mieux vaut quinze questions que quinze questions
    // dont cinq répétées.
    if (ajoutes === 0) break;
  }

  return sortie;
}

/** La note se lit en un coup d'œil : juste sur posées. */
export function note(justes: number, posees: number): string {
  return justes + ' / ' + posees;
}

/**
 * Où en est une composition.
 *
 * Trois états, et aucun n'est stocké comme tel : ils se lisent sur les deux
 * dates. Une colonne « statut » tenue à la main finirait par mentir, comme
 * la colonne « validée » qu'on a refusée pour la manche.
 */
export type EtatComposition = 'a_faire' | 'en_cours' | 'finie';

export function etatDeLaComposition(c: CompositionRow): EtatComposition {
  if (c.finie_le) return 'finie';
  if (c.commencee_le) return 'en_cours';
  return 'a_faire';
}

/** Les compositions d'un enfant, la plus récente d'abord. */
export async function compositionsDeLEnfant(childId: string): Promise<CompositionRow[]> {
  const { data, error } = await supabase
    .from('compositions')
    .select('*')
    .eq('child_id', childId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as CompositionRow[];
}

export async function lireComposition(id: string): Promise<CompositionRow | null> {
  const { data, error } = await supabase.from('compositions').select('*').eq('id', id).single();
  if (error) throw error;
  return (data ?? null) as CompositionRow | null;
}

/** Les questions d'une composition, dans l'ordre où elles ont été tirées. */
export async function questionsDeLaComposition(c: CompositionRow): Promise<ItemRow[]> {
  if (c.questions.length === 0) return [];
  const { data, error } = await supabase.from('items').select('*').in('id', c.questions);
  if (error) throw error;
  const par = new Map((data as ItemRow[]).map((i) => [i.id, i]));
  // L'ordre du tirage fait foi : PostgREST ne promet rien sur l'ordre d'un
  // `in`, et une composition dont les questions changeraient d'ordre entre
  // deux ouvertures ne serait plus la même épreuve.
  return c.questions.map((id) => par.get(id)).filter((i): i is ItemRow => Boolean(i));
}

export type EpreuveChargee = {
  /** Les leçons annoncées, dans l'ordre où le parent les a cochées. */
  lecons: LeconDEpreuve[];
  exercices: Exercice[];
  /** Les questions écrites, par identifiant. */
  items: Map<string, ItemRow>;
};

/**
 * L'écrit d'une composition, rangé en exercices.
 *
 * Il faut savoir à quelle leçon appartient chaque question, et comment
 * s'appellent les leçons et leur matière : c'est ce que l'en-tête de la copie
 * et le titre de chaque exercice affichent.
 */
export async function epreuveDeLaComposition(c: CompositionRow): Promise<EpreuveChargee> {
  if (c.questions.length === 0) return { lecons: [], exercices: [], items: new Map() };

  const [q, l] = await Promise.all([
    supabase.from('items').select('*, notions(lesson_id)').in('id', c.questions),
    supabase.from('lessons').select('id, title, subjects(label)').in('id', c.lessons),
  ]);
  if (q.error) throw q.error;
  if (l.error) throw l.error;

  type ItemJoint = ItemRow & {
    notions: { lesson_id: string } | Array<{ lesson_id: string }> | null;
  };
  type LeconJointe = {
    id: string;
    title: string;
    subjects: { label: string } | Array<{ label: string }> | null;
  };

  const items = new Map<string, ItemRow>();
  const leconDe = new Map<string, string>();
  for (const brut of (q.data ?? []) as unknown as ItemJoint[]) {
    const { notions, ...item } = brut;
    const notion = Array.isArray(notions) ? notions[0] : notions;
    items.set(item.id, item as ItemRow);
    if (notion) leconDe.set(item.id, notion.lesson_id);
  }

  const parId = new Map(
    ((l.data ?? []) as unknown as LeconJointe[]).map((x) => {
      const sujet = Array.isArray(x.subjects) ? x.subjects[0] : x.subjects;
      return [x.id, { id: x.id, title: x.title, matiere: sujet?.label ?? '' }] as const;
    }),
  );
  // L'ordre de l'annonce fait foi, pas celui que la base renvoie.
  const lecons = c.lessons
    .map((id) => parId.get(id))
    .filter((x): x is LeconDEpreuve => Boolean(x));

  const presentes = c.questions.filter((id) => items.has(id));
  return { lecons, exercices: exercices(presentes, leconDe, lecons), items };
}

export async function creerComposition(params: {
  parentId: string;
  childId: string;
  titre: string;
  lessons: string[];
  questions: string[];
}): Promise<CompositionRow> {
  const { data, error } = await supabase
    .from('compositions')
    .insert({
      parent_id: params.parentId,
      child_id: params.childId,
      titre: params.titre,
      lessons: params.lessons,
      questions: params.questions,
    })
    .select('*')
    .single();
  if (error) throw error;
  return data as CompositionRow;
}

export async function commencerComposition(id: string): Promise<void> {
  const { error } = await supabase
    .from('compositions')
    .update({ commencee_le: new Date().toISOString() })
    .eq('id', id)
    .is('commencee_le', null);
  if (error) throw error;
}

export async function finirComposition(id: string, justes: number): Promise<void> {
  const { error } = await supabase
    .from('compositions')
    .update({ finie_le: new Date().toISOString(), justes })
    .eq('id', id)
    .is('finie_le', null);
  if (error) throw error;
}

// ── Les compositions du mois ────────────────────────────────────────────────
//
// À l’école, on compose chaque mois, et une matière à la fois : une épreuve de
// français, une de mathématiques, une de sciences… puis vient le bulletin.
// Le parent donne donc les compositions PAR MOIS, une épreuve par matière, et
// l’enfant les retrouve rangées ainsi. Le mois et la matière sont écrits dans
// la ligne, parce qu’ils sont une décision du parent : on prépare parfois la
// composition de décembre le 30 novembre.

/** « 2026-12 » : la clé d’un mois. */
export type CleDeMois = string;

/** La clé du mois d’une date (« 2026-12-03 » ou un instant ISO). */
export function cleDeMoisDe(date: string | Date): CleDeMois {
  if (typeof date === 'string' && /^\d{4}-\d{2}/.test(date) && !date.includes('T')) return date.slice(0, 7);
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
}

/** Le mois d’une composition : celui que le parent a choisi, sinon celui de sa création. */
export function moisDe(c: Pick<CompositionRow, 'mois' | 'created_at'>): CleDeMois {
  return c.mois ? c.mois.slice(0, 7) : cleDeMoisDe(c.created_at);
}

/** La matière d’une épreuve ; une ancienne composition se lit sous son titre. */
export function matiereDe(c: Pick<CompositionRow, 'matiere' | 'titre'>): string {
  return c.matiere?.trim() || c.titre;
}

/** Le premier jour du mois, tel qu’on l’écrit dans la ligne. */
export function premierDuMois(cle: CleDeMois): string {
  return cle + '-01';
}

/** « décembre 2026 ». */
export function libelleDuMois(cle: CleDeMois): string {
  const [a, m] = cle.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, 15)).toLocaleDateString('fr-FR', {
    month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}

/** Le mois d’avant ou d’après. */
export function moisVoisin(cle: CleDeMois, decalage: number): CleDeMois {
  const [a, m] = cle.split('-').map(Number);
  const d = new Date(Date.UTC(a, m - 1 + decalage, 1));
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0');
}

/** Les compositions rangées par mois, le plus récent d’abord, et par matière dans le mois. */
export function parMois(compositions: CompositionRow[]): Array<{ mois: CleDeMois; epreuves: CompositionRow[] }> {
  const groupes = new Map<CleDeMois, CompositionRow[]>();
  for (const c of compositions) {
    const cle = moisDe(c);
    groupes.set(cle, [...(groupes.get(cle) ?? []), c]);
  }
  return [...groupes.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([mois, epreuves]) => ({
      mois,
      epreuves: [...epreuves].sort((a, b) =>
        matiereDe(a).localeCompare(matiereDe(b), 'fr') || a.created_at.localeCompare(b.created_at)),
    }));
}

/** Une note ramenée sur 20, à un dixième près. */
export function surVingt(justes: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((justes / total) * 200) / 10;
}

/** « 13,5 » : un nombre sur 20 tel qu’on l’écrit sur un bulletin. */
export function ecrireSurVingt(n: number): string {
  return n.toLocaleString('fr-FR', { maximumFractionDigits: 1 });
}

export type LigneDeBulletin = {
  id: string;
  matiere: string;
  etat: EtatComposition;
  justes: number | null;
  total: number;
  /** La note sur 20, si l’épreuve est finie. */
  sur20: number | null;
};

export type Bulletin = {
  mois: CleDeMois;
  lignes: LigneDeBulletin[];
  faites: number;
  /** Les épreuves du mois, faites ou non. */
  nombre: number;
  /**
   * La moyenne sur 20 des épreuves FINIES : chaque matière compte pareil,
   * quel que soit son barème, comme sur un bulletin d’école. Vide tant
   * qu’aucune n’est finie.
   */
  moyenne: number | null;
  /** Toutes les épreuves du mois sont finies : le bulletin est complet. */
  complet: boolean;
};

/** Le bulletin d’un mois, tiré de ses épreuves. */
export function bulletinDuMois(mois: CleDeMois, epreuves: CompositionRow[]): Bulletin {
  const lignes = epreuves.map((c): LigneDeBulletin => {
    const etat = etatDeLaComposition(c);
    const total = totalDe(c);
    const justes = etat === 'finie' ? c.justes ?? 0 : null;
    return {
      id: c.id, matiere: matiereDe(c), etat, justes, total,
      sur20: justes === null ? null : surVingt(justes, total),
    };
  });
  const notes = lignes.map((l) => l.sur20).filter((n): n is number => n !== null);
  const moyenne = notes.length
    ? Math.round((notes.reduce((t, n) => t + n, 0) / notes.length) * 10) / 10
    : null;
  return {
    mois, lignes, faites: notes.length, nombre: lignes.length, moyenne,
    complet: lignes.length > 0 && notes.length === lignes.length,
  };
}

/** Les leçons datées du mois (le jour du cours tombe dans ce mois). */
export function leconsDuMois<T extends { taught_on: string | null }>(lecons: T[], mois: CleDeMois): T[] {
  return lecons.filter((l) => l.taught_on !== null && l.taught_on.slice(0, 7) === mois);
}

/** Donne d’un coup les épreuves du mois, une par matière. */
export async function creerCompositionsDuMois(params: {
  parentId: string;
  childId: string;
  mois: CleDeMois;
  epreuves: Array<{ matiere: string; lessons: string[]; questions: string[] }>;
}): Promise<CompositionRow[]> {
  const lignes = params.epreuves
    .filter((e) => e.questions.length > 0)
    .map((e) => ({
      parent_id: params.parentId,
      child_id: params.childId,
      titre: `${e.matiere} — composition de ${libelleDuMois(params.mois)}`,
      lessons: e.lessons,
      questions: e.questions,
      mois: premierDuMois(params.mois),
      matiere: e.matiere,
    }));
  if (lignes.length === 0) return [];
  const { data, error } = await supabase.from('compositions').insert(lignes).select('*');
  if (error) throw error;
  return (data ?? []) as CompositionRow[];
}

export async function supprimerComposition(id: string): Promise<void> {
  const { error } = await supabase.from('compositions').delete().eq('id', id);
  if (error) throw error;
}
