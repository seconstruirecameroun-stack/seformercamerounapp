import { useSyncExternalStore } from 'react';
import type { QueryClient } from '@tanstack/react-query';
import { supabase } from './supabase';
import { importerCours, reduire, trierFichiers } from './import';
import { lireEnvoi } from './lecture';
import { regarder, type Defaut } from './nettete';

/**
 * Les pages prises, et les envois en route.
 *
 * Ils vivent hors des écrans : un envoi continue pendant que le parent
 * photographie le cours suivant, relit une autre leçon ou revient en arrière.
 * Une coupure garde les pages et reprend à la première qui manque.
 */

export type PagePrise = { id: string; fichier: File; url: string | null; defaut: Defaut };

export type Envoi = {
  id: string;
  childId: string;
  prenom: string;
  pages: PagePrise[];
  /** Les pages arrivées au serveur. */
  faites: number;
  etat: 'envoi' | 'panne' | 'lecture' | 'fini';
  message: string | null;
};

let envois: Envoi[] = [];
let brouillon: PagePrise[] = [];
const abonnes = new Set<() => void>();
const dire = () => abonnes.forEach((f) => f());
const abonner = (f: () => void) => {
  abonnes.add(f);
  return () => void abonnes.delete(f);
};

export const useEnvois = () => useSyncExternalStore(abonner, () => envois);
export const useBrouillon = () => useSyncExternalStore(abonner, () => brouillon);

export function poserBrouillon(suite: PagePrise[]) {
  const gardes = new Set(suite.map((p) => p.url));
  for (const p of brouillon) if (p.url && !gardes.has(p.url)) URL.revokeObjectURL(p.url);
  brouillon = suite;
  dire();
}

/** Réduit, trie et regarde les photos dès la prise : un refus se dit là, pas après l'envoi. */
export async function preparerPages(fichiers: File[]) {
  const reduits: File[] = [];
  for (const f of fichiers) reduits.push(await reduire(f));
  const { acceptes, refuses } = trierFichiers(reduits);
  const pages: PagePrise[] = [];
  for (const fichier of acceptes) {
    pages.push({
      id: crypto.randomUUID(),
      fichier,
      url: fichier.type.startsWith('image/') ? URL.createObjectURL(fichier) : null,
      defaut: await regarder(fichier),
    });
  }
  return { pages, refuses };
}

const changer = (id: string, p: Partial<Envoi>) => {
  envois = envois.map((e) => (e.id === id ? { ...e, ...p } : e));
  dire();
};

/** Un envoi à la fois : deux en même temps se gênent sur une petite connexion. */
let file: Promise<void> = Promise.resolve();

export function envoyerPages(qc: QueryClient, e: { childId: string; prenom: string; pages: PagePrise[] }): string {
  const id = crypto.randomUUID();
  envois = [{ ...e, id, faites: 0, etat: 'envoi', message: null }, ...envois];
  // Les pages quittent le brouillon sans perdre leur aperçu.
  brouillon = [];
  dire();
  file = file.then(() => faire(qc, id));
  return id;
}

export function reprendreEnvoi(qc: QueryClient, id: string) {
  if (envois.find((e) => e.id === id)?.etat !== 'panne') return;
  changer(id, { etat: 'envoi', message: null });
  file = file.then(() => faire(qc, id));
}

const rafraichir = (qc: QueryClient) =>
  Promise.all(
    ['documents', 'validation', 'compte', 'guide'].map((cle) => qc.invalidateQueries({ queryKey: [cle] })),
  );

async function faire(qc: QueryClient, id: string) {
  const e = envois.find((x) => x.id === id);
  if (!e) return;
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error && !data.user) throw error;
    if (!data.user) throw new Error('Session expirée, reconnectez-vous.');
    await importerCours({
      parentId: data.user.id,
      childId: e.childId,
      subjectId: null,
      taughtOn: null,
      kind: 'cours',
      fichiers: e.pages.map((p) => p.fichier),
      reprise: { batchId: id, deja: e.faites },
      onProgress: (fait, _total, phase) => phase === 'envoi' && changer(id, { faites: fait }),
    });
  } catch (err) {
    changer(id, { etat: 'panne', message: err instanceof Error ? err.message : String(err) });
    return;
  }
  changer(id, { etat: 'lecture' });
  // La lecture n'occupe pas la file : le cours suivant peut partir.
  void lire(qc, id);
}

async function lire(qc: QueryClient, id: string) {
  void rafraichir(qc);
  let message: string | null = null;
  try {
    await lireEnvoi(id);
  } catch (err) {
    message = err instanceof Error && err.message.startsWith('Vos nouvelles leçons') ? err.message : null;
  }
  await rafraichir(qc);
  for (const p of envois.find((x) => x.id === id)?.pages ?? []) if (p.url) URL.revokeObjectURL(p.url);
  // La base dit la suite : lu, échoué, ou encore en lecture.
  changer(id, { etat: 'fini', message, pages: [] });
}

let branche = false;
/** Une fois par visite, dès que le parent prend des photos. */
export function brancherEnvois(qc: QueryClient) {
  if (branche) return;
  branche = true;
  window.addEventListener('online', () => envois.forEach((e) => reprendreEnvoi(qc, e.id)));
  // Fermer pendant l'envoi perdrait les pages restantes ; après, plus rien à craindre.
  window.addEventListener('beforeunload', (ev) => {
    if (brouillon.length > 0 || envois.some((e) => e.etat === 'envoi' || e.etat === 'panne')) ev.preventDefault();
  });
  supabase.auth.onAuthStateChange((evenement) => {
    if (evenement !== 'SIGNED_OUT') return;
    envois = [];
    brouillon = [];
    dire();
  });
}
