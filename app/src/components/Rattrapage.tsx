import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from './ui';

type Props = { secours: ReactNode; children: ReactNode };

/**
 * Rattrape une erreur d'affichage dans ce qu'il entoure, et montre `secours`
 * à la place.
 *
 * Sans lui, une seule erreur, comme un fichier qui ne se charge pas sur un
 * réseau faible, démonte toute l'application : l'enfant se retrouve devant
 * une page blanche, sans rien pour en sortir.
 */
export default class Rattrapage extends Component<Props, { echec: boolean }> {
  state = { echec: false };

  static getDerivedStateFromError() {
    return { echec: true };
  }

  componentDidCatch(erreur: Error, info: ErrorInfo) {
    console.error('Erreur rattrapée :', erreur, info.componentStack);
  }

  render() {
    return this.state.echec ? this.props.secours : this.props.children;
  }
}

/** Le dernier filet, autour de toute l'application : mieux qu'une page blanche. */
export function PageDeSecours() {
  return (
    <main className="grid min-h-screen place-content-center justify-items-center gap-4 p-6 text-center">
      <p aria-hidden className="text-6xl leading-none">
        🙈
      </p>
      <h1 className="text-2xl font-extrabold">Oups, cet écran n’a pas pu s’afficher.</h1>
      <p className="max-w-sm text-base text-muted">Un nouvel essai suffit souvent.</p>
      <Button onClick={() => window.location.reload()}>Recharger</Button>
    </main>
  );
}
