/**
 * La file des réponses à enregistrer.
 *
 * L'enfant voit « Bravo ! » tout de suite ; sa réponse s'enregistre derrière.
 * Elle passait avant par quatre allers-retours avec la base, et il attendait
 * deux secondes devant une page figée.
 *
 * Une écriture qui échoue reste en tête de file : la réponse suivante la
 * reprend d'abord, et n'est pas acceptée tant qu'elle n'est pas passée. Une
 * coupure peut donc coûter une réponse, jamais une séance entière. Elle
 * repart aussi toute seule : au retour du réseau, et toutes les dix secondes.
 */
type Travail = () => Promise<unknown>;
const file: Travail[] = [];
let cours: Promise<void> | null = null;
let reessai: ReturnType<typeof setTimeout> | undefined;

// Une réponse attend-elle le réseau ? Le bandeau de l'enfant le lit.
let enPanne = false;
const abonnes = new Set<() => void>();
function dire(p: boolean) {
  if (p === enPanne) return;
  enPanne = p;
  for (const f of abonnes) f();
}
export const suivrePanne = (f: () => void) => {
  abonnes.add(f);
  return () => void abonnes.delete(f);
};
export const lirePanne = () => enPanne;

if (typeof window !== 'undefined') window.addEventListener('online', () => void toutEcrire().catch(() => {}));

/** Attend que tout soit écrit. Rejette si la tête de file ne passe pas. */
export function toutEcrire(): Promise<void> {
  if (cours) return cours;
  if (file.length === 0) return Promise.resolve();
  clearTimeout(reessai);
  const moi = vider().then(
    () => {
      cours = null;
      dire(false);
    },
    (e) => {
      cours = null;
      dire(!(e as { code?: string } | null)?.code);
      reessai = setTimeout(() => void toutEcrire().catch(() => {}), 10_000);
      throw e;
    },
  );
  cours = moi;
  return moi;
}

async function vider() {
  while (file.length > 0) {
    const tete = file[0];
    await tete();
    // La file a pu être oubliée pendant l'écriture (déconnexion).
    if (file[0] === tete) file.shift();
  }
}

/** Ajoute une écriture, et attend qu'elle soit passée. */
export async function confier(travail: Travail): Promise<void> {
  file.push(travail);
  // Une vidange presque finie peut ne pas l'avoir vue : on repasse tant qu'elle attend.
  while (file.includes(travail)) await toutEcrire();
}

/** Une coupure a son bandeau, et se répare seule : seul un refus de la base se dit dans la page. */
export const direSiRefus = (dire: (e: unknown) => void) => (e: unknown) => {
  if ((e as { code?: string } | null)?.code) dire(e);
};

export function oublierEcritures() {
  file.length = 0;
  clearTimeout(reessai);
  dire(false);
}

/** Une coupure de réseau se retente ; un refus de la base, jamais. */
export async function avecReprise<T extends { error: unknown }>(f: () => PromiseLike<T>, essais = 3): Promise<T> {
  for (let i = 1; ; i++) {
    const r = await f();
    const code = (r.error as { code?: string } | null)?.code;
    if (!r.error || code || i >= essais) return r;
    await new Promise((z) => setTimeout(z, 500 * 2 ** i));
  }
}

type Ecoute = (childId: string) => void;
const ecoutes = new Set<Ecoute>();
/** Prévient que le journal d'un enfant a grandi (voir main.tsx). */
export function quandEcrit(f: Ecoute) {
  ecoutes.add(f);
}
export function annoncerEcriture(childId: string) {
  for (const f of ecoutes) f(childId);
}
