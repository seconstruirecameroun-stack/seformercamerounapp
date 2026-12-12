import Chargement from '../../components/Chargement';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { chargerTableauDeBord } from '../../lib/dashboard';
import { chargerDuel } from '../../lib/duel';
import { COEURS, meilleur } from '../../lib/aventure';
import { CIRCUITS, ORDRE_DES_CIRCUITS, leconsDuCircuit } from '../../lib/circuits';
import Classement from '../../components/aventure/Classement';
import { Apercu } from '../../components/aventure/Piste';
import { useEnfantEtFrere, useLeconsDeLAventure, useParcours } from '../../components/aventure/donnees';
import EnTeteEnfant from '../../components/EnTeteEnfant';
import Duel from '../../components/jeu/Duel';
import Onglets from '../../components/Onglets';
import { ErrorNote } from '../../components/ui';

/**
 * L'espace Aventure : le Grand Tour d'abord, puis les quatre circuits.
 *
 * Le classement de la semaine est celui du Grand Tour : il mélange toutes les
 * matières, on ne peut pas y gagner en ne jouant que sa préférée. Chaque
 * circuit a le sien sur sa page.
 */
export default function Circuits() {
  const { childId } = useParams<{ childId: string }>();
  const bord = useQuery({ queryKey: ['tableau', childId], enabled: Boolean(childId), queryFn: () => chargerTableauDeBord(childId!) });
  const duel = useQuery({ queryKey: ['duel', childId], enabled: Boolean(childId), queryFn: () => chargerDuel(childId!) });
  const { enfant, fratrie, frere } = useEnfantEtFrere(childId);
  const lecons = useLeconsDeLAventure(enfant.data?.class_id);
  const parcours = useParcours([childId!, ...(frere ? [frere.id] : [])], Boolean(childId) && fratrie.isSuccess);

  if (enfant.isLoading || lecons.isLoading) return <Chargement label="On prépare les circuits…" />;
  const erreur = enfant.error ?? lecons.error ?? parcours.error;
  const noms = new Map([[childId!, enfant.data?.first_name ?? ''], ...(frere ? [[frere.id, frere.first_name] as [string, string]] : [])]);
  const jour = new Date().toISOString();
  const miens = (parcours.data ?? []).filter((p) => p.child_id === childId);

  return (
    <main className="enfant ciel min-h-dvh">
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 pt-4 sm:px-6">
        <EnTeteEnfant childId={childId!} bord={bord.data} />
        <div>
          <h1 className="text-kid-xl leading-tight font-bold">Aventure</h1>
          <p className="text-kid-sm text-ink-2">Cours, saute, réponds !</p>
        </div>
        {erreur ? <ErrorNote error={erreur} /> : null}

        {ORDRE_DES_CIRCUITS.map((cle) => {
          const c = CIRCUITS[cle];
          const record = meilleur(miens.filter((p) => p.circuit === cle));
          const vide = leconsDuCircuit(lecons.data ?? [], cle, jour).length === 0;
          if (cle === 'tour')
            return (
              <section key={cle} className="overflow-hidden rounded-[var(--radius-card)] bg-white-warm shadow-[var(--shadow-card)]">
                <Apercu circuit={cle} className="h-52 sm:h-64" />
                <div className="p-4">
                  <h2 className="text-kid-xl leading-tight font-bold">{c.nom}</h2>
                  <p className="mt-0.5 text-kid-sm">
                    {c.matieres}
                    {record && record.distance > 0 ? ` · record ${record.distance} m` : ''}
                  </p>
                  {vide ? (
                    <p className="mt-3 text-kid-sm text-ink-2">Pas encore de cours pour ta classe. Demande à ton parent.</p>
                  ) : (
                    <Link
                      to={`/enfant/${childId}/aventure/${cle}`}
                      className="tuile mt-3 grid min-h-[60px] place-items-center rounded-full bg-clay px-5 text-kid font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
                    >
                      Partir
                    </Link>
                  )}
                </div>
              </section>
            );
          const carte = (
            <>
              <Apercu circuit={cle} className={'h-32 sm:h-40 ' + (vide ? 'opacity-50' : '')} />
              <span className="flex min-h-[72px] items-center gap-3 px-4 py-3">
                <span className="min-w-0 flex-1">
                  <span className="block text-kid leading-tight font-bold">{c.nom}</span>
                  <span className="block text-kid-sm text-ink-2">{c.matieres}</span>
                </span>
                <span className="shrink-0 text-kid-sm font-bold tabular-nums">{vide ? 'Bientôt' : record && record.distance > 0 ? `${record.distance} m` : 'Nouveau'}</span>
              </span>
            </>
          );
          const boite = 'block overflow-hidden rounded-[var(--radius-card)] border border-line bg-white-warm';
          return (
            <div key={cle} className="grid gap-3">
              {cle === 'marche' ? <h2 className="mt-1 text-kid-lg font-bold">Les circuits</h2> : null}
              {vide ? (
                <div className={boite}>{carte}</div>
              ) : (
                <Link to={`/enfant/${childId}/aventure/${cle}`} className={'tuile ' + boite}>
                  {carte}
                </Link>
              )}
            </div>
          );
        })}

        <Classement titre="Le plus loin au Grand Tour" circuit="tour" parcours={parcours.data ?? []} noms={noms} childId={childId!} />
        {duel.data ? <Duel duel={duel.data} childId={childId!} /> : null}

        <section className="rounded-[var(--radius-card)] border border-line bg-white-warm p-5">
          <h2 className="text-kid-lg font-bold">Comment on joue</h2>
          <ul className="mt-3 space-y-3 text-kid-sm leading-snug font-medium">
            <li>Touche l’écran pour sauter les trous et les obstacles.</li>
            <li>Une barrière ? Réponds juste à la question pour l’ouvrir.</li>
            <li>Une faute coûte un cœur. Tu en as {COEURS} pour tout le parcours : réfléchis bien.</li>
          </ul>
        </section>
      </div>
      <Onglets childId={childId!} ici="aventure" />
    </main>
  );
}
