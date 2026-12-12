/**
 * L'île de l'enfant : un petit monde qu'il ouvre avec les pouvoirs de ses
 * leçons.
 *
 * POURQUOI. Après une longue séance, l'enfant est fatigué. L'île lui donne
 * une pause qu'il a gagnée, et une raison de revenir travailler : derrière
 * la rivière, il y a un village, et il faut le pouvoir du Bâtisseur pour y
 * jeter un pont.
 *
 * TROIS RÈGLES :
 *
 *   UN POUVOIR VIENT D'UNE LEÇON VALIDÉE. Pas d'un clic, pas d'une série :
 *   d'un sans-faute. Chaque matière donne le sien, et il sert vraiment sur
 *   l'île — les maths bâtissent, les sciences font pousser, les langues
 *   ouvrent les portes à mots, l'histoire-géo lève le brouillard.
 *
 *   LE JEU SE PAIE EN TRAVAIL, ET IL A UNE FIN. Une séance donne un ticket
 *   de quelques minutes ; le parent fixe le plafond du jour. Quand le ticket
 *   est fini, le personnage rentre dormir.
 *
 *   ON NE PERD JAMAIS CE QU'ON A GAGNÉ. Sans travail, l'île s'endort : les
 *   habitants attendent, les champs ne poussent plus. Une séance la réveille.
 *   Rien n'est détruit — la peur de perdre n'apprend rien à un enfant de
 *   neuf ans. Les jours de repos fixés par le parent ne comptent pas.
 *
 * Tout ici est pur, et vérifié par ile.verif.ts.
 */

// ── Les pouvoirs ────────────────────────────────────────────────────────────

export type Pouvoir = 'batisseur' | 'parole' | 'mainVerte' | 'explorateur';

export const POUVOIRS: Array<{ cle: Pouvoir; nom: string; matieres: string; fait: string; couleur: string; /** La même teinte, assez foncée pour s'écrire sur du blanc. */ encre: string }> = [
  { cle: 'batisseur', nom: 'Bâtisseur', matieres: 'Maths, informatique', fait: 'bâtir des ponts et des maisons', couleur: '#f59e0b', encre: '#7a3e00' },
  { cle: 'parole', nom: 'Parole magique', matieres: 'Français, anglais', fait: 'ouvrir les portes à mots et parler aux habitants', couleur: '#8b5cf6', encre: '#5521b0' },
  { cle: 'mainVerte', nom: 'Main verte', matieres: 'Sciences, agropastoral, métiers', fait: 'ouvrir les fourrés et faire pousser les champs', couleur: '#16a34a', encre: '#0b5527' },
  { cle: 'explorateur', nom: 'Explorateur', matieres: 'Histoire, géographie, éducation civique', fait: 'lever le brouillard sur la carte', couleur: '#0ea5e9', encre: '#07496e' },
];

/** Leçons validées qu'il faut pour chaque rang : 1 ouvre, 3 renforce, 6 fait maître. */
export const SEUILS_DE_RANG = [1, 3, 6];
export const NOMS_DE_RANG = ['Pas encore', 'Apprenti', 'Fort', 'Maître'];

/** « Main verte Forte », « Bâtisseur Fort » : le nom du pouvoir à un rang, accordé. */
export function nomAuRang(pouvoir: Pouvoir, rang: number): string {
  const p = POUVOIRS.find((x) => x.cle === pouvoir)!;
  if (rang <= 1) return p.nom;
  const feminin = pouvoir === 'parole' || pouvoir === 'mainVerte';
  return `${p.nom} ${rang === 2 && feminin ? 'Forte' : NOMS_DE_RANG[rang]}`;
}

export function rangDe(leconsValidees: number): number {
  return SEUILS_DE_RANG.filter((s) => leconsValidees >= s).length;
}

/**
 * Les rangs des pouvoirs, et la part des lanternes de novembre allumées, en
 * pour cent (pour les terres de novembre). En pour cent, et pas en nombre :
 * BRAYNE a cent leçons de novembre et KLEIN bien moins ; à nombre égal, l'un
 * ouvrirait tout en une semaine et l'autre jamais.
 */
export type Rangs = Record<Pouvoir, number> & { novembre?: number };

/** La part (en pour cent) des lanternes allumées. */
export function partDeNovembre(allumees: number, total: number): number {
  // Les lanternes des mois suivants s'ajoutent à celles de novembre : jamais plus que tout.
  return total > 0 ? Math.min(100, (allumees * 100) / total) : 0;
}

/** Combien de lanternes il faut, sur `total`, pour réveiller une terre de novembre. */
export function lanternesPour(z: Zone, total: number): number {
  return Math.ceil(((ZONES[z].lanternes ?? 0) * total) / 100);
}

export function rangsDe(validees: Partial<Record<Pouvoir, number>>): Rangs {
  return {
    batisseur: rangDe(validees.batisseur ?? 0),
    parole: rangDe(validees.parole ?? 0),
    mainVerte: rangDe(validees.mainVerte ?? 0),
    explorateur: rangDe(validees.explorateur ?? 0),
  };
}

/** Combien de leçons manquent pour le rang suivant ; null au rang Maître. */
export function manquePourRangSuivant(leconsValidees: number): number | null {
  const s = SEUILS_DE_RANG.find((x) => leconsValidees < x);
  return s === undefined ? null : s - leconsValidees;
}

