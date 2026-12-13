import { supabase } from './supabase';
import { annoncerEcriture, avecReprise } from './ecritures';
import { journalEcrit } from './journal';
import type { ItemRow, MasteryRow } from '../types/db';

/**
 * Les règles de progression du document de structure, en un seul endroit.
 *
 *   3 bonnes réponses d’affilée  → niveau + 1
 *   2 erreurs d’affilée          → niveau − 1, et l’interface propose une
 *                                  autre explication
 *
 * streak est signé : positif pour les réussites consécutives, négatif pour les
 * erreurs. Cela évite une seconde colonne et rend les deux règles symétriques.
 */

/** Intervalles de révision espacée, en jours, indexés par niveau 1 à 4. */
const REVIEW_DAYS = [1, 3, 7, 21];

/**
 * Les étoiles récompensent l'étape que l'enfant voit.
 *
 * Elles dépendaient du niveau de maîtrise, invisible à l'écran : une bonne
 * réponse rapportait dix ou cinquante étoiles sans que rien ne dise pourquoi.
 * Une récompense dont on ne comprend pas la règle n'encourage rien. Ici une
 * question de l'étape 4 vaut quatre fois une question de l'étape 1, et ça se
 * lit sur la barre des étapes.
 */
export const POINTS_PAR_ETAPE = 5;

/** Première bonne réponse d'une notion à l'étape en cours. */
export const POINTS_NOTION = 10;
/** L'image de la notion, gagnée à l'étape « Maîtrise ». */
export const POINTS_IMAGE = 40;
/** La marche franchie : la plus grosse récompense de la séance. */
export const POINTS_ETAPE = 50;

export type ProgressOutcome = {
  level: number;
  previousLevel: number;
  score: number;
  leveledUp: boolean;
  leveledDown: boolean;
  points: number;
};

function nextReviewDate(level: number): string {
  const days = REVIEW_DAYS[Math.min(Math.max(level, 1), 4) - 1];
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export function computeNext(
  current: Pick<MasteryRow, 'level' | 'score' | 'streak'>,
  correct: boolean,
): { level: number; score: number; streak: number; leveledUp: boolean; leveledDown: boolean } {
  let { level, score, streak } = current;
  const previousLevel = level;

  if (correct) {
    streak = streak > 0 ? streak + 1 : 1;
    score = Math.min(100, score + 10 * level);
    if (streak >= 3 && level < 4) {
      level += 1;
      streak = 0;
    }
  } else {
    streak = streak < 0 ? streak - 1 : -1;
    score = Math.max(0, score - 5);
    if (streak <= -2 && level > 1) {
      level -= 1;
      streak = 0;
    }
  }

  return {
    level,
    score,
    streak,
    leveledUp: level > previousLevel,
    leveledDown: level < previousLevel,
  };
}

export type Tentative = {
  parentId: string;
  childId: string;
  item: Pick<ItemRow, 'id' | 'notion_id' | 'level'>;
  answer: unknown;
  correct: boolean;
  durationMs?: number;
  /** Étoiles de notion validée, d'image gagnée ou d'étape franchie. */
  bonus?: number;
};

/**
 * Les points d'une réponse. Ils récompensent l'étape jouée, pas le simple
 * clic : rejouer l'étape 1 en boucle ne rapporte presque rien.
 */
export function pointsDeLaReponse({ item, correct, bonus = 0 }: Pick<Tentative, 'item' | 'correct' | 'bonus'>): number {
  return (correct ? POINTS_PAR_ETAPE * item.level : 0) + bonus;
}

/**
 * Prépare l'enregistrement d'une réponse : la fonction rendue écrit la
 * tentative, la maîtrise et les étoiles. Rappelée après un échec, elle
 * reprend où elle s'était arrêtée, sans rien écrire deux fois.
 *
 * attempts est un journal en ajout seul : on y écrit toujours, et d'abord,
 * même quand la mise à jour de mastery échoue. C’est la source de vérité,
 * mastery n’en est que la vue agrégée.
 */
export function preparerTentative(t: Tentative): () => Promise<ProgressOutcome> {
  const { parentId, childId, item, answer, correct, durationMs } = t;
  const points = pointsDeLaReponse(t);
  const gainId = crypto.randomUUID?.();
  const fait = { tentative: false, maitrise: false, gain: points <= 0 };
  let bilan: ProgressOutcome | null = null;

  const lireMaitrise = () =>
    supabase
      .from('mastery')
      .select('level, score, streak')
      .eq('child_id', childId)
      .eq('notion_id', item.notion_id)
      .maybeSingle();

  return async () => {
    // La maîtrise se lit pendant que la tentative s'écrit : elle n'en dépend pas.
    const [, lue] = await Promise.all([
      (async () => {
        if (fait.tentative) return;
        const { error } = await avecReprise(() =>
          supabase.from('attempts').insert({
            parent_id: parentId,
            child_id: childId,
            item_id: item.id,
            answer: answer as never,
            correct,
            duration_ms: durationMs ?? null,
          }),
        );
        if (error) throw error;
        fait.tentative = true;
        journalEcrit();
      })(),
      fait.maitrise ? null : avecReprise(lireMaitrise),
    ]);
    if (lue?.error) throw lue.error;

    await Promise.all([
      (async () => {
        if (fait.maitrise) return;
        const current = lue?.data ?? { level: 1, score: 0, streak: 0 };
        const next = computeNext(current, correct);
        const { error } = await avecReprise(() =>
          supabase.from('mastery').upsert(
            {
              child_id: childId,
              notion_id: item.notion_id,
              parent_id: parentId,
              level: next.level,
              score: next.score,
              streak: next.streak,
              next_review: nextReviewDate(next.level),
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'child_id,notion_id' },
          ),
        );
        if (error) throw error;
        fait.maitrise = true;
        bilan = {
          level: next.level,
          previousLevel: current.level,
          score: next.score,
          leveledUp: next.leveledUp,
          leveledDown: next.leveledDown,
          points,
        };
      })(),
      (async () => {
        if (fait.gain) return;
        const { error } = await avecReprise(() =>
          supabase.from('rewards').insert({
            ...(gainId ? { id: gainId } : {}),
            parent_id: parentId,
            child_id: childId,
            kind: 'points',
            value: points,
          }),
        );
        // 23505 : la ligne était déjà passée, seule la réponse s'était perdue.
        if (error && error.code !== '23505') throw error;
        fait.gain = true;
        journalEcrit();
      })(),
    ]);
    annoncerEcriture(childId);
    return bilan!;
  };
}

/** Enregistre une réponse et attend que ce soit fait. */
export function recordAttempt(t: Tentative): Promise<ProgressOutcome> {
  return preparerTentative(t)();
}
