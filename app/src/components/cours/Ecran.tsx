import type { ReactNode } from 'react';
import Mascotte, { type Humeur } from '../jeu/Mascotte';
import Icone, { type NomIcone } from '../parent/Icone';
import { Titre } from '../parent/Cadre';

/**
 * Les pièces communes du parcours d'un cours : l'en-tête à trois pas, le
 * pied où vivent les boutons, et l'écran qui n'a qu'une chose à dire.
 */

const PAS = ['Photos', 'Relecture', 'Publié'];

export function BoutonRond({ nom, label, onClick, className = 'bg-white-warm' }: {
  nom: NomIcone;
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={'tuile grid h-12 w-12 shrink-0 place-items-center rounded-full ' + className}
    >
      <Icone nom={nom} />
    </button>
  );
}

/** `onPasser` : quitter cette étape sans la faire. Tout est gardé. */
export function Entete({ pas, onRetour, onPasser, passer = 'Plus tard' }: {
  pas: 0 | 1 | 2;
  onRetour: () => void;
  onPasser?: () => void;
  passer?: string;
}) {
  return (
    <header className="flex items-center gap-3">
      <BoutonRond nom="gauche" label="Retour" onClick={onRetour} />
      <ol className="flex min-w-0 flex-1 gap-1.5" aria-label="Les étapes">
        {PAS.map((nom, i) => (
          <li
            key={nom}
            aria-current={i === pas ? 'step' : undefined}
            className={'grid min-w-0 flex-1 gap-1 text-sm ' + (i === pas ? 'font-bold' : 'text-ink-2')}
          >
            <span className={'h-2 rounded-full ' + (i <= pas ? 'bg-leaf' : 'bg-line')} />
            {nom}
          </li>
        ))}
      </ol>
      {onPasser ? (
        <button type="button" onClick={onPasser} className="tuile min-h-12 shrink-0 rounded-full px-2 text-base font-bold text-clay-dark">
          {passer}
        </button>
      ) : null}
    </header>
  );
}

/** Les boutons restent sous le pouce, même quand la page est longue. */
export function Pied({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={
        'sticky bottom-0 z-10 -mx-5 mt-auto grid gap-2.5 bg-paper px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] ' +
        className
      }
    >
      {children}
    </div>
  );
}

export function Page({ children, large = false }: { children: ReactNode; large?: boolean }) {
  return (
    <div
      className={
        'mx-auto flex min-h-dvh w-full flex-col gap-5 px-5 pt-5 lg:pt-10 ' + (large ? 'max-w-6xl lg:px-12' : 'max-w-lg')
      }
    >
      {children}
    </div>
  );
}

/** Un écran qui annonce une seule chose, au centre. */
export function Annonce({ titre, humeur, icone, children }: {
  titre: string;
  humeur?: Humeur;
  icone?: NomIcone;
  children?: ReactNode;
}) {
  return (
    <div className="grid justify-items-center gap-2 text-center">
      {humeur ? <Mascotte humeur={humeur} taille={112} /> : null}
      {icone ? (
        <span className="mb-2 grid size-24 place-items-center rounded-full bg-sky">
          <Icone nom={icone} taille={40} />
        </span>
      ) : null}
      <Titre>{titre}</Titre>
      {children ? <p className="text-[17px] leading-relaxed text-ink-2">{children}</p> : null}
    </div>
  );
}
