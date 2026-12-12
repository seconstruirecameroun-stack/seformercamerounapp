/**
 * L'archipel : la suite de l'île, quand l'île est ouverte.
 *
 * POURQUOI. BRAYNE a ouvert presque toute son île alors que des cours de
 * novembre restaient à valider : les pouvoirs se gagnent avec N'IMPORTE
 * quelle leçon, donc l'île ne poussait plus vers les cours qui comptent
 * pour la composition. L'archipel, lui, ne parle que des cours du mois,
 * depuis novembre 2026 :
 *
 *   UN ÎLOT PAR MATIÈRE, UNE LANTERNE PAR LEÇON. Chaque leçon du mois
 *   validée allume sa lanterne. L'îlot entier allumé, son habitant offre
 *   son trésor, que l'enfant pose ensuite sur son île.
 *
 *   LES MOIS S'AJOUTENT. Décembre a ses îlots à côté de ceux de novembre :
 *   rien de ce qui est gagné ne se perd quand le mois change.
 *
 *   DES HABITANTS. Chaque îlot a quelqu'un à rencontrer, qui parle de la
 *   leçon à faire en la nommant, et qui se réjouit quand elle est faite.
 *
 *   LES DEUX FRÈRES ENSEMBLE. Leurs lanternes s'additionnent pour un défi
 *   commun, jamais l'un contre l'autre : sept et dix ans, ce n'est pas la
 *   même course, mais c'est la même famille.
 *
 * Rien n'est stocké ici : tout se déduit des leçons validées. Une lanterne
 * ne peut donc pas mentir, et elle s'éteint si la validation se perd.
 *
 * Tout ici est pur, et vérifié par archipel.verif.ts.
 */
import { deMois } from './mois';
import { PREMIER_MOIS, leconsAFinir, pouvoirDeLaMatiere, type LeconAGuider, type Pouvoir } from './ile';

export type Habitant = {
  nom: string;
  metier: string;
  emoji: string;
  /** Le trésor offert quand l'îlot est tout allumé. */
  tresor: Tresor;
  couleur: string;
};

export type Tresor = { cle: string; nom: string; emoji: string };

/** Qui habite l'îlot d'un pouvoir. Une matière sans pouvoir a le capitaine. */
export const HABITANTS: Record<Pouvoir | 'autre', Habitant> = {
  batisseur: {
    nom: 'Mama Ngo',
    metier: 'la marchande du marché',
    emoji: '👩🏾‍🌾',
    tresor: { cle: 'etal', nom: 'l’étal du marché', emoji: '🧺' },
    couleur: '#f59e0b',
  },
  parole: {
    nom: 'Papa Plume',
    metier: 'le conteur',
    emoji: '👴🏾',
    tresor: { cle: 'tambour', nom: 'le tambour parleur', emoji: '🥁' },
    couleur: '#8b5cf6',
  },
  mainVerte: {
    nom: 'Docteure Abena',
    metier: 'la soignante du dispensaire',
    emoji: '👩🏾‍⚕️',
    tresor: { cle: 'fontaine', nom: 'la fontaine d’eau potable', emoji: '⛲' },
    couleur: '#16a34a',
  },
  explorateur: {
    nom: 'Le griot Mbarga',
    metier: 'le gardien des histoires',
    emoji: '🧔🏾',
    tresor: { cle: 'statue', nom: 'la statue des ancêtres', emoji: '🗿' },
    couleur: '#0ea5e9',
  },
  autre: {
    nom: 'Capitaine Tala',
    metier: 'la capitaine du port',
    emoji: '👩🏾‍✈️',
    tresor: { cle: 'drapeau', nom: 'le drapeau de l’archipel', emoji: '🚩' },
    couleur: '#e11d48',
  },
};

export type Ilot<L extends LeconAGuider> = {
  /** « 2026-12 » : le mois de ses cours. */
  mois: string;
  matiere: string;
  pouvoir: Pouvoir | null;
  habitant: Habitant;
  /** Les leçons du mois de la matière, dans l'ordre des cours. */
  lecons: L[];
  allumees: number;
  /** La leçon à faire maintenant : la plus près d'être validée. */
  prochaine: L | null;
  complet: boolean;
};

const parDate = (a: { date: string | null }, b: { date: string | null }) => (a.date ?? '').localeCompare(b.date ?? '');

/**
 * Les îlots de l'archipel, un par matière ayant des leçons du mois (avec
 * des questions). Les îlots les moins avancés viennent d'abord : c'est là
 * que l'enfant a le plus à faire. Deux matières du même pouvoir ont chacune
 * leur îlot, avec le même habitant — le pouvoir dit qui l'habite.
 */
