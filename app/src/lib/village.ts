import { OBJETS, type Emplacement, type ObjetPossede } from './avatar';
import { casesDeDepart, ileGardeeValide, type Decoration, type Position, type Pouvoir } from './ile';
import { APPARENCE_DEFAUT, BAS, CHEVEUX, COIFFURES, EXPRESSIONS, HAUTS, PEAUX, type Apparence } from '../components/avatar/apparence';

/**
 * Le grand village et les îles des amis : ce qui se sait, et ce qui se croit.
 *
 * RIEN DE CE QUI VIENT D'UNE AUTRE FAMILLE NE S'AFFICHE TEL QUEL. Un surnom,
 * une phrase, un habit voyagent par leur numéro ou leur clé ; ce qui n'est
 * pas dans nos listes est jeté ici. Personne ne peut donc faire apparaître un
 * mot ou une image à lui sur le téléphone d'un enfant.
 *
 * Qui a le droit d'entrer se décide dans la base (amis_et_village.sql).
 * Tout ici est pur, et vérifié par village.verif.ts.
 */

// ── Les surnoms ─────────────────────────────────────────────────────────────

// Ni les animaux des équipes de classe (on les confondrait), ni un mot dont on
// pourrait se moquer. Les qualités s'écrivent pareil au masculin et au féminin.
const ANIMAUX = ['Lion', 'Gazelle', 'Girafe', 'Zèbre', 'Colibri', 'Dauphin', 'Loutre', 'Fennec', 'Crocodile', 'Hibou', 'Papillon', 'Léopard'];
const QUALITES = ['Calme', 'Rapide', 'Agile', 'Habile', 'Sage', 'Brave', 'Fidèle', 'Magique', 'Tranquille', 'Aimable', 'Honnête', 'Énergique'];
export const NOMBRE_DE_SURNOMS = ANIMAUX.length * QUALITES.length;

export function surnomDe(n: number): string {
  const i = Number.isInteger(n) && n >= 0 ? n % NOMBRE_DE_SURNOMS : 0;
  return `${ANIMAUX[Math.floor(i / QUALITES.length)]} ${QUALITES[i % QUALITES.length]}`;
}

// ── Les équipes de classe ───────────────────────────────────────────────────

/** Les noms de docs/noms-et-espaces.md, par rang de classe. */
const EQUIPES = ['Les Perroquets', 'Les Tortues', 'Les Antilopes', 'Les Éléphants', 'Les Panthères', 'Les Aigles'];
const CLASSES = ['SIL', 'CP', 'CE1', 'CE2', 'CM1', 'CM2'];
export const equipeDe = (rang: number | null): string | null => (rang ? (EQUIPES[rang - 1] ?? null) : null);
/** « CM1 · Les Panthères » : le nom officiel d'abord. */
export function classeEtEquipe(rang: number | null, code?: string | null): string {
  const equipe = equipeDe(rang);
  return equipe ? `${code || CLASSES[rang! - 1]} · ${equipe}` : '';
}

// ── Les phrases ─────────────────────────────────────────────────────────────

export const PHRASES = { salut: 'Salut !', viens: 'Viens !', bravo: 'Bravo !', merci: 'Merci !' } as const;
export type Phrase = keyof typeof PHRASES;
export const CLES_DE_PHRASE = Object.keys(PHRASES) as Phrase[];
export const estUnePhrase = (c: unknown): c is Phrase => typeof c === 'string' && CLES_DE_PHRASE.includes(c as Phrase);

// ── Ce que porte un enfant, tel qu'il voyage ────────────────────────────────

export type Equipement = Partial<Record<Emplacement, ObjetPossede>>;
/** Les objets portés, par leur nom dans notre liste. */
export type Objets = Partial<Record<Emplacement, string>>;

export const objetsPortes = (e: Equipement): Objets =>
  Object.fromEntries(Object.entries(e).map(([place, o]) => [place, o!.id])) as Objets;

const parmi = <T,>(v: unknown, liste: readonly T[], defaut: T): T => (liste.includes(v as T) ? (v as T) : defaut);
const objet = (v: unknown) => (v && typeof v === 'object' ? (v as Record<string, unknown>) : {});

export function apparenceValide(brut: unknown): Apparence {
  const a = objet(brut);
  return {
    peau: parmi(a.peau, PEAUX, APPARENCE_DEFAUT.peau),
    haut: parmi(a.haut, HAUTS, APPARENCE_DEFAUT.haut),
    bas: parmi(a.bas, BAS, APPARENCE_DEFAUT.bas),
    cheveux: parmi(a.cheveux, CHEVEUX, APPARENCE_DEFAUT.cheveux),
    coiffure: parmi(a.coiffure, COIFFURES.map((c) => c.cle), APPARENCE_DEFAUT.coiffure),
    expression: parmi(a.expression, EXPRESSIONS.map((c) => c.cle), APPARENCE_DEFAUT.expression),
    fond: APPARENCE_DEFAUT.fond,
  };
}

export function equipementValide(brut: unknown): Equipement {
  const e = objet(brut);
  const sortie: Equipement = {};
  for (const o of OBJETS) if (e[o.emplacement] === o.id) sortie[o.emplacement] = { ...o, gagne: true, eteint: false } as ObjetPossede;
  return sortie;
}

