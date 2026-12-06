/**
 * Vérification de la grande aventure, sans écran.
 *
 *   npx esbuild src/lib/aventure.verif.ts --bundle --platform=node --outfile=node_modules/.cache/aventure.verif.cjs --format=cjs --log-level=error && node node_modules/.cache/aventure.verif.cjs
 */
import {
  CAURIS_PAR_COEUR,
  COEURS,
  COEURS_MAX,
  DEPART_AVENTURE,
  PARTIE_NEUVE,
  PORTES,
  avancer,
  classement,
  construireNiveau,
  debutDeSemaine,
  distanceDe,
  gagnerCoeur,
  melanger,
  mondeDe,
  ouvrir,
  repondre,
  sauter,
  xDeLaPorte,
  xDuBloc,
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
  ok('une partie finie ne regagne pas de cœur', gagnerCoeur(p) === p);

  // Le bouclier : trois justes d'affilée, et la faute suivante ne coûte pas de cœur.
  let b = repondre(repondre(repondre(PARTIE_NEUVE, true), true), true);
  ok('trois justes d’affilée donnent un bouclier', b.bouclier && b.serie === 3);
  b = repondre(b, false);
  ok('le bouclier encaisse la faute', b.coeurs === COEURS && !b.bouclier && b.fautes === 1);
  ok('la faute suivante coûte un cœur', repondre(b, false).coeurs === COEURS - 1);
  ok('deux justes ne suffisent pas', !repondre(repondre(PARTIE_NEUVE, true), true).bouclier);
  ok('un cœur gagné en route', gagnerCoeur(PARTIE_NEUVE).coeurs === COEURS + 1);
  ok('jamais plus de cinq cœurs', gagnerCoeur(PARTIE_NEUVE, 9).coeurs === COEURS_MAX && COEURS_MAX === 5);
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

// Les bonus de vie.
{
  const m: Niveau = { obstacles: [{ genre: 'mangue', x: 4, haut: false }], fin: 5000 };
  ok('une mangue dorée donne un cœur', courir(DEPART_AVENTURE, m, 2).coeursGagnes === 1);
  const dix: Niveau = { obstacles: Array.from({ length: CAURIS_PAR_COEUR }, (_, i) => ({ genre: 'cauri' as const, x: 3 + i * 1.5, haut: false })), fin: 5000 };
  const k = courir(DEPART_AVENTURE, dix, 6);
  ok('dix cauris donnent un cœur', k.cauris === 10 && k.coeursGagnes === 1);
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
  ok('des mangues sur la route', niv.obstacles.some((o) => o.genre === 'mangue'));
  ok('des tremplins sur la route', niv.obstacles.some((o) => o.genre === 'tremplin'));
}

ok('le mélange garde tout', melanger([1, 2, 3, 4, 5], 7).sort().join() === '1,2,3,4,5');

if (echecs.length) throw new Error('Aventure :\n  ✗ ' + echecs.join('\n  ✗ '));
console.log('Aventure : tout est juste.');
