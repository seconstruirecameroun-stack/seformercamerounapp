/**
 * Vérifications de l'île.
 *
 * La plus importante est la dernière : chaque zone, une fois son pouvoir
 * gagné, doit être atteignable à pied depuis la plage. Une porte qui
 * s'ouvre sur un mur serait une promesse trahie.
 *
 *   npx esbuild src/lib/ile.verif.ts --bundle --platform=node \
 *     --outfile=node_modules/.cache/ile.verif.cjs --format=cjs \
 *     && node node_modules/.cache/ile.verif.cjs
 */

import {
  CARTE,
  cristauxDe,
  cristauxGagnes,
  minutesParJour,
  ileGardeeValide,
  minutesActives,
  secondesRestantes,
  valideesParPouvoir,
  DEPART,
  ENTREES,
  ORDRE_DES_ZONES,
  leconsPourLeRang,
  leconsAFinir,
  cheminDeValidation,
  obstacle,
  nomAuRang,
  sousLaMer,
  sousLeBrouillard,
  pouvoirQuiManque,
  prochaineCible,
  TAILLE,
  actionSur,
  casesDeDepart,
  chemin,
  gainDeSeance,
  joursSansTravail,
  jouerAction,
  manquePourRangSuivant,
  pouvoirDeLaMatiere,
  prochaineZone,
  rangDe,
  rangsDe,
  sommeilDe,
  zoneDe,
  zoneOuverte,
  TERRES_DE_NOVEMBRE,
  lanternesPour,
  partDeNovembre,
} from './ile';

let ko = 0;
const ok = (nom: string, vrai: boolean) => {
  if (!vrai) {
    ko++;
    console.log('ÉCHEC : ' + nom);
  }
};

// Les rangs
ok('aucune leçon, aucun rang', rangDe(0) === 0);
ok('une leçon ouvre le pouvoir', rangDe(1) === 1);
ok('trois leçons renforcent', rangDe(3) === 2);
ok('six leçons font maître', rangDe(6) === 3 && rangDe(40) === 3);
ok('il manque deux leçons après une', manquePourRangSuivant(1) === 2);
ok('rien ne manque au maître', manquePourRangSuivant(6) === null);

// Les matières
ok('les maths bâtissent', pouvoirDeLaMatiere('Mathématiques') === 'batisseur');
ok('l’anglais parle', pouvoirDeLaMatiere('English') === 'parole');
ok('l’agropastoral fait pousser', pouvoirDeLaMatiere('Éducation agropastorale') === 'mainVerte');
ok('les sciences sociales explorent', pouvoirDeLaMatiere('Sciences sociales') === 'explorateur');
ok('une matière inconnue ne donne rien', pouvoirDeLaMatiere('Dessin') === null);

// Le temps de jeu
ok('15 min de travail, 10 min de jeu', gainDeSeance(15, 0).minutesDeJeu === 10);
ok('10 min de travail ne suffisent pas', gainDeSeance(10, 0).minutesDeJeu === 0);
ok('le plafond du jour tient', gainDeSeance(60, 25, 30).minutesDeJeu === 5);
ok('les cristaux ne sont pas plafonnés', gainDeSeance(60, 30, 30).cristaux === 40);

// Le sommeil
ok('hier, pas de jour perdu', joursSansTravail('2026-11-29', '2026-11-30') === 0);
ok('trois jours pleins', joursSansTravail('2026-11-26', '2026-11-30') === 3);
// Du mercredi 25 au lundi 30 : jeudi, vendredi, samedi, dimanche ; repos le samedi et le dimanche.
ok('le week-end de repos ne compte pas', joursSansTravail('2026-11-25', '2026-11-30', [0, 6]) === 2);
ok('éveillée le lendemain', sommeilDe(1) === 'eveillee');
ok('endormie après quatre jours', sommeilDe(4) === 'endormie');

// Les zones et la carte
const rien = rangsDe({});
const tout = rangsDe({ batisseur: 6, parole: 6, mainVerte: 6, explorateur: 6 });
const apprenti = rangsDe({ batisseur: 1, parole: 1, mainVerte: 1, explorateur: 1 });
ok('la carte est carrée', CARTE.every((l) => l.length === TAILLE));
ok('on part de la plage', zoneDe(DEPART) === 'plage');
ok('sans pouvoir, le village est fermé', chemin(casesDeDepart(), rien, DEPART, { x: 7, y: 7 }) === null);
ok('la rivière dit quoi faire', actionSur(casesDeDepart(), rien, { x: 5, y: 7 }).type === 'bloque');
ok('la prochaine zone est le village', prochaineZone(rien) === 'village');
ok('tout ouvert, plus rien à chercher', prochaineZone(tout) === null);

