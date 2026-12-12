/**
 * Vérification des circuits.
 *
 *   npx esbuild src/lib/circuits.verif.ts --bundle --platform=node --outfile=node_modules/.cache/circuits.verif.cjs --format=cjs --log-level=error && node node_modules/.cache/circuits.verif.cjs
 */
import { BLOCS, construireNiveau } from './aventure';
import { CIRCUITS, ORDRE_DES_CIRCUITS, circuitDe, circuitDeLaMatiere, etapesFaites, leconsDuCircuit } from './circuits';

let echecs = 0;
const ok = (nom: string, v: boolean) => {
  if (!v) echecs++;
  console.log((v ? '  ok   ' : '  ÉCHEC ') + nom);
};

// Toutes les matières que les cahiers ont déjà portées.
const attendu: Record<string, string> = {
  Mathématiques: 'marche', ICT: 'marche', TIC: 'marche', Technologie: 'marche',
  Français: 'contes', Anglais: 'contes', 'Langue et culture nationale': 'contes',
  Sciences: 'plantation', 'Sciences et technologies': 'plantation', Métiers: 'plantation',
  Histoire: 'chefferie', Géographie: 'chefferie', 'Histoire-Géographie': 'chefferie', ECM: 'chefferie',
  'Éducation civique': 'chefferie', 'Éducation morale': 'chefferie', 'Droits humains': 'chefferie',
  'Travaux pratiques': 'tour',
};
for (const [m, c] of Object.entries(attendu)) ok(`${m} → ${CIRCUITS[c as 'tour'].nom}`, circuitDeLaMatiere(m) === c);

const L = (matiere: string, date: string | null, n = 1) => Array.from({ length: n }, () => ({ matiere, date }));
const lecons = [...L('Mathématiques', '2026-12-02', 2), ...L('Mathématiques', '2026-11-10', 6), ...L('Mathématiques', '2026-10-10', 6), ...L('Français', '2026-12-03', 16)];
const marche = leconsDuCircuit(lecons, 'marche', '2026-12-12');
ok('un circuit ne pose que ses matières', marche.every((l) => l.matiere === 'Mathématiques'));
ok('il remonte assez loin pour ne pas se répéter, pas plus', marche.length === 8);
ok('le Grand Tour mélange tout, les plus récents d’abord', leconsDuCircuit(lecons, 'tour', '2026-12-12').length === 18);
ok('un circuit sans cours est vide', leconsDuCircuit(lecons, 'chefferie', '2026-12-12').length === 0);

ok('une adresse inconnue ne nomme aucun circuit', circuitDe('toString') === null && circuitDe(undefined) === null && circuitDe('contes')?.cle === 'contes');
ok('les étapes se remplissent dix par dix', etapesFaites(0).join() === '0,0,0' && etapesFaites(14).join() === '10,4,0' && etapesFaites(30).join() === '10,10,10');

for (const cle of ORDRE_DES_CIRCUITS) {
  const c = CIRCUITS[cle];
  const niv = construireNiveau(5, cle);
  const permis = new Set(c.blocs.flat());
  ok(`${c.nom} : seulement ses obstacles, tous sautables`, niv.obstacles.every((o) => o.genre !== 'bloc' || (permis.has(o.sorte) && BLOCS[o.sorte].hauteur <= 1)));
  ok(`${c.nom} : trente barrières`, niv.obstacles.filter((o) => o.genre === 'porte').length === 30);
}

if (echecs) throw new Error(echecs + ' échec(s)');
console.log('Circuits : tout est juste.');
