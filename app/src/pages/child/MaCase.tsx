import { Link, useParams } from 'react-router-dom';
import Chargement from '../../components/Chargement';
import { useQuery } from '@tanstack/react-query';
import { chargerTableauDeBord } from '../../lib/dashboard';
import CartePersonnage from '../../components/avatar/CartePersonnage';
import Collection from '../../components/Collection';
import { useEnfant } from '../../components/EnTeteEnfant';
import { BandeRang } from '../../components/jeu/Compteurs';
import { Trophees } from '../../components/jeu/Quetes';
import { ErrorNote } from '../../components/ui';

/**
 * Ma case : ce qui est à lui. Son personnage, son grade, ses images, ses
 * trophées. On y entre en touchant son prénom, et on y change d'enfant.
 */
export default function MaCase() {
  const { childId } = useParams<{ childId: string }>();
  const enfant = useEnfant(childId);
  const bord = useQuery({ queryKey: ['tableau', childId], enabled: Boolean(childId), queryFn: () => chargerTableauDeBord(childId!) });

  if (bord.isLoading) return <Chargement />;
  if (bord.error && !bord.data) return <ErrorNote error={bord.error} />;
  const d = bord.data!;

  return (
    <main className="enfant ciel min-h-dvh pb-12">
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 pt-4 sm:px-6">
        <header className="flex items-center gap-3">
          <Link to={`/enfant/${childId}`} aria-label="Retour à École" className="grid size-[54px] shrink-0 place-items-center rounded-full bg-white-warm shadow-[var(--shadow-tile)]">
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="whitespace-nowrap text-kid-lg leading-tight font-bold">Ma case</h1>
            <p className="truncate text-kid-sm text-ink-2">{enfant.data?.first_name}</p>
          </div>
          <Link to="/" className="grid min-h-[54px] shrink-0 place-items-center rounded-full bg-white-warm px-3.5 text-kid-xs font-bold">
            Changer d’enfant
          </Link>
        </header>

        <CartePersonnage childId={childId!} />
        <section className="rounded-[var(--radius-card)] border border-line bg-white-warm/80 px-4 py-3">
          <BandeRang rang={d.rang} />
        </section>
        <Collection autocollants={d.autocollants} matieres={d.matieres} />
        <Trophees trophees={d.trophees} />
      </div>
    </main>
  );
}