const sansAccent = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/**
 * Le pouvoir qu'une matière donne, d'après son nom tel que le parent l'a
 * écrit. Une matière qu'on ne reconnaît pas ne donne rien plutôt que de
 * donner au hasard.
 *
 * Les matières de la vie en société (ECM, éducation morale, droits humains)
 * explorent avec l'histoire-géo ; les métiers (l'agropastoral, la cuisine)
 * font pousser avec les sciences ; l'informatique (ICT, TIC, technologie)
 * bâtit avec les maths. Sans elles, des dizaines de leçons validées ne
 * comptaient pour aucun pouvoir, et l'enfant ne savait pas pourquoi.
 */
export function pouvoirDeLaMatiere(nom: string): Pouvoir | null {
  const n = sansAccent(nom);
  if (/math|calcul|numera|geometr/.test(n)) return 'batisseur';
  if (/histoire|geograph|social|civi|history|\becm\b|moral|droit|citoyen/.test(n)) return 'explorateur';
  if (/scien|agro|nature|vivant|environ|metier|home econ|menag/.test(n)) return 'mainVerte';
  if (/francais|anglais|english|lecture|ecriture|langu|grammaire|conjugaison|vocabulaire|dictee/.test(n)) return 'parole';
  if (/\bict\b|\btic\b|informati|technolog|ordinateur/.test(n)) return 'batisseur';
  return null;
}

// ── Le temps de jeu ─────────────────────────────────────────────────────────

/** Une séance de 15 minutes vaut 10 minutes d'île. */
export const MINUTES_DE_TRAVAIL_PAR_TICKET = 15;
export const MINUTES_DE_JEU_PAR_TICKET = 10;
/** Le plafond par défaut ; le parent le change. */
export const PLAFOND_DU_JOUR = 30;
export const CRISTAUX_PAR_TICKET = 10;

/**
 * Ce qu'une séance rapporte : des minutes d'île, sans dépasser ce qui reste
 * du plafond du jour, et des cristaux. Les cristaux, eux, ne sont pas
 * plafonnés : ils disent le travail fait, pas le temps de jeu.
 */
export function gainDeSeance(minutesDeTravail: number, minutesDejaGagneesAujourdhui: number, plafond = PLAFOND_DU_JOUR) {
  const tickets = Math.floor(Math.max(0, minutesDeTravail) / MINUTES_DE_TRAVAIL_PAR_TICKET);
  const reste = Math.max(0, plafond - minutesDejaGagneesAujourdhui);
  return {
    minutesDeJeu: Math.min(tickets * MINUTES_DE_JEU_PAR_TICKET, reste),
    cristaux: tickets * CRISTAUX_PAR_TICKET,
    plafondAtteint: tickets * MINUTES_DE_JEU_PAR_TICKET >= reste,
  };
}

// ── Le sommeil de l'île ─────────────────────────────────────────────────────

/**
 * Les jours sans travail entre deux dates (AAAA-MM-JJ), sans compter
 * aujourd'hui ni les jours de repos de la semaine (0 = dimanche).
 */
export function joursSansTravail(dernierJour: string | null, aujourdhui: string, repos: number[] = []): number {
  if (!dernierJour) return 0;
  const un = 86_400_000;
  const debut = Date.parse(dernierJour + 'T00:00:00Z');
  const fin = Date.parse(aujourdhui + 'T00:00:00Z');
  let n = 0;
  for (let t = debut + un; t < fin; t += un) {
    if (!repos.includes(new Date(t).getUTCDay())) n++;
  }
  return n;
}

export type Sommeil = 'eveillee' | 'somnolente' | 'endormie';

export function sommeilDe(jours: number): Sommeil {
  return jours <= 1 ? 'eveillee' : jours <= 3 ? 'somnolente' : 'endormie';
}

// ── La carte ────────────────────────────────────────────────────────────────

/**
 * La carte, ligne par ligne. Chaque lettre est une case :
 *   ~ eau        . sable       g herbe        t arbre      m rocher
 *   r gué de la rivière (un pont, avec le Bâtisseur)
 *   f fourré (s'ouvre avec la Main verte)
 *   p porte à mots (s'ouvre avec la Parole magique)
 *   h terrain à bâtir   P habitant   T temple   c coffre
 *   L bibliothèque      A phare      B bateau   K cristaux de la grotte
 * Ce qu'on y ajoute :   H maison   F champ   o coffre ouvert
 *
 * L'ÎLE GRANDIT. Le cœur (dix cases sur dix) s'ouvre au rang Apprenti de
 * chaque pouvoir. Autour, cinq terres dorment sous la mer ou dans le
 * brouillard ; elles sortent quand un pouvoir devient Fort, ou Maître. Plus
 * l'enfant sait, plus son île est grande.
 */
export const CARTE = [
  '~~~~~~~~~~~~~~~~~~~~',
  '~tgtg~gcgggtg~tgghg~',
  '~gtgg~ggmgLgg~gPggt~',
  '~tggt~gTgggPg~ggcgg~',
  '~gtgg~gggtggt~hggPg~',
  '~ttft~mpmtggg.gtghg~',
  '~....~hgggghg~gggtg~',
  '~....rgghgtgg.ggtgt~',
  '~..~.~gPggggt~tgggt~',
  '~.h..mggmgggg~gghgc~',
  '~....mKgmghAg~tgPgt~',
  '~..B.mgcmgggh~tgggt~',
  '~....mmmmtggg~tggtt~',
  '~~.~~~~~~~~~~~~ggg~~',
  '~.ggtgggmmmmg~tgggt~',
  '~gPghgggmmcmg~gghPg~',
  '~hgggtgggmmgg~tgcgt~',
  '~tggcgggPgghg~ggggg~',
  '~.tgg..gggtgg~tthtt~',
  '~~~~~~~~~~~~~~~~~~~~',
];

