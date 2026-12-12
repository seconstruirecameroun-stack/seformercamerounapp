/**
 * Une nouvelle version de l'app est-elle en ligne ?
 *
 * Compare le fichier de code que la page a chargé avec celui que cite la page
 * d'accueil telle qu'elle est servie maintenant. Après une mise en ligne, les
 * anciens fichiers disparaissent : une page restée ouverte ne peut plus
 * charger ceux qu'elle demande à la volée, comme le personnage en 3D.
 *
 * Sans réseau, ou en développement (aucun fichier sous /assets/), la réponse
 * est non : recharger ne servirait à rien, ou remplacerait l'app par la page
 * « hors ligne » du navigateur.
 */
export async function nouvelleVersionEnLigne(): Promise<boolean> {
  const actuel = document.querySelector<HTMLScriptElement>('script[type="module"][src*="/assets/"]')?.src;
  if (!actuel) return false;
  try {
    const page = await (await fetch('/', { cache: 'no-store' })).text();
    const enLigne = page.match(/<script[^>]*\ssrc="([^"]*\/assets\/[^"]+\.js)"/)?.[1];
    return enLigne !== undefined && new URL(enLigne, location.origin).href !== actuel;
  } catch {
    return false;
  }
}

/**
 * Recharge la page quand un fichier demandé à la volée manque parce qu'une
 * nouvelle version a été mise en ligne. Vite signale ces échecs par
 * l'événement « vite:preloadError ». Une simple coupure ne fait pas
 * recharger : le personnage laisse sa place à un repère, et c'est tout.
 */
export function rechargerApresMiseEnLigne() {
  window.addEventListener('vite:preloadError', () => {
    void nouvelleVersionEnLigne().then((oui) => {
      if (oui) window.location.reload();
    });
  });
}
