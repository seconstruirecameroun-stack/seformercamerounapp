/**
 * La grande aventure : un jeu de plateforme en 2D, où chaque barrière est
 * une question de cours.
 *
 * LE PRINCIPE. Le personnage de l'enfant court tout seul vers la droite ;
 * l'enfant le fait sauter (un doigt sur l'écran) par-dessus les trous et les
 * rochers. Tous les quarante mètres environ, une BARRIÈRE barre la route —
 * un tronc couché, une rivière, un rocher géant. Elle ne s'ouvre qu'avec
 * une bonne réponse à une question de ses derniers cours.
 *
 *   Bonne réponse : la barrière s'ouvre, on repart.
 *   Mauvaise réponse : un cœur de moins, la correction, puis une autre
 *   question à la même barrière. Plus de cœur : l'aventure s'arrête là.
 *
 * TROIS CŒURS, PAS UN DE PLUS. Ils valent pour tout le parcours ; rien ne
 * les rend (le père a jugé les bonus de vie trop faciles).
 *
 * CINQ CIRCUITS (voir circuits.ts) : les mêmes règles, d'autres questions et
 * un autre paysage.
 *
 * COMME UNE COMPOSITION. Trois mondes de dix barrières (la forêt, la
 * savane, le mont Cameroun) : trente questions au plus, comme une épreuve.
 * Et les réponses comptent comme en révision — c'est le choix du père,
 * le même que pour les compositions.
 *
 * LES SAUTS NE FONT PAS PERDRE. Tomber dans un trou ou heurter un rocher
 * coûte du temps, jamais un cœur : à sept ans, rater un saut n'est pas
 * ignorer sa leçon. Seules les questions décident jusqu'où l'on va. La
 * distance dit donc ce que l'enfant sait, et sept ans contre dix ans se
 * comparent honnêtement, chacun avec les questions de SA classe.
 *
 * Tout ici est pur : le temps et le hasard sont donnés. Vérifié par
 * aventure.verif.ts ; l'écran ne fait que dessiner.
 */
import { CIRCUITS, type CleCircuit } from './circuits';

export const COEURS = 3;
export const PORTES_PAR_MONDE = 10;
export const MONDES = [
  { cle: 'foret', nom: 'La forêt', barriere: 'le tronc couché', vitesse: 5 },
  { cle: 'savane', nom: 'La savane', barriere: 'la rivière', vitesse: 5.6 },
  { cle: 'mont', nom: 'Le mont Cameroun', barriere: 'le rocher géant', vitesse: 6.2 },
] as const;
export const PORTES = PORTES_PAR_MONDE * MONDES.length;

/** Entre deux barrières, en mètres. */
export const ECART_DES_PORTES = 40;
/** La première barrière arrive vite : on comprend le jeu en jouant. */
const PREMIERE_PORTE = 24;

/** Le saut, en m/s et m/s². Il monte à 1,44 m et dure 0,68 s. */
export const ELAN = 8.5;
export const GRAVITE = 25;
const DUREE_CHUTE = 0.9;
const DUREE_TREBUCHE = 0.6;
/**
 * Le saut pardonne un doigt un peu trop tôt ou un peu trop tard, en secondes.
 * Trop tôt : l'appel fait juste avant de retomber est gardé, et le saut part
 * au sol. Trop tard : au bord d'un trou, on peut encore sauter un instant.
 */
export const APPEL_GARDE = 0.14;
export const SURSIS_AU_BORD = 0.09;
/**
 * Après un échec, on repart assez loin de l'obstacle pour avoir le temps de
 * le voir et de sauter. À 0,6 m d'un bloc, aucun saut ne pouvait le passer.
 */
const RECUL = 2.5;
/** Le personnage s'arrête un peu avant la barrière. */
const ARRET = 0.8;

/**
 * Les obstacles à sauter. Chaque monde a les siens, pour que la route
 * change sous les pieds : la forêt a ses rochers, ses troncs et ses
 * serpents ; la savane ses buissons d'épines, ses termitières et ses
 * phacochères ; le mont ses rochers, ses boules de pierre qui roulent et
 * ses crevasses. Certains BOUGENT (ils vont et viennent) : il faut choisir
 * son moment pour sauter. Les circuits ont les leurs (voir circuits.ts).
 */
