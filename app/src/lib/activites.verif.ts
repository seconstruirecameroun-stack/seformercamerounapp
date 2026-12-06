import { CARTE, type IleGardee } from './ile';
import { PECHE_MAX_PAR_JOUR, peutPoser, pecher, poser, recolter, tirerPoisson, valeurDuSeau, vendre, POISSONS } from './activites';

let fautes = 0;
const ok = (nom: string, v: boolean) => {
  if (!v) fautes++;
  console.log((v ? '  ok     ' : '  FAUX   ') + nom);
};
const neuve: IleGardee = { cases: CARTE, guideVu: true, jour: '2026-12-06', secondesJouees: 0, rangsVus: null };

ok('le tirage couvre tous les poissons', tirerPoisson(0).cle === 'tilapia' && tirerPoisson(0.999).cle === 'dore');
let g = neuve;
for (let i = 0; i < 10; i++) g = pecher(g, POISSONS[2]);
ok('six poissons par jour au plus', g.pechesDuJour === PECHE_MAX_PAR_JOUR && g.seau!.capitaine === 6);
ok('le seau se vend', valeurDuSeau(g.seau) === 12 && vendre(g).gain === 12 && vendre(g).garde.cristauxBonus === 12 && Object.keys(vendre(g).garde.seau!).length === 0);
const avecChamps: IleGardee = { ...neuve, cases: CARTE.map((l, y) => (y === 1 ? l.replace('gcg', 'FcF') : l)) };
const r1 = recolter(avecChamps, '2026-12-06');
ok('un cristal par champ', r1.gain === 2 && r1.garde.cristauxBonus === 2);
ok('une récolte par jour', recolter(r1.garde, '2026-12-06').gain === 0 && recolter(r1.garde, '2026-12-07').gain === 2);
ok('pas de récolte sans champ', recolter(neuve, '2026-12-06').gain === 0);
ok('on pose sur l’herbe libre', peutPoser(neuve, 2, 1) && !peutPoser(neuve, 0, 0) && !peutPoser(neuve, 1, 1));
const p1 = poser(neuve, 2, 1, { cle: 'statue', emoji: '🗿' });
ok('pas deux trésors sur une case', !peutPoser(p1, 2, 1));
const p2 = poser(p1, 4, 1, { cle: 'statue', emoji: '🗿' });
ok('un trésor se déplace, il n’existe qu’une fois', p2.decorations!.length === 1 && p2.decorations![0].x === 4);

console.log(fautes ? `\n${fautes} faute(s).` : '\nActivités : tout est juste.');
if (fautes) throw new Error(`${fautes} faute(s)`);
