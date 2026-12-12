/**
 * Vérification de la grande aventure, sans écran.
 *
 *   npx esbuild src/lib/aventure.verif.ts --bundle --platform=node --outfile=node_modules/.cache/aventure.verif.cjs --format=cjs --log-level=error && node node_modules/.cache/aventure.verif.cjs
 */
import {
  COEURS,
  DEPART_AVENTURE,
  PARTIE_NEUVE,
  PORTES,
  avancer,
  classement,
  construireNiveau,
  debutDeSemaine,
  distanceDe,
  melanger,
  mondeDe,
  ouvrir,
  partagerReponses,
  BLOCS,
  repondre,
  sauter,
  xDeLaPorte,
  xDuBloc,
  notionsARefaire,
  questionDeLaMarche,
  type Coureur,
  type Niveau,
} from './aventure';

const echecs: string[] = [];
function ok(nom: string, vrai: boolean) {
  if (!vrai) echecs.push(nom);
}

const DT = 1 / 60;
const plat: Niveau = { obstacles: [], fin: 5000 };

/** Fait courir jusqu'à un état, ou au plus `secondes`. */
function courir(c: Coureur, niveau: Niveau, secondes: number, pilote?: (c: Coureur) => Coureur): Coureur {
  for (let t = 0; t < secondes; t += DT) {
    if (pilote) c = pilote(c);
    c = avancer(c, niveau, DT);
    if (c.etat === 'porte' || c.etat === 'arrive') break;
  }
  return c;
}

// La course s'arrête à la première barrière.
{
  const c = courir(DEPART_AVENTURE, plat, 30);
  ok('la première barrière arrête la course', c.etat === 'porte' && c.porte === 1 && c.x < xDeLaPorte(1));
  ok('on ne passe pas une barrière fermée', avancer(c, plat, 1).x === c.x);
  const o = ouvrir(c);
  ok('une barrière ouverte laisse repartir', o.etat === 'court' && o.ouvertes === 1);
  const c2 = courir(o, plat, 30);
  ok('puis la deuxième barrière arrête à son tour', c2.etat === 'porte' && c2.porte === 2);
}

// Le saut.
{
  const s = sauter(DEPART_AVENTURE);
  ok('un saut part du sol', s.vy > 0);
  let c = s;
  let haut = 0;
  for (let i = 0; i < 30; i++) {
    c = avancer(c, plat, DT);
    haut = Math.max(haut, c.y);
  }
  ok('le saut monte plus haut qu’un rocher', haut > 0.6 && haut < 2);
  ok('on ne saute pas en l’air', sauter({ ...c, y: 0.5 }).vy === c.vy);
  c = courir(c, plat, 1);
  ok('on retombe au sol', c.y === 0);
}

// Le rocher et le trou.
{
  const rocher: Niveau = { obstacles: [{ genre: 'bloc', x: 6, sorte: 'rocher' }], fin: 5000 };
  const c = courir(DEPART_AVENTURE, rocher, 2);
  ok('un rocher heurté fait trébucher', c.etat === 'trebuche' || c.x < 6);
  const saute = courir(DEPART_AVENTURE, rocher, 3, (k) => (k.x > 5 && k.x < 5.3 ? sauter(k) : k));
  ok('un rocher sauté se passe', saute.x > 6.5);

  const trou: Niveau = { obstacles: [{ genre: 'trou', x: 6, largeur: 1.8, sorte: 'eau' }], fin: 5000 };
  let t = DEPART_AVENTURE;
  for (let i = 0; i < 200 && t.etat !== 'tombe'; i++) t = avancer(t, trou, DT);
  ok('un trou fait tomber', t.etat === 'tombe');
  t = courir(t, trou, 1.2);
  ok('après la chute, on repart avant le trou', t.etat === 'court' && t.x < 6);
  const passe = courir(DEPART_AVENTURE, trou, 3, (k) => (k.x > 5.4 && k.x < 5.7 ? sauter(k) : k));
  ok('un trou sauté se passe', passe.x > 8);
  // Trois échecs : l'aide fait passer.
  let a = DEPART_AVENTURE;
  for (let i = 0; i < 1200 && a.x < 8; i++) a = avancer(a, trou, DT);
  ok('au troisième échec, le pont de lianes fait passer', a.x >= 8 && a.aide.n === 3);
}

