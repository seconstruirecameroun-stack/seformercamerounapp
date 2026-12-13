import { ILE_ARRIVEE, minutesParJour } from './ile';
import { journal } from './journal';

/** Les minutes de travail de chaque jour depuis l'arrivée de l'île. L'onglet Île les lit en avance. */
export const requeteSeances = (childId: string, jour: string) => ({
  queryKey: ['seances-ile', childId, jour],
  queryFn: async () =>
    minutesParJour((await journal('attempts', childId)).filter((r) => r.created_at >= ILE_ARRIVEE).map((r) => r.created_at)),
});