export function ilotsDuMois<L extends LeconAGuider>(lecons: L[], mois: string): Ilot<L>[] {
  const parMatiere = new Map<string, L[]>();
  for (const l of lecons) {
    if (!(l.date ?? '').startsWith(mois) || l.etapeTotal <= 0) continue;
    const m = l.matiere ?? 'Autres cours';
    parMatiere.set(m, [...(parMatiere.get(m) ?? []), l]);
  }
  const ilots: Ilot<L>[] = [];
  for (const [matiere, liste] of parMatiere) {
    const pouvoir = pouvoirDeLaMatiere(matiere);
    const triees = [...liste].sort(parDate);
    const allumees = triees.filter((l) => l.validee).length;
    const prochaine = leconsAFinir(triees, null, mois)[0] ?? null;
    ilots.push({
      mois,
      matiere,
      pouvoir,
      habitant: habitantDuMois(HABITANTS[pouvoir ?? 'autre'], mois),
      lecons: triees,
      allumees,
      prochaine,
      complet: allumees === triees.length,
    });
  }
  return ilots.sort(
    (a, b) =>
      Number(a.complet) - Number(b.complet) ||
      a.allumees / a.lecons.length - b.allumees / b.lecons.length ||
      a.matiere.localeCompare(b.matiere),
  );
}

/**
 * Le même habitant offre un trésor de plus chaque mois. Ceux du premier mois
 * gardent leur clé : des enfants les ont déjà posés sur leur île.
 */
function habitantDuMois(h: Habitant, mois: string): Habitant {
  if (mois === PREMIER_MOIS) return h;
  return { ...h, tresor: { ...h.tresor, cle: `${h.tresor.cle}-${mois}`, nom: `${h.tresor.nom} ${deMois(mois)}` } };
}

/** Tous les îlots, du mois en cours au premier mois. `aujourdhui` : « 2026-12-12 ». */
export function ilotsDeLArchipel<L extends LeconAGuider>(lecons: L[], aujourdhui: string): Ilot<L>[] {
  const mois = new Set(lecons.map((l) => (l.date ?? '').slice(0, 7)).filter((m) => m >= PREMIER_MOIS && m <= aujourdhui.slice(0, 7)));
  return [...mois].sort().reverse().flatMap((m) => ilotsDuMois(lecons, m));
}

/**
 * Sur combien de lanternes se comptent les terres à réveiller : celles du
 * premier mois. Les lanternes des mois suivants aident à les réveiller, mais
 * de nouveaux cours ne font jamais retomber une terre sous la mer.
 */
export function lanternesDesTerres<L extends LeconAGuider>(ilots: Ilot<L>[]): number {
  const compte = (l: Ilot<L>[]) => l.reduce((t, i) => t + i.lecons.length, 0);
  return compte(ilots.filter((i) => i.mois === PREMIER_MOIS)) || compte(ilots);
}

/** Ce que l'habitant dit, selon où en est son îlot. */
export function paroleDHabitant<L extends LeconAGuider>(i: Ilot<L>): string {
  const reste = i.lecons.length - i.allumees;
  if (i.complet) return `Toutes mes lanternes brillent grâce à toi ! Prends ${i.habitant.tresor.nom} ${i.habitant.tresor.emoji}, pose-le sur ton île.`;
  const titre = i.prochaine ? `« ${i.prochaine.title} »` : 'la prochaine leçon';
  if (i.allumees === 0)
    return `Bonjour ! Je suis ${i.habitant.nom}, ${i.habitant.metier}. Mon îlot est dans le noir : ${i.lecons.length} lanterne${i.lecons.length > 1 ? 's' : ''} à allumer. Commence par ${titre}.`;
  return `Merci ! ${i.allumees} lanterne${i.allumees > 1 ? 's' : ''} allumée${i.allumees > 1 ? 's' : ''}. Encore ${reste}, et je t’offre ${i.habitant.tresor.nom} ${i.habitant.tresor.emoji}. La prochaine : ${titre}.`;
}

/** Les trésors gagnés : un par îlot complet, plus ceux du défi des frères. */
export function tresorsGagnes<L extends LeconAGuider>(ilots: Ilot<L>[], paliersDesFreres: number): Tresor[] {
  const t: Tresor[] = [];
  const vus = new Set<string>();
  for (const i of ilots) {
    if (!i.complet) continue;
    // Deux îlots du même habitant donnent deux trésors : on les distingue.
    let cle = i.habitant.tresor.cle;
    let n = 2;
    while (vus.has(cle)) cle = `${i.habitant.tresor.cle}-${n++}`;
    vus.add(cle);
    const rang = n > 2 ? ` n°${n - 1}` : '';
    t.push({ ...i.habitant.tresor, cle, nom: i.habitant.tresor.nom + rang });
  }
  for (let p = 1; p <= paliersDesFreres; p++) t.push(tresorDuPalier(p));
  return t;
}

