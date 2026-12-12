import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { urlFilm } from '../../lib/image';
import type { Compte } from '../../lib/compte';
import { sourceIllustration } from '../../components/Illustration';
import { Button, ErrorNote, Loading, Vide } from '../../components/ui';
import Icone from '../../components/parent/Icone';
import Documents from '../../components/parent/Documents';
import { useBrouillon } from '../../lib/envois';
import { useSuivi, type CoursSuivi } from '../../lib/suivi';
import { LIEN_PRINCIPAL, LIEN_SECOND, SousTitre, Titre } from '../../components/parent/Cadre';
import Illustrations from './Illustrations';
import type { EnfantDuParent } from './ParentSpace';

/**
 * Les cours : en ajouter un, relire ce qui attend, revoir ce qui est publié.
 *
 * L'ordre est celui de l'urgence. Ce qui attend une relecture passe avant les
 * films et la liste, parce que l'enfant ne verra rien tant que ce n'est pas
 * fait.
 */

type Lecon = {
  id: string;
  title: string;
  class_id: string | null;
  illustration: string | null;
  subjects: { label: string } | null;
  videos: Array<{
    id: string;
    storage_path: string | null;
    external_url: string | null;
    poster_url: string | null;
  }>;
};

const PAR_PAGE = 12;

function Vignette({ cle, className }: { cle: string | null; className: string }) {
  const src = sourceIllustration(cle);
  return src ? (
    <img src={src} alt="" loading="lazy" className={'bg-sand object-cover ' + className} />
  ) : (
    <span className={'grid place-items-center bg-sand text-ink-2 ' + className}>
      <Icone nom="feuille" taille={28} />
    </span>
  );
}

function Film({ lecon, url, qui }: { lecon: Lecon; url: string; qui: string }) {
  const [joue, setJoue] = useState(false);
  const affiche = lecon.videos[0].poster_url ?? lecon.illustration;
  return (
    <li className="w-64 shrink-0 snap-start lg:w-72">
      {joue ? (
        <video
          autoPlay
          controls
          playsInline
          src={url}
          poster={sourceIllustration(affiche) ?? undefined}
          className="aspect-video w-full rounded-[20px] bg-ink"
        />
      ) : (
        <button
          type="button"
          onClick={() => setJoue(true)}
          aria-label={`Lancer le film ${lecon.title}`}
          className="relative block w-full"
        >
          <Vignette cle={affiche} className="aspect-video w-full rounded-[20px]" />
          <span className="absolute bottom-3 left-3 grid h-12 w-12 place-items-center rounded-full bg-white-warm text-clay-dark">
            <Icone nom="jouer" trait={1} />
          </span>
        </button>
      )}
      <strong className="mt-2.5 block text-[17px] leading-snug">{lecon.title}</strong>
      <span className="text-base text-ink-2">{[lecon.subjects?.label, qui].filter(Boolean).join(' · ')}</span>
    </li>
  );
}

function Tiroir({ titre, sous, children }: { titre: string; sous: string; children: ReactNode }) {
  // Le contenu n'est monté qu'à l'ouverture : il charge des listes que
  // presque personne ne vient voir.
  const [ouvert, setOuvert] = useState(false);
  return (
    <details className="group border-t border-line last:border-b" onToggle={(e) => setOuvert(e.currentTarget.open)}>
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 py-3 [&::-webkit-details-marker]:hidden">
        <span>
          <strong className="block text-[17px] font-semibold">{titre}</strong>
          <span className="block text-base text-ink-2">{sous}</span>
        </span>
        <span className="text-ink-2 transition-transform group-open:rotate-90">
          <Icone nom="droite" taille={20} />
        </span>
      </summary>
      {ouvert ? <div className="grid gap-4 pb-5">{children}</div> : null}
    </details>
  );
}

/** Plus rien à lire : on le dit avant l'envoi, pas après deux minutes. */
export function Limite({ abonne }: { abonne: boolean }) {
  return (
    <div className="grid gap-3 rounded-[var(--radius-card)] bg-sand p-5">
      <SousTitre>{abonne ? 'Vos leçons du mois sont lues' : 'Vos 3 leçons de découverte sont lues'}</SousTitre>
      <p className="text-base leading-relaxed">
        Tout ce qui est publié se rejoue sans limite. Pour lire un nouveau cours,{' '}
        {abonne ? 'ajoutez cinq leçons ou attendez le mois suivant.' : 'prenez la formule famille.'}
      </p>
      <Link
        to={`/parent?onglet=compte&ecran=payer${abonne ? '&formule=lecons5' : ''}`}
        className={LIEN_PRINCIPAL + ' sm:justify-self-start'}
      >
        {abonne ? 'Ajouter 5 leçons' : 'Voir les formules'}
      </Link>
    </div>
  );
}