export type Zone =
  | 'plage' | 'village' | 'foret' | 'temple' | 'sommet'
  | 'port' | 'riziere' | 'bibliotheque' | 'grotte' | 'phare'
  // Les terres de novembre : elles s'ouvrent avec les lanternes de l'archipel.
  | 'marche' | 'plantation' | 'cascade' | 'savane' | 'volcan';

/** La zone de chaque case, même forme que la carte. */
const ZONES_BRUTES = [
  '00000000000000000000',
  '02222044477770aaaaa0',
  '02222044477770aaaaa0',
  '02222033377770aaaaa0',
  '02222033377770aaaaa0',
  '0222201316666aaaaaa0',
  '00000011166660aaaaa0',
  '0000011116666bbbbbb0',
  '00000011166660bbbbb0',
  '05555888899990bbbbb0',
  '05555888899990bbbbb0',
  '05555888899990bbbbb0',
  '05555888899990bbbbb0',
  '00d000000000000ccc00',
  '0ddddddeeeeee0ccccc0',
  '0ddddddeeeeee0ccccc0',
  '0ddddddeeeeee0ccccc0',
  '0ddddddeeeeee0ccccc0',
  '0ddddddeeeeee0ccccc0',
  '00000000000000000000',
];
const ZONE_DU_CHIFFRE: Zone[] = [
  'plage', 'village', 'foret', 'temple', 'sommet', 'port', 'riziere', 'bibliotheque', 'grotte', 'phare',
  'marche', 'plantation', 'cascade', 'savane', 'volcan',
];

export type FicheZone = {
  nom: string;
  pouvoir: Pouvoir | null;
  /** Le rang du pouvoir qu'il faut : 1 Apprenti, 2 Fort, 3 Maître. */
  rang: number;
  /** Comment elle se cache tant qu'elle est fermée : sous la mer, ou dans le brouillard. */
  cachee: 'non' | 'mer' | 'brouillard';
  indice: string;
  /** Les terres de novembre : la part (en pour cent) des lanternes de l'archipel qu'il faut. */
  lanternes?: number;
};

export const ZONES: Record<Zone, FicheZone> = {
  plage: { nom: 'La plage', pouvoir: null, rang: 0, cachee: 'non', indice: '' },
  village: { nom: 'Le village', pouvoir: 'batisseur', rang: 1, cachee: 'non', indice: 'Il te faut le pouvoir Bâtisseur pour construire un pont. Valide une leçon de maths !' },
  foret: { nom: 'La forêt', pouvoir: 'mainVerte', rang: 1, cachee: 'non', indice: 'Le fourré est trop épais. Valide une leçon de sciences pour avoir la Main verte !' },
  temple: { nom: 'Le temple', pouvoir: 'parole', rang: 1, cachee: 'non', indice: 'La porte attend un mot magique. Valide une leçon de français ou d’anglais !' },
  sommet: { nom: 'Le sommet', pouvoir: 'explorateur', rang: 1, cachee: 'brouillard', indice: 'Le brouillard cache le sommet. Valide une leçon d’histoire ou de géo pour le lever !' },
  port: { nom: 'Le port', pouvoir: 'batisseur', rang: 2, cachee: 'mer', indice: 'Le port dort sous la mer. Deviens Bâtisseur Fort avec tes leçons de maths !' },
  riziere: { nom: 'Les rizières', pouvoir: 'mainVerte', rang: 2, cachee: 'mer', indice: 'Des rizières attendent sous l’eau. Deviens Main verte Forte avec tes leçons de sciences !' },
  bibliotheque: { nom: 'La bibliothèque', pouvoir: 'parole', rang: 2, cachee: 'mer', indice: 'Une bibliothèque dort sous la mer. Deviens Parole magique Forte en français ou en anglais !' },
  grotte: { nom: 'La grotte aux cristaux', pouvoir: 'explorateur', rang: 2, cachee: 'brouillard', indice: 'Une grotte se cache dans le brouillard. Deviens Explorateur Fort en histoire ou en géo !' },
  phare: { nom: 'Le phare', pouvoir: 'batisseur', rang: 3, cachee: 'mer', indice: 'Le phare attend un Maître Bâtisseur. Continue tes leçons de maths !' },
  marche: { nom: 'Le grand marché', pouvoir: null, rang: 0, lanternes: 15, cachee: 'mer', indice: 'Le grand marché dort sous la mer. Allume des lanternes dans l’archipel !' },
  plantation: { nom: 'La plantation de cacao', pouvoir: null, rang: 0, lanternes: 30, cachee: 'mer', indice: 'La plantation de cacao attend tes lanternes. Valide tes cours du mois !' },
  savane: { nom: 'La savane', pouvoir: null, rang: 0, lanternes: 45, cachee: 'mer', indice: 'La savane attend tes lanternes. Chaque cours du mois validé en allume une !' },
  cascade: { nom: 'La cascade', pouvoir: null, rang: 0, lanternes: 60, cachee: 'mer', indice: 'La cascade attend tes lanternes. Va dans l’archipel voir lesquelles !' },
  volcan: { nom: 'Le mont Cameroun', pouvoir: null, rang: 0, lanternes: 80, cachee: 'mer', indice: 'Le mont Cameroun attend tes lanternes. C’est le sommet de ton île !' },
};

