/**
 * Les vidéos de la pause.
 *
 * C'est le parent qui choisit : l'enfant ne cherche pas dans YouTube, il ne
 * voit que cette liste. Chaque vidéo se regarde avec le ticket de l'île —
 * le même compteur que le jeu — et s'arrête quand le ticket est fini.
 *
 * Choix de départ (décembre 2026), à revoir par le parent :
 *   KLEIN (CE1) : Roblox, chez ItsFunneh — défis et jeux en famille, sans
 *                 les vidéos d'horreur ni de « meurtrier » de la chaîne.
 *   BRAYNE (CM1) : Minecraft, chez Grian (constructions de Hermitcraft),
 *                 DanTDM et la chaîne officielle Minecraft.
 * Toutes ont été vérifiées comme intégrables (oEmbed YouTube).
 */
export type VideoDePause = { id: string; titre: string; chaine: string };

const ROBLOX: VideoDePause[] = [
  { id: 'jiAMXdqVwgc', titre: 'Pancake Art Challenge in Roblox', chaine: 'ItsFunneh' },
  { id: '1C5GlCEATmI', titre: 'Spot the Fake Player in Roblox', chaine: 'ItsFunneh' },
  { id: 'Ru-HCCqpIEQ', titre: 'Don’t Stop Driving in Roblox', chaine: 'ItsFunneh' },
  { id: 'aIYlBAYfmos', titre: 'Don’t Splash in Roblox', chaine: 'ItsFunneh' },
  { id: 'okh0-eqiOXk', titre: 'Roblox Peel Potatoes', chaine: 'ItsFunneh' },
  { id: 'imQmbbcIrRg', titre: 'Goofy Gorillas Prop Hunt', chaine: 'ItsFunneh' },
];

const MINECRAFT: VideoDePause[] = [
  { id: 'MBWGQ2XxmjE', titre: 'Hermitcraft : la cascade magique', chaine: 'Grian' },
  { id: 't8bON7sGuQ4', titre: 'Hermitcraft : la salle du télescope', chaine: 'Grian' },
  { id: 'XUd1AxMh2-0', titre: 'Hermitcraft : le planétarium', chaine: 'Grian' },
  { id: 'aA9SqTG5-GA', titre: 'Hermitcraft : la farce des 1000 diamants', chaine: 'Grian' },
  { id: '7fRbU-uUNQA', titre: 'Apprendre le speedrun Minecraft en 1 semaine', chaine: 'Grian' },
  { id: 'euvUkqQy6gs', titre: 'Je déménage dans Minecraft', chaine: 'DanTDM' },
  { id: 'AqUMUO_36T0', titre: 'Minecraft World : montagnes russes et hôtel', chaine: 'Minecraft' },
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