/** Ce qu'un cours en route fait en ce moment, en une ligne. */
const MOMENTS: Record<CoursSuivi['etat'], string> = {
  envoi: 'Envoi des pages',
  panne: 'Envoi arrêté, à reprendre',
  a_lire: 'Pas encore lu, à relancer',
  echec: 'Lecture manquée, à reprendre',
  lecture: 'Lecture du cahier',
  lu: 'Écriture des questions',
};
const ARRETS: Array<CoursSuivi['etat']> = ['panne', 'echec', 'a_lire'];

/** Les cours ajoutés, tant que l'enfant ne les a pas. */
function EnRoute() {
  const { cours, erreur } = useSuivi();
  const [toutes, setToutes] = useState(false);
  const pretes = cours.flatMap((c) => c.lecons.filter((l) => l.etat !== 'ecriture').map((l) => ({ l, c })));
  const route = cours.filter((c) => c.etat !== 'lu' || c.lecons.some((l) => l.etat === 'ecriture'));
  if (erreur && cours.length === 0)
    return <ErrorNote error="Les cours en préparation ne se chargent pas. Vérifiez la connexion." />;
  return (
    <>
      {pretes.length > 0 ? (
        <section className="grid gap-3">
          <SousTitre>À relire</SousTitre>
          <p className="text-base text-ink-2">L’enfant ne voit rien avant votre accord.</p>
          <ul className="grid gap-3 lg:grid-cols-2">
            {pretes.slice(0, toutes ? undefined : 3).map(({ l, c }) => (
              <li key={l.id} className="grid content-between gap-3 rounded-[var(--radius-card)] bg-gold p-4">
                <span>
                  <strong className="block font-kid text-xl leading-snug font-semibold">{l.titre}</strong>
                  <span className="text-base">
                    {[
                      c.prenom && `Pour ${c.prenom}`,
                      l.matiere,
                      `${l.questions} questions` + (l.etat === 'manque' ? ', il en manque' : ''),
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </span>
                <Link to={`/parent?onglet=cours&ecran=relire&lecon=${l.id}`} className={LIEN_SECOND}>
                  Relire et publier
                </Link>
              </li>
            ))}
          </ul>
          {pretes.length > 3 && !toutes ? (
            <Button variant="secondary" className="justify-self-start" onClick={() => setToutes(true)}>
              Voir les {pretes.length - 3} autres
            </Button>
          ) : null}
        </section>
      ) : null}
      {route.length > 0 ? (
        <section className="grid gap-3">
          <SousTitre>En préparation</SousTitre>
          <ul className="grid gap-2.5 lg:grid-cols-2">
            {route.map((c) => {
              const arret = ARRETS.includes(c.etat);
              return (
                <li key={c.batch}>
                  <Link
                    to={`/parent?onglet=cours&ecran=preparation&envoi=${c.batch}`}
                    className="tuile flex items-center gap-3.5 rounded-[20px] bg-white-warm p-3"
                  >
                    <span
                      className={
                        'grid size-[52px] shrink-0 place-items-center rounded-2xl ' + (arret ? 'bg-gold' : 'bg-sky')
                      }
                    >
                      <Icone nom={arret ? 'alerte' : 'horloge'} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <strong className="block truncate text-[17px]">
                        {c.lecons.map((l) => l.titre).join(', ') ||
                          [c.prenom, c.pages && `${c.pages} page${c.pages > 1 ? 's' : ''}`].filter(Boolean).join(', ')}
                      </strong>
                      <span className="text-base text-ink-2">{MOMENTS[c.etat]}</span>
                    </span>
                    <Icone nom="droite" taille={20} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </>
  );
}

export default function Cours({ enfants, compte }: { enfants: EnfantDuParent[]; compte: Compte | undefined }) {
  const qc = useQueryClient();
  const brouillon = useBrouillon().length;
  const [filtre, setFiltre] = useState<string | null>(null);
  const [visibles, setVisibles] = useState(PAR_PAGE);

  const lecons = useQuery({
    queryKey: ['lessons', 'parent'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('lessons')
        .select(
          'id, title, class_id, illustration, subjects(label), ' +
            'videos(id, storage_path, external_url, poster_url)',
        )
        .eq('status', 'approved')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data as unknown as Lecon[];
    },
  });

  const demonstration = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.rpc('seed_demo_prehistoire');
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['lessons'] }),
  });

  const pour = (l: Lecon) => enfants.filter((e) => e.class_id !== null && e.class_id === l.class_id);
  const noms = (l: Lecon) => pour(l).map((e) => e.first_name).join(', ');
  const publiques = (chemin: string) => supabase.storage.from('films').getPublicUrl(chemin).data.publicUrl;

  const choisi = enfants.find((e) => e.id === filtre);
  const liste = (lecons.data ?? []).filter((l) => !choisi || l.class_id === choisi.class_id);
  const films = liste.flatMap((l) => {
    const url = urlFilm(l.videos[0], publiques);
    return url ? [{ lecon: l, url }] : [];
  });

  const bloque = Boolean(compte && !compte.gratuit && compte.restantes === 0);

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-8 px-5 pt-6 pb-10 lg:px-12 lg:pt-12">
      <div className="grid gap-4">
        <Titre>Cours et films</Titre>
        {enfants.length === 0 ? (
          <Vide
            titre="D’abord, un enfant"
            texte="Un cours s’adresse toujours à un enfant. Ajoutez son profil, puis revenez photographier."
            action={
              <Link to="/parent?onglet=enfants&ajouter=1" className={LIEN_PRINCIPAL}>
                Ajouter un enfant
              </Link>
            }
          />
        ) : bloque ? (
          <Limite abonne={Boolean(compte?.abonne)} />
        ) : (
          <Link
            to="/parent?onglet=cours&ecran=ajouter"
            className={LIEN_PRINCIPAL + ' w-full sm:w-auto sm:justify-self-start sm:px-8'}
          >
            <Icone nom="photo" />
            {brouillon > 0 ? `Reprendre vos ${brouillon} page${brouillon > 1 ? 's' : ''}` : 'Ajouter un cours'}
          </Link>
        )}
      </div>

      <EnRoute />

      {lecons.isLoading ? <Loading /> : null}
      {lecons.error ? <ErrorNote error={lecons.error} /> : null}

      {enfants.length > 1 && (lecons.data?.length ?? 0) > 0 ? (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Pour quel enfant">
          {[null, ...enfants].map((e) => {
            const actif = filtre === (e?.id ?? null);
            return (
              <button
                key={e?.id ?? 'tous'}
                type="button"
                aria-pressed={actif}
                onClick={() => {
                  setFiltre(e?.id ?? null);
                  setVisibles(PAR_PAGE);
                }}
                className={
                  'min-h-11 rounded-full border-2 px-5 text-base font-semibold ' +
                  (actif ? 'border-ink bg-ink text-white-warm' : 'border-line bg-white-warm')
                }
              >
                {e?.first_name ?? 'Tous'}
              </button>
            );
          })}
        </div>
      ) : null}

      {films.length > 0 ? (
        <section className="grid min-w-0 gap-3.5">
          <SousTitre>Les films</SousTitre>
          <ul className="-mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:scroll-px-0 lg:px-0">
            {films.map(({ lecon, url }) => (
              <Film key={lecon.id} lecon={lecon} url={url} qui={noms(lecon)} />
            ))}
          </ul>
        </section>
      ) : null}

      {lecons.data ? (
        <section className="grid min-w-0 gap-3">
          <SousTitre>Les leçons publiées</SousTitre>
          {liste.length === 0 ? (
            <Vide
              titre="Aucune leçon publiée"
              texte="Photographiez un cours, ou chargez la leçon de démonstration pour voir à quoi ressemble le jeu."
              action={
                <Button variant="secondary" onClick={() => demonstration.mutate()} disabled={demonstration.isPending}>
                  {demonstration.isPending ? 'Chargement…' : 'Leçon de démonstration'}
                </Button>
              }
            />
          ) : (
            <ul>
              {liste.slice(0, visibles).map((l) => {
                const enfant = choisi ?? pour(l)[0];
                const corps = (
                  <>
                    <Vignette cle={l.illustration} className="h-14 w-[92px] shrink-0 rounded-xl" />
                    <span className="min-w-0 flex-1">
                      <strong className="block text-[17px] leading-snug">{l.title}</strong>
                      <span className="text-base text-ink-2">
                        {[l.subjects?.label, noms(l)].filter(Boolean).join(' · ')}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={l.id} className="border-t border-line">
                    {enfant ? (
                      <Link to={`/enfant/${enfant.id}/lecon/${l.id}`} className="flex items-center gap-3.5 py-2.5">
                        {corps}
                        <span className="text-ink-2">
                          <Icone nom="droite" taille={20} />
                        </span>
                      </Link>
                    ) : (
                      <div className="flex items-center gap-3.5 py-2.5">{corps}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {demonstration.error ? <ErrorNote error={demonstration.error} /> : null}
          {liste.length > visibles ? (
            <Button variant="secondary" className="justify-self-start" onClick={() => setVisibles(visibles + 24)}>
              Voir la suite ({liste.length - visibles})
            </Button>
          ) : null}
        </section>
      ) : null}

      <section>
        <Tiroir titre="Documents importés" sous="Chaque envoi, et de quoi relancer une lecture.">
          <Documents />
        </Tiroir>
        <Tiroir titre="Illustrations" sous="Les images des leçons, à ajouter si vous en avez.">
          <Illustrations />
        </Tiroir>
      </section>
    </div>
  );
}