export type SorteDeBloc = 'rocher' | 'tronc' | 'serpent' | 'buisson' | 'termitiere' | 'phacochere' | 'boule' | 'panier' | 'canari' | 'sac' | 'tambour' | 'poule';
export type SorteDeTrou = 'eau' | 'boue' | 'crevasse';

export const BLOCS: Record<SorteDeBloc, { nom: string; hauteur: number; patrouille: number }> = {
  rocher: { nom: 'un rocher', hauteur: 0.6, patrouille: 0 },
  tronc: { nom: 'un tronc', hauteur: 0.5, patrouille: 0 },
  serpent: { nom: 'un serpent', hauteur: 0.35, patrouille: 1.2 },
  buisson: { nom: 'un buisson d’épines', hauteur: 0.7, patrouille: 0 },
  termitiere: { nom: 'une termitière', hauteur: 1.0, patrouille: 0 },
  phacochere: { nom: 'un phacochère', hauteur: 0.7, patrouille: 1.5 },
  boule: { nom: 'une boule de pierre', hauteur: 0.8, patrouille: 1.0 },
  panier: { nom: 'un panier de fruits', hauteur: 0.65, patrouille: 0 },
  canari: { nom: 'un canari', hauteur: 0.75, patrouille: 0 },
  sac: { nom: 'un sac de cacao', hauteur: 0.8, patrouille: 0 },
  tambour: { nom: 'un tambour', hauteur: 0.75, patrouille: 0 },
  poule: { nom: 'une poule', hauteur: 0.5, patrouille: 1.4 },
};

export type Obstacle =
  | { genre: 'trou'; x: number; largeur: number; sorte: SorteDeTrou }
  | { genre: 'bloc'; x: number; sorte: SorteDeBloc }
  | { genre: 'porte'; x: number; n: number }
  | { genre: 'cauri'; x: number; haut: boolean }
  /** Le tremplin de lianes : un saut deux fois plus haut. */
  | { genre: 'tremplin'; x: number };

export type Niveau = { obstacles: Obstacle[]; fin: number; circuit?: CleCircuit };