/** Les terres de novembre, dans l'ordre où elles sortent de la mer. */
export const TERRES_DE_NOVEMBRE = ['marche', 'plantation', 'savane', 'cascade', 'volcan'] as const;

/** L'ordre où l'île s'ouvre : les Apprentis d'abord, puis les Forts, puis le Maître. */
export const ORDRE_DES_ZONES: Exclude<Zone, 'plage'>[] = [
  'village', 'foret', 'temple', 'sommet', 'port', 'riziere', 'bibliotheque', 'grotte', 'phare',
];

export type Position = { x: number; y: number };
export const DEPART: Position = { x: 2, y: 7 };
export const TAILLE = CARTE.length;

export function zoneDe(p: Position): Zone {
  return ZONE_DU_CHIFFRE[parseInt(ZONES_BRUTES[p.y]?.[p.x] ?? '0', 16)];
}

export function zoneOuverte(z: Zone, r: Rangs): boolean {
  const { pouvoir, rang, lanternes } = ZONES[z];
  if (lanternes) return (r.novembre ?? 0) >= lanternes;
  return pouvoir === null || r[pouvoir] >= rang;
}

/** La case dort sous la mer : on la dessine comme un haut-fond. */
export function sousLaMer(r: Rangs, p: Position): boolean {
  const z = zoneDe(p);
  return ZONES[z].cachee === 'mer' && !zoneOuverte(z, r);
}

export type Cases = string[][];

export function casesDeDepart(): Cases {
  return CARTE.map((l) => l.split(''));
}

const MARCHABLES = new Set(['.', 'g', 'F', 'r', 'f', 'p']);

export function marchable(cases: Cases, r: Rangs, p: Position): boolean {
  const c = cases[p.y]?.[p.x];
  if (c === undefined || !MARCHABLES.has(c)) return false;
  return zoneOuverte(zoneDe(p), r);
}

/** Le brouillard couvre le sommet et la grotte, tant que l'Explorateur n'a pas le rang. */
export function sousLeBrouillard(r: Rangs, p: Position): boolean {
  const z = zoneDe(p);
  return ZONES[z].cachee === 'brouillard' && !zoneOuverte(z, r);
}

const VOISINS = [
  { x: 1, y: 0 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 },
];

/**
 * Le plus court chemin de `de` vers `vers`, cases marchables seulement,
 * sans la case de départ. Si `vers` ne se marche pas (une maison à bâtir,
 * un habitant), le chemin s'arrête sur une case voisine. Null si on ne peut
 * pas y aller.
 */
export function chemin(cases: Cases, r: Rangs, de: Position, vers: Position): Position[] | null {
  const cle = (p: Position) => p.y * TAILLE + p.x;
  const butMarchable = marchable(cases, r, vers);
  const estBut = (p: Position) =>
    butMarchable
      ? p.x === vers.x && p.y === vers.y
      : Math.abs(p.x - vers.x) + Math.abs(p.y - vers.y) === 1;
  if (estBut(de)) return [];
  const venu = new Map<number, Position | null>([[cle(de), null]]);
  const file: Position[] = [de];
  while (file.length) {
    const p = file.shift()!;
    for (const d of VOISINS) {
      const q = { x: p.x + d.x, y: p.y + d.y };
      if (venu.has(cle(q)) || !marchable(cases, r, q)) continue;
      venu.set(cle(q), p);
      if (estBut(q)) {
        const route: Position[] = [];
        for (let c: Position | null = q; c && cle(c) !== cle(de); c = venu.get(cle(c)) ?? null) route.unshift(c);
        return route;
      }
      file.push(q);
    }
  }
  return null;
}

/**
 * Ce qui empêche d'aller quelque part. Une zone peut être ouverte et rester
 * hors d'atteinte : le temple est derrière la rivière, la bibliothèque
 * derrière les rizières. « Tu ne peux pas aller là d'ici » ne disait pas
 * quoi faire ; ceci dit quelle zone fermée barre la route, donc quel pouvoir
 * chercher. On prend le chemin qui traverse le moins de cases fermées, et la
 * première zone fermée qu'il rencontre. Null s'il n'y a pas d'obstacle de
 * pouvoir (un rocher, la mer).
 */
export function obstacle(cases: Cases, r: Rangs, de: Position, vers: Position): { pouvoir: Pouvoir | null; rang: number; zone: Exclude<Zone, 'plage'> } | null {
  const cle = (p: Position) => p.y * TAILLE + p.x;
  const praticable = (p: Position) => MARCHABLES.has(cases[p.y]?.[p.x] ?? '');
  const butPraticable = praticable(vers);
  const estBut = (p: Position) =>
    butPraticable ? p.x === vers.x && p.y === vers.y : Math.abs(p.x - vers.x) + Math.abs(p.y - vers.y) === 1;
  // Parcours 0-1 : entrer dans une case fermée coûte 1, dans une case ouverte 0.
  const cout = new Map<number, number>([[cle(de), 0]]);
  const venu = new Map<number, Position | null>([[cle(de), null]]);
  const faits = new Set<number>();
  const file: Position[] = [de];
  let fin: Position | null = null;
  while (file.length) {
    const p = file.shift()!;
    if (faits.has(cle(p))) continue;
    faits.add(cle(p));
    if (estBut(p)) {
      fin = p;
      break;
    }
    for (const d of VOISINS) {
      const q = { x: p.x + d.x, y: p.y + d.y };
      if (!praticable(q)) continue;
      const plus = zoneOuverte(zoneDe(q), r) ? 0 : 1;
      const c = cout.get(cle(p))! + plus;
      if (cout.has(cle(q)) && cout.get(cle(q))! <= c) continue;
      cout.set(cle(q), c);
      venu.set(cle(q), p);
      if (plus === 0) file.unshift(q);
      else file.push(q);
    }
  }
  // Le but n'a pas de case praticable autour : rien à conseiller.
  if (!fin) return null;
  const route: Position[] = [];
  for (let c: Position | null = fin; c; c = venu.get(cle(c)) ?? null) route.unshift(c);
  if (!butPraticable) route.push(vers);
  for (const p of route) {
    const z = zoneDe(p);
    const { pouvoir, rang } = ZONES[z];
    if (z !== 'plage' && (pouvoir || ZONES[z].lanternes) && !zoneOuverte(z, r)) return { pouvoir, rang, zone: z };
  }
  return null;
}