// Les actions
const cases = casesDeDepart();
const batir = actionSur(cases, tout, { x: 6, y: 6 });
ok('on bâtit sur un terrain', batir.type === 'batir');
ok('sans cristaux, on ne bâtit pas', !jouerAction(cases, 2, { x: 6, y: 6 }, batir).ok);
const bati = jouerAction(cases, 9, { x: 6, y: 6 }, batir);
ok('la maison coûte cinq cristaux', bati.ok && bati.cristaux === 4 && bati.cases[6][6] === 'H');
ok('la carte de départ ne bouge pas', cases[6][6] === 'h');
const coffre = jouerAction(cases, 0, { x: 7, y: 1 }, actionSur(cases, tout, { x: 7, y: 1 }));
ok('le coffre donne dix cristaux', coffre.cristaux === 10 && coffre.cases[1][7] === 'o');

// Chaque zone ouverte est atteignable à pied, même après avoir tout bâti.
let toutBati = casesDeDepart();
toutBati.forEach((l, y) => l.forEach((c, x) => { if (c === 'h') toutBati = jouerAction(toutBati, 99, { x, y }, { type: 'batir', prix: 0 }).cases; }));
const atteintes = new Set<string>(['plage']);
for (let y = 0; y < TAILLE; y++)
  for (let x = 0; x < TAILLE; x++) {
    const z = zoneDe({ x, y });
    if (atteintes.has(z) || (CARTE[y][x] !== 'g' && CARTE[y][x] !== '.')) continue;
    if (chemin(toutBati, tout, DEPART, { x, y })) atteintes.add(z);
  }
for (const z of ORDRE_DES_ZONES) ok('on atteint ' + z, atteintes.has(z));
ok('le coffre se rejoint', chemin(toutBati, tout, DEPART, { x: 7, y: 1 }) !== null);
ok('l’habitant se rejoint', chemin(toutBati, tout, DEPART, { x: 7, y: 8 }) !== null);

// Le guidage
ok('la flèche montre d’abord la rivière', JSON.stringify(prochaineCible(casesDeDepart(), rien, 0)) === JSON.stringify(ENTREES.village));
ok('la rivière demande le Bâtisseur', pouvoirQuiManque(rien, ENTREES.village)?.pouvoir === 'batisseur');
ok('le brouillard demande l’Explorateur', pouvoirQuiManque(rien, ENTREES.sommet)?.pouvoir === 'explorateur');

// L'île grandit
ok('l’Apprenti ouvre le cœur, pas le port', zoneOuverte('village', apprenti) && !zoneOuverte('port', apprenti));
ok('le port demande le Bâtisseur Fort', JSON.stringify(pouvoirQuiManque(apprenti, ENTREES.port)) === JSON.stringify({ pouvoir: 'batisseur', rang: 2, zone: 'port' }));
ok('le port dort sous la mer', sousLaMer(apprenti, ENTREES.port) && !sousLaMer(tout, ENTREES.port));
ok('la grotte se cache dans le brouillard', sousLeBrouillard(apprenti, ENTREES.grotte) && !sousLaMer(apprenti, ENTREES.grotte));
ok('le phare demande le Maître', !zoneOuverte('phare', rangsDe({ batisseur: 5 })) && zoneOuverte('phare', rangsDe({ batisseur: 6 })));
ok('après le cœur, la flèche montre le port', JSON.stringify(prochaineCible(casesDeDepart(), apprenti, 0)) === JSON.stringify(ENTREES.port));
ok('deux leçons pour passer Fort', leconsPourLeRang(1, 2) === 2 && leconsPourLeRang(4, 2) === 0);
const ancienne = ['~~~~~~~~~~', '~tgtg~gcg~', '~gtgg~ggm~', '~tggt~gTg~', '~gtgg~ggg~', '~ttft~mpm~', '~....~Hgg~', '~....rggh~', '~..~.~gPg~', '~~~~~~~~~~'];
const migree = ileGardeeValide({ cases: ancienne });
ok('une île de dix cases garde sa maison dans la grande', migree !== null && migree.cases.length === TAILLE && migree.cases[6][6] === 'H');
ok('tout ouvert et riche : une maison', casesDeDepart()[prochaineCible(casesDeDepart(), tout, 9)!.y][prochaineCible(casesDeDepart(), tout, 9)!.x] === 'h');
ok('tout ouvert et pauvre : le coffre', casesDeDepart()[prochaineCible(casesDeDepart(), tout, 0)!.y][prochaineCible(casesDeDepart(), tout, 0)!.x] === 'c');
for (const [z, p] of Object.entries(ENTREES)) ok('l’entrée de ' + z + ' est dans sa zone', zoneDe(p) === z);