/** Le trésor que la fête n°p donne à chacun des frères. */
export function tresorDuPalier(p: number): Tresor {
  const tr = TRESORS_DES_FRERES[(p - 1) % TRESORS_DES_FRERES.length](p);
  const tour = Math.ceil(p / TRESORS_DES_FRERES.length);
  return tour > 1 ? { ...tr, nom: `${tr.nom} n°${tour}` } : tr;
}

// ── Le défi des frères ──────────────────────────────────────────────────────

/** Toutes les cinq lanternes allumées à deux, une fête et un trésor pour chacun. */
export const PALIER_DES_FRERES = 5;

const TRESORS_DES_FRERES: Array<(p: number) => Tresor> = [
  (p) => ({ cle: 'feu-' + p, nom: 'le feu d’artifice des frères', emoji: '🎆' }),
  (p) => ({ cle: 'arbre-' + p, nom: 'le grand fromager', emoji: '🌳' }),
  (p) => ({ cle: 'case-' + p, nom: 'la case des frères', emoji: '🛖' }),
  (p) => ({ cle: 'ballon-' + p, nom: 'le terrain de foot', emoji: '⚽' }),
];

export type DefiDesFreres = {
  miennes: number;
  siennes: number;
  ensemble: number;
  /** Paliers déjà atteints ensemble : chacun vaut une fête et un trésor sur chaque île. */
  paliers: number;
  prochainPalier: number;
  manque: number;
  /** Toutes les lanternes, des deux îles : au-delà, pas de fête possible. */
  possibles: number;
  /** La prochaine fête ne peut plus venir : il ne reste pas assez de lanternes. */
  fini: boolean;
};

/**
 * Le défi des frères : toutes les cinq lanternes allumées à deux, une fête.
 *
 * Le message ne doit jamais tourner en rond. Il disait « Encore 5, et c'est
 * la fête » juste après chaque palier, sans fête : les enfants croyaient que
 * le défi revenait au début. Il compte maintenant les fêtes gagnées, et dit
 * quand le mois n'a plus assez de lanternes pour en promettre une.
 */
export function defiDesFreres(miennes: number, siennes: number, possibles = Infinity): DefiDesFreres {
  const ensemble = miennes + siennes;
  const paliers = Math.floor(ensemble / PALIER_DES_FRERES);
  const prochainPalier = (paliers + 1) * PALIER_DES_FRERES;
  return {
    miennes,
    siennes,
    ensemble,
    paliers,
    prochainPalier,
    manque: prochainPalier - ensemble,
    possibles,
    fini: prochainPalier > possibles,
  };
}

const s = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/** Où en est le défi, en une phrase pour l'enfant. `nous` : « vous » sur sa page, « on » dans la bouche du frère. */
export function texteDuDefi(defi: DefiDesFreres, nous: 'vous' | 'on' = 'vous'): string {
  const gagnees = defi.paliers === 0 ? '' : `Déjà ${s(defi.paliers, 'fête')} gagnée${defi.paliers > 1 ? 's' : ''} ensemble ! `;
  if (defi.fini) {
    const reste = defi.possibles - defi.ensemble;
    return reste <= 0
      ? `${gagnees}Toutes les lanternes sont allumées : bravo à tous les deux !`
      : `${gagnees}Il reste ${s(reste, 'lanterne')} : pas assez pour une autre fête, mais chacune compte !`;
  }
  const fete = nous === 'vous' ? 'la fête sur vos deux îles' : 'la fête sur nos deux îles';
  return defi.paliers === 0
    ? `Encore ${s(defi.manque, 'lanterne')}, et c’est ${fete} : un trésor pour chacun !`
    : `${gagnees}Prochaine fête à ${defi.prochainPalier} lanternes : encore ${defi.manque}.`;
}

/** Ce que le frère dit en visite sur l'île : son mois, et un mot pour l'autre. */
export function paroleDuFrere(nom: string, siennes: number, total: number, defi: DefiDesFreres): string {
  const fait = total === 0 ? 'Je n’ai pas encore de lanterne.' : `J’ai allumé ${siennes} lanterne${siennes > 1 ? 's' : ''} sur ${total} dans l’archipel.`;
  return `${nom} : « ${fait} Ensemble on en a ${defi.ensemble}. ${texteDuDefi(defi, 'on')} »`;
}

/**
 * Les fêtes à montrer en arrivant sur l'île : celles gagnées depuis la
 * dernière vue. Chacune se fête une fois ; une lanterne perdue puis
 * rallumée ne refait pas la fête.
 */
export function fetesAMontrer(paliers: number, paliersVus: { mois: string; n: number } | undefined, mois = PREMIER_MOIS): number[] {
  const vus = paliersVus?.mois === mois ? paliersVus.n : 0;
  return Array.from({ length: Math.max(0, paliers - vus) }, (_, i) => vus + i + 1);
}