// ── Les actions ─────────────────────────────────────────────────────────────

export const PRIX_MAISON = 5;
export const PRIX_CHAMP = 2;
export const CRISTAUX_DU_COFFRE = 10;

export type Action =
  | { type: 'marcher' }
  | { type: 'bloque'; message: string }
  | { type: 'batir'; prix: number }
  | { type: 'planter'; prix: number }
  | { type: 'parler' }
  | { type: 'ouvrir' }
  | { type: 'rien'; message: string };

/** Ce que fait un appui sur une case. Rien n'est joué ici : on le décrit. */
export function actionSur(cases: Cases, r: Rangs, p: Position): Action {
  const c = cases[p.y]?.[p.x];
  const z = zoneDe(p);
  if (!zoneOuverte(z, r)) return { type: 'bloque', message: ZONES[z].indice };
  switch (c) {
    case 'h':
      return { type: 'batir', prix: PRIX_MAISON };
    case 'g':
      return r.mainVerte >= 1 ? { type: 'planter', prix: PRIX_CHAMP } : { type: 'marcher' };
    case 'P':
      return r.parole >= 1
        ? { type: 'parler' }
        : { type: 'rien', message: 'L’habitant te sourit, mais tu ne comprends pas encore sa langue.' };
    case 'c':
      return { type: 'ouvrir' };
    case 'H':
      return { type: 'rien', message: 'Ta maison ! Les habitants sont contents.' };
    case 'o':
      return { type: 'rien', message: 'Le coffre est vide : tu l’as déjà ouvert.' };
    case 'T':
      return { type: 'rien', message: 'Le temple des mots. Il garde tout ce que tu as appris.' };
    case 'L':
      return { type: 'rien', message: 'La bibliothèque : chaque leçon validée y range un livre.' };
    case 'A':
      return { type: 'rien', message: 'Le phare du Maître Bâtisseur. On le voit de toutes les îles !' };
    case 'B':
      return { type: 'rien', message: 'Ton bateau. Un jour, il t’emmènera vers d’autres îles.' };
    case 'K':
      return { type: 'rien', message: 'Les cristaux de la grotte brillent pour toi.' };
    case '~':
      return { type: 'rien', message: 'C’est la mer.' };
    case 't':
    case 'm':
      return { type: 'rien', message: c === 't' ? 'Un grand arbre.' : 'Un rocher, trop haut pour passer.' };
    default:
      return { type: 'marcher' };
  }
}

/** Ce qu'une action change à l'île : les cases et les cristaux. */
export function jouerAction(cases: Cases, cristaux: number, p: Position, a: Action): { cases: Cases; cristaux: number; ok: boolean } {
  const avec = (lettre: string) => cases.map((l, y) => (y === p.y ? l.map((c, x) => (x === p.x ? lettre : c)) : l));
  if ((a.type === 'batir' || a.type === 'planter') && cristaux < a.prix) return { cases, cristaux, ok: false };
  if (a.type === 'batir') return { cases: avec('H'), cristaux: cristaux - a.prix, ok: true };
  if (a.type === 'planter') return { cases: avec('F'), cristaux: cristaux - a.prix, ok: true };
  if (a.type === 'ouvrir') return { cases: avec('o'), cristaux: cristaux + CRISTAUX_DU_COFFRE, ok: true };
  return { cases, cristaux, ok: true };
}

/** La prochaine zone fermée, pour dire à l'enfant ce qu'il peut aller chercher. */
export function prochaineZone(r: Rangs): Exclude<Zone, 'plage'> | null {
  return ORDRE_DES_ZONES.find((z) => !zoneOuverte(z, r)) ?? null;
}

export const PAROLES_D_HABITANTS = [
  'Merci pour le pont ! Maintenant, je peux aller au marché.',
  'Tu as travaillé aujourd’hui ? Ça se voit, tu brilles !',
  'Il paraît qu’un coffre attend au sommet…',
  'Bon courage pour ta prochaine leçon !',
  'As-tu vu l’archipel ? Ses lanternes attendent tes cours.',
  'Mama Ngo achète les poissons au marché. Le poisson doré vaut cher !',
  'On raconte que le mont Cameroun sort de la mer quand presque toutes les lanternes brillent…',
  'Tes champs donnent une récolte chaque jour. N’oublie pas de passer !',
];

// ── Le guidage ──────────────────────────────────────────────────────────────

