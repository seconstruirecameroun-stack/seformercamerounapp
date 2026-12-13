import { planchesDe } from './chantier';
import { journal } from './journal';

/** Les planches de la famille. Une seule clé pour tous : les frères lisent le même pont. */
export function requetePont(enfants: string[]) {
  const equipe = [...enfants].sort();
  return {
    queryKey: ['pont', ...equipe],
    queryFn: async () =>
      planchesDe(await Promise.all(equipe.map(async (enfant) => ({ enfant, reponses: await journal('attempts', enfant) })))),
  };
}