// Le vrai travail
const v = valideesParPouvoir([
  { matiere: 'Mathématiques', validee: true },
  { matiere: 'Mathématiques', validee: false },
  { matiere: 'English', validee: true },
  { matiere: 'Dessin', validee: true },
  { matiere: null, validee: true },
]);
ok('une leçon de maths validée, une seule compte', v.batisseur === 1);
ok('l’anglais compte pour la parole', v.parole === 1);
ok('le dessin ne compte pour rien', v.mainVerte + v.explorateur === 0);
// Deux jours de séances : 31 minutes (deux tranches), puis 14 (aucune).
const seances = [31, 14];
ok('10 cristaux par tranche de 15 minutes', cristauxGagnes(seances) === 20);
ok('le reste d’un jour ne se reporte pas', cristauxGagnes([14, 14]) === 0);
ok('les cristaux viennent des séances', cristauxDe(seances, casesDeDepart()) === 20);
ok('une maison les dépense', cristauxDe(seances, jouerAction(casesDeDepart(), 99, { x: 6, y: 6 }, { type: 'batir', prix: 5 }).cases) === 15);
ok('jamais de cristaux négatifs', cristauxDe([], jouerAction(casesDeDepart(), 99, { x: 6, y: 6 }, { type: 'batir', prix: 5 }).cases) === 0);
const jours = minutesParJour(['2026-11-30T17:00:00+00:00', '2026-11-30T17:02:00+00:00', '2026-12-01T08:00:00+00:00']);
ok('les minutes se rangent par jour', jours.get('2026-11-30') === 3 && jours.get('2026-12-01') === 1);
const h = (m: number) => new Date(Date.UTC(2026, 10, 30, 17, 0) + m * 60_000).toISOString();
ok('aucune réponse, aucune minute', minutesActives([]) === 0);
ok('une réponse par minute pendant 15 minutes', minutesActives(Array.from({ length: 15 }, (_, i) => h(i))) === 15);
ok('une longue pause ne compte qu’une minute', minutesActives([h(0), h(1), h(60), h(61)]) === 4);
ok('15 min de travail, 10 min d’île', secondesRestantes(15, 0) === 600);
ok('le temps joué se retire', secondesRestantes(15, 420) === 180);
ok('jamais de temps négatif', secondesRestantes(15, 900) === 0);
ok('une île gardée intacte se relit', ileGardeeValide({ cases: CARTE, guideVu: true, jour: '2026-11-30', secondesJouees: 5 })?.guideVu === true);
ok('une île trafiquée est refusée', ileGardeeValide({ cases: CARTE.map((l, y) => (y === 7 ? l.replace('r', 'g') : l)) }) === null);
ok('une île gardée avec une maison bâtie se relit', ileGardeeValide({ cases: CARTE.map((l, y) => (y === 6 ? '~....~Hgggghg' + l.slice(13) : l)) }) !== null);
{
  // Une île gardée à 14 cases, avant les terres de novembre : la maison reste, l'île grandit.
  const ancienne = CARTE.slice(0, 14).map((l, y) => (y === 13 ? '~'.repeat(14) : l.slice(0, 13) + '~')).map((l, y) => (y === 6 ? '~....~Hgggghg~' : l));
  const relue = ileGardeeValide({ cases: ancienne });
  ok('une île de 14 cases grandit en gardant sa maison', relue !== null && relue.cases.length === 20 && relue.cases[6][6] === 'H' && relue.cases[5][13] === '.');
}
{
  const r = { ...rangsDe({ batisseur: 6, parole: 6, mainVerte: 6, explorateur: 6 }) };
  ok('le grand marché dort sans lanterne', !zoneOuverte('marche', { ...r, novembre: 0 }));
  // BRAYNE : 103 leçons de novembre. Le marché à 16, le mont Cameroun à 83.
  ok('le marché demande 16 lanternes sur 103', lanternesPour('marche', 103) === 16 && !zoneOuverte('marche', { ...r, novembre: partDeNovembre(15, 103) }) && zoneOuverte('marche', { ...r, novembre: partDeNovembre(16, 103) }));
  ok('le mont Cameroun demande 83 lanternes sur 103', lanternesPour('volcan', 103) === 83 && !zoneOuverte('volcan', { ...r, novembre: partDeNovembre(82, 103) }) && zoneOuverte('volcan', { ...r, novembre: partDeNovembre(83, 103) }));
  ok('sans cours de novembre, rien ne s’ouvre par erreur', partDeNovembre(0, 0) === 0);
  ok('une terre de novembre fermée dort sous la mer', sousLaMer({ ...r, novembre: 0 }, { x: 15, y: 3 }));
  const tout = { ...r, novembre: 100 };
  const cases = CARTE.map((l) => l.split(''));
  const atteint = (p: { x: number; y: number }) => p.x === DEPART.x && p.y === DEPART.y ? true : chemin(cases, tout, DEPART, p) !== null;
  ok('toutes les terres de novembre se rejoignent à pied', TERRES_DE_NOVEMBRE.every((z) => atteint(ENTREES[z])));
  const o = obstacle(cases, { ...r, novembre: 0 }, DEPART, { x: 16, y: 4 });
  ok('le chemin barré par une terre de novembre le dit', !!o && (TERRES_DE_NOVEMBRE as readonly string[]).includes(o.zone) && o.pouvoir === null);
}

