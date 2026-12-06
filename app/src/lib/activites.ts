/**
 * Les activités de l'île, en plus de bâtir et de planter.
 *
 * Elles se jouent avec le ticket, comme le reste de l'île. Chacune a une
 * limite par jour : elles rapportent un peu de cristaux, mais jamais autant
 * qu'une séance de travail. Le travail reste la vraie source.
 *
 *   LA PÊCHE. Au bord de l'eau, on lance, on attend, on tire au bon moment.
 *   Six poissons par jour au plus.
 *
 *   LE MARCHÉ. Les poissons se vendent chez Mama Ngo, contre des cristaux.
 *
 *   LA RÉCOLTE. Chaque champ planté donne une fois par jour.
 *
 *   LA DÉCORATION. Les trésors de l'archipel se posent sur l'herbe.
 *
 * Tout ici est pur, et vérifié par activites.verif.ts.
 */
import type { Cases, IleGardee } from './ile';

export type Poisson = { cle: string; nom: string; emoji: string; prix: number; chance: number };

/** Des poissons du Cameroun. `chance` est le poids au tirage. */
export const POISSONS: Poisson[] = [
  { cle: 'tilapia', nom: 'un tilapia', emoji: '🐟', prix: 1, chance: 40 },
  { cle: 'crabe', nom: 'un crabe', emoji: '🦀', prix: 1, chance: 20 },
  { cle: 'capitaine', nom: 'un capitaine', emoji: '🐠', prix: 2, chance: 20 },
  { cle: 'silure', nom: 'un silure', emoji: '🐡', prix: 2, chance: 15 },
  { cle: 'dore', nom: 'le poisson doré !', emoji: '✨', prix: 5, chance: 5 },
];

export const PECHE_MAX_PAR_JOUR = 6;

/** Le poisson tiré, d'après un nombre entre 0 et 1. */
export function tirerPoisson(hasard: number): Poisson {
  const total = POISSONS.reduce((t, p) => t + p.chance, 0);
  let r = Math.min(Math.max(hasard, 0), 0.999999) * total;
  for (const p of POISSONS) {
    if (r < p.chance) return p;
    r -= p.chance;
  }
  return POISSONS[0];
}

export function pechesRestantes(g: IleGardee): number {
  return Math.max(0, PECHE_MAX_PAR_JOUR - (g.pechesDuJour ?? 0));
}

/** Un poisson dans le seau. Rien si la limite du jour est atteinte. */
export function pecher(g: IleGardee, p: Poisson): IleGardee {
  if (pechesRestantes(g) === 0) return g;
  const seau = { ...(g.seau ?? {}) };
  seau[p.cle] = (seau[p.cle] ?? 0) + 1;
  return { ...g, seau, pechesDuJour: (g.pechesDuJour ?? 0) + 1 };
}

/** La valeur du seau au marché. */
export function valeurDuSeau(seau: Record<string, number> | undefined): number {
  return Object.entries(seau ?? {}).reduce((t, [cle, n]) => t + (POISSONS.find((p) => p.cle === cle)?.prix ?? 0) * n, 0);
}

export function vendre(g: IleGardee): { garde: IleGardee; gain: number } {
  const gain = valeurDuSeau(g.seau);
  return { garde: { ...g, seau: {}, cristauxBonus: (g.cristauxBonus ?? 0) + gain }, gain };
}

export function champsDe(cases: Cases | string[]): number {
  let n = 0;
  for (const l of cases) for (const c of l) if (c === 'F') n++;
  return n;
}

/** Un cristal par champ, une fois par jour. */
export function recolter(g: IleGardee, jour: string): { garde: IleGardee; gain: number } {
  const champs = champsDe(g.cases);
  if (g.recolteLe === jour || champs === 0) return { garde: g, gain: 0 };
  return { garde: { ...g, recolteLe: jour, cristauxBonus: (g.cristauxBonus ?? 0) + champs }, gain: champs };
}

/** Une case d'herbe libre de l'île peut recevoir un trésor. */
export function peutPoser(g: IleGardee, x: number, y: number): boolean {
  const c = g.cases[y]?.[x];
  if (c !== 'g' && c !== '.') return false;
  return !(g.decorations ?? []).some((d) => d.x === x && d.y === y);
}

export function poser(g: IleGardee, x: number, y: number, t: { cle: string; emoji: string }): IleGardee {
  if (!peutPoser(g, x, y)) return g;
  // Un trésor déjà posé se déplace : il n'existe qu'une fois.
  const autres = (g.decorations ?? []).filter((d) => d.cle !== t.cle);
  return { ...g, decorations: [...autres, { x, y, cle: t.cle, emoji: t.emoji }] };
}
