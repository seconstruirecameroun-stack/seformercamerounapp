import { supabase } from './supabase';
import { codeHttp, direLaLimite } from './compte';
import type { ItemRow } from '../types/db';

/**
 * Lire un envoi, puis écrire les questions de chaque leçon.
 *
 * L'envoi, la relance d'un document et la relecture passent par ici : une
 * étape interrompue se reprend ainsi partout de la même façon.
 */

/** Clé commune : tant qu'une de ces étapes tourne, on n'en propose pas une autre. */
export const CLE_LECTURE = ['lecture'];

/** Au-delà, le serveur a forcément arrêté la fonction. */
export const DELAI = 7 * 60 * 1000;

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

/** Refusé ou tombé, pour de bon : inutile de faire attendre le parent. */
const tombes = new Set<string>();
export const estTombe = (id: string) => tombes.has(id);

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

async function appeler<T>(fonction: string, id: string, body: Record<string, unknown>): Promise<T> {
  noter(id);
  tombes.delete(id);
  const { data, error } = await supabase.functions.invoke(fonction, { body });
  // Réseau coupé ou passerelle lasse d'attendre (504) : la fonction continue
  // peut-être. On garde la marque, sinon une relance écrirait tout en double.
  const code = error ? codeHttp(error) : 200;
  // « en_cours » : le serveur a pris le travail et continue sans nous.
  if (code !== null && code !== 504 && !(data as { en_cours?: boolean } | null)?.en_cours) {
    oublier(id);
    if (error) tombes.add(id);
  }
  if (error) throw error;
  return data as T;
}

type LeconLue = { id: string; titre: string; notions: number };

/**
 * Fait lire un envoi, questions comprises.
 *
 * Le serveur répond tout de suite et finit seul : le parent peut fermer la
 * page. L'ancienne version de la fonction, elle, répond à la fin et laisse
 * les questions au téléphone : on les demande alors d'ici.
 */
export async function lireEnvoi(batchId: string): Promise<void> {
  const { data: pages, error: errPages } = await supabase.from('documents').select('id').eq('batch_id', batchId);
  if (errPages) throw errPages;
  const { data: anciennes, error: errAnciennes } = await supabase
    .from('lessons')
    .select('id')
    .in('document_id', (pages ?? []).map((p) => p.id))
    .eq('status', 'pending');
  if (errAnciennes) throw errAnciennes;

  let lu: { en_cours?: boolean; lecons?: LeconLue[] };
  try {
    lu = await appeler('analyze-document', batchId, { batch_id: batchId, fond: true });
  } catch (e) {
    throw direLaLimite(e);
  }
  if (lu.en_cours) return;

  // La nouvelle lecture a réussi : elle remplace celle d'avant.
  if (anciennes && anciennes.length > 0) {
    await supabase
      .from('lessons')
      .update({ status: 'rejected' })
      .in('id', anciennes.map((l) => l.id))
      .eq('status', 'pending');
  }
  // Une leçon à la fois : une panne ne perd que la leçon en cours, et l'écran
  // propose de la reprendre.
  for (const l of lu.lecons ?? []) await ecrireQuestions(l.id).catch(() => {});
}

/** Sans danger à relancer : seules les notions sans questions sont traitées. */
export async function ecrireQuestions(lessonId: string): Promise<void> {
  await appeler('write-questions', lessonId, { lesson_id: lessonId, fond: true });
}

/** Une autre question à la place de celle-ci. Rien n'est enregistré. */
export async function autreQuestion(itemId: string): Promise<Pick<ItemRow, 'kind' | 'payload' | 'answer' | 'explain'>> {
  const { data, error } = await supabase.functions.invoke('write-questions', { body: { item_id: itemId } });
  if (error) throw error;
  return (data as { question: Pick<ItemRow, 'kind' | 'payload' | 'answer' | 'explain'> }).question;
}