/** Un générateur pseudo-aléatoire simple et répétable (mulberry32). */
export function hasard(graine: number): () => number {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function xDeLaPorte(n: number): number {
  return PREMIERE_PORTE + (n - 1) * ECART_DES_PORTES;
}

/** Le monde où l'on court : la forêt jusqu'à la 10e barrière, puis la savane, puis le mont. */
export function mondeDe(x: number): number {
  const passees = x < PREMIERE_PORTE ? 0 : Math.floor((x - PREMIERE_PORTE) / ECART_DES_PORTES) + 1;
  return Math.min(MONDES.length - 1, Math.floor(passees / PORTES_PAR_MONDE));
}

/** Où est un bloc à l'instant `t` : ceux qui bougent vont et viennent. */
export function xDuBloc(o: { x: number; sorte: SorteDeBloc }, t: number): number {
  const a = BLOCS[o.sorte].patrouille;
  return a === 0 ? o.x : o.x + a * Math.sin(t * 1.6 + o.x);
}

/**
 * Le niveau : les barrières à leur place, et entre elles des trous, des
 * blocs, des tremplins et des cauris. Plus on
 * avance, plus il y a à sauter — mais jamais deux sauts trop serrés : on
 * laisse toujours de quoi retomber.
 */
export function construireNiveau(graine: number, circuit: CleCircuit = 'tour'): Niveau {
  const { blocs, trous } = CIRCUITS[circuit];
  const r = hasard(graine);
  const obstacles: Obstacle[] = [];
  for (let n = 1; n <= PORTES; n++) {
    const porte = xDeLaPorte(n);
    obstacles.push({ genre: 'porte', x: porte, n });
    // L'espace entre cette barrière et la suivante.
    const debut = porte + 5;
    const fin = n === PORTES ? porte + 30 : xDeLaPorte(n + 1) - 6;
    const monde = Math.min(MONDES.length - 1, Math.floor(n / PORTES_PAR_MONDE));
    const combien = 1 + monde + (r() < 0.5 ? 1 : 0);
    const place = (fin - debut) / combien;
    for (let k = 0; k < combien; k++) {
      const x = debut + place * k + 2 + r() * Math.max(0, place - 7);
      const de = r();
      if (de < 0.12) {
        // Un tremplin, et au-dessus, des cauris à attraper en l'air.
        obstacles.push({ genre: 'tremplin', x });
        obstacles.push({ genre: 'cauri', x: x + 1.6, haut: true }, { genre: 'cauri', x: x + 2.6, haut: true });
        continue;
      }
      if (de < 0.5) {
        obstacles.push({ genre: 'trou', x, largeur: 1.4 + r() * (0.5 + monde * 0.2), sorte: trous[monde] });
      } else {
        const sortes = blocs[monde];
        obstacles.push({ genre: 'bloc', x, sorte: sortes[Math.floor(r() * sortes.length)] });
      }
      // Juste après : un cauri, parfois en hauteur.
      if (r() < 0.65) obstacles.push({ genre: 'cauri', x: x + 3 + r() * 1.5, haut: r() < 0.5 });
    }
  }
  obstacles.sort((a, b) => a.x - b.x);
  return { obstacles, fin: xDeLaPorte(PORTES) + 30, circuit };
}

// ── Le coureur ──────────────────────────────────────────────────────────────

export type Etat = 'court' | 'tombe' | 'trebuche' | 'porte' | 'arrive';

export type Coureur = {
  x: number;
  /** Hauteur au-dessus du sol, en mètres. */
  y: number;
  vy: number;
  etat: Etat;
  /** Le temps qui reste à l'état tombe ou trebuche. */
  attente: number;
  /** La barrière qui attend sa réponse, ou la dernière ouverte. */
  porte: number;
  /** Les barrières ouvertes. */
  ouvertes: number;
  cauris: number;
  /** Les cauris déjà pris, par leur abscisse. */
  pris: number[];
  /** Où l'on repart après une chute : juste avant le trou. */
  reprise: number;
  /** Les échecs sur le même obstacle : au troisième, on l'aide à passer. */
  aide: { x: number; n: number };
  /** Le temps de course, qui fait bouger les blocs qui patrouillent. */
  temps: number;
  /** Le saut demandé en l'air, et le temps qu'il reste valable. */
  appel: number;
  /** Depuis combien de temps on court au-dessus d'un trou, sans être encore tombé. */
  bord: number;
};

/** Après deux échecs sur le même obstacle, le troisième passe tout seul. */
export const ECHECS_AVANT_AIDE = 2;

function echec(c: Coureur, x: number): { aide: Coureur['aide']; aider: boolean } {
  const n = c.aide.x === x ? c.aide.n + 1 : 1;
  return { aide: { x, n }, aider: n > ECHECS_AVANT_AIDE };
}

export const DEPART_AVENTURE: Coureur = {
  x: 0, y: 0, vy: 0, etat: 'court', attente: 0, porte: 0, ouvertes: 0, cauris: 0, pris: [],
  reprise: 0, aide: { x: -1, n: 0 }, temps: 0, appel: 0, bord: 0,
};

/** Le saut ne part que du sol, et pas pendant une chute. En l'air, l'appel est gardé un instant. */
export function sauter(c: Coureur): Coureur {
  if (c.etat !== 'court') return c;
  if (c.y > 0) return { ...c, appel: APPEL_GARDE };
  return { ...c, vy: ELAN };
}

function trouSous(niveau: Niveau, x: number): (Obstacle & { genre: 'trou' }) | null {
  for (const o of niveau.obstacles) if (o.genre === 'trou' && x > o.x + 0.2 && x < o.x + o.largeur - 0.2) return o;
  return null;
}

/** Un pas de temps. `dt` en secondes, borné par l'appelant. */
export function avancer(c: Coureur, niveau: Niveau, dt: number): Coureur {
  if (c.etat === 'porte' || c.etat === 'arrive') return c;
  const temps = c.temps + dt;
  if (c.etat === 'tombe' || c.etat === 'trebuche') {
    const attente = c.attente - dt;
    if (attente > 0) return { ...c, temps, attente, y: c.etat === 'tombe' ? c.y - 6 * dt : c.y };
    return { ...c, temps, etat: 'court', attente: 0, y: 0, vy: 0, x: c.etat === 'tombe' ? c.reprise : c.x };
  }

  const vitesse = MONDES[mondeDe(c.x)].vitesse;
  const x = c.x + vitesse * dt;
  let vy = c.vy - GRAVITE * dt;
  let y = c.y + c.vy * dt - (GRAVITE * dt * dt) / 2;
  if (y <= 0) {
    y = 0;
    vy = 0;
  }
  let suite: Coureur = { ...c, x, y, vy, temps, appel: Math.max(0, c.appel - dt), bord: 0 };

  // La barrière suivante arrête la course : c'est l'heure de la question.
  const n = c.ouvertes + 1;
  if (n <= PORTES && x >= xDeLaPorte(n) - ARRET) {
    return { ...suite, x: xDeLaPorte(n) - ARRET, y: 0, vy: 0, etat: 'porte', porte: n, appel: 0 };
  }
  if (x >= niveau.fin) return { ...suite, x: niveau.fin, y: 0, vy: 0, etat: 'arrive' };

  for (const o of niveau.obstacles) {
    if (Math.abs(o.x - x) > 3) continue;
    // Les cauris : on les prend en passant dessus, ou en sautant s'ils sont en l'air.
    // Ils se comptent pour le plaisir : ils ne donnent pas de cœur.
    if (o.genre === 'cauri' && !suite.pris.includes(o.x)) {
      if (Math.abs(o.x - x) < 0.5 && (o.haut ? y > 0.8 : y < 0.8)) {
        suite = { ...suite, cauris: suite.cauris + 1, pris: [...suite.pris, o.x] };
      }
    }
    // Le tremplin : posé dessus, on rebondit très haut.
    if (o.genre === 'tremplin' && y === 0 && Math.abs(o.x - x) < 0.4) {
      suite = { ...suite, vy: ELAN * 1.45 };
    }
  }

  // Un bloc heurté : on trébuche, on recule un peu.
  for (const o of niveau.obstacles) {
    if (o.genre !== 'bloc') continue;
    const ox = xDuBloc(o, temps);
    if (Math.abs(ox - x) < 0.35 && y < BLOCS[o.sorte].hauteur) {
      const { aide, aider } = echec(c, o.x);
      if (aider) return { ...suite, x: ox + 0.5, aide };
      return { ...suite, x: ox - RECUL, y: 0, vy: 0, etat: 'trebuche', attente: DUREE_TREBUCHE, aide, appel: 0 };
    }
  }

  // Un trou sous les pieds : on tombe, puis on repart juste avant.
  const trou = y === 0 && suite.vy <= 0 ? trouSous(niveau, x) : null;
  if (trou) {
    // Venu en courant, on a un court sursis pour sauter encore ; retombé dedans, non.
    const bord = c.bord + dt;
    if (c.y === 0 && bord < SURSIS_AU_BORD) return { ...suite, bord };
    const { aide, aider } = echec(c, trou.x);
    // L'aide : un pont de lianes, on passe le trou d'un coup.
    if (aider) return { ...suite, x: trou.x + trou.largeur + 0.1, aide };
    return { ...suite, y: 0, vy: 0, etat: 'tombe', attente: DUREE_CHUTE, reprise: trou.x - RECUL, aide, appel: 0 };
  }

  // On retombe sur la terre ferme, et l'enfant avait déjà demandé le saut : il part.
  if (c.y > 0 && y === 0 && suite.vy <= 0 && suite.appel > 0) return { ...suite, vy: ELAN, appel: 0 };

  return suite;
}

/** La barrière s'ouvre : on repart. */
export function ouvrir(c: Coureur): Coureur {
  if (c.etat !== 'porte') return c;
  return { ...c, etat: 'court', ouvertes: c.porte };
}

// ── La partie ───────────────────────────────────────────────────────────────

export type Partie = {
  coeurs: number;
  justes: number;
  fautes: number;
  /** La partie est finie : plus de cœur. */
  finie: boolean;
};

export const PARTIE_NEUVE: Partie = { coeurs: COEURS, justes: 0, fautes: 0, finie: false };

/**
 * Une réponse à une barrière. Trois cœurs pour tout le parcours, sans
 * moyen d'en regagner : le père l'a voulu ainsi (6 décembre), les bonus
 * rendaient l'aventure trop facile.
 */
export function repondre(p: Partie, correct: boolean): Partie {
  if (p.finie) return p;
  if (correct) return { ...p, justes: p.justes + 1 };
  const coeurs = p.coeurs - 1;
  return { ...p, coeurs, fautes: p.fautes + 1, finie: coeurs <= 0 };
}

/** La distance comptée : en mètres entiers, jamais plus que le sommet. */
export function distanceDe(c: Coureur, niveau: Niveau): number {
  return Math.max(0, Math.min(Math.round(niveau.fin), Math.round(c.x)));
}

// ── Le classement de la semaine ─────────────────────────────────────────────

/**
 * Le lundi de la semaine, à minuit à Douala (UTC+1), en ISO. Comme le duel :
 * le classement repart à zéro chaque lundi, et celui qui perd ne perd que
 * sept jours.
 */
export function debutDeSemaine(maintenant: Date): string {
  const douala = new Date(maintenant.getTime() + 60 * 60 * 1000);
  const jour = (douala.getUTCDay() + 6) % 7; // lundi = 0
  const lundi = Date.UTC(douala.getUTCFullYear(), douala.getUTCMonth(), douala.getUTCDate() - jour);
  return new Date(lundi - 60 * 60 * 1000).toISOString();
}

export type Essai = { child_id: string; distance: number; fautes: number; created_at: string };

/** Le meilleur essai : le plus loin, puis le moins de fautes, puis le premier fait. */
export function meilleur<E extends Essai>(essais: E[]): E | null {
  return (
    [...essais].sort(
      (a, b) => b.distance - a.distance || a.fautes - b.fautes || a.created_at.localeCompare(b.created_at),
    )[0] ?? null
  );
}

export type LigneDuClassement = { child_id: string; distance: number; fautes: number };

/** Le classement de la semaine : le meilleur essai de chacun, du plus loin au moins loin. */
export function classement(essais: Essai[], depuis: string, enfants: string[]): LigneDuClassement[] {
  return enfants
    .map((id) => {
      const m = meilleur(essais.filter((e) => e.child_id === id && e.created_at >= depuis));
      return { child_id: id, distance: m?.distance ?? 0, fautes: m?.fautes ?? 0 };
    })
    .sort((a, b) => b.distance - a.distance || a.fautes - b.fautes);
}

// ── Les questions ───────────────────────────────────────────────────────────

/** Mélange répétable : la même graine donne le même ordre. */
export function melanger<T>(liste: T[], graine: number): T[] {
  const r = hasard(graine);
  const sortie = [...liste];
  for (let i = sortie.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [sortie[i], sortie[j]] = [sortie[j], sortie[i]];
  }
  return sortie;
}

/** Combien de questions tirer : une par barrière, plus une par cœur. */
export const QUESTIONS_A_TIRER = PORTES + COEURS;

// ── Les notions à comprendre avant de repartir ──────────────────────────────

/**
 * Une faute à une barrière renvoie à la notion. Le père l'a voulu (6 décembre) :
 * avant de rejouer, l'enfant COMPREND chaque notion dont il a raté une
 * question. Il ne refait pas toute la leçon : il lit la notion expliquée
 * simplement, puis il monte ses marches, de la question la plus facile
 * (étape 1) à la plus difficile (étape 4).
 *
 *   Juste à la marche où il est (ou plus haut) : il monte d'une marche.
 *   Faux : il redescend d'une marche, et la notion lui est réexpliquée
 *   autrement.
 *
 * La notion est comprise quand la dernière marche est passée ; elle le reste.
 * Tant qu'une notion n'est pas comprise, l'aventure reste fermée.
 *
 * Rien n'est gardé à part : les fautes sont les réponses fausses données
 * pendant la dernière aventure (les premières depuis son départ, autant
 * qu'elle a compté de justes et de fautes), et la montée se lit dans les réponses données depuis — ici ou dans les
 * leçons. Le même compte se retrouve donc sur tous les téléphones.
 */

export type ReponseDatee = { item_id: string; correct: boolean; created_at: string };

/**
 * Sépare les réponses de la dernière aventure de celles données depuis.
 *
 * On COMPTE, on ne compare pas d'heures : l'aventure sait combien de réponses
 * elle a reçues. L'heure du téléphone peut être fausse ; en avance, elle
 * faisait prendre les marches montées pour des réponses de l'aventure, et
 * l'enfant restait bloqué. `depuisLeDepart` est dans l'ordre du serveur.
 */
export function partagerReponses(
  depuisLeDepart: ReponseDatee[],
  partie: { justes: number; fautes: number },
): { pendant: ReponseDatee[]; apres: ReponseDatee[] } {
  const n = partie.justes + partie.fautes;
  return { pendant: depuisLeDepart.slice(0, n), apres: depuisLeDepart.slice(n) };
}

export type InfoQuestion = { notion: string; niveau: number; lecon: string };

export type NotionARefaire = {
  notion: string;
  lecon: string;
  /** Les étapes que la notion a, de la plus facile à la plus difficile. */
  marches: number[];
  /** L'indice de la marche à monter ; égal à marches.length une fois comprise. */
  marche: number;
  comprise: boolean;
};

/**
 * Les notions à comprendre, dans l'ordre où elles ont été ratées.
 *
 * `pendant` : les réponses de la dernière aventure. `apres` : celles données
 * depuis, dans n'importe quel ordre. `infoDe` dit de quelle notion, de quelle
 * étape et de quelle leçon vient chaque question ; une question inconnue est
 * ignorée. `marchesDe` donne les étapes qu'une notion a.
 */
export function notionsARefaire(
  pendant: ReponseDatee[],
  apres: ReponseDatee[],
  infoDe: (item: string) => InfoQuestion | undefined,
  marchesDe: (notion: string) => number[],
): NotionARefaire[] {
  const parDate = (a: ReponseDatee, b: ReponseDatee) => a.created_at.localeCompare(b.created_at);
  const ratees: InfoQuestion[] = [];
  for (const r of [...pendant].sort(parDate)) {
    const info = infoDe(r.item_id);
    if (!r.correct && info && !ratees.some((x) => x.notion === info.notion)) ratees.push(info);
  }
  const suite = [...apres].sort(parDate);
  return ratees
    .map(({ notion, lecon }) => {
      const marches = [...new Set(marchesDe(notion))].sort((a, b) => a - b);
      let marche = 0;
      for (const r of suite) {
        if (marche >= marches.length) break; // comprise : elle le reste
        const info = infoDe(r.item_id);
        if (info?.notion !== notion) continue;
        if (r.correct) {
          if (info.niveau >= marches[marche]) marche += 1;
        } else {
          marche = Math.max(0, marche - 1);
        }
      }
      return { notion, lecon, marches, marche, comprise: marche >= marches.length };
    })
    .filter((n) => n.marches.length > 0);
}

/** La question à poser à la marche où l'enfant est : une de cette étape, pas celle qu'on vient de poser. */
export function questionDeLaMarche<I extends { id: string; level: number }>(
  items: I[],
  niveau: number,
  derniere: string | null,
  hasardDe: () => number,
): I | null {
  const ici = items.filter((i) => i.level === niveau);
  const autres = ici.filter((i) => i.id !== derniere);
  const choix = autres.length ? autres : ici;
  return choix.length ? choix[Math.floor(hasardDe() * choix.length)] : null;
}