// Le saut pardonne un peu.
{
  // Un doigt posé juste avant de retomber : le saut part au sol.
  const rebond = (avantLeSol: number) => {
    let c = sauter(DEPART_AVENTURE);
    let demande = false;
    for (let t = 0; t < 0.9; t += DT) {
      if (!demande && t >= 0.68 - avantLeSol) {
        c = sauter(c);
        demande = true;
      }
      c = avancer(c, plat, DT);
    }
    return c.y > 0.5;
  };
  ok('un appel juste avant de retomber fait sauter', rebond(0.08));
  ok('un appel fait bien trop tôt est oublié', !rebond(0.4));

  // Un doigt posé juste après le bord : le saut part encore.
  const trou: Niveau = { obstacles: [{ genre: 'trou', x: 6, largeur: 2.3, sorte: 'eau' }], fin: 5000 };
  let demande = false;
  const tard = courir(DEPART_AVENTURE, trou, 2.2, (k) => {
    if (demande || k.x < 6.3) return k;
    demande = true;
    return sauter(k);
  });
  ok('au bord du trou, on peut encore sauter', tard.x > 8.3 && tard.aide.n === 0);

  // Le plus petit trou du jeu, à la plus grande vitesse, ne se passe pas sans sauter.
  for (const [ouvertes, depart] of [[0, 0], [20, xDeLaPorte(20) + 1]]) {
    const petit: Niveau = { obstacles: [{ genre: 'trou', x: depart + 6, largeur: 1.4, sorte: 'eau' }], fin: 5000 };
    let c: Coureur = { ...DEPART_AVENTURE, x: depart, ouvertes };
    for (let i = 0; i < 150 && c.etat !== 'tombe'; i++) c = avancer(c, petit, DT);
    ok('sans sauter, le plus petit trou fait tomber', c.etat === 'tombe');
  }

  // Après un échec, chaque bloc se passe d'un seul saut, dans tous les mondes.
  for (const sorte of Object.keys(BLOCS) as Array<keyof typeof BLOCS>)
    for (const [ouvertes, depart] of [[0, 0], [10, xDeLaPorte(10) + 1], [20, xDeLaPorte(20) + 1]]) {
      const n: Niveau = { obstacles: [{ genre: 'bloc', x: depart + 8, sorte }], fin: 5000 };
      let c: Coureur = { ...DEPART_AVENTURE, x: depart, ouvertes };
      for (let i = 0; i < 300 && c.etat !== 'trebuche'; i++) c = avancer(c, n, DT);
      c = courir(c, n, 2.5, (k) => {
        const loin = xDuBloc({ x: depart + 8, sorte }, k.temps) - k.x;
        return loin > 0 && loin < 1.5 ? sauter(k) : k;
      });
      ok(`après un échec, on peut sauter : ${sorte}, monde ${mondeDe(depart)}`, c.x > depart + 9 && c.aide.n === 1);
    }
}

// Les cauris.
{
  const n: Niveau = { obstacles: [{ genre: 'cauri', x: 4, haut: false }, { genre: 'cauri', x: 8, haut: true }], fin: 5000 };
  const sans = courir(DEPART_AVENTURE, n, 3);
  ok('un cauri au sol se ramasse en courant, pas celui d’en haut', sans.cauris === 1);
  const avec = courir(DEPART_AVENTURE, n, 3, (k) => (k.x > 7.1 && k.x < 7.3 ? sauter(k) : k));
  ok('le cauri d’en haut se prend en sautant', avec.cauris === 2);
}