/** La case qui ferme chaque zone : là où l'enfant bute, et où le pouvoir agit. */
export const ENTREES: Record<Exclude<Zone, 'plage'>, Position> = {
  village: { x: 5, y: 7 },
  foret: { x: 3, y: 5 },
  temple: { x: 7, y: 5 },
  sommet: { x: 7, y: 2 },
  port: { x: 1, y: 9 },
  riziere: { x: 9, y: 6 },
  bibliotheque: { x: 9, y: 3 },
  grotte: { x: 7, y: 9 },
  phare: { x: 9, y: 9 },
  marche: { x: 13, y: 5 },
  plantation: { x: 13, y: 7 },
  cascade: { x: 16, y: 13 },
  savane: { x: 2, y: 13 },
  volcan: { x: 7, y: 14 },
};

/** Le pouvoir et le rang qui manquent pour une case, ou null si elle est ouverte. */
export function pouvoirQuiManque(r: Rangs, p: Position): { pouvoir: Pouvoir; rang: number; zone: Zone } | null {
  const z = zoneDe(p);
  const { pouvoir, rang } = ZONES[z];
  return zoneOuverte(z, r) || !pouvoir ? null : { pouvoir, rang, zone: z };
}

/** Les leçons à valider encore pour atteindre un rang. */
export function leconsPourLeRang(leconsValidees: number, rang: number): number {
  return Math.max(0, (SEUILS_DE_RANG[rang - 1] ?? 0) - leconsValidees);
}

/**
 * La prochaine chose à faire, pour la flèche du jeu : une zone encore
 * fermée d'abord (c'est elle qui renvoie à la leçon), puis une maison s'il a
 * de quoi la payer, puis le coffre. Null quand il n'y a rien à montrer.
 */
export function prochaineCible(cases: Cases, r: Rangs, cristaux: number): Position | null {
  const z = prochaineZone(r);
  if (z) return ENTREES[z];
  const trouver = (lettre: string): Position | null => {
    for (let y = 0; y < TAILLE; y++) for (let x = 0; x < TAILLE; x++) if (cases[y][x] === lettre) return { x, y };
    return null;
  };
  if (cristaux >= PRIX_MAISON) {
    const h = trouver('h');
    if (h) return h;
  }
  return trouver('c');
}

// ── Le vrai travail de l'enfant ─────────────────────────────────────────────

/**
 * Les leçons validées, rangées par le pouvoir que leur matière donne. Une
 * leçon d'une matière qu'on ne reconnaît pas ne compte pour aucun pouvoir.
 */
export function valideesParPouvoir(lecons: Array<{ matiere: string | null; validee: boolean }>): Record<Pouvoir, number> {
  const v: Record<Pouvoir, number> = { batisseur: 0, parole: 0, mainVerte: 0, explorateur: 0 };
  for (const l of lecons) {
    const p = l.validee && l.matiere ? pouvoirDeLaMatiere(l.matiere) : null;
    if (p) v[p] += 1;
  }
  return v;
}

/**
 * Le jour où l'île est arrivée dans l'app. Seul le travail fait depuis
 * rapporte des cristaux : compter tout le passé donnait des centaines de
 * cristaux dès la première visite, et l'île se bâtissait sans une séance de
 * plus. Les pouvoirs, eux, comptent toutes les leçons validées, d'avant
 * comme d'après — ils disent ce que l'enfant sait.
 */
export const ILE_ARRIVEE = '2026-11-30';

/**
 * Les cristaux gagnés : 10 par tranche de 15 minutes de vrai travail, jour
 * par jour. Le reste d'un jour ne se reporte pas sur le lendemain, comme le
 * ticket.
 */
export function cristauxGagnes(minutesParJour: number[]): number {
  return minutesParJour.reduce((t, m) => t + Math.floor(Math.max(0, m) / MINUTES_DE_TRAVAIL_PAR_TICKET) * CRISTAUX_PAR_TICKET, 0);
}

/**
 * Les cristaux de l'enfant. Ils ne sont pas stockés : ils se recalculent
 * de ses séances (ce qu'il a gagné) et de l'île (ce qu'il y a bâti, planté,
 * ouvert). Un appareil qui oublie l'île rend les cristaux dépensés ; il ne
 * peut pas en inventer.
 */
export function cristauxDe(minutesParJour: number[], cases: Cases): number {
  let net = cristauxGagnes(minutesParJour);
  for (const l of cases)
    for (const c of l) {
      if (c === 'H') net -= PRIX_MAISON;
      if (c === 'F') net -= PRIX_CHAMP;
      if (c === 'o') net += CRISTAUX_DU_COFFRE;
    }
  return Math.max(0, net);
}

/** Au-delà de trois minutes sans réponse, l'enfant n'est plus en train de travailler. */
export const PAUSE_MAX_MINUTES = 3;

/**
 * Les minutes de vrai travail dans une liste de réponses horodatées : le
 * temps entre deux réponses, sauf les longues pauses, qui ne comptent que
 * pour une minute. La première réponse vaut une minute.
 */
export function minutesActives(horodatages: string[]): number {
  const t = horodatages.map((h) => Date.parse(h)).filter(Number.isFinite).sort((a, b) => a - b);
  if (t.length === 0) return 0;
  let ms = 60_000;
  for (let i = 1; i < t.length; i++) {
    const ecart = t[i] - t[i - 1];
    ms += ecart <= PAUSE_MAX_MINUTES * 60_000 ? ecart : 60_000;
  }
  return Math.floor(ms / 60_000);
}

