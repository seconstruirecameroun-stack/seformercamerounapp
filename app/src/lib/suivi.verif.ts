/**
 * Vérification du suivi d'un cours ajouté.
 *
 *   npx esbuild src/lib/suivi.verif.ts --bundle --platform=node --define:import.meta.env='{"VITE_SUPABASE_URL":"http://x","VITE_SUPABASE_PUBLISHABLE_KEY":"x"}' --outfile=node_modules/.cache/suivi.verif.cjs --format=cjs --log-level=error && node node_modules/.cache/suivi.verif.cjs
 */
import { assembler, type DocSuivi, type LeconLue } from './suivi';
import type { Envoi } from './envois';
import { defautDe } from './nettete';
import { faute, seuleDeSonEtape } from './questions';
import type { ItemRow } from '../types/db';

let echecs = 0;
const ok = (nom: string, v: boolean) => {
  if (!v) echecs++;
  console.log((v ? '  ok   ' : '  ÉCHEC ') + nom);
};
const T = Date.parse('2026-12-12T18:00:00Z');
const avant = (min: number) => new Date(T - min * 60_000).toISOString();
const signes = { enCours: () => false, tombe: () => false, coincee: () => false };
const doc = (stage: string): DocSuivi => ({ id: 'd', batch_id: 'b', stage, created_at: avant(1), children: { first_name: 'Junior' } });
const lecon = (comptes: number[], min = 1): LeconLue => ({
  id: 'l',
  title: 'L’eau',
  created_at: avant(min),
  subjects: null,
  documents: { batch_id: 'b', children: { first_name: 'Junior' } },
  notions: comptes.map((count) => ({ status: 'pending', items: [{ count }] })),
});
const envoi = (p: Partial<Envoi>): Envoi => ({ id: 'b', childId: 'c', prenom: 'Junior', pages: [], faites: 0, etat: 'envoi', message: null, ...p });
const un = (e: Envoi[], d: DocSuivi[], l: LeconLue[], s = {}) => assembler(e, d, l, T, { ...signes, ...s });

ok('l’envoi en route passe avant la base', un([envoi({})], [doc('importe')], [])[0].etat === 'envoi');
ok('une coupure se voit', un([envoi({ etat: 'panne' })], [doc('importe')], [])[0].etat === 'panne');
ok('des pages déposées que personne ne lit', un([], [doc('importe')], [])[0].etat === 'a_lire');
ok('deux pages d’un envoi comptent pour un cours', un([], [doc('en_lecture'), doc('en_lecture')], []).length === 1);
ok('une lecture coincée devient un échec', un([], [doc('en_lecture')], [], { coincee: () => true })[0].etat === 'echec');
ok('toutes les questions sont là', un([], [], [lecon([5, 5])])[0].lecons[0].etat === 'prete');
ok('les questions s’écrivent', un([], [], [lecon([5, 0])])[0].lecons[0].etat === 'ecriture');
ok('un refus net ne fait pas attendre', un([], [], [lecon([5, 0])], { tombe: () => true })[0].lecons[0].etat === 'manque');
ok('une vieille leçon sans questions est à compléter', un([], [], [lecon([0], 60)])[0].lecons[0].etat === 'manque');
ok('la relance d’une vieille leçon se voit', un([], [], [lecon([0], 60)], { enCours: () => true })[0].lecons[0].etat === 'ecriture');
ok('relire remplace les leçons d’avant à l’écran', un([], [doc('en_lecture')], [lecon([5])])[0].etat === 'lecture');

const damier = Uint8Array.from({ length: 10_000 }, (_, i) => ((i % 100) + Math.floor(i / 100)) % 2 ? 250 : 120);
ok('une page écrite est nette', defautDe(damier, 100, 100) === null);
ok('une page unie est floue', defautDe(new Uint8Array(10_000).fill(200), 100, 100) === 'floue');
ok('une page noire est sombre', defautDe(new Uint8Array(10_000).fill(10), 100, 100) === 'sombre');

const item = (id: string, level: number) => ({ id, notion_id: 'n', level, status: 'pending' }) as ItemRow;
ok('la seule question d’une étape', seuleDeSonEtape(item('a', 3), [item('a', 3), item('b', 1)]));
ok('une question doublée peut partir', !seuleDeSonEtape(item('a', 1), [item('a', 1), item('b', 1)]));
const qcm = (options: string[]) => ({ kind: 'qcm' as const, payload: { question: 'Q ?', options }, answer: { index: 0 }, explain: null });
ok('une longue bonne réponse reste au choix du parent', faute(qcm(['La Sanaga, au sud', 'Nil']), 1) === null);
ok('deux réponses identiques sont refusées', faute(qcm(['Nil', 'Nil']), 1) !== null);

console.log(echecs === 0 ? '\nTout est en règle.' : `\n${echecs} échec(s).`);
if (echecs > 0) throw new Error('vérification manquée');
