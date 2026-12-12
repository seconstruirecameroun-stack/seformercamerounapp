import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useSession } from '../../lib/auth';
import { setCurrentChildId } from '../../lib/childSession';
import { envoyerPages, useEnvois, type PagePrise } from '../../lib/envois';
import { ETAPES, etapeDe, lectureEnCours, noterAccueil, type Avancement, type Etape } from '../../lib/accueil';
import type { ClassRow } from '../../types/db';
import Chargement from '../../components/Chargement';
import Logo from '../../components/Logo';
import Mascotte, { type Humeur } from '../../components/jeu/Mascotte';
import ChoixClasse from '../../components/parent/ChoixClasse';
import CodeQuatre from '../../components/parent/CodeQuatre';
import Icone from '../../components/parent/Icone';
import { LIEN_PRINCIPAL, LIEN_SECOND, Titre } from '../../components/parent/Cadre';
import { ErrorNote, Loading } from '../../components/ui';
import Photos from '../../components/cours/Photos';
import Preparation from '../../components/cours/Preparation';
import Relecture from '../../components/cours/Relecture';

/**
 * Les premiers pas d'un parent, de la création du compte à la première partie
 * de son enfant.
 *
 * Avant, il arrivait sur « Qui révise aujourd'hui ? », un écran d'enfant, vide.
 * Il devait trouver l'espace parent, puis le guide, puis le bon bouton. Ici
 * tout s'enchaîne : l'enfant, la photo, la relecture, et le téléphone passe
 * dans les mains de l'enfant.
 *
 * On ne demande que ce qui bloque la suite. L'étape vient de la base (voir
 * lib/accueil.ts) : un parent interrompu reprend où il en était.
 */

type Enfant = { id: string; first_name: string; class_id: string | null };
type Lecon = { id: string; title: string; class_id: string | null; status: string };
type Donnees = { enfants: Enfant[]; lecons: Lecon[]; dernierEnvoi: string | null };

const CARTE = 'rounded-[var(--radius-card)] bg-white-warm p-5 shadow-[var(--shadow-card)]';

function avancementDe(d: Donnees): Avancement {
  const compter = (s: string) => d.lecons.filter((l) => l.status === s).length;
  return {
    enfants: d.enfants.length,
    publiees: compter('approved'),
    aRelire: compter('pending'),
    dernierEnvoi: d.dernierEnvoi,
  };
}

export default function Bienvenue() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { session } = useSession();
  const parentId = session?.user.id;
  /** null : l'étape que dit la base. */
  const [choisie, setChoisie] = useState<Etape | null>(null);
  /** La leçon ouverte pour la relecture. */
  const [lecon, setLecon] = useState<string | null>(null);
  const enEnvoi = useEnvois().some((e) => e.etat !== 'fini');

  const donnees = useQuery({
    queryKey: ['validation', 'accueil'],
    queryFn: async (): Promise<Donnees> => {
      const [e, l, d] = await Promise.all([
        supabase.from('children').select('id, first_name, class_id').order('created_at', { ascending: false }),
        supabase
          .from('lessons')
          .select('id, title, class_id, status')
          .in('status', ['approved', 'pending'])
          .order('created_at', { ascending: false })
          .limit(200),
        supabase.from('documents').select('created_at').order('created_at', { ascending: false }).limit(1),
      ]);
      const error = e.error ?? l.error ?? d.error;
      if (error) throw error;
      return {
        enfants: e.data as Enfant[],
        lecons: l.data as Lecon[],
        dernierEnvoi: (d.data?.[0]?.created_at as string | undefined) ?? null,
      };
    },
    // La page rouverte pendant une lecture : on guette la leçon qui arrive.
    refetchInterval: (q) =>
      q.state.data && lectureEnCours(avancementDe(q.state.data), Date.now()) ? 10_000 : false,
  });

  const a = donnees.data ? avancementDe(donnees.data) : null;
  // Une leçon publiée termine le parcours, où qu'on en soit.
  const etape: Etape = !a
    ? 'bienvenue'
    : a.publiees > 0
      ? 'pret'
      : (choisie ?? (enEnvoi ? 'relire' : etapeDe(a, Date.now())));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [etape]);

  if (donnees.isLoading) return <Chargement label="Ouverture de votre espace…" />;
  if (!donnees.data || !a)
    return (
      <main className="mx-auto grid max-w-md gap-4 p-5">
        <ErrorNote error="La connexion a été coupée. Rien n’est perdu." />
        <button type="button" className={LIEN_PRINCIPAL} onClick={() => void donnees.refetch()}>
          Réessayer
        </button>
      </main>
    );

  const enfant = donnees.data.enfants[0] ?? null;
  const prenom = enfant?.first_name ?? 'votre enfant';

  function sortir(vers: string) {
    noterAccueil(parentId, 'quitte');
    navigate(vers);
  }

  if (etape === 'relire' && lecon)
    return (
      <div className="bg-paper text-ink">
        <Relecture
          key={lecon}
          leconId={lecon}
          onRetour={() => setLecon(null)}
          onPlusTard={() => setLecon(null)}
          onJouer={(id, l) => {
            setCurrentChildId(id);
            sortir(`/enfant/${id}/lecon/${l}`);
          }}
          onPublie={() => {
            setLecon(null);
            setChoisie('pret');
          }}
        />
      </div>
    );

  return (
    <div className="ciel flex min-h-dvh flex-col text-ink">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-5 pt-4">
        <Logo taille={36} />
        {etape === 'pret' ? null : (
          <button
            type="button"
            onClick={() => sortir(enfant ? '/parent' : '/')}
            className="tuile min-h-11 rounded-full bg-white-warm px-4 text-base font-semibold"
          >
            Plus tard
          </button>
        )}
      </header>

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-6 px-5 pt-5">
        {etape === 'bienvenue' ? null : <Barre etape={etape} />}

        {etape === 'bienvenue' ? (
          <Accueil
            onPartir={() => {
              noterAccueil(parentId, 'encours');
              setChoisie('enfant');
            }}
          />
        ) : etape === 'enfant' ? (
          <VotreEnfant
            parentId={parentId}
            onFini={async () => {
              noterAccueil(parentId, 'encours');
              await Promise.all(
                [['validation'], ['children'], ['guide']].map((queryKey) => qc.invalidateQueries({ queryKey })),
              );
              setChoisie('cours');
            }}
          />
        ) : etape === 'cours' ? (
          <PremierCours
            prenom={prenom}
            classe={enfant?.class_id ?? null}
            onEnvoyer={(pages) => {
              if (!enfant) return;
              envoyerPages(qc, { childId: enfant.id, prenom: enfant.first_name, pages });
              setChoisie('relire');
            }}
            onEssai={async () => {
              await Promise.all(
                [['validation'], ['lessons'], ['guide']].map((queryKey) => qc.invalidateQueries({ queryKey })),
              );
            }}
          />
        ) : etape === 'relire' ? (
          <Preparation
            batch={null}
            onRelire={setLecon}
            onPhotos={() => setChoisie('cours')}
            onAutre={() => setChoisie('cours')}
          >
            <CodeQuatre intro="En attendant, choisissez votre code" />
          </Preparation>
        ) : (
          <Pret
            enfant={enfant}
            lecon={
              donnees.data.lecons.find(
                (l) => l.status === 'approved' && (l.class_id === null || l.class_id === enfant?.class_id),
              ) ?? null
            }
            reste={a.aRelire}
            onJouer={(vers) => {
              if (enfant) setCurrentChildId(enfant.id);
              sortir(vers);
            }}
            onSortir={sortir}
          />
        )}
      </main>
    </div>
  );
}