/** Les minutes de vrai travail, jour par jour (AAAA-MM-JJ, en UTC comme le reste de l'app). */
export function minutesParJour(horodatages: string[]): Map<string, number> {
  const parJour = new Map<string, string[]>();
  for (const h of horodatages) {
    const j = h.slice(0, 10);
    parJour.set(j, [...(parJour.get(j) ?? []), h]);
  }
  return new Map([...parJour].map(([j, hs]) => [j, minutesActives(hs)]));
}

/** L'île telle qu'un appareil la garde : ses cases, le guide, et le temps joué du jour. */
export type IleGardee = {
  cases: string[];
  guideVu: boolean;
  jour: string;
  secondesJouees: number;
  /** Les rangs que l'île a déjà fêtés : un pouvoir gagné pendant l'absence se fête au retour. */
  rangsVus: Rangs | null;
  /** Les trésors de l'archipel posés sur l'île. */
  decorations?: Decoration[];
  /** Les poissons dans le seau, pas encore vendus. */
  seau?: Record<string, number>;
  /** Les poissons pêchés le jour `jour` : la pêche a une limite par jour. */
  pechesDuJour?: number;
  /** Le jour de la dernière récolte des champs. */
  recolteLe?: string;
  /** Les cristaux gagnés en vendant et en récoltant, en plus du travail. */
  cristauxBonus?: number;
  /** Les lanternes de novembre déjà fêtées sur l'île. */
  lanternesVues?: number;
  /**
   * Les fêtes des frères déjà vues, pour le mois du défi : chacune se montre
   * une fois, et son trésor reste. Un autre mois repart de zéro.
   */
  paliersVus?: { mois: string; n: number };
};

export type Decoration = { x: number; y: number; cle: string; emoji: string };

export function ileGardeeValide(brut: unknown): IleGardee | null {
  const g = brut as Partial<IleGardee> | null;
  if (!g || !Array.isArray(g.cases)) return null;
  // Une île gardée avant que l'île grandisse : son cœur de dix cases se
  // recopie dans la grande carte, pour garder ce qu'il y avait bâti.
  if (g.cases.length === 10 && g.cases.every((l) => typeof l === 'string' && l.length === 10)) {
    g.cases = CARTE.map((l, y) => (y < 9 ? g.cases![y].slice(0, 9) + l.slice(9) : l));
  }
  // Une île gardée à quatorze cases (avant les terres de novembre) : tout ce
  // qu'il y avait bâti se recopie, les nouvelles terres s'ajoutent autour.
  if (g.cases.length === 14 && g.cases.every((l) => typeof l === 'string' && l.length === 14)) {
    g.cases = CARTE.map((l, y) => (y < 13 ? g.cases![y].slice(0, 13) + l.slice(13) : l));
  }
  if (g.cases.length !== TAILLE) return null;
  if (!g.cases.every((l, y) => typeof l === 'string' && l.length === TAILLE && [...l].every((c, x) => c === CARTE[y][x] || (CARTE[y][x] === 'h' && c === 'H') || (CARTE[y][x] === 'g' && c === 'F') || (CARTE[y][x] === 'c' && c === 'o'))))
    return null;
  return {
    cases: g.cases,
    guideVu: Boolean(g.guideVu),
    jour: typeof g.jour === 'string' ? g.jour : '',
    secondesJouees: typeof g.secondesJouees === 'number' && g.secondesJouees >= 0 ? g.secondesJouees : 0,
    rangsVus:
      g.rangsVus && (['batisseur', 'parole', 'mainVerte', 'explorateur'] as const).every((p) => typeof g.rangsVus![p] === 'number')
        ? g.rangsVus
        : null,
    decorations: Array.isArray(g.decorations)
      ? g.decorations.filter(
          (d): d is Decoration =>
            !!d && Number.isInteger(d.x) && Number.isInteger(d.y) && d.x >= 0 && d.y >= 0 && d.x < TAILLE && d.y < TAILLE &&
            typeof d.cle === 'string' && typeof d.emoji === 'string',
        )
      : [],
    seau:
      g.seau && typeof g.seau === 'object'
        ? Object.fromEntries(Object.entries(g.seau).filter(([, n]) => Number.isInteger(n) && (n as number) > 0)) as Record<string, number>
        : {},
    pechesDuJour: Number.isInteger(g.pechesDuJour) && g.pechesDuJour! >= 0 ? g.pechesDuJour : 0,
    recolteLe: typeof g.recolteLe === 'string' ? g.recolteLe : '',
    cristauxBonus: Number.isInteger(g.cristauxBonus) && g.cristauxBonus! >= 0 ? g.cristauxBonus : 0,
    lanternesVues: Number.isInteger(g.lanternesVues) && g.lanternesVues! >= 0 ? g.lanternesVues : undefined,
    paliersVus:
      g.paliersVus && typeof g.paliersVus.mois === 'string' && Number.isInteger(g.paliersVus.n) && g.paliersVus.n >= 0
        ? { mois: g.paliersVus.mois, n: g.paliersVus.n }
        : undefined,
  };
}

/** Les secondes d'île qui restent aujourd'hui. */
export function secondesRestantes(minutesDeTravailDuJour: number, secondesDejaJouees: number, plafond = PLAFOND_DU_JOUR): number {
  const gagnees = gainDeSeance(minutesDeTravailDuJour, 0, plafond).minutesDeJeu * 60;
  return Math.max(0, gagnees - secondesDejaJouees);
}

// ── La leçon à finir ────────────────────────────────────────────────────────

/**
 * Le premier mois de l'archipel. Les mois suivants s'ajoutent, aucun ne
 * remplace celui-ci : les terres, les trésors et les fêtes déjà gagnés
 * viennent de ses lanternes (voir ilotsDeLArchipel).
 */
