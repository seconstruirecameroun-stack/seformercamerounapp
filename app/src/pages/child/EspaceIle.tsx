import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Chargement from '../../components/Chargement';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { chargerTableauDeBord } from '../../lib/dashboard';
import { journalEcrit } from '../../lib/journal';
import { requeteSeances } from '../../lib/seances';
import { ilotsDeLArchipel } from '../../lib/archipel';
import { PLANCHES, pontEnCours, texteDuManque } from '../../lib/chantier';
import { requetePont } from '../../lib/pont';
import { useChantierEnDirect } from '../../lib/chantierEnDirect';
import { useSession } from '../../lib/auth';
import { requeteAmis, requeteFiches } from '../../lib/amis';
import { useEnfantEtFrere } from '../../components/aventure/donnees';
import { Bateau, Pont } from '../../components/ile/Dessins';
import PersonnageIle from '../../components/ile/PersonnageIle';
import { APPARENCE_DEFAUT } from '../../components/avatar/apparence';
import EnTeteEnfant from '../../components/EnTeteEnfant';
import Onglets from '../../components/Onglets';
import { ErrorNote } from '../../components/ui';

/**
 * L'espace Île : d'ici on entre dans son île ou on part pour l'archipel.
 *
 * L'île prend tout l'écran : y tomber en touchant un onglet cacherait les
 * autres espaces.
 */
