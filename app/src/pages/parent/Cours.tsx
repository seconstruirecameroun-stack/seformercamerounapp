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
import { LIEN_PRINCIPAL, SousTitre, Titre } from '../../components/parent/Cadre';
import ImportCourse from './ImportCourse';
import Validation from './Validation';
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
function Limite({ abonne }: { abonne: boolean }) {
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

export default function Cours({
  enfants,
  compte,
  aRelire,
  envoyer,
  relire,
}: {
  enfants: EnfantDuParent[];
  compte: Compte | undefined;
  aRelire: number;
  /** Arrivé depuis le guide : le formulaire s'ouvre tout seul. */
  envoyer: boolean;
  /** De même pour les leçons à relire. */
  relire: boolean;
}) {
  const qc = useQueryClient();
  const [formulaire, setFormulaire] = useState(envoyer);
  const [relecture, setRelecture] = useState(relire);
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

  // Le formulaire ouvert reste ouvert : il porte le bilan de l'envoi qui
  // vient, justement, d'utiliser la dernière leçon.
  const bloque = Boolean(compte && !compte.gratuit && compte.restantes === 0) && !formulaire;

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
        ) : formulaire ? (
          <ImportCourse enfants={enfants} />
        ) : (
          <button
            type="button"
            onClick={() => setFormulaire(true)}
            className={LIEN_PRINCIPAL + ' w-full sm:w-auto sm:justify-self-start sm:px-8'}
          >
            <Icone nom="photo" />
            Photographier un cours
          </button>
        )}
      </div>

      {/* Repliée : sept leçons à relire d'un coup cacheraient tout le reste. */}
      {aRelire > 0 ? (
        <div className="grid gap-4">
          <button
            type="button"
            aria-expanded={relecture}
            onClick={() => setRelecture(!relecture)}
            className="tuile flex items-center gap-3.5 rounded-[22px] bg-gold p-4 text-left"
          >
            <Icone nom="feuille" taille={30} />
            <span className="min-w-0 flex-1">
              <strong className="block text-[17px]">
                {aRelire} leçon{aRelire > 1 ? 's' : ''} à relire
              </strong>
              <span className="block text-base">L’enfant ne voit rien avant votre accord.</span>
            </span>
            <span className={'transition-transform ' + (relecture ? 'rotate-90' : '')}>
              <Icone nom="droite" taille={22} />
            </span>
          </button>
          {relecture ? <Validation /> : null}
        </div>
      ) : null}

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