function Barre({ etape }: { etape: Etape }) {
  const n = ETAPES.indexOf(etape);
  return (
    <div
      role="img"
      aria-label={`Étape ${n + 1} sur ${ETAPES.length}`}
      className="mx-auto flex w-full max-w-lg shrink-0 gap-1.5"
    >
      {ETAPES.map((e, i) => (
        <span key={e} className={'h-2.5 flex-1 rounded-full ' + (i <= n ? 'bg-leaf' : 'bg-white-warm')} />
      ))}
    </div>
  );
}

function Tete({ titre, humeur, children }: { titre: string; humeur?: Humeur; children: ReactNode }) {
  return (
    <div className={'grid gap-2 ' + (humeur ? 'justify-items-center text-center' : '')}>
      {humeur ? <Mascotte humeur={humeur} taille={112} /> : null}
      <Titre>{titre}</Titre>
      <p className="text-[17px] leading-relaxed text-ink-2">{children}</p>
    </div>
  );
}

// ── 1. Bienvenue ────────────────────────────────────────────────────────────

const PROMESSES = [
  ['enfants', 'Son prénom et sa classe'],
  ['photo', 'Une photo de son cahier'],
  ['jouer', 'Votre enfant révise en jouant'],
] as const;

function Accueil({ onPartir }: { onPartir: () => void }) {
  return (
    <section className="my-auto grid gap-6 pb-10">
      <Tete titre="Bienvenue dans KlassAmy" humeur="content">
        On prépare ensemble l’espace de votre enfant. Comptez cinq minutes.
      </Tete>
      <ol className={'grid gap-1 ' + CARTE}>
        {PROMESSES.map(([icone, texte]) => (
          <li key={icone} className="flex min-h-14 items-center gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sky">
              <Icone nom={icone} />
            </span>
            <span className="text-[17px] font-semibold">{texte}</span>
          </li>
        ))}
      </ol>
      <button type="button" onClick={onPartir} className={LIEN_PRINCIPAL}>
        Commencer
      </button>
    </section>
  );
}

// ── 2. L'enfant ─────────────────────────────────────────────────────────────

