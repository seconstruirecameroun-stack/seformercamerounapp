import { dehydrate, hydrate, type QueryClient } from '@tanstack/react-query';

import { oublierJournal } from './journal';
import { oublierEcritures } from './ecritures';
import { oublierLecons } from './dashboard';
import { oublierNotions } from './paliers';

/**
 * La mémoire des pages : ce que la base a répondu se garde sur l'appareil.
 *
 * Une lecture de la base prend une demi-seconde au Cameroun, et l'accueil
 * d'un enfant en demande plusieurs. À la visite suivante, la page s'ouvre
 * donc tout de suite avec ce qu'on savait, pendant que la base répond ; elle
 * se met à jour toute seule, sans écran d'attente.
 *
 * Seulement une liste choisie : jamais une séance de questions, une dette de
 * l'aventure ou le rapport du parent, qui doivent être lus frais ou restent
 * derrière le code. La mémoire appartient à un compte et à une version de
 * l'app : elle s'efface à la déconnexion, et une mise à jour repart de zéro,
 * pour qu'une page neuve ne lise jamais des données d'une ancienne forme.
 */

const CLE = 'memoire-pages';
const GARDEES = new Set([
  'tableau',
  'children',
  'child',
  'child-rang',
  'compositions',
  'fratrie',
  'enfant-prenom',
  'seances-ile',
  'lesson-bundle',
  'images',
  'points',
  'manches',
  'aventure-enfant',
  'aventure-lecons',
  'pont',
  'fiches',
  'amis',
  'classes',
]);
const SEPT_JOURS = 7 * 24 * 3600 * 1000;
/** Au-delà, on ne garde que l'essentiel : le navigateur plafonne vers cinq millions de caractères. */
const PLAFOND = 2_000_000;

type Boite = { version: string; compte: string; etat: ReturnType<typeof dehydrate> };

// JSON ne connaît ni Map ni Set : ils passent par une petite étiquette.
const emballer = (_: string, v: unknown) =>
  v instanceof Map ? { $map: [...v] } : v instanceof Set ? { $set: [...v] } : v;
const deballer = (_: string, v: unknown) => {
  if (v && typeof v === 'object') {
    if ('$map' in v) return new Map((v as { $map: [unknown, unknown][] }).$map);
    if ('$set' in v) return new Set((v as { $set: unknown[] }).$set);
  }
  return v;
};

export function ecrireBoite(b: Boite): string {
  return JSON.stringify(b, emballer);
}
export function lireBoite(brut: string | null, version: string, compte: string): Boite | null {
  if (!brut) return null;
  try {
    const b = JSON.parse(brut, deballer) as Boite;
    return b.version === version && b.compte === compte && Array.isArray(b.etat?.queries) ? b : null;
  } catch {
    return null;
  }
}

export function oublier(client?: QueryClient) {
  client?.clear();
  oublierJournal();
  oublierEcritures();
  oublierLecons();
  oublierNotions();
  if ('caches' in window) void caches.delete('klassamy-images').catch(() => {});
  try {
    localStorage.removeItem(CLE);
  } catch {
    // navigation privée : rien n'était gardé
  }
}

/** Remplit la mémoire avant le premier affichage, puis la tient à jour. */
export function brancherMemoire(client: QueryClient, version: string, compteActuel: () => string | null) {
  const compte = compteActuel();
  if (!compte) oublierJournal();
  try {
    const b = compte ? lireBoite(localStorage.getItem(CLE), version, compte) : null;
    if (b) {
      const limite = Date.now() - SEPT_JOURS;
      hydrate(client, { ...b.etat, queries: b.etat.queries.filter((q) => q.state.dataUpdatedAt > limite) });
    } else localStorage.removeItem(CLE);
  } catch {
    // Une mémoire illisible ne doit jamais empêcher l'app de s'ouvrir.
  }

  let attente: ReturnType<typeof setTimeout> | undefined;
  const garder = () => {
    clearTimeout(attente);
    attente = undefined;
    const qui = compteActuel();
    if (!qui) return;
    const photo = (sansLecons: boolean) =>
      ecrireBoite({
        version,
        compte: qui,
        etat: dehydrate(client, {
          shouldDehydrateMutation: () => false,
          shouldDehydrateQuery: (q) =>
            q.state.status === 'success' &&
            q.state.data !== undefined &&
            GARDEES.has(String(q.queryKey[0])) &&
            !(sansLecons && (q.queryKey[0] === 'lesson-bundle' || q.queryKey[0] === 'images')),
        }),
      });
    try {
      let texte = photo(false);
      if (texte.length > PLAFOND) texte = photo(true);
      if (texte.length <= PLAFOND) localStorage.setItem(CLE, texte);
      else localStorage.removeItem(CLE);
    } catch {
      // plus de place : la prochaine visite attendra la base, comme avant
    }
  };
  client.getQueryCache().subscribe((e) => {
    if (e.type !== 'updated' || e.action.type !== 'success' || !GARDEES.has(String(e.query.queryKey[0]))) return;
    // Au calme, et pas à chaque réponse : tout réécrire prend du temps à un petit téléphone.
    attente ??= setTimeout(() => {
      if ('requestIdleCallback' in window) requestIdleCallback(garder, { timeout: 4000 });
      else garder();
    }, 3000);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && attente) garder();
  });
}
