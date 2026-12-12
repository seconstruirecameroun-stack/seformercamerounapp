import { Component, type ReactNode } from 'react';
import Mascotte from './jeu/Mascotte';

/**
 * Une page n'a pas pu s'ouvrir.
 *
 * Les pages arrivent une par une : sans réseau, celle qu'on n'a jamais
 * ouverte peut manquer. Sans ce filet, React retire tout et laisse un écran
 * blanc ; ici Niba le dit, et un bouton réessaie.
 */
export default class PageManquante extends Component<{ children: ReactNode }, { erreur: boolean }> {
  state = { erreur: false };
  static getDerivedStateFromError() {
    return { erreur: true };
  }
  render() {
    if (!this.state.erreur) return this.props.children;
    return (
      <main className="enfant ciel grid min-h-dvh place-items-center px-4 font-kid text-ink">
        <div className="grid w-full max-w-sm justify-items-center gap-3 text-center">
          <Mascotte humeur="manque" taille={96} />
          <h1 className="text-kid-lg font-bold">Cette page n’a pas pu s’ouvrir</h1>
          <p className="text-kid-sm font-medium">{navigator.onLine ? 'Essaie encore une fois.' : 'Il n’y a pas de connexion. Réessaie quand elle revient.'}</p>
          <button type="button" onClick={() => window.location.reload()} className="mt-2 min-h-[60px] w-full rounded-full bg-clay px-5 text-kid font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]">
            Réessayer
          </button>
          <a href="/" className="grid min-h-[54px] place-items-center px-4 text-kid-sm font-bold underline">
            Retour à l’accueil
          </a>
        </div>
      </main>
    );
  }
}
