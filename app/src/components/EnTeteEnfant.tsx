import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { TableauDeBord } from '../lib/dashboard';
import { Flamme } from './jeu/Compteurs';
import KPoints from './jeu/KPoints';

/** Le prénom et l'image de l'enfant, partagés par toutes ses pages. */
export function useEnfant(childId: string | undefined) {
  return useQuery({
    queryKey: ['child', childId],
    enabled: Boolean(childId),
    queryFn: async () => {
      const { data, error } = await supabase.from('children').select('id, first_name, avatar').eq('id', childId!).single();
      if (error) throw error;
      return data as { id: string; first_name: string; avatar: string | null };
    },
  });
}

/**
 * Le haut des pages d'espace : qui joue, ses jours de suite, ses K-Points.
 *
 * Toucher son prénom ouvre Ma case ; c'est de là qu'on change d'enfant.
 */
export default function EnTeteEnfant({ childId, bord }: { childId: string; bord: TableauDeBord | undefined }) {
  const enfant = useEnfant(childId);
  const prenom = enfant.data?.first_name ?? '';
  return (
    <header className="flex flex-wrap items-center justify-between gap-2">
      {/* Le prénom cède la place aux compteurs : c'est lui qui se raccourcit,
          pas l'écran qui s'élargit. */}
      <Link
        to={`/enfant/${childId}/case`}
        aria-label={`${prenom} : ouvrir ma case`}
        className="flex min-h-[54px] max-w-full min-w-0 items-center gap-2 rounded-full bg-white-warm/80 py-1.5 pr-4 pl-1.5 text-kid-sm font-bold"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lilac text-xl">
          {enfant.data?.avatar ?? prenom.slice(0, 1).toUpperCase()}
        </span>
        <span className="truncate">{prenom}</span>
      </Link>
      {bord ? (
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Flamme serie={bord.serie} />
          {/* Les séries sans faute enchaînées, à côté de celle des jours : la
              flamme dit qu'il revient, la cible dit qu'il réussit. */}
          {bord.serieManches > 0 ? (
            <span
              className="flex items-center gap-1.5 rounded-full bg-leaf/30 px-3 py-2 text-kid-sm font-black"
              title={`${bord.serieManches} série${bord.serieManches > 1 ? 's' : ''} sans faute de suite`}
            >
              <span aria-hidden="true">🎯</span>
              {bord.serieManches}
            </span>
          ) : null}
          <KPoints nombre={bord.points} />
        </div>
      ) : null}
    </header>
  );
}