// Le niveau.
{
  const niv = construireNiveau(42);
  const portes = niv.obstacles.filter((o) => o.genre === 'porte');
  ok('trente barrières', portes.length === PORTES && PORTES === 30);
  ok('le même tirage donne le même niveau', JSON.stringify(construireNiveau(42)) === JSON.stringify(niv));
  ok('aucun obstacle collé à une barrière', niv.obstacles.every((o) => o.genre === 'porte' || o.genre === 'cauri' || portes.every((p) => Math.abs(p.x - o.x) > 3)));
  const sauts = niv.obstacles.filter((o) => o.genre === 'trou' || o.genre === 'bloc' || o.genre === 'tremplin').map((o) => o.x);
  ok('jamais deux sauts trop serrés', sauts.every((x, i) => i === 0 || x - sauts[i - 1] >= 4));
  ok('trois mondes', mondeDe(0) === 0 && mondeDe(xDeLaPorte(10) + 1) === 1 && mondeDe(xDeLaPorte(20) + 1) === 2 && mondeDe(xDeLaPorte(30) + 1) === 2);
  ok('la forêt jusqu’à la dixième barrière', mondeDe(xDeLaPorte(10) - 1) === 0);

  // Un joueur parfait, qui saute tout et répond juste, arrive au sommet.
  let c = DEPART_AVENTURE;
  const pilote = (k: Coureur) => {
    const devant = niv.obstacles.find((o) => (o.genre === 'trou' || o.genre === 'bloc') && (o.genre === 'bloc' ? xDuBloc(o, k.temps) : o.x) - k.x > 0 && (o.genre === 'bloc' ? xDuBloc(o, k.temps) : o.x) - k.x < 0.7);
    return devant ? sauter(k) : k;
  };
  for (let i = 0; i < 200000 && c.etat !== 'arrive'; i++) {
    c = pilote(c);
    c = avancer(c, niv, DT);
    if (c.etat === 'porte') c = ouvrir(c);
  }
  ok('un parcours parfait atteint le sommet', c.etat === 'arrive' && c.ouvertes === PORTES && distanceDe(c, niv) === Math.round(niv.fin));
}

// Les cœurs.
{
  let p = PARTIE_NEUVE;
  p = repondre(p, true);
  ok('une bonne réponse ne coûte rien', p.coeurs === COEURS && p.justes === 1);
  p = repondre(repondre(p, false), false);
  ok('deux fautes, un cœur reste', p.coeurs === 1 && !p.finie);
  p = repondre(p, false);
  ok('trois fautes : l’aventure s’arrête', p.coeurs === 0 && p.finie && p.fautes === 3);
  ok('une partie finie ne bouge plus', repondre(p, true) === p);
  // Trois cœurs pour tout le parcours : de bonnes réponses ne les rendent pas.
  const q = repondre(repondre(repondre(repondre(repondre(PARTIE_NEUVE, false), true), true), true), false);
  ok('les justes ne rendent pas de cœur', q.coeurs === COEURS - 2 && q.fautes === 2);
  ok('trois cœurs au départ', COEURS === 3);
}

// La semaine.
{
  ok('le lundi à minuit à Douala', debutDeSemaine(new Date('2026-12-06T12:00:00Z')) === '2026-11-29T23:00:00.000Z');
  ok('le lundi lui-même', debutDeSemaine(new Date('2026-12-07T00:30:00Z')) === '2026-12-06T23:00:00.000Z');
  ok('dimanche soir tard à Douala, c’est encore la semaine', debutDeSemaine(new Date('2026-12-06T22:30:00Z')) === '2026-11-29T23:00:00.000Z');
  const essais = [
    { child_id: 'B', distance: 300, fautes: 2, created_at: '2026-12-01T10:00:00Z' },
    { child_id: 'B', distance: 900, fautes: 1, created_at: '2026-11-20T10:00:00Z' },
    { child_id: 'K', distance: 420, fautes: 3, created_at: '2026-12-02T10:00:00Z' },
    { child_id: 'K', distance: 420, fautes: 1, created_at: '2026-12-03T10:00:00Z' },
  ];
  const c = classement(essais, '2026-11-29T23:00:00.000Z', ['B', 'K']);
  ok('le classement ne garde que la semaine', c[0].child_id === 'K' && c[0].distance === 420 && c[1].distance === 300);
  ok('à distance égale, le moins de fautes', c[0].fautes === 1);
  ok('un enfant sans essai est à zéro', classement([], '2026-11-29T23:00:00.000Z', ['B'])[0].distance === 0);
}

// Le tremplin.
{
  const t: Niveau = { obstacles: [{ genre: 'tremplin', x: 4 }], fin: 5000 };
  let haut = 0;
  let c = DEPART_AVENTURE;
  for (let i = 0; i < 150; i++) {
    c = avancer(c, t, DT);
    haut = Math.max(haut, c.y);
  }
  ok('le tremplin fait sauter plus haut qu’un saut', haut > 2.5);
}