export default function EspaceIle() {
  const { childId } = useParams<{ childId: string }>();
  const bord = useQuery({ queryKey: ['tableau', childId], enabled: Boolean(childId), queryFn: () => chargerTableauDeBord(childId!) });

  // L'île se prépare pendant qu'il choisit : elle s'ouvre alors sans attendre.
  const qc = useQueryClient();
  useEffect(() => {
    if (childId) void qc.prefetchQuery(requeteSeances(childId, new Date().toISOString().slice(0, 10)));
  }, [qc, childId]);

  // Le pont du village : où il en est, et qui y travaille en ce moment.
  const { session } = useSession();
  const { fratrie } = useEnfantEtFrere(childId);
  const freres = fratrie.data ?? [];
  const pont = useQuery({ ...requetePont([childId!, ...freres.map((f) => f.id)]), enabled: Boolean(childId) && fratrie.isSuccess });
  const { presents } = useChantierEnDirect(session?.user.id ?? null, null, undefined, () => {
    journalEcrit();
    void qc.invalidateQueries({ queryKey: ['pont'] });
  });
  const auPont = freres.filter((f) => presents.has(f.id)).map((f) => f.first_name);
  const etat = pont.data ? pontEnCours(pont.data) : null;

  // Mes amis : la tuile ne paraît que si la base répond, et dit si l'on frappe à la porte.
  const fiches = useQuery({ ...requeteFiches(childId ?? ''), enabled: Boolean(childId) });
  const liens = useQuery({ ...requeteAmis(childId ?? ''), enabled: fiches.isSuccess });
  const frappent = (liens.data ?? []).filter((l) => l.etat === 'frappe');

  if (bord.isLoading) return <Chargement />;

  const ilots = ilotsDeLArchipel(bord.data?.lecons ?? [], new Date().toISOString());
  const total = ilots.reduce((t, i) => t + i.lecons.length, 0);
  const allumees = ilots.reduce((t, i) => t + i.allumees, 0);

  return (
    <main className="enfant ciel min-h-dvh">
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 pt-4 sm:px-6">
        <EnTeteEnfant childId={childId!} bord={bord.data} />
        {bord.error ? <ErrorNote error={bord.error} /> : null}

        <section className="overflow-hidden rounded-[var(--radius-card)] bg-sky shadow-[var(--shadow-card)]">
          <img src="/illustrations/ile-apercu.webp" alt="" className="h-64 w-full object-cover object-[50%_35%] sm:h-80" />
          <div className="p-4">
            <h1 className="text-kid-xl leading-tight font-bold">Mon île</h1>
            <p className="mt-0.5 text-kid-sm">Tes leçons validées la font grandir.</p>
            <Link
              to={`/enfant/${childId}/ile`}
              className="tuile mt-3 grid min-h-[60px] place-items-center rounded-full bg-clay px-5 text-kid font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
            >
              Entrer dans l’île
            </Link>
          </div>
        </section>

        <h2 className="mt-1 text-kid-lg font-bold">Ensemble</h2>
        <Link to={`/enfant/${childId}/chantiers`} className="tuile grid gap-3 rounded-[var(--radius-card)] bg-mint px-4 py-4">
          <span className="flex items-center gap-3">
            <svg viewBox="-26 -20 54 36" className="h-14 w-18 shrink-0" aria-hidden="true">
              <Pont rang={1} />
            </svg>
            <span className="min-w-0 flex-1">
              <span className="block text-kid leading-tight font-bold">Le pont du village</span>
              <span className="block text-kid-sm text-ink-2">{etat ? texteDuManque(etat) : 'Une bonne réponse, une planche'}</span>
            </span>
            <span aria-hidden="true" className="text-kid-lg font-bold">→</span>
          </span>
          {auPont.length > 0 ? (
            <span className="monte flex items-center gap-2 text-kid-sm font-bold text-leaf-dark">
              <span className="size-3 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
              {auPont.join(' et ')} {auPont.length > 1 ? 'y sont' : 'y est'} !
            </span>
          ) : null}
          <span className="h-3 overflow-hidden rounded-full bg-white-warm">
            <span className="block h-full rounded-full bg-leaf" style={{ width: `${((etat?.posees.length ?? 0) / PLANCHES) * 100}%` }} />
          </span>
        </Link>

        {fiches.data ? (
          <Link to={`/enfant/${childId}/amis`} className="tuile flex min-h-[84px] items-center gap-3 rounded-[var(--radius-card)] bg-lilac px-4 py-3">
            <svg viewBox="-27 -56 54 62" className="h-16 w-14 shrink-0" aria-hidden="true">
              <g transform="translate(-10 0)"><PersonnageIle apparence={{ ...APPARENCE_DEFAUT, haut: '#d7443a' }} equipement={{}} energie={100} /></g>
              <g transform="translate(11 2)"><PersonnageIle apparence={{ ...APPARENCE_DEFAUT, haut: '#2f6db5', peau: '#6b3e1e' }} equipement={{}} energie={100} /></g>
            </svg>
            <span className="min-w-0 flex-1">
              <span className="block text-kid leading-tight font-bold">Mes amis</span>
              <span className={'block text-kid-sm ' + (frappent.length ? 'font-bold' : 'text-ink-2')}>
                {frappent.length ? `${frappent[0].prenom} frappe à ta porte !` : 'Leurs îles et le grand village'}
              </span>
            </span>
            <span aria-hidden="true" className="text-kid-lg font-bold">→</span>
          </Link>
        ) : null}

        <h2 className="mt-1 text-kid-lg font-bold">Encore plus loin</h2>
        <Link to={`/enfant/${childId}/archipel`} className="tuile flex min-h-[84px] items-center gap-3 rounded-[var(--radius-card)] bg-sand px-4 py-3">
          <svg viewBox="-40 -50 80 70" className="h-16 w-18 shrink-0" aria-hidden="true">
            <Bateau />
          </svg>
          <span className="min-w-0 flex-1">
            <span className="block text-kid leading-tight font-bold">L’Archipel</span>
            <span className="block text-kid-sm text-ink-2">
              {total > 0 ? `${allumees} lanterne${allumees > 1 ? 's' : ''} sur ${total}` : 'Une lanterne par cours validé'}
            </span>
          </span>
          <span aria-hidden="true" className="text-kid-lg font-bold">→</span>
        </Link>
      </div>
      <Onglets childId={childId!} ici="ile" />
    </main>
  );
}
