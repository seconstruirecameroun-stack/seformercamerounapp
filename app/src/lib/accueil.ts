/**
 * Où en est un nouveau parent.
 *
 * L'étape se déduit de la base : on ne redemande pas ce qui est fait. Le
 * téléphone ne garde qu'une chose, pour ce compte : le parcours est commencé,
 * ou le parent l'a quitté (terminé, ou « plus tard »).
 */

export type EtatAccueil = 'encours' | 'quitte';
export type Etape = 'bienvenue' | 'enfant' | 'cours' | 'relire' | 'pret';
/** Les étapes que le parent voit avancer, après l'écran de bienvenue. */
export const ETAPES: Etape[] = ['enfant', 'cours', 'relire', 'pret'];

const cle = (parent: string) => 'klassamy.accueil.' + parent;

export function etatAccueil(parent: string | undefined): EtatAccueil | null {
  if (!parent) return null;
  try {
    const v = localStorage.getItem(cle(parent));
    return v === 'encours' || v === 'quitte' ? v : null;
  } catch {
    return null;
  }
}

export function noterAccueil(parent: string | undefined, etat: EtatAccueil) {
  if (!parent) return;
  try {
    localStorage.setItem(cle(parent), etat);
  } catch {
    /* stockage bloqué : le parcours se proposera de nouveau, sans rien perdre */
  }
}

/** Une lecture plus ancienne que cela ne finira plus : on propose une autre photo. */
export const LECTURE_MAX = 7 * 60_000;

export type Avancement = {
  enfants: number;
  publiees: number;
  aRelire: number;
  /** L'heure du dernier envoi de photos. */
  dernierEnvoi: string | null;
};

export function lectureEnCours(a: Avancement, maintenant: number): boolean {
  return a.aRelire === 0 && a.dernierEnvoi !== null && maintenant - Date.parse(a.dernierEnvoi) < LECTURE_MAX;
}

/** L'étape où reprendre. */
export function etapeDe(a: Avancement, maintenant: number): Etape {
  if (a.enfants === 0) return 'bienvenue';
  if (a.publiees > 0) return 'pret';
  if (a.aRelire > 0 || lectureEnCours(a, maintenant)) return 'relire';
  return 'cours';
}
