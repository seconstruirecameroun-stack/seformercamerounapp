/**
 * Les vidéos de la pause.
 *
 * C'est le parent qui choisit : l'enfant ne cherche pas dans YouTube, il ne
 * voit que cette liste. Chaque vidéo se regarde avec le ticket de l'île —
 * le même compteur que le jeu — et s'arrête quand le ticket est fini.
 *
 * Choix de départ (décembre 2026), EN FRANÇAIS, à revoir par le parent :
 *   KLEIN (CE1) : Roblox chez Furious Jumper — défis, vitesse, construction.
 *                 Écartées : horreur, « ragdoll », braquages, GTA, tragédies.
 *   BRAYNE (CM1) : Minecraft, constructions et débuts de survie (B21,
 *                 Capitaine Kirk, zOnex, Verlico, Maizen FR, Minsqa, Laylo,
 *                 Tobefoxy). Écartés : longs films hardcore de plusieurs heures.
 * Toutes ont été vérifiées comme intégrables (oEmbed YouTube).
 */
export type VideoDePause = { id: string; titre: string; chaine: string };

const ROBLOX: VideoDePause[] = [
  { id: '4_J513O4uJY', titre: 'Détruire une montagne pour construire une autoroute', chaine: 'Furious Jumper' },
  { id: '7n7ihg1K5cU', titre: 'Chaque seconde, +1 de puissance de saut', chaine: 'Furious Jumper' },
  { id: 'J1oFmoFNLBM', titre: 'Aller à 925 817 694 km/h dans Roblox', chaine: 'Furious Jumper' },
  { id: 'mKr68tQ2uoU', titre: '100 kilomètres sur la rivière dans Roblox', chaine: 'Furious Jumper' },
  { id: '_hr6id37MCQ', titre: 'La vie d’une pomme de terre dans Roblox', chaine: 'Furious Jumper' },
  { id: 'djp1-HJOOEQ', titre: 'Manger l’énorme tas de glace dans Roblox', chaine: 'Furious Jumper' },
  { id: 'Dx0PrTnYSBw', titre: 'Je suis devenu le chef de ce monde', chaine: 'Furious Jumper' },
  { id: 'v2cuzzXiyRM', titre: 'La plus grande famille de Roblox', chaine: 'Furious Jumper' },
];

const MINECRAFT: VideoDePause[] = [
  { id: '9SndfAfvLgI', titre: 'Construire comme un pro en 10 minutes', chaine: 'B21' },
  { id: '-ptEK7UMHXo', titre: '10 astuces de construction', chaine: 'Capitaine Kirk' },
  { id: 'P372oUwyVfA', titre: '35 idées de construction pour ta survie', chaine: 'Tobefoxy' },
  { id: '-51su4qwxK4', titre: '10 usines à faire en début de survie', chaine: 'Minsqa' },
  { id: 'F6OBgDM-KcU', titre: 'Noob contre pro : le bunker secret', chaine: 'Maizen' },
  { id: 'H4PIAyCo678', titre: 'J’ai construit le paradis', chaine: 'Laylo' },
  { id: 'PvoBKzMKhgc', titre: 'Une île tropicale en survie', chaine: 'zOnex' },
  { id: '3fTyBISe-cA', titre: 'Un village grec en survie', chaine: 'Verlico' },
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
