import { useParams } from 'react-router-dom';
import Chargement from '../../components/Chargement';
import { useQuery } from '@tanstack/react-query';
import { chargerTableauDeBord } from '../../lib/dashboard';
import { compositionsDeLEnfant } from '../../lib/composition';
import CompositionsDuMois from '../../components/epreuve/CompositionsDuMois';
import Palmares from '../../components/epreuve/Palmares';
import EnTeteEnfant from '../../components/EnTeteEnfant';
import Illustration from '../../components/Illustration';
import Onglets from '../../components/Onglets';
import { ErrorNote } from '../../components/ui';

/** L'espace Compo : les épreuves du mois, les bulletins, les médailles. */
export default function Compo() {
  const { childId } = useParams<{ childId: string }>();
  const bord = useQuery({ queryKey: ['tableau', childId], enabled: Boolean(childId), queryFn: () => chargerTableauDeBord(childId!) });
  const compositions = useQuery({ queryKey: ['compositions', childId], enabled: Boolean(childId), queryFn: () => compositionsDeLEnfant(childId!) });

  if (compositions.isLoading) return <Chargement />;

  return (
    <main className="enfant ciel min-h-dvh">
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 pt-4 sm:px-6">
        <EnTeteEnfant childId={childId!} bord={bord.data} />
        <div>
          <h1 className="text-kid-xl leading-tight font-bold">Compo</h1>
          <p className="text-kid-sm text-ink-2">Montre ce que tu sais.</p>
        </div>
        {compositions.error ? <ErrorNote error={compositions.error} /> : null}
        {compositions.data?.length === 0 ? (
          <section className="rounded-[var(--radius-card)] border border-line bg-white-warm p-6 text-center">
            <Illustration cle="repos" forme="objet" alt="" className="mx-auto h-28 w-28" />
            <h2 className="mt-3 text-kid-lg font-extrabold">Pas de compo pour l’instant</h2>
            <p className="mt-1 text-kid-sm text-ink-2">Ton parent t’en préparera une.</p>
          </section>
        ) : null}
        {compositions.data ? <CompositionsDuMois childId={childId!} compositions={compositions.data} /> : null}
        {compositions.data ? <Palmares compositions={compositions.data} /> : null}
      </div>
      <Onglets childId={childId!} ici="compo" />
    </main>
  );
}