export const PREMIER_MOIS = '2026-11';

/** Ce qu'il faut savoir d'une leçon pour dire à l'enfant quoi y faire. */
export type LeconAGuider = {
  id: string;
  title: string;
  matiere: string | null;
  date: string | null;
  etape: number;
  etapeTerminee: boolean;
  etapeFaites: number;
  etapeTotal: number;
  validee: boolean;
  validationPerdue: boolean;
  seriesTenues: number;
  seriesTotal: number;
};

/** Les noms des quatre étapes, ceux de paliers.ts (gardés ici pour rester pur). */
const NOMS_D_ETAPE = ['Découverte', 'Entraînement', 'Maîtrise', 'Défi'];

/**
 * Les leçons à finir pour un pouvoir (ou pour n'importe lequel si `pouvoir`
 * est null), dans l'ordre où l'enfant doit les faire :
 *   1. celles du mois donné, sinon du mois le plus récent où il en reste ;
 *   2. dans ce mois, celles qui sont le plus près d'être validées — il ne
 *      reste que la manche sans faute, puis l'étape la plus avancée ;
 *   3. puis les plus récentes.
 * Une leçon sans question ne se valide pas : elle n'est jamais proposée.
 */
export function leconsAFinir<L extends LeconAGuider>(lecons: L[], pouvoir: Pouvoir | null, mois?: string): L[] {
  const pres = (l: L) => (l.validationPerdue || l.etapeTerminee ? 0 : 1);
  const avance = (l: L) => l.etape + (l.etapeTotal ? l.etapeFaites / l.etapeTotal : 0);
  const restent = lecons.filter(
    (l) => !l.validee && l.etapeTotal > 0 && l.matiere && (pouvoir === null ? pouvoirDeLaMatiere(l.matiere) !== null : pouvoirDeLaMatiere(l.matiere) === pouvoir),
  );
  const dabord = mois ?? restent.reduce((m, l) => ((l.date ?? '') > m ? l.date!.slice(0, 7) : m), '');
  return restent.sort(
      (a, b) =>
        Number(!(a.date ?? '').startsWith(dabord)) - Number(!(b.date ?? '').startsWith(dabord)) ||
        pres(a) - pres(b) ||
        avance(b) - avance(a) ||
        (b.date ?? '').localeCompare(a.date ?? ''),
    );
}

/** Un cours de ce mois-ci ou du mois d'avant : c'est lui que la composition va interroger. */
export function estRecent(l: { date: string | null }, aujourdhui = new Date()): boolean {
  const avant = new Date(Date.UTC(aujourdhui.getFullYear(), aujourdhui.getMonth() - 1, 1)).toISOString().slice(0, 7);
  return (l.date ?? '').slice(0, 7) >= avant;
}

/**
 * Ce qu'il reste à faire dans une leçon, en étapes courtes et précises.
 * La validation demande un sans-faute : finir les étapes ne suffit pas, il
 * faut la manche — l'enfant doit le lire, sinon il croit avoir fini.
 */
export function cheminDeValidation(l: LeconAGuider): string[] {
  const series = l.seriesTotal > 0 ? ` : ${l.seriesTotal - l.seriesTenues} série${l.seriesTotal - l.seriesTenues > 1 ? 's' : ''} sans faute à réussir` : '';
  if (l.validationPerdue) return ['Ouvre la leçon.', 'Une question a été ratée depuis ta validation.', 'Refais la manche' + (series || ' sans faute') + '.'];
  // Une série déjà gagnée se dit, sinon l'enfant croit qu'on lui redemande
  // ce qu'il a déjà fait : BRAYNE voyait la même leçon revenir après avoir
  // gagné la série 1, sans savoir qu'il lui restait la série 2.
  if (l.etapeTerminee && l.seriesTotal > 1 && l.seriesTenues > 0) {
    const restent = l.seriesTotal - l.seriesTenues;
    return [
      'Ouvre la leçon.',
      `Tu as déjà gagné ${l.seriesTenues} série${l.seriesTenues > 1 ? 's' : ''} sur ${l.seriesTotal} ✓ Elle${l.seriesTenues > 1 ? 's' : ''} reste${l.seriesTenues > 1 ? 'nt' : ''} gagnée${l.seriesTenues > 1 ? 's' : ''}.`,
      restent === 1
        ? `Il te reste la série ${l.seriesTenues + 1}, la dernière : de NOUVELLES questions, sans aucune faute.`
        : `Il te reste ${restent} séries : de NOUVELLES questions, sans aucune faute.`,
      restent === 1 ? 'Gagne-la et la leçon est validée !' : 'Gagne-les toutes et la leçon est validée !',
    ];
  }
  if (l.etapeTerminee) return ['Ouvre la leçon.', 'Tes étapes sont finies, bravo !', 'Il te reste la manche' + (series || ' sans faute') + '.'];
  const reste = Math.max(0, l.etapeTotal - l.etapeFaites);
  const nom = NOMS_D_ETAPE[l.etape - 1] ?? '';
  return [
    'Ouvre la leçon.',
    `Étape ${l.etape}${nom ? ' (' + nom + ')' : ''} : encore ${reste} notion${reste > 1 ? 's' : ''} à réussir.`,
    ...(l.etape < 4 ? ['Continue les étapes suivantes jusqu’au Défi.'] : []),
    'Puis la manche sans faute : la leçon est validée.',
  ];
}
