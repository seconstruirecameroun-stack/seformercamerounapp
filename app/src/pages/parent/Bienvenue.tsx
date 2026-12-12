import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useSession } from '../../lib/auth';
import { setCurrentChildId } from '../../lib/childSession';
import { TYPES_ACCEPTES } from '../../lib/import';
import { useEnvoi } from '../../lib/envoi';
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
import Validation from './Validation';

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
  /** La lecture a réussi, mais n'a trouvé aucune leçon. */
  const [vide, setVide] = useState(false);
  /** Gardées ici : après une panne, le parent retrouve ses photos. */
  const [fichiers, setFichiers] = useState<File[]>([]);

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

  const { envoi, avancement, refuses, bilan } = useEnvoi((b) => {
    if (b.lecons.length > 0) return;
    setFichiers([]);
    setVide(true);
    setChoisie('cours');
  });

  const a = donnees.data ? avancementDe(donnees.data) : null;
  // Tout ce qui a été lu ici a été rejeté : il faut une autre photo.
  const toutRejete = Boolean(bilan && a && a.aRelire === 0 && !donnees.isFetching && !envoi.isPending);
  // Une leçon publiée termine le parcours, où qu'on en soit.
  const etape: Etape = !a
    ? 'bienvenue'
    : a.publiees > 0
      ? 'pret'
      : envoi.isPending
        ? 'relire'
        : choisie === 'relire' && toutRejete
          ? 'cours'
          : (choisie ?? etapeDe(a, Date.now()));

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
  const aRelire = etape === 'relire' && !envoi.isPending && a.aRelire > 0;

  function sortir(vers: string) {
    noterAccueil(parentId, 'quitte');
    navigate(vers);
  }

  return (
    <div className="ciel flex min-h-dvh flex-col text-ink">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-5 pt-4">
        <Logo taille={36} />
        {etape === 'pret' || envoi.isPending ? null : (
          <button
            type="button"
            onClick={() => sortir(enfant ? '/parent' : '/')}
            className="tuile min-h-11 rounded-full bg-white-warm px-4 text-base font-semibold"
          >
            Plus tard
          </button>
        )}
      </header>

      <main className={'mx-auto flex w-full flex-1 flex-col gap-6 px-5 pt-5 pb-10 ' + (aRelire ? 'max-w-5xl' : 'max-w-lg')}>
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
            vide={vide}
            erreur={envoi.error}
            refus={refuses.map((r) => `${r.nom} écarté : ${r.raison}`)}
            fichiers={fichiers}
            onFichiers={setFichiers}
            onEnvoyer={() => {
              if (!enfant) return;
              setVide(false);
              setChoisie('relire');
              // En cas d'échec, on revient à la photo, avec la raison.
              envoi.mutate({ childId: enfant.id, fichiers }, { onError: () => setChoisie('cours') });
            }}
            onEssai={async () => {
              await Promise.all(
                [['validation'], ['lessons'], ['guide']].map((queryKey) => qc.invalidateQueries({ queryKey })),
              );
            }}
          />
        ) : aRelire ? (
          <section className="grid gap-5">
            <Tete titre="Relisez, puis publiez">
              Comparez le texte avec la photo. {prenom} ne verra que ce que vous publiez.
            </Tete>
            {bilan && bilan.avertissements.length > 0 ? (
              <ul className="grid gap-1 rounded-2xl bg-gold/25 px-4 py-3 text-base">
                {bilan.avertissements.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            ) : null}
            <Validation seule />
          </section>
        ) : etape === 'relire' ? (
          <Attente avancement={avancement} ici={envoi.isPending} onPhoto={() => setChoisie('cours')} />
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
    <section className="my-auto grid gap-6">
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
      className="grid gap-6"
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
  vide,
  erreur,
  refus,
  fichiers,
  onFichiers,
  onEnvoyer,
  onEssai,
}: {
  prenom: string;
  classe: string | null;
  vide: boolean;
  erreur: unknown;
  refus: string[];
  fichiers: File[];
  onFichiers: (fichiers: File[]) => void;
  onEnvoyer: () => void;
  onEssai: () => Promise<void>;
}) {
  const [apercus, setApercus] = useState<(string | null)[]>([]);
  const champ = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const urls = fichiers.map((f) => (f.type.startsWith('image/') ? URL.createObjectURL(f) : null));
    setApercus(urls);
    return () => urls.forEach((u) => u && URL.revokeObjectURL(u));
  }, [fichiers]);

  const essai = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.rpc('seed_demo_prehistoire', { pour_classe: classe });
      if (error) throw error;
      await onEssai();
    },
  });
  const choisir = () => champ.current?.click();

  return (
    <section className="grid gap-6">
      <Tete titre="Son premier cours">
        Photographiez une page du cahier de {prenom}. KlassAmy en tire une leçon et des questions.
      </Tete>

      {vide ? <ErrorNote error="Aucune leçon trouvée sur cette photo. Reprenez-la de plus près, sans ombre." /> : null}
      {erreur ? <ErrorNote error={erreur} /> : null}
      {refus.map((r) => (
        <ErrorNote key={r} error={r} />
      ))}

      <div className={'grid gap-4 ' + CARTE}>
        {fichiers.length > 0 ? (
          <>
            <ul className="grid grid-cols-3 gap-2">
              {fichiers.map((f, i) => (
                <li key={f.name + i}>
                  {apercus[i] ? (
                    <img
                      src={apercus[i] ?? undefined}
                      alt={`Page ${i + 1}`}
                      className="aspect-[3/4] w-full rounded-xl bg-sand object-cover"
                    />
                  ) : (
                    <span className="grid aspect-[3/4] place-items-center rounded-xl bg-sand p-2 text-center text-sm break-all">
                      {f.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <button type="button" onClick={onEnvoyer} className={LIEN_PRINCIPAL}>
              Envoyer {fichiers.length > 1 ? `les ${fichiers.length} pages` : 'la page'}
            </button>
            <button type="button" onClick={choisir} className={LIEN_SECOND}>
              Choisir d’autres photos
            </button>
          </>
        ) : (
          <>
            <Cahier />
            <button type="button" onClick={choisir} className={LIEN_PRINCIPAL}>
              <Icone nom="photo" />
              Photographier une page
            </button>
            <p className="text-center text-base text-ink-2">
              Cahier à plat, près d’une fenêtre, toute la page dans l’image.
            </p>
          </>
        )}
        <input
          ref={champ}
          type="file"
          multiple
          accept={TYPES_ACCEPTES.join(',')}
          aria-label="Les pages du cahier"
          tabIndex={-1}
          className="sr-only"
          onChange={(e) => {
            const f = [...(e.target.files ?? [])];
            if (f.length > 0) onFichiers(f);
            e.target.value = '';
          }}
        />
      </div>

      {fichiers.length === 0 ? (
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
      ) : null}
    </section>
  );
}

function Cahier() {
  return (
    <svg aria-hidden="true" viewBox="0 0 220 120" className="mx-auto w-full max-w-64">
      <rect x="38" y="10" width="144" height="110" rx="8" className="fill-white stroke-line" strokeWidth="2" />
      <path d="M56 32h74" className="stroke-clay-dark" strokeWidth="7" strokeLinecap="round" />
      {[52, 68, 84, 100].map((y, k) => (
        <path
          key={y}
          d={`M56 ${y}h${[104, 90, 100, 72][k]}`}
          className="stroke-ink-2"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      ))}
      <path
        d="M20 26V4h24M176 4h24v22"
        fill="none"
        className="stroke-ink"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ── 4. L'attente ────────────────────────────────────────────────────────────

function Attente({ avancement, ici, onPhoto }: { avancement: string | null; ici: boolean; onPhoto: () => void }) {
  return (
    <section className="grid gap-6">
      <Tete titre="Je lis le cahier" humeur="content">
        {ici
          ? 'Comptez une à deux minutes. Gardez cette page ouverte.'
          : 'Votre photo est arrivée. La leçon s’affichera ici dès qu’elle sera prête.'}
      </Tete>
      <div role="status" className={'grid gap-3 text-center ' + CARTE}>
        <span aria-hidden="true" className="flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="flamme size-3 rounded-full bg-leaf"
              style={{ animationDelay: `${i * 160}ms`, animationDuration: '1200ms' }}
            />
          ))}
        </span>
        <span className="text-[17px] font-semibold">{avancement ?? 'Lecture en cours…'}</span>
      </div>
      <CodeQuatre intro="En attendant, choisissez votre code" />
      {ici ? null : (
        <button type="button" onClick={onPhoto} className={LIEN_SECOND}>
          Reprendre une photo
        </button>
      )}
    </section>
  );
}

// ── 5. C'est prêt ───────────────────────────────────────────────────────────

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
    <section className="grid gap-6">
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
