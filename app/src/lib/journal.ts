import { supabase } from './supabase';
import { toutLire } from './toutLire';
import { poser, sortir, viderArmoire } from './armoire';

/**
 * Le journal d'un enfant, lu une fois puis seulement complété.
 *
 * Réponses, récompenses et manches ne font que s'ajouter : on n'y réécrit
 * rien. Chaque page les relisait pourtant en entier, et une seule réponse
 * d'enfant faisait retélécharger des mois d'historique, plusieurs fois.
 *
 * Ici la première lecture est complète, et les suivantes ne demandent que ce
 * qui est arrivé depuis. Tout le monde lit donc la même vérité, et elle reste
 * fraîche : chaque appel interroge la base, sauf si elle vient de répondre.
 *
 * Deux sécurités. La lecture recule de deux minutes, pour une ligne écrite
 * par un autre appareil et arrivée en retard. Et si une ligne connue manque
 * dans ces deux minutes (un essai nettoyé), tout se relit ; tout se relit
 * aussi chaque heure d'usage.
 *
 * Le journal se garde sur l'appareil d'une ouverture à l'autre. Cette copie
 * ne sert que si la base confirme, ligne pour ligne, le même nombre : sinon
 * tout se relit. Elle s'efface à la déconnexion.
 */

export type LigneReponse = {
  id: number;
  item_id: string;
  correct: boolean;
  created_at: string;
  answer: unknown;
  duration_ms: number | null;
};
export type LigneGain = { id: string; value: number | null; created_at: string };
export type LigneManche = {
  id: string;
  lesson_id: string;
  questions: number;
  justes: number;
  reussie: boolean;
  notions_ratees: string[];
  notions: string[];
  created_at: string;
};
type Tables = { attempts: LigneReponse; rewards: LigneGain; manches: LigneManche };
type Ligne = { id: number | string; created_at: string };

const COLONNES: Record<keyof Tables, string> = {
  attempts: 'id, item_id, correct, created_at, answer, duration_ms',
  rewards: 'id, value, created_at',
  manches: 'id, lesson_id, questions, justes, reussie, notions_ratees, notions, created_at',
};
const QUINZE_SECONDES = 15_000;
const UNE_HEURE = 3600_000;
const UN_MOIS = 30 * 24 * UNE_HEURE;
const RECUL = 2 * 60_000;

/** Ajoute les lignes reçues à celles qu'on a. `null` : une ligne a disparu, il faut tout relire. */
export function completer<T extends Ligne>(connues: T[], depuis: string, recues: T[]): T[] | null {
  const limite = Date.parse(depuis);
  let coupe = connues.length;
  while (coupe > 0 && Date.parse(connues[coupe - 1].created_at) >= limite) coupe--;
  const ids = new Set(recues.map((l) => l.id));
  if (connues.slice(coupe).some((l) => !ids.has(l.id))) return null;
  if (recues.length === connues.length - coupe) return connues;
  return [...connues.slice(0, coupe), ...recues];
}

type Copie = { colonnes: string; lignes: Ligne[]; complet: number };
type Etat = { lignes: Ligne[] | null; complet: number; lu: number; cours: Promise<Ligne[]> | null; version: number };
const etats = new Map<string, Etat>();
let version = 0;

/** Une ligne vient d'être écrite : une lecture déjà partie ne la voit peut-être pas. */
export function journalEcrit() {
  version += 1;
}
export function oublierJournal() {
  etats.clear();
  viderArmoire();
}

async function lire(table: keyof Tables, childId: string, etat: Etat): Promise<Ligne[]> {
  const cle = `${table}/${childId}`;
  const ranger = (lignes: Ligne[]) => {
    // Oubliée pendant la lecture (déconnexion) : rien ne retourne sur l'appareil.
    if (etats.get(cle) === etat && lignes !== etat.lignes)
      poser(cle, { colonnes: COLONNES[table], lignes, complet: etat.complet } satisfies Copie);
    return (etat.lignes = lignes);
  };
  let aConfirmer = false;
  if (!etat.lignes) {
    const copie = await sortir<Copie>(cle);
    if (copie?.colonnes === COLONNES[table] && copie.lignes.length > 0 && Date.now() - copie.complet < UN_MOIS) {
      etat.lignes = copie.lignes;
      etat.complet = Date.now();
      aConfirmer = true;
    }
  }
  const page = (depuis: string | null) => (de: number, a: number) => {
    let q = supabase.from(table).select(COLONNES[table]).eq('child_id', childId);
    if (depuis) q = q.gte('created_at', depuis);
    return q.order('created_at').order('id').range(de, a);
  };
  if (etat.lignes?.length && Date.now() - etat.complet < UNE_HEURE) {
    const depuis = new Date(Date.parse(etat.lignes[etat.lignes.length - 1].created_at) - RECUL).toISOString();
    const [recues, compte] = await Promise.all([
      toutLire<Ligne>(page(depuis), 1000, 1),
      aConfirmer
        ? supabase.from(table).select('id', { count: 'exact', head: true }).eq('child_id', childId).then((r) => r.count)
        : null,
    ]).catch((e) => {
      // Rien n'est confirmé : la copie ne doit pas passer pour vraie ensuite.
      if (aConfirmer) etat.lignes = null;
      throw e;
    });
    const suite = completer(etat.lignes, depuis, recues);
    if (suite && (!aConfirmer || compte === suite.length)) return ranger(suite);
  }
  // Le nombre de pages de la dernière fois : elles partent toutes ensemble.
  const memo = `journal-${table}-${childId}`;
  let vagues = 2;
  try {
    vagues = Math.min(12, Math.max(1, Math.ceil((Number(localStorage.getItem(memo) ?? 1500) + 50) / 1000)));
  } catch {
    // navigation privée : on part avec deux pages
  }
  const lignes = await toutLire<Ligne>(page(null), 1000, vagues);
  etat.complet = Date.now();
  etat.lignes = null;
  try {
    localStorage.setItem(memo, String(lignes.length));
  } catch {
    // rien : la prochaine lecture partira avec deux pages
  }
  return ranger(lignes);
}

/** Les lignes de l'enfant, de la plus ancienne à la plus récente. À ne pas modifier sur place. */
export function journal<K extends keyof Tables>(table: K, childId: string): Promise<Tables[K][]> {
  const cle = `${table}/${childId}`;
  const etat = etats.get(cle) ?? { lignes: null, complet: 0, lu: 0, cours: null, version: -1 };
  etats.set(cle, etat);
  // Lu à l'instant et rien d'écrit depuis : inutile de redemander.
  if (!etat.cours && etat.lignes && etat.version === version && Date.now() - etat.lu < QUINZE_SECONDES)
    return Promise.resolve(etat.lignes as Tables[K][]);
  if (!etat.cours || etat.version !== version) {
    const avant = etat.cours ?? Promise.resolve([]);
    etat.version = version;
    const moi: Promise<Ligne[]> = avant
      .catch(() => [])
      .then(async () => {
        const depart = Date.now();
        const lignes = await lire(table, childId, etat);
        etat.lu = depart;
        return lignes;
      })
      .finally(() => {
        if (etat.cours === moi) etat.cours = null;
      });
    etat.cours = moi;
  }
  return etat.cours as Promise<Tables[K][]>;
}
