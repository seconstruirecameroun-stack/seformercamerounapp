import { courber, etapesManquantes, fauteDeQuestion, type Item } from '../../../supabase/functions/_shared/maison';
import type { ItemRow } from '../types/db';

/**
 * Montrer une question au parent, et vérifier ce qu'il en fait.
 *
 * Les règles sont celles du serveur, dans le même fichier : une question
 * corrigée à la main doit rester jouable, comme celles que la machine écrit.
 */

export type Question = Pick<ItemRow, 'kind' | 'payload' | 'answer' | 'explain'>;

type P = { question?: string; statement?: string; text?: string; options?: string[]; gauche?: string[]; droite?: string[]; tokens?: string[] };
type A = { index?: number; value?: boolean; values?: string[]; order?: number[] };

const payload = (q: Question) => q.payload as P;
const answer = (q: Question) => q.answer as A;

export function enonce(q: Question): string {
  const p = payload(q);
  return (p.question ?? p.statement ?? p.text ?? 'Question').replace(/\{\{\d+\}\}/g, '…');
}

export function bonneReponse(q: Question): string {
  const p = payload(q);
  const a = answer(q);
  switch (q.kind) {
    case 'qcm':
      return p.options?.[a.index ?? 0] ?? '';
    case 'vrai_faux':
      return a.value ? 'Vrai' : 'Faux';
    case 'texte_a_trous':
      return (a.values ?? []).join(', ');
    case 'association':
      return (p.gauche ?? []).map((g, i) => `${g} : ${p.droite?.[a.order?.[i] ?? i] ?? ''}`).join(' · ');
    case 'chronologie':
      return (a.order ?? []).map((i) => p.tokens?.[i] ?? '').join(', puis ');
    default:
      return '';
  }
}

/** Les types qu'on sait corriger ici. Les dessins se font ailleurs. */
export const CORRIGEABLES = ['qcm', 'vrai_faux', 'texte_a_trous', 'association', 'chronologie'];

export const nettoyer = <T extends Question>(q: T): T => ({
  ...q,
  payload: courber(q.payload),
  answer: courber(q.answer),
  explain: q.explain ? courber(q.explain) : q.explain,
});

export function faute(q: Question, level: number): string | null {
  const f = fauteDeQuestion({ ...(q as unknown as Item), level });
  // Une bonne réponse trop longue se devine, mais c'est au parent de juger.
  return f?.startsWith('la bonne réponse est bien plus longue') ? null : f;
}

/** Sans elle, l'enfant resterait bloqué à cette étape. */
export function seuleDeSonEtape(item: ItemRow, toutes: ItemRow[]): boolean {
  const autres = toutes.filter((i) => i.notion_id === item.notion_id && i.id !== item.id && i.status !== 'rejected');
  return etapesManquantes(autres as unknown as Item[]).includes(item.level);
}
