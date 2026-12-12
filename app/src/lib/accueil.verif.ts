/**
 * Vérification des premiers pas d'un parent.
 *
 *   npx esbuild src/lib/accueil.verif.ts --bundle --platform=node --outfile=node_modules/.cache/accueil.verif.cjs --format=cjs --log-level=error && node node_modules/.cache/accueil.verif.cjs
 */
import { etapeDe, etatAccueil, type Avancement } from './accueil';

let echecs = 0;
const ok = (nom: string, v: boolean) => {
  if (!v) echecs++;
  console.log((v ? '  ok   ' : '  ÉCHEC ') + nom);
};
const T = Date.parse('2026-12-12T18:00:00Z');
const a = (p: Partial<Avancement>) => etapeDe({ enfants: 1, publiees: 0, aRelire: 0, dernierEnvoi: null, ...p }, T);

ok('sans enfant, on commence au début', a({ enfants: 0 }) === 'bienvenue');
ok('l’enfant existe : la photo', a({}) === 'cours');
ok('une photo envoyée il y a deux minutes : on attend sa lecture', a({ dernierEnvoi: '2026-12-12T17:58:00Z' }) === 'relire');
ok('une lecture perdue depuis une heure : on reprend la photo', a({ dernierEnvoi: '2026-12-12T17:00:00Z' }) === 'cours');
ok('une leçon attend : on relit, même le lendemain', a({ aRelire: 1, dernierEnvoi: '2026-12-11T17:00:00Z' }) === 'relire');
ok('une leçon publiée : c’est prêt, même s’il en reste à relire', a({ publiees: 1, aRelire: 2 }) === 'pret');
ok('sans stockage, le parcours se propose', etatAccueil('x') === null && etatAccueil(undefined) === null);

if (echecs) throw new Error(echecs + ' échec(s)');
console.log('Accueil : tout est juste.');
