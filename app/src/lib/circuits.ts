/**
 * Les cinq circuits de l'aventure.
 *
 * Le Grand Tour mélange toutes les matières ; les quatre autres ont chacun
 * les leurs, un décor et un guide. Ce sont les mêmes lieux et les mêmes
 * personnages que dans l'archipel : l'enfant n'a qu'un monde à apprendre.
 *
 * Les règles de la course ne changent pas d'un circuit à l'autre : trente
 * barrières, trois cœurs. Seuls changent les questions et le paysage.
 *
 * Les noms viennent de docs/noms-et-espaces.md. Tout ici est pur, et vérifié
 * par circuits.verif.ts.
 */
import { HABITANTS } from './archipel';
import { pouvoirDeLaMatiere, type Pouvoir } from './ile';
import { ASSEZ_DE_COURS, moisAJouer } from './mois';
import type { SorteDeBloc, SorteDeTrou } from './aventure';

export type CleCircuit = 'tour' | 'marche' | 'contes' | 'plantation' | 'chefferie';

export type Circuit = {
  cle: CleCircuit;
  nom: string;
  /** Les matières, dites à l'enfant. */
  matieres: string;
  /** Les trois étapes, dix barrières chacune. */
  etapes: [string, string, string];
  guide: string;
  /** Le personnage du guide, le même que sur son îlot. */
  personnage: number;
  parole: string;
  /** La phrase quand les trente barrières sont ouvertes. */
  victoire: string;
  /** Ce qu'on saute à chaque étape. */
  blocs: [SorteDeBloc[], SorteDeBloc[], SorteDeBloc[]];
  trous: [SorteDeTrou, SorteDeTrou, SorteDeTrou];
};

export const CIRCUITS: Record<CleCircuit, Circuit> = {
  tour: {
    cle: 'tour',
    nom: 'Le Grand Tour',
    matieres: 'Toutes tes matières',
    etapes: ['La forêt', 'La savane', 'Le mont Cameroun'],
    guide: HABITANTS.autre.nom,
    personnage: 4,
    parole: 'Toutes tes matières sur un seul chemin. Tu montes avec moi ?',
    victoire: 'Tu as atteint le sommet !',
    blocs: [
      ['rocher', 'tronc', 'serpent'],
      ['buisson', 'termitiere', 'phacochere'],
      ['rocher', 'boule', 'termitiere'],
    ],
    trous: ['eau', 'boue', 'crevasse'],
  },
  marche: {
    cle: 'marche',
    nom: 'Le Grand Marché',
    matieres: 'Maths et informatique',
    etapes: ['Les étals de fruits', 'L’allée des tissus', 'La grande balance'],
    guide: HABITANTS.batisseur.nom,
    personnage: 0,
    parole: 'Aide-moi à traverser le marché. Chaque barrière te pose une question !',
    victoire: 'Tu as traversé tout le marché !',
    blocs: [
      ['panier', 'canari', 'poule'],
      ['sac', 'panier', 'poule'],
      ['sac', 'canari', 'poule'],
    ],
    trous: ['boue', 'boue', 'eau'],
  },
  contes: {
    cle: 'contes',
    nom: 'L’Arbre à contes',
    matieres: 'Français et anglais',
    etapes: ['La clairière', 'Le sentier des lianes', 'Le grand arbre'],
    guide: HABITANTS.parole.nom,
    personnage: 1,
    parole: 'Viens écouter les mots. Réponds juste, et l’histoire continue !',
    victoire: 'Tu connais toute l’histoire !',
    blocs: [
      ['tronc', 'tambour', 'serpent'],
      ['tambour', 'rocher', 'serpent'],
      ['tambour', 'tronc', 'serpent'],
    ],
    trous: ['eau', 'eau', 'crevasse'],
  },
  plantation: {
    cle: 'plantation',
    nom: 'La Plantation',
    matieres: 'Sciences et agriculture',
    etapes: ['La pépinière', 'Les cacaoyers', 'Le séchoir'],
    guide: HABITANTS.mainVerte.nom,
    personnage: 2,
    parole: 'Viens voir pousser le cacao. Réponds juste, et la route s’ouvre !',
    victoire: 'Toute la récolte est rentrée !',
    blocs: [
      ['panier', 'rocher', 'poule'],
      ['panier', 'tronc', 'serpent'],
      ['sac', 'panier', 'phacochere'],
    ],
    trous: ['boue', 'eau', 'boue'],
  },
  chefferie: {
    cle: 'chefferie',
    nom: 'La Chefferie',
    matieres: 'Histoire, géo et civisme',
    etapes: ['Le chemin des cases', 'La grande cour', 'Le palais'],
    guide: HABITANTS.explorateur.nom,
    personnage: 3,
    parole: 'Les anciens ont beaucoup à raconter. Te souviens-tu de tes leçons ?',
    victoire: 'Tu es entré au palais !',
    blocs: [
      ['canari', 'rocher', 'poule'],
      ['tambour', 'canari', 'phacochere'],
      ['tambour', 'canari', 'termitiere'],
    ],
    trous: ['boue', 'boue', 'crevasse'],
  },
};

export const ORDRE_DES_CIRCUITS: CleCircuit[] = ['tour', 'marche', 'contes', 'plantation', 'chefferie'];

/** Le circuit d'une adresse ; null si elle n'en nomme aucun. */
export function circuitDe(cle: string | undefined): Circuit | null {
  return ORDRE_DES_CIRCUITS.includes(cle as CleCircuit) ? CIRCUITS[cle as CleCircuit] : null;
}

const DU_POUVOIR: Record<Pouvoir, CleCircuit> = {
  batisseur: 'marche',
  parole: 'contes',
  mainVerte: 'plantation',
  explorateur: 'chefferie',
};

/** Le circuit d'une matière. Une matière inconnue ne se joue qu'au Grand Tour. */
export function circuitDeLaMatiere(matiere: string): CleCircuit {
  const p = pouvoirDeLaMatiere(matiere);
  return p ? DU_POUVOIR[p] : 'tour';
}

/** Un circuit n'a que quelques matières : moins de cours lui suffisent. */
const ASSEZ_POUR_UN_CIRCUIT = 5;

/**
 * Les cours dont un circuit tire ses questions : les siens, les plus récents
 * d'abord (voir moisAJouer). Un circuit qui a peu de cours ce mois-ci remonte
 * plus loin que le Grand Tour, au lieu de reposer les mêmes questions.
 */
export function leconsDuCircuit<L extends { matiere: string; date: string | null }>(lecons: L[], cle: CleCircuit, aujourdhui: string): L[] {
  const siennes = cle === 'tour' ? lecons : lecons.filter((l) => circuitDeLaMatiere(l.matiere) === cle);
  const mois = moisAJouer(siennes.map((l) => l.date), aujourdhui, cle === 'tour' ? ASSEZ_DE_COURS : ASSEZ_POUR_UN_CIRCUIT);
  return siennes.filter((l) => mois.some((m) => l.date?.startsWith(m)));
}

/** Les barrières ouvertes dans chacune des trois étapes, d'après le meilleur parcours. */
export function etapesFaites(portes: number, parEtape = 10): [number, number, number] {
  const dans = (k: number) => Math.max(0, Math.min(parEtape, portes - k * parEtape));
  return [dans(0), dans(1), dans(2)];
}
