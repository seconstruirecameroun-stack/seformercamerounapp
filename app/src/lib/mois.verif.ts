/**
 * Vérification du choix des mois.
 *
 *   npx esbuild src/lib/mois.verif.ts --bundle --platform=node --outfile=node_modules/.cache/mois.verif.cjs --format=cjs --log-level=error && node node_modules/.cache/mois.verif.cjs
 */
import { deMois, moisAJouer } from './mois';

let echecs = 0;
const ok = (nom: string, v: boolean) => {
  if (!v) echecs++;
  console.log((v ? '  ok   ' : '  ÉCHEC ') + nom);
};
const cours = (mois: string, n: number) => Array.from({ length: n }, () => mois + '-05');

ok('peu de cours en décembre : novembre complète', moisAJouer([...cours('2026-12', 3), ...cours('2026-11', 40), ...cours('2026-10', 40)], '2026-12-12').join() === '2026-12,2026-11');
ok('décembre bien rempli : décembre seul', moisAJouer([...cours('2026-12', 15), ...cours('2026-11', 40)], '2026-12-20').join() === '2026-12');
ok('aucun cours ce mois-ci : le dernier mois, jamais un jeu vide', moisAJouer(cours('2026-10', 20), '2027-01-05').join() === '2026-10');
ok('peu de cours en tout : on les prend tous', moisAJouer([...cours('2026-10', 2), ...cours('2026-09', 1)], '2026-12-12').join() === '2026-10,2026-09');
ok('un cours du mois prochain attend', moisAJouer([...cours('2027-01', 20), ...cours('2026-12', 20)], '2026-12-12').join() === '2026-12');
ok('sans date, sans cours : rien', moisAJouer([null], '2026-12-12').length === 0);
ok('« de décembre », « d’octobre », rien sans date', deMois('2026-12-01') === 'de décembre' && deMois('2026-10-01') === 'd’octobre' && deMois(null) === '');

if (echecs) throw new Error(echecs + ' échec(s)');
console.log('Tout est bon.');
