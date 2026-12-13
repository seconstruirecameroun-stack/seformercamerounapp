import { estUneParole, marquer, parEnfant, planchesDe, pontEnCours, texteDuManque, type Planche } from './chantier';

let ko = 0;
const ok = (nom: string, vrai: boolean) => {
  if (!vrai) ko++;
  console.log(vrai ? '  ok' : '  NON', nom);
};
const p = (n: number, enfant = 'a'): Planche[] => Array.from({ length: n }, (_, i) => ({ enfant, a: new Date(i * 1000).toISOString() }));
const r = (correct: boolean, answer: unknown, s: number) => ({ correct, answer, created_at: new Date(s * 1000).toISOString() });

ok('la marque garde la réponse', JSON.stringify(marquer({ index: 2 })) === '{"index":2,"chantier":"pont"}');
ok('une réponse hors du chantier ne pose rien', planchesDe([{ enfant: 'a', reponses: [r(true, { index: 1 }, 1), r(true, null, 2)] }]).length === 0);
ok('une faute ne pose rien', planchesDe([{ enfant: 'a', reponses: [r(false, marquer({ index: 1 }), 1)] }]).length === 0);
const deux = planchesDe([
  { enfant: 'a', reponses: [r(true, marquer({}), 1), r(true, marquer({}), 5)] },
  { enfant: 'b', reponses: [r(true, marquer({}), 3)] },
]);
ok('les planches des deux enfants se suivent dans le temps', deux.map((x) => x.enfant).join('') === 'aba');
ok('chacun a son compte', parEnfant(deux, 'a') === 2 && parEnfant(deux, 'b') === 1 && parEnfant(deux, 'c') === 0);
ok('aucune planche : pont 1, 20 à poser', pontEnCours([]).numero === 1 && pontEnCours([]).manque === 20 && !pontEnCours([]).fini);
ok('19 : il en manque une', texteDuManque(pontEnCours(p(19))) === 'Il manque 1 planche');
ok('20 : le pont est fini et reste debout', pontEnCours(p(20)).fini && pontEnCours(p(20)).numero === 1 && pontEnCours(p(20)).posees.length === 20);
ok('21 : le pont 2 commence', pontEnCours(p(21)).numero === 2 && pontEnCours(p(21)).posees.length === 1);
ok('40 : le pont 2 est fini', pontEnCours(p(40)).fini && pontEnCours(p(40)).numero === 2);
ok('une parole hors liste est refusée', estUneParole('bravo') && !estUneParole('mon numéro') && !estUneParole(undefined));

console.log(ko ? `${ko} échec(s)` : 'Tout passe');
if (ko) throw new Error('chantier');
