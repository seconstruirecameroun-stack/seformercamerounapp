import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { compositionsDeLEnfant } from '../lib/composition';

/**
 * Les quatre espaces de l'enfant, sous le pouce.
 *
 * Ils remplacent la longue page d'accueil où tout s'empilait. Ils ne se
 * montrent que sur les pages où l'on choisit : pendant une leçon, une course
 * ou une composition, rien ne doit inviter à partir.
 *
 * Les noms viennent de docs/noms-et-espaces.md.
 */
export type Espace = 'ecole' | 'aventure' | 'compo' | 'ile';

const trait = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const ESPACES: Array<{ cle: Espace; nom: string; chemin: string; dessin: ReactNode }> = [
  {
    cle: 'ecole',
    nom: 'École',
    chemin: '',
    dessin: <path d="M4 5.5C6.5 4 9.5 4 12 5.5v14C9.5 18 6.5 18 4 19.5zM20 5.5C17.5 4 14.5 4 12 5.5v14c2.5-1.5 5.5-1.5 8 0z" />,
  },
  {
    cle: 'aventure',
    nom: 'Aventure',
    chemin: '/aventure',
    dessin: (
      <>
        <circle cx="14.5" cy="4.5" r="2" />
        <path d="M5 11l4-3 4 1 2 4 4 1M11 9l-2 5 4 3-1 5M9 14l-2 3H3" />
      </>
    ),
  },
  {
    cle: 'compo',
    nom: 'Compo',
    chemin: '/compo',
    dessin: <path d="M4 20l1.5-5L16 4.5l3.5 3.5L9 18.5zM13.5 7l3.5 3.5" />,
  },
  {
    cle: 'ile',
    nom: 'Île',
    chemin: '/mon-ile',
    dessin: (
      <>
        <path d="M3 19c3-3 15-3 18 0M12 17c0-5 .5-8 2-10" />
        <path d="M14 7c-2-3-6-3-8-1 3 0 5 0 8 1zM14 7c1-3 5-4 7-1-3-.5-5 0-7 1zM14 7c3 0 5 2 5 5-2-2-3-4-5-5z" />
      </>
    ),
  },
];

export default function Onglets({ childId, ici }: { childId: string; ici: Espace }) {
  // Une épreuve qui attend se voit depuis tous les espaces : elle est datée,
  // et l'enfant ne va pas forcément regarder dans Compo.
  const compositions = useQuery({ queryKey: ['compositions', childId], queryFn: () => compositionsDeLEnfant(childId) });
  const aFaire = (compositions.data ?? []).filter((c) => !c.finie_le).length;

  return (
    <>
      {/* La place de la barre, pour que le bas de la page reste lisible. */}
      <div aria-hidden="true" className="h-[calc(6.5rem+env(safe-area-inset-bottom))]" />
      <nav
        aria-label="Mes espaces"
        className="enfant fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white-warm px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
      >
        <ul className="mx-auto flex max-w-2xl gap-1">
          {ESPACES.map((e) => {
            const actif = e.cle === ici;
            return (
              <li key={e.cle} className="min-w-0 flex-1">
                <Link
                  to={`/enfant/${childId}${e.chemin}`}
                  aria-current={actif ? 'page' : undefined}
                  className={
                    'relative flex min-h-[62px] flex-col items-center justify-center gap-0.5 rounded-[var(--radius-tile)] text-kid-xs text-ink ' +
                    (actif ? 'bg-gold/45 font-bold' : 'font-medium active:bg-sand')
                  }
                >
                  <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" {...trait}>
                    {e.dessin}
                  </svg>
                  {e.nom}
                  {e.cle === 'compo' && aFaire > 0 ? (
                    <span className="absolute top-1 left-1/2 ml-2.5 grid h-6 min-w-6 place-items-center rounded-full bg-clay-dark px-1 text-sm leading-none font-bold text-white-warm">
                      {aFaire}
                      <span className="sr-only"> à faire</span>
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