function VotreEnfant({ parentId, onFini }: { parentId: string | undefined; onFini: () => Promise<void> }) {
  const [prenom, setPrenom] = useState('');
  const [classe, setClasse] = useState('');
  const classes = useQuery({
    queryKey: ['classes'],
    queryFn: async () => {
      const { data, error } = await supabase.from('classes').select('*').order('rank');
      if (error) throw error;
      return data as ClassRow[];
    },
  });
  const creer = useMutation({
    mutationFn: async () => {
      if (!parentId) throw new Error('Session expirée, reconnectez-vous.');
      const { error } = await supabase
        .from('children')
        .insert({ parent_id: parentId, first_name: prenom.trim(), avatar: '🦁', class_id: classe });
      if (error) throw error;
      await onFini();
    },
  });

  return (
    <form
      className="grid gap-6 pb-10"
      onSubmit={(e) => {
        e.preventDefault();
        if (!creer.isPending) creer.mutate();
      }}
    >
      <Tete titre="Votre enfant">
        Son prénom et sa classe suffisent. Vous compléterez son profil plus tard.
      </Tete>
      <div className={'grid gap-5 ' + CARTE}>
        <label className="grid gap-2">
          <span className="text-base font-bold">Son prénom</span>
          <input
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            required
            maxLength={40}
            autoComplete="off"
            className="min-h-[54px] w-full rounded-2xl border-2 border-line bg-white px-4 text-lg outline-none transition focus:border-clay"
          />
        </label>
        {classes.data ? (
          <ChoixClasse classes={classes.data} valeur={classe} onChange={setClasse} />
        ) : classes.error ? (
          <ErrorNote error="Les classes ne se chargent pas. Vérifiez la connexion, puis rouvrez la page." />
        ) : (
          <Loading />
        )}
      </div>
      {creer.error ? <ErrorNote error={creer.error} /> : null}
      <button type="submit" disabled={creer.isPending || !prenom.trim() || !classe} className={LIEN_PRINCIPAL}>
        {creer.isPending ? 'Un instant…' : 'Continuer'}
      </button>
    </form>
  );
}

// ── 3. Le premier cours ─────────────────────────────────────────────────────

function PremierCours({
  prenom,
  classe,
  onEnvoyer,
  onEssai,
}: {
  prenom: string;
  classe: string | null;
  onEnvoyer: (pages: PagePrise[]) => void;
  onEssai: () => Promise<void>;
}) {
  const essai = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.rpc('seed_demo_prehistoire', { pour_classe: classe });
      if (error) throw error;
      await onEssai();
    },
  });

  return (
    <Photos
      pour={`Pour ${prenom}`}
      debut={
        <Tete titre="Son premier cours">
          Photographiez le cahier de {prenom}. KlassAmy en tire une leçon et des questions.
        </Tete>
      }
      apres={
        <div className="grid gap-2 text-center">
          <p className="text-[17px] font-semibold">Pas de cahier sous la main ?</p>
          <button type="button" onClick={() => essai.mutate()} disabled={essai.isPending} className={LIEN_SECOND}>
            {essai.isPending ? 'Un instant…' : 'Prendre une leçon d’essai'}
          </button>
          <p className="text-base text-ink-2">« La Préhistoire », en français, niveau CM1.</p>
          {essai.error ? (
            <ErrorNote error="La leçon d’essai n’a pas pu être ajoutée. Vérifiez la connexion, puis réessayez." />
          ) : null}
        </div>
      }
      onEnvoyer={onEnvoyer}
    />
  );
}

// ── 4. C'est prêt ───────────────────────────────────────────────────────────

function Pret({
  enfant,
  lecon,
  reste,
  onJouer,
  onSortir,
}: {
  enfant: Enfant | null;
  lecon: Lecon | null;
  reste: number;
  onJouer: (vers: string) => void;
  onSortir: (vers: string) => void;
}) {
  const prenom = enfant?.first_name ?? 'votre enfant';
  return (
    <section className="grid gap-6 pb-10">
      <Tete titre="C’est prêt !" humeur="fete">
        {lecon ? `« ${lecon.title} » attend ${prenom}.` : `L’espace de ${prenom} est ouvert.`} Passez-lui le téléphone.
      </Tete>
      {enfant ? (
        <button
          type="button"
          onClick={() => onJouer(`/enfant/${enfant.id}` + (lecon ? `/lecon/${lecon.id}` : ''))}
          className={LIEN_PRINCIPAL}
        >
          <Icone nom="jouer" />
          {prenom} commence
        </button>
      ) : null}
      <CodeQuatre intro="Avant, choisissez votre code" />
      {reste > 0 ? (
        <p className="rounded-2xl bg-sand px-4 py-3 text-center text-base">
          {reste > 1 ? `${reste} autres leçons attendent` : 'Une autre leçon attend'} votre relecture, dans l’onglet Cours.
        </p>
      ) : null}
      <div className="grid gap-2.5">
        <button type="button" onClick={() => onSortir('/parent?onglet=cours&ecran=ajouter')} className={LIEN_SECOND}>
          Ajouter un autre cours
        </button>
        <button type="button" onClick={() => onSortir('/parent?onglet=enfants&ajouter=1')} className={LIEN_SECOND}>
          Ajouter un autre enfant
        </button>
        <button type="button" onClick={() => onSortir('/parent?onglet=guide')} className={LIEN_SECOND}>
          Voir mon espace parent
        </button>
      </div>
    </section>
  );
}
