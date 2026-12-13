import { CARTE } from './ile';
import {
  ARRIVEES, COTE, NOMBRE_DE_SURNOMS, PLAN, apparenceValide, arriveeDe, aUneVitrine, caseValide, cheminAuVillage, classeEtEquipe, dansLesHeures,
  equipementValide, estUnePhrase, heureDeDouala, marchableAuVillage, surnomDe, vitrineValide,
} from './village';

const verifier = (nom: string, ok: boolean) => {
  if (!ok) throw new Error('RATÉ : ' + nom);
};

// Les surnoms
const tous = Array.from({ length: NOMBRE_DE_SURNOMS }, (_, i) => surnomDe(i));
verifier('144 surnoms différents', NOMBRE_DE_SURNOMS === 144 && new Set(tous).size === 144);
verifier('un surnom tient sur un téléphone', tous.every((s) => s.length <= 22));
verifier('un numéro faux ne casse rien', [NaN, -1, 1.5, 999].every((n) => surnomDe(n).length > 3));
verifier('le nom officiel d’abord', classeEtEquipe(5) === 'CM1 · Les Panthères' && classeEtEquipe(3, 'Class 3') === 'Class 3 · Les Antilopes' && classeEtEquipe(null) === '');

// Rien d'étranger ne passe
const pirate = { peau: 'url(https://mechant.example)', haut: '#2f7d32', coiffure: '<b>', fond: 'x' };
const a = apparenceValide(pirate);
verifier('une couleur inconnue est jetée', a.peau === '#8d5524' && a.haut === '#2f7d32' && a.coiffure === 'meches');
verifier('un habit inconnu est jeté', JSON.stringify(Object.keys(equipementValide({ tete: 'couronne', dos: 'texte méchant', main: 'couronne' }))) === '["tete"]');
verifier('une phrase inconnue est jetée', estUnePhrase('salut') && !estUnePhrase('insulte') && !estUnePhrase('toString') && !estUnePhrase(null));
for (const brut of [null, undefined, 3, 'x', [], {}, { cases: ['x'] }, { cases: CARTE.map(() => 'insulte') }]) {
  const v = vitrineValide(brut);
  verifier('une vitrine cassée donne l’île de départ', v.cases.length === CARTE.length && v.lecons === 0);
}
const bonne = vitrineValide({ cases: CARTE, decorations: [{ x: 2, y: 2, cle: 'etal', emoji: 'gros mot' }], lecons: 8, lanternes: 900, validees: { batisseur: 3, parole: 'x' } });
verifier('une vraie vitrine passe', bonne.lecons === 8 && bonne.validees.batisseur === 3 && bonne.validees.parole === 0 && bonne.lanternes === 100);
verifier('le texte d’un trésor ne voyage pas', bonne.decorations.length === 1 && bonne.decorations[0].emoji === '');
verifier('une île jamais montrée se sait', aUneVitrine({ cases: CARTE }) && !aUneVitrine({}) && !aUneVitrine(null));
verifier('une case fausse est jetée', caseValide(3, 4, 14)?.x === 3 && !caseValide(14, 0, 14) && !caseValide('1', 2, 14) && !caseValide(-1, 2, 14) && !caseValide(1.5, 2, 14));

// Les heures du Cameroun
verifier('Douala est à UTC+1', heureDeDouala(new Date('2026-12-13T23:30:00Z')) === 0 && heureDeDouala(new Date('2026-12-13T16:00:00Z')) === 17);
verifier('les heures ferment', dansLesHeures({ heure_debut: 17, heure_fin: 19 }, new Date('2026-12-13T16:00:00Z')) && !dansLesHeures({ heure_debut: 17, heure_fin: 19 }, new Date('2026-12-13T18:00:00Z')));

// Le plan
verifier('un plan carré', PLAN.every((l) => l.length === COTE));
verifier('on arrive sur une case libre', ARRIVEES.every(marchableAuVillage) && arriveeDe('abc') === arriveeDe('abc'));
const coupees: string[] = [];
for (let y = 0; y < COTE; y++) for (let x = 0; x < COTE; x++) if (marchableAuVillage({ x, y }) && !cheminAuVillage(ARRIVEES[0], { x, y })) coupees.push(x + '-' + y);
verifier('toutes les cases libres se rejoignent ' + coupees.join(' '), coupees.length === 0);
const r = cheminAuVillage({ x: 6, y: 11 }, { x: 6, y: 3 })!;
verifier('on contourne le baobab', r.length === 10 && r.every(marchableAuVillage) && r.at(-1)!.y === 3);
verifier('on ne marche pas dans la mer', cheminAuVillage({ x: 6, y: 11 }, { x: 12, y: 13 }) === null);
verifier('rester sur place', cheminAuVillage({ x: 6, y: 11 }, { x: 6, y: 11 })?.length === 0);

console.log('village : tout est bon');
