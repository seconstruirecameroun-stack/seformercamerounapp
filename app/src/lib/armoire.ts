/**
 * Une petite armoire sur l'appareil (IndexedDB), pour le journal d'un enfant.
 * Tout y est facultatif : absente ou cassée, l'app lit la base comme avant.
 */
const NOM = 'klassamy';
const RAYON = 'journal';
let porte: Promise<IDBDatabase> | null = null;

function ouvrir(): Promise<IDBDatabase> {
  porte ??= new Promise<IDBDatabase>((oui, non) => {
    const r = indexedDB.open(NOM, 1);
    r.onupgradeneeded = () => void r.result.createObjectStore(RAYON);
    r.onsuccess = () => oui(r.result);
    r.onerror = () => non(r.error);
    r.onblocked = () => non(new Error('armoire occupée'));
  });
  porte.catch(() => (porte = null));
  return porte;
}

async function faire<T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T | null> {
  try {
    const db = await ouvrir();
    return await new Promise<T>((oui, non) => {
      const t = db.transaction(RAYON, mode);
      const r = f(t.objectStore(RAYON));
      t.oncomplete = () => oui(r.result);
      t.onerror = t.onabort = () => non(t.error);
    });
  } catch {
    return null;
  }
}

/** Jamais plus d'une seconde : une armoire coincée ne doit pas retenir la page. */
export function sortir<T>(cle: string): Promise<T | null> {
  return Promise.race([
    faire<T>('readonly', (s) => s.get(cle) as IDBRequest<T>).then((v) => v ?? null),
    new Promise<null>((z) => setTimeout(() => z(null), 1000)),
  ]);
}
export const poser = (cle: string, valeur: unknown) => void faire('readwrite', (s) => s.put(valeur, cle));
export const viderArmoire = () => void faire('readwrite', (s) => s.clear());
