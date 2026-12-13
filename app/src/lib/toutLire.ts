/**
 * Lire TOUTES les lignes d'une requête, page après page.
 *
 * Supabase ne renvoie jamais plus d'un nombre fixe de lignes par requête
 * (mille, par défaut), et il le fait SANS ERREUR : la liste arrive
 * simplement tronquée. Pour le journal d'un enfant qui répond tous les
 * jours, c'est une question de semaines. Passé ce seuil :
 *
 *   le rapport du parent, qui lit les réponses de la plus ancienne à la plus
 *   récente, ne voyait plus que les mille premières — toute l'activité
 *   récente disparaissait ;
 *
 *   le tableau de bord comptait mal les bonnes réponses, et une étape
 *   franchie pouvait s'afficher comme à faire ;
 *
 *   le total d'étoiles, fait de la somme des récompenses, plafonnait.
 *
 * `page` reçoit les bornes de la tranche à lire (incluses) et rend la
 * requête bornée par `.range(de, a)`. La requête doit être TRIÉE sur une
 * clé stable : sans ordre, deux pages peuvent se recouvrir ou laisser un
 * trou.
 *
 * Les pages partent par vagues, en même temps : deux (ou `premiereVague`), puis quatre. Une par
 * une, un journal de trois mille réponses coûtait quatre allers-retours
 * d'une demi-seconde, et l'accueil de l'enfant attendait.
 *
 * Aucune ligne n'est sautée pour autant. Si une page arrive incomplète alors
 * que la suivante ne l'est pas, ou si elle s'arrête sur un compte rond (la
 * marque d'un serveur qui plafonne plus bas), on reprend une par une, du
 * nombre de lignes réellement reçues, jusqu'à une page vide.
 */
export async function toutLire<T>(
  page: (de: number, a: number) => PromiseLike<{ data: unknown; error: unknown }>,
  taille = 1000,
  premiereVague = 2,
): Promise<T[]> {
  const sortie: T[] = [];
  const lire = async (de: number) => {
    const { data, error } = await page(de, de + taille - 1);
    if (error) throw error;
    return (data ?? []) as T[];
  };

  let de = 0;
  // Une borne de sécurité : jamais plus de cent pages, quoi qu'il arrive.
  for (let pages = premiereVague; de < taille * 100; pages = 4) {
    const lots = await Promise.all(Array.from({ length: pages }, (_, i) => lire(de + i * taille)));
    for (let i = 0; i < lots.length; i++) {
      sortie.push(...lots[i]);
      de += lots[i].length;
      if (lots[i].length === taille) continue;
      const suite = lots[i + 1];
      const plafonne = (suite?.length ?? 0) > 0 || (lots[i].length > 0 && lots[i].length % 10 === 0);
      return plafonne ? uneParUne(lire, de, sortie) : sortie;
    }
  }
  return sortie;
}

async function uneParUne<T>(lire: (de: number) => Promise<T[]>, de: number, sortie: T[]): Promise<T[]> {
  for (let tour = 0; tour < 1000; tour++) {
    const lot = await lire(de);
    if (lot.length === 0) return sortie;
    sortie.push(...lot);
    de += lot.length;
  }
  return sortie;
}