// Les blocs qui bougent.
{
  const s = { x: 10, sorte: 'serpent' as const };
  ok('un serpent va et vient', xDuBloc(s, 0) !== xDuBloc(s, 1) && Math.abs(xDuBloc(s, 1) - 10) <= 1.2);
  ok('un rocher ne bouge pas', xDuBloc({ x: 10, sorte: 'rocher' }, 3) === 10);
  const niv = construireNiveau(7);
  const sortes = new Set(niv.obstacles.flatMap((o) => (o.genre === 'bloc' ? [o.sorte] : o.genre === 'trou' ? ['trou-' + o.sorte] : [])));
  ok('chaque monde a ses obstacles', sortes.size >= 7 && sortes.has('trou-crevasse') && sortes.has('trou-eau'));
  ok('des tremplins sur la route', niv.obstacles.some((o) => o.genre === 'tremplin'));
}

ok('le mélange garde tout', melanger([1, 2, 3, 4, 5], 7).sort().join() === '1,2,3,4,5');

// Les notions à comprendre avant de repartir.
{
  // Deux notions de la leçon L (n1, n2), une de M (m1) ; chacune a les étapes 1 à 4.
  const infos: Record<string, { notion: string; niveau: number; lecon: string }> = {};
  for (const n of ['n1', 'n2', 'm1']) for (const v of [1, 2, 3, 4]) infos[`${n}-${v}`] = { notion: n, niveau: v, lecon: n[0] === 'm' ? 'M' : 'L' };
  const info = (i: string) => infos[i];
  const marches = () => [1, 2, 3, 4];
  let m = 0;
  const r = (item_id: string, correct: boolean) => ({ item_id, correct, created_at: `2026-12-06T10:${String(m++).padStart(2, '0')}:00Z` });
  const pendant = [r('m1-2', false), r('n1-3', true), r('n2-1', false), r('m1-4', false), r('x', false)];
  const vide = notionsARefaire(pendant, [], info, marches);
  ok('les notions ratées, dans l’ordre, une fois chacune', vide.map((n) => n.notion).join() === 'm1,n2');
  ok('on commence à la marche la plus facile', vide.every((n) => n.marche === 0 && !n.comprise));
  ok('une aventure sans faute ne demande rien', notionsARefaire([r('n1-1', true)], [], info, marches).length === 0);
  const montee = [r('m1-1', true), r('m1-2', true), r('m1-3', true), r('m1-4', true)];
  const apres = notionsARefaire(pendant, montee, info, marches);
  ok('les quatre marches montées : la notion est comprise', apres[0].comprise);
  ok('l’autre notion reste à comprendre', !apres[1].comprise);
  const chute = [r('m1-1', true), r('m1-2', true), r('m1-3', false)];
  ok('une faute fait redescendre d’une marche', notionsARefaire(pendant, chute, info, marches)[0].marche === 1);
  ok('une question trop facile ne fait pas monter', notionsARefaire(pendant, [r('m1-1', true), r('m1-1', true)], info, marches)[0].marche === 1);
  ok('les réponses d’une autre notion ne comptent pas', notionsARefaire(pendant, [r('n1-1', true), r('n1-2', true)], info, marches)[1].marche === 0);
  // Le partage se fait au nombre de réponses, jamais à l'heure.
  const toutes = [...pendant, ...montee];
  const partage = partagerReponses(toutes, { justes: 1, fautes: 4 });
  ok('le partage compte les réponses de l’aventure', partage.pendant.length === 5 && partage.apres.length === 4);
  ok('les marches montées après l’aventure comptent', notionsARefaire(partage.pendant, partage.apres, info, marches)[0].comprise);
  ok('une aventure encore sans réponse', partagerReponses([], { justes: 0, fautes: 0 }).pendant.length === 0);
  const puisFaute = [...montee, r('m1-4', false)];
  ok('une notion comprise le reste', notionsARefaire(pendant, puisFaute, info, marches)[0].comprise);
  const items = [{ id: 'a', level: 1 }, { id: 'b', level: 1 }, { id: 'c', level: 2 }];
  ok('la question est de la bonne étape', questionDeLaMarche(items, 2, null, () => 0.5)?.id === 'c');
  ok('pas deux fois de suite la même question', questionDeLaMarche(items, 1, 'a', () => 0)?.id === 'b');
  ok('une seule question à l’étape : elle revient', questionDeLaMarche(items, 2, 'c', () => 0)?.id === 'c');
}

if (echecs.length) throw new Error('Aventure :\n  ✗ ' + echecs.join('\n  ✗ '));
console.log('Aventure : tout est juste.');
