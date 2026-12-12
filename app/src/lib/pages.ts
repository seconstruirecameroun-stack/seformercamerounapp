import { lazy, type ComponentType } from 'react';

/**
 * Les pages, chacune dans son paquet.
 *
 * Elles partaient toutes ensemble : il fallait télécharger l'île, l'aventure
 * et l'espace parent pour lire l'accueil. Chaque page arrive maintenant
 * seule, et les autres se chargent en silence pendant que l'on regarde la
 * première : au moment où l'on touche un bouton, la page est déjà là.
 */
type Charger = () => Promise<{ default: ComponentType }>;
const CHARGEURS = {
  login: () => import('../pages/Login'),
  confidentialite: () => import('../pages/Confidentialite'),
  parent: () => import('../pages/parent/ParentSpace'),
  fiche: () => import('../pages/parent/FicheEnfant'),
  nouvelleCompo: () => import('../pages/parent/NouvelleComposition'),
  ecole: () => import('../pages/child/ChildHome'),
  lecon: () => import('../pages/child/ChildSpace'),
  matiere: () => import('../pages/child/Matiere'),
  compo: () => import('../pages/child/Compo'),
  composition: () => import('../pages/child/Composition'),
  espaceIle: () => import('../pages/child/EspaceIle'),
  ile: () => import('../pages/child/MonIle'),
  archipel: () => import('../pages/child/Archipel'),
  circuits: () => import('../pages/child/Circuits'),
  aventure: () => import('../pages/child/Aventure'),
  maCase: () => import('../pages/child/MaCase'),
  personnage: () => import('../pages/child/Personnage'),
} satisfies Record<string, Charger>;
type Page = keyof typeof CHARGEURS;

export const PAGES = Object.fromEntries(
  Object.entries(CHARGEURS).map(([nom, charger]) => [nom, lazy(charger as Charger)]),
) as Record<Page, ReturnType<typeof lazy<ComponentType>>>;

/** Quel paquet ouvre cette adresse ; null pour l'accueil, toujours chargé. */
export function pageDe(chemin: string): Page | null {
  if (chemin.startsWith('/connexion')) return 'login';
  if (chemin.startsWith('/confidentialite')) return 'confidentialite';
  if (/^\/parent\/enfant\/[^/]+\/composition/.test(chemin)) return 'nouvelleCompo';
  if (/^\/parent\/enfant\//.test(chemin)) return 'fiche';
  if (chemin.startsWith('/parent')) return 'parent';
  const m = /^\/enfant\/[^/]+(?:\/([^/]+))?/.exec(chemin);
  if (!m) return null;
  // /aventure choisit le circuit, /aventure/:circuit y court.
  if (/\/aventure\/[^/]+/.test(chemin)) return 'aventure';
  const suites: Record<string, Page> = {
    lecon: 'lecon',
    matiere: 'matiere',
    compo: 'compo',
    composition: 'composition',
    'mon-ile': 'espaceIle',
    ile: 'ile',
    archipel: 'archipel',
    aventure: 'circuits',
    case: 'maCase',
    personnage: 'personnage',
  };
  return m[1] ? (suites[m[1]] ?? null) : 'ecole';
}

const rien = () => {};

/** Charge le paquet d'une adresse sans attendre qu'on y soit. */
export function avancerPage(chemin: string) {
  const p = pageDe(chemin);
  if (p) CHARGEURS[p]().catch(rien);
}

/**
 * Les autres pages, une par une, quand l'appareil n'a rien de mieux à faire.
 * Jamais si la personne économise ses données.
 */
export function avancerLeReste(connecte: boolean) {
  const reseau = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (reseau?.saveData || /2g/.test(reseau?.effectiveType ?? '')) return;
  const suite: Page[] = connecte
    ? ['ecole', 'lecon', 'matiere', 'espaceIle', 'compo', 'maCase', 'circuits', 'aventure', 'ile', 'archipel', 'personnage', 'composition', 'parent']
    : ['login'];
  const auRepos = (f: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(f, { timeout: 3000 }) : setTimeout(f, 300));
  const une = () => {
    const p = suite.shift();
    if (p) CHARGEURS[p]().then(() => auRepos(une), rien);
  };
  auRepos(une);
}

/**
 * Une mise en ligne retire les anciens paquets : une app restée ouverte ne
 * les trouve plus. On repart alors sur la version neuve, une seule fois.
 */
export function reprendreApresMiseEnLigne() {
  window.addEventListener('vite:preloadError', () => {
    try {
      const dernier = Number(sessionStorage.getItem('reprise') ?? 0);
      if (Date.now() - dernier < 20_000) return;
      sessionStorage.setItem('reprise', String(Date.now()));
    } catch {
      return;
    }
    if (!navigator.onLine) return;
    const repartir = () => window.location.reload();
    ('caches' in window ? caches.delete('klassamy-page') : Promise.resolve()).then(repartir, repartir);
  });
}
