import { Suspense, lazy, type ComponentProps } from 'react';
import Rattrapage from '../Rattrapage';

const Avatar3D = lazy(() => import('./Avatar3D'));

type Props = ComponentProps<typeof Avatar3D> & {
  /**
   * Propose de recharger la page si le personnage ne vient pas. Jamais à
   * l'intérieur d'un lien : un bouton n'y a pas sa place.
   */
  reessayer?: boolean;
};

/**
 * Le personnage en 3D, qui ne fait jamais tomber l'écran qui le porte.
 *
 * Son code (Three.js) est un fichier à part, chargé à la demande, et il peut
 * manquer : réseau faible, ou nouvelle version mise en ligne pendant que l'app
 * était ouverte, dont l'ancien fichier n'existe plus. Le personnage laisse
 * alors sa place à un repère, et le reste de l'écran continue de marcher. Un
 * fichier qui n'a pas pu se charger ne se recharge pas sans recharger la
 * page : « Réessayer » recharge donc la page.
 */
export default function Avatar3DSur({ reessayer = false, ...props }: Props) {
  // La hauteur par défaut d'Avatar3D, pour que rien ne saute à l'écran.
  const hauteur = props.hauteur ?? 320;
  return (
    <Rattrapage secours={<PersonnageAbsent hauteur={hauteur} reessayer={reessayer} />}>
      <Suspense fallback={<div style={{ height: hauteur }} />}>
        <Avatar3D {...props} />
      </Suspense>
    </Rattrapage>
  );
}

export function PersonnageAbsent({ hauteur, reessayer }: { hauteur: number; reessayer: boolean }) {
  return (
    <div
      style={{ height: hauteur }}
      className="grid place-content-center justify-items-center gap-2 p-2 text-center"
    >
      <span aria-hidden className="text-5xl leading-none">
        🧍
      </span>
      {reessayer ? (
        <>
          <p className="rounded-full bg-white-warm/90 px-3 py-1 text-sm font-bold text-ink">
            Ton personnage n’a pas pu s’afficher.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full border-2 border-ink bg-white-warm px-4 py-1.5 text-kid-sm font-bold text-ink"
          >
            Réessayer
          </button>
        </>
      ) : null}
    </div>
  );
}