// Les matières qui ne donnaient rien
ok('l’ECM explore', pouvoirDeLaMatiere('ECM') === 'explorateur');
ok('l’éducation morale explore', pouvoirDeLaMatiere('Éducation morale') === 'explorateur');
ok('les droits humains explorent', pouvoirDeLaMatiere('Droits humains') === 'explorateur');
ok('les métiers font pousser', pouvoirDeLaMatiere('Métiers') === 'mainVerte');
ok('l’ICT bâtit', pouvoirDeLaMatiere('ICT') === 'batisseur' && pouvoirDeLaMatiere('TIC') === 'batisseur');
ok('la technologie bâtit', pouvoirDeLaMatiere('Technologie') === 'batisseur');
ok('les sciences et technologies restent à la Main verte', pouvoirDeLaMatiere('Sciences et technologies') === 'mainVerte');
ok('« pratique » n’est pas « TIC »', pouvoirDeLaMatiere('Travaux pratiques') === null);

// Ce qui barre la route
const parole3 = rangsDe({ parole: 6 });
ok('le temple ouvert reste derrière la rivière', chemin(casesDeDepart(), parole3, DEPART, { x: 8, y: 4 }) === null);
ok('la rivière barre la route du temple', obstacle(casesDeDepart(), parole3, DEPART, { x: 8, y: 4 })?.zone === 'village');
ok('rien ne barre une route ouverte', obstacle(casesDeDepart(), tout, DEPART, { x: 8, y: 4 }) === null);
ok('la bibliothèque ouverte attend le pont', obstacle(casesDeDepart(), parole3, DEPART, { x: 10, y: 2 })?.zone === 'village');
ok('avec le pont, la bibliothèque se rejoint par le temple', chemin(casesDeDepart(), rangsDe({ batisseur: 1, parole: 6 }), DEPART, { x: 10, y: 2 }) !== null);
ok('un rocher n’est pas un pouvoir', obstacle(casesDeDepart(), tout, DEPART, { x: 0, y: 0 }) === null);

// La leçon à finir
const L = (o: Partial<Parameters<typeof cheminDeValidation>[0]>) => ({
  id: 'x', title: 't', matiere: 'Mathématiques', date: '2026-10-01', etape: 1, etapeTerminee: false, etapeFaites: 0,
  etapeTotal: 4, validee: false, validationPerdue: false, seriesTenues: 0, seriesTotal: 2, ...o,
});
const choix = leconsAFinir(
  [
    L({ id: 'octobre-presque', date: '2026-10-05', etapeTerminee: true }),
    L({ id: 'nov-debut', date: '2026-11-20', etape: 1 }),
    L({ id: 'nov-manche', date: '2026-11-10', etapeTerminee: true, etape: 4 }),
    L({ id: 'nov-validee', date: '2026-11-11', validee: true }),
    L({ id: 'nov-vide', date: '2026-11-12', etapeTotal: 0 }),
    L({ id: 'nov-anglais', date: '2026-11-13', matiere: 'English' }),
  ],
  'batisseur',
);
ok('novembre d’abord, et le plus près du but', choix.map((l) => l.id).join() === 'nov-manche,nov-debut,octobre-presque');
ok('la manche restante se dit', cheminDeValidation(L({ etapeTerminee: true, seriesTenues: 0 })).some((e) => e.includes('2 séries sans faute')));
ok('la série déjà gagnée se dit', (() => { const c = cheminDeValidation(L({ etapeTerminee: true, seriesTenues: 1 })); return c.some((e) => e.includes('déjà gagné 1 série sur 2')) && c.some((e) => e.includes('série 2, la dernière')); })());
ok('l’étape en cours se dit', cheminDeValidation(L({ etape: 2, etapeFaites: 1, etapeTotal: 4 })).some((e) => e.includes('Étape 2 (Entraînement) : encore 3 notions')));
ok('une validation perdue se dit', cheminDeValidation(L({ validationPerdue: true })).some((e) => e.includes('ratée')));

ok('la Main verte est Forte', nomAuRang('mainVerte', 2) === 'Main verte Forte' && nomAuRang('batisseur', 2) === 'Bâtisseur Fort');

if (ko > 0) throw new Error(ko + ' échec(s)');
console.log('Île : tout est juste.');
