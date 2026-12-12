/**
 * Ce que l'écran de paiement doit garantir.
 *
 * Usage :
 *   cd app
 *   node_modules/.bin/esbuild src/lib/compte.verif.ts --bundle \
 *     --platform=node --format=esm --outfile=../work/compte.verif.mjs \
 *     --define:import.meta.env='{"VITE_SUPABASE_URL":"http://x","VITE_SUPABASE_PUBLISHABLE_KEY":"x"}'
 *   node ../work/compte.verif.mjs
 */

import { dateLongue, finApres, francs, numeroValide } from './compte';

let echecs = 0;
function verifie(nom: string, condition: boolean) {
  if (condition) console.log('  ok     ' + nom);
  else {
    echecs += 1;
    console.log('  ECHEC  ' + nom);
  }
}

const le = (iso: string) => new Date(iso + 'T10:00:00Z');
const jour = (d: Date) => d.toISOString().slice(0, 10);

verifie('un mois depuis aujourd’hui', jour(finApres(null, 1, le('2026-12-12'))) === '2027-01-12');
verifie('payer en avance prolonge', jour(finApres('2027-01-12T10:00:00Z', 1, le('2026-12-12'))) === '2027-02-12');
verifie('un compte expiré repart d’aujourd’hui', jour(finApres('2026-10-01T10:00:00Z', 3, le('2026-12-12'))) === '2027-03-12');
verifie('le 31 devient le 28', jour(finApres(null, 1, le('2027-01-31'))) === '2027-02-28');
verifie('neuf mois passent l’année', jour(finApres(null, 9, le('2026-12-12'))) === '2027-09-12');
verifie('le premier du mois s’écrit 1er', dateLongue('2027-01-01T10:00:00Z') === '1er janvier 2027');
verifie('les milliers sont séparés', francs(22500) === '22 500 FCFA' && francs(100) === '100 FCFA');
verifie('le numéro se lit avec espaces et indicatif', numeroValide('+237 677 12 34 56') === '677123456');
verifie('un fixe est refusé', numeroValide('222 33 44 55') === null);
verifie('un numéro trop court est refusé', numeroValide('67712345') === null);

if (echecs > 0) throw new Error(`${echecs} vérification(s) en échec`);
console.log('Tout tient.');
