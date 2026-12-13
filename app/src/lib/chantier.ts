/**
 * Le pont du village : le premier des Grands Chantiers.
 *
 * Une bonne réponse donnée au chantier pose une planche, vingt planches font
 * un pont. Chacun répond aux questions de SA classe, et toutes les planches
 * vont sur le même pont : on gagne ensemble, sans classement. Une faute ne
 * retire rien, elle ne pose simplement pas de planche.
 *
 * Rien de neuf en base. La planche EST la réponse, marquée dans le journal
 * (`answer.chantier`) : elle ne peut ni se perdre, ni se compter deux fois.
 *
 * Tout ici est pur, vérifié par chantier.verif.ts.
 */
export const PLANCHES = 20;
const PONT = 'pont';

export type Planche = { enfant: string; a: string };

/** La réponse de l'enfant, avec la marque du chantier. */
export function marquer(donnee: unknown): Record<string, unknown> {
  const base = donnee && typeof donnee === 'object' && !Array.isArray(donnee) ? donnee : { valeur: donnee };
  return { ...base, chantier: PONT };
}

function estUnePlanche(r: { correct: boolean; answer: unknown }): boolean {
  return r.correct && (r.answer as { chantier?: unknown } | null)?.chantier === PONT;
}

type Journal = { enfant: string; reponses: Array<{ correct: boolean; answer: unknown; created_at: string }> };

/** Les planches de toute l'équipe, dans l'ordre où elles ont été posées. */
export function planchesDe(journaux: Journal[]): Planche[] {
  return journaux
    .flatMap(({ enfant, reponses }) => reponses.filter(estUnePlanche).map((r) => ({ enfant, a: r.created_at })))
    .sort((x, y) => Date.parse(x.a) - Date.parse(y.a));
}

export type Pont = {
  /** Le numéro du pont en cours, à partir de 1. */
  numero: number;
  /** Les planches de ce pont, la plus ancienne d'abord. */
  posees: Planche[];
  manque: number;
  /** Vrai tant que personne n'a posé la première planche du pont suivant. */
  fini: boolean;
};

export function pontEnCours(planches: Planche[]): Pont {
  // Un pont fini reste debout jusqu'à la première planche du suivant.
  const faits = Math.max(0, Math.ceil(planches.length / PLANCHES) - 1);
  const posees = planches.slice(faits * PLANCHES);
  return { numero: faits + 1, posees, manque: PLANCHES - posees.length, fini: posees.length === PLANCHES };
}

export function parEnfant(posees: Planche[], enfant: string): number {
  return posees.filter((p) => p.enfant === enfant).length;
}

export function texteDuManque(p: Pont): string {
  if (p.fini) return 'Le pont est fini !';
  return p.manque === 1 ? 'Il manque 1 planche' : `Il manque ${p.manque} planches`;
}

/** Des phrases toutes prêtes : on se parle sans écrire, donc sans risque. */
export const CLES_DE_PAROLE = ['viens', 'bravo', 'merci', 'toi'] as const;
export type CleDeParole = (typeof CLES_DE_PAROLE)[number];
export const PAROLES: Record<CleDeParole, string> = { viens: 'Viens !', bravo: 'Bravo !', merci: 'Merci !', toi: 'À toi !' };
export const estUneParole = (c: unknown): c is CleDeParole => CLES_DE_PAROLE.includes(c as CleDeParole);
