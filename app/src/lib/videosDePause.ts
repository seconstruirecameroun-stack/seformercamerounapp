/**
 * Les vidéos de la pause.
 *
 * C'est le parent qui choisit : l'enfant ne cherche pas dans YouTube, il ne
 * voit que cette liste. Chaque vidéo se regarde avec le ticket de l'île —
 * le même compteur que le jeu — et s'arrête quand le ticket est fini.
 *
 * Choix de départ (décembre 2026), EN FRANÇAIS et de 10 MINUTES AU PLUS,
 * à revoir par le parent :
 *   KLEIN (CE1) : Roblox — obbys, tycoons et défis (Furious Jumper, Maizen,
 *                 Frite, Mikey et JJ, Maeva Games). Écartées : horreur,
 *                 « ragdoll », braquages, GTA.
 *   BRAYNE (CM1) : Minecraft — astuces, redstone, constructions (Minsqa,
 *                 Laylo, TakinoMKW, DouarMC, Vindi, Podzob).
 * Toutes ont été vérifiées comme intégrables (oEmbed YouTube).
 */
export type VideoDePause = { id: string; titre: string; chaine: string; duree: string };

const ROBLOX: VideoDePause[] = [
  { id: 'MFVw5BqHRms', titre: 'Petit contre géant : l’école Obby', chaine: 'Furious Jumper', duree: '7:27' },
  { id: 'S7g3oP6Zyj8', titre: 'J’ai ouvert la meilleure pizzeria', chaine: 'Maizen', duree: '9:15' },
  { id: '2h10sd6-x04', titre: 'Échapper au virus', chaine: 'Maizen', duree: '7:31' },
  { id: 'ssrnF1cKJFc', titre: 'Échapper à la babysitter', chaine: 'Maizen', duree: '9:08' },
  { id: 'w9YNklCqmOQ', titre: 'JJ et Mikey : l’évasion du clavier', chaine: 'Mikey et JJ', duree: '6:16' },
  { id: 'AZiLWM-UC6g', titre: 'Le bowling le plus fou du monde', chaine: 'Frite', duree: '9:11' },
  { id: '6_FdAZAd6Yo', titre: 'Les secrets de l’hôpital pour animaux', chaine: 'Frite', duree: '8:03' },
  { id: 'wLGmH2i6iw8', titre: 'Sonic : s’évader de la prison', chaine: 'Maeva Games', duree: '9:35' },
];

const MINECRAFT: VideoDePause[] = [
  { id: 'nhrs5vQ8OZo', titre: '5 façons rapides de trouver des diamants', chaine: 'Podzob', duree: '3:40' },
  { id: 'iKmYE2QT7Sk', titre: 'Construire une maison de villageois', chaine: 'TakinoMKW', duree: '4:45' },
  { id: 'H9zY_xj530E', titre: 'Enfin comprendre la redstone', chaine: 'DouarMC', duree: '5:53' },
  { id: 'Wqt5VhamSFo', titre: '7 usines pour bien débuter', chaine: 'Minsqa', duree: '6:12' },
  { id: '6Nfbfs9bPp8', titre: '40 astuces de pro', chaine: 'Minsqa', duree: '7:44' },
  { id: 'zaGOGhIACVk', titre: '6 systèmes de redstone très simples', chaine: 'Minsqa', duree: '8:10' },
  { id: 'CzYj8TN_sss', titre: 'Tout savoir sur les villageois', chaine: 'Laylo', duree: '8:13' },
  { id: 'EgZpCQQft78', titre: 'Construire une machine volante', chaine: 'Vindi', duree: '8:43' },
];

/** La liste de l'enfant, d'après son prénom. Un prénom inconnu n'a rien. */
export function videosDe(prenom: string | null | undefined): VideoDePause[] {
  const p = (prenom ?? '').trim().toUpperCase();
  if (p === 'KLEIN') return ROBLOX;
  if (p === 'BRAYNE') return MINECRAFT;
  return [];
}

/**
 * L'adresse du lecteur. youtube-nocookie ne dépose pas de cookie de suivi ;
 * rel=0 limite les suggestions de fin à la même chaîne ; disablekb évite
 * qu'une touche ne fasse sortir de la vidéo choisie.
 */
export function lecteurDe(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&disablekb=1&iv_load_policy=3`;
}

export function vignetteDe(id: string): string {
  return `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
}
