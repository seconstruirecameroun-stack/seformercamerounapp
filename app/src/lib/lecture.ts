import { supabase } from './supabase';
import { codeHttp, direLaLimite } from './compte';

/**
 * Lire un envoi, puis écrire les questions de chaque leçon.
 *
 * L'envoi, la relance d'un document et la relecture passent par ici : une
 * étape interrompue se reprend ainsi partout de la même façon.
 */

/** Clé commune : tant qu'une de ces étapes tourne, on n'en propose pas une autre. */
export const CLE_LECTURE = ['lecture'];

/** Au-delà, le serveur a forcément arrêté la fonction. */
const DELAI = 7 * 60 * 1000;

const marque = (id: string) => 'klassamy.lecture.' + id;

// Le stockage peut être refusé (navigation privée) : on perd alors un
// garde-fou, pas la lecture.
function noter(id: string) {
  try {
    localStorage.setItem(marque(id), String(Date.now()));
  } catch (_) {}
}
function oublier(id: string) {
  try {
    localStorage.removeItem(marque(id));
  } catch (_) {}
}

/** Lancé d'ici il y a peu, et sans réponse : le serveur y travaille peut-être. */
export function peutEtreEnCours(id: string): boolean {
  try {
    return Date.now() - Number(localStorage.getItem(marque(id)) ?? 0) < DELAI;
  } catch (_) {
    return false;
  }
}

/** Une lecture annoncée « en cours » que plus rien ne fera aboutir. */
export function lectureCoincee(batchId: string, deposeLe: string): boolean {
  return !peutEtreEnCours(batchId) && Date.now() - new Date(deposeLe).getTime() > DELAI;
}

async function appeler<T>(fonction: string, id: string, body: Record<string, string>): Promise<T> {
  noter(id);
  const { data, error } = await supabase.functions.invoke(fonction, { body });
  // Réseau coupé ou passerelle lasse d'attendre (504) : la fonction continue
  // peut-être. On garde la marque, sinon une relance écrirait tout en double.
  const code = error ? codeHttp(error) : 200;
  if (code !== null && code !== 504) oublier(id);
  if (error) throw error;
  return data as T;
}

export type LeconLue = { id: string; titre: string; notions: number };

export async function lireEnvoi(
  batchId: string,
): Promise<{ lecons: LeconLue[]; avertissements: string[] }> {
  // Une lecture interrompue a pu laisser des leçons à relire. On les remplace,
  // mais seulement une fois la nouvelle lecture réussie.
  const { data: pages, error: errPages } = await supabase
    .from('documents')
    .select('id')
    .eq('batch_id', batchId);
  if (errPages) throw errPages;
  const { data: anciennes, error: errAnciennes } = await supabase
    .from('lessons')
    .select('id')
    .in('document_id', (pages ?? []).map((p) => p.id))
    .eq('status', 'pending');
  if (errAnciennes) throw errAnciennes;

  let lu: { lecons?: LeconLue[]; avertissements?: string[] };
  try {
    lu = await appeler('analyze-document', batchId, { batch_id: batchId });
  } catch (e) {
    throw direLaLimite(e);
  }

  const avertissements = [...(lu.avertissements ?? [])];
  if (anciennes && anciennes.length > 0) {
    const { error } = await supabase
      .from('lessons')
      .update({ status: 'rejected' })
      .in('id', anciennes.map((l) => l.id))
      .eq('status', 'pending');
    if (error) avertissements.push('Des leçons de la lecture précédente sont restées à relire : rejetez les doubles.');
  }
  return { lecons: lu.lecons ?? [], avertissements };
}

/** Sans danger à relancer : seules les notions sans questions sont traitées. */
export async function ecrireQuestions(
  lessonId: string,
): Promise<{ questions: number; notions: number; avertissements: string[] }> {
  const r = await appeler<{ questions: number; notions: number; avertissements?: string[] }>(
    'write-questions',
    lessonId,
    { lesson_id: lessonId },
  );
  return { ...r, avertissements: r.avertissements ?? [] };
}
