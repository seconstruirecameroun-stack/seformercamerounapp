import { supabase } from './supabase';
import { ileGardeeValide, type IleGardee } from './ile';

/**
 * L'île gardée en base (table `iles`), le navigateur n'en gardant qu'une
 * copie. Le 6 décembre, le navigateur a été remis à zéro et les deux îles
 * sont reparties de rien : cela ne doit plus arriver.
 *
 * Une base injoignable, ou une table pas encore créée, ne casse rien : la
 * copie du navigateur continue de servir, et l'île se renvoie à la
 * prochaine écriture.
 */

export async function lireIleEnBase(childId: string): Promise<IleGardee | null> {
  const { data, error } = await supabase.from('iles').select('etat').eq('child_id', childId).maybeSingle();
  if (error || !data) return null;
  return ileGardeeValide((data as { etat: unknown }).etat);
}

export async function ecrireIleEnBase(childId: string, g: IleGardee): Promise<boolean> {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return false;
  const { error } = await supabase
    .from('iles')
    .upsert({ child_id: childId, parent_id: u.user.id, etat: g, updated_at: new Date().toISOString() }, { onConflict: 'child_id' });
  return !error;
}

/**
 * Deux copies de la même île : celle de la base et celle du navigateur.
 *
 * On garde celle qui a le plus travaillé : le plus de maisons, de champs,
 * de trésors, de cristaux gagnés. Le même jour, le temps joué est le plus
 * grand des deux — on ne regagne pas de ticket en changeant d'appareil.
 */
export function fusionner(base: IleGardee | null, locale: IleGardee | null, jour: string): IleGardee | null {
  if (!base) return locale;
  if (!locale) return base;
  const poids = (g: IleGardee) =>
    g.cases.join('').replace(/[^HFo]/g, '').length * 10 + (g.decorations?.length ?? 0) * 5 + (g.cristauxBonus ?? 0);
  const garde = poids(locale) > poids(base) ? locale : base;
  const joue = (g: IleGardee) => (g.jour === jour ? g.secondesJouees : 0);
  return { ...garde, jour, secondesJouees: Math.max(joue(base), joue(locale)), guideVu: base.guideVu || locale.guideVu };
}
