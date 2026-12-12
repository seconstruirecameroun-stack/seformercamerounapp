/**
 * Quels mois de cours on fait jouer.
 *
 * POURQUOI. Le mois était écrit en dur (« 2026-11 ») : le 12 décembre, la
 * grande aventure posait encore les seules questions de novembre. Passer à
 * « décembre » aurait été pire : en début de mois il n'y a que deux ou trois
 * cours, et l'enfant reverrait sans fin les mêmes questions.
 *
 * LA RÈGLE. On prend les cours les plus récents, mois entier par mois entier,
 * en remontant jusqu'à en avoir assez. Début décembre, décembre et novembre ;
 * quand décembre est bien rempli, décembre seul. Rien à changer chaque mois.
 *
 * Tout ici est pur : la date du jour est donnée. Vérifié par mois.verif.ts.
 */

/** En dessous, les mêmes questions reviendraient trop vite. */
export const ASSEZ_DE_COURS = 15;

/** Les mois à jouer (« 2026-12 »), du plus récent au plus ancien. */
export function moisAJouer(dates: Array<string | null>, aujourdhui: string, assez = ASSEZ_DE_COURS): string[] {
  const parMois = new Map<string, number>();
  for (const d of dates) {
    const mois = (d ?? '').slice(0, 7);
    // Un cours daté d'un mois à venir est une faute de saisie ou une avance : pas encore lui.
    if (mois.length === 7 && mois <= aujourdhui.slice(0, 7)) parMois.set(mois, (parMois.get(mois) ?? 0) + 1);
  }
  const pris: string[] = [];
  let cours = 0;
  for (const mois of [...parMois.keys()].sort().reverse()) {
    if (cours >= assez) break;
    pris.push(mois);
    cours += parMois.get(mois)!;
  }
  return pris;
}

const NOMS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** « de décembre », « d’octobre » ; vide si la date manque. */
export function deMois(date: string | null): string {
  const nom = NOMS[Number((date ?? '').slice(5, 7)) - 1];
  return nom ? (/^[aeiouh]/.test(nom) ? `d’${nom}` : `de ${nom}`) : '';
}
