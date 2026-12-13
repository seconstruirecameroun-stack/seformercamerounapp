import PersonnageIle from '../ile/PersonnageIle';
import type { Apparence } from '../avatar/apparence';
import type { Equipement } from '../../lib/village';

type Props = { apparence: Apparence; equipement: Equipement };

/** Le visage d'un enfant dans un rond : c'est ainsi qu'on reconnaît un ami dans une liste. */
export function Tete({ apparence, equipement, fond = 'bg-sand', taille = 'size-14' }: Props & { fond?: string; taille?: string }) {
  return (
    <span className={`${taille} ${fond} block shrink-0 overflow-hidden rounded-full`} aria-hidden="true">
      <svg viewBox="-17 -57 34 34" className="size-full">
        <PersonnageIle apparence={apparence} equipement={equipement} energie={100} />
      </svg>
    </span>
  );
}

export function EnPied({ apparence, equipement, className = '' }: Props & { className?: string }) {
  return (
    <svg viewBox="-22 -62 44 68" className={className} aria-hidden="true">
      <PersonnageIle apparence={apparence} equipement={equipement} energie={100} />
    </svg>
  );
}