// ── La vitrine : l'île que voient les amis ──────────────────────────────────

/** Ce que l'enfant montre de lui. Aucune note, aucune erreur, aucun nom. */
export type Vitrine = {
  apparence: Apparence;
  equipement: Objets;
  cases: string[];
  decorations: Decoration[];
  validees: Record<Pouvoir, number>;
  /** La part des lanternes allumées, en pour cent : elle ouvre les terres de novembre. */
  lanternes: number;
  lecons: number;
};

export type VitrineLue = Omit<Vitrine, 'equipement' | 'cases'> & { equipement: Equipement; cases: string[][] };

const nombre = (v: unknown, max: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(max, Math.round(v))) : 0);

export function vitrineValide(brut: unknown): VitrineLue {
  const v = objet(brut);
  const p = objet(v.validees);
  const ile = ileGardeeValide({ cases: v.cases, decorations: v.decorations });
  return {
    apparence: apparenceValide(v.apparence),
    equipement: equipementValide(v.equipement),
    cases: ile ? ile.cases.map((l) => l.split('')) : casesDeDepart(),
    // Un trésor se dessine d'après sa clé. Le petit texte qui l'accompagne chez soi ne voyage pas.
    decorations: (ile?.decorations ?? []).slice(0, 60).map((d) => ({ x: d.x, y: d.y, cle: d.cle, emoji: '' })),
    validees: {
      batisseur: nombre(p.batisseur, 999),
      parole: nombre(p.parole, 999),
      mainVerte: nombre(p.mainVerte, 999),
      explorateur: nombre(p.explorateur, 999),
    },
    lanternes: nombre(v.lanternes, 100),
    lecons: nombre(v.lecons, 999),
  };
}

/** Vrai si l'île a déjà été montrée au moins une fois : sinon il n'y a rien à visiter. */
export const aUneVitrine = (brut: unknown) => Array.isArray(objet(brut).cases);

// ── Les heures ──────────────────────────────────────────────────────────────

/** L'heure au Cameroun, quel que soit le réglage du téléphone. */
export function heureDeDouala(d = new Date()): number {
  return (d.getUTCHours() + 1) % 24;
}
export const dansLesHeures = (f: { heure_debut: number; heure_fin: number }, d = new Date()) =>
  heureDeDouala(d) >= f.heure_debut && heureDeDouala(d) < f.heure_fin;

// ── Le plan du village ──────────────────────────────────────────────────────

/**
 * « . » l'herbe et « : » le chemin se marchent ; le reste se contourne.
 * M une maison, t un arbre, B le baobab, E un étal, L la bibliothèque,
 * ~ la mer, b le bateau.
 */
export const PLAN = [
  't.tM..:..M.t.t',
  '......:.......',
  't.M...:...E...',
  '......:.......',
  'M.....:....M..',
  '.....:::......',
  '::::::B:::::::',
  '.....:::......',
  't..E..:...t...',
  '......:.....t.',
  '.L....:..E....',
  '......:.......',
  't...t.:...~~~~',
  't.....:..~~~b~',
];
export const COTE = PLAN.length;
/** Là où l'on arrive : sur le chemin et autour, pour ne pas être tous sur la même case. */
export const ARRIVEES: Position[] = [
  { x: 6, y: 11 }, { x: 5, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 9 }, { x: 5, y: 12 }, { x: 8, y: 11 }, { x: 4, y: 11 }, { x: 7, y: 8 },
];

export const marchableAuVillage = (p: Position) => '.:'.includes(PLAN[p.y]?.[p.x] ?? '~');

/** « de Brayne », « d’Amina ». */
export const deNom = (nom: string) => (/^[aeiouyhéèêàâîôû]/i.test(nom) ? `d’${nom}` : `de ${nom}`);

/** Toujours la même arrivée pour la même fiche. */
export function arriveeDe(cle: string): Position {
  let n = 0;
  for (const c of cle) n = (n * 31 + c.charCodeAt(0)) >>> 0;
  return ARRIVEES[n % ARRIVEES.length];
}

/** Le plus court chemin, sans la case de départ ; null si l'on ne peut pas y aller. */
export function cheminAuVillage(de: Position, vers: Position): Position[] | null {
  if (!marchableAuVillage(vers)) return null;
  const cle = (p: Position) => p.y * COTE + p.x;
  const venu = new Map<number, Position | null>([[cle(de), null]]);
  const file = [de];
  while (file.length) {
    const p = file.shift()!;
    if (p.x === vers.x && p.y === vers.y) {
      const route: Position[] = [];
      for (let q: Position | null = p; q && cle(q) !== cle(de); q = venu.get(cle(q)) ?? null) route.unshift(q);
      return route;
    }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const q = { x: p.x + dx, y: p.y + dy };
      if (venu.has(cle(q)) || !marchableAuVillage(q)) continue;
      venu.set(cle(q), p);
      file.push(q);
    }
  }
  return null;
}

/** Une case reçue du direct : deux petits entiers, ou rien. */
export function caseValide(x: unknown, y: unknown, cote: number): Position | null {
  return Number.isInteger(x) && Number.isInteger(y) && (x as number) >= 0 && (y as number) >= 0 && (x as number) < cote && (y as number) < cote
    ? { x: x as number, y: y as number }
    : null;
}
