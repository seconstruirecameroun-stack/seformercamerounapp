import { useEffect, useMemo, useState } from 'react';
import Chargement from '../../components/Chargement';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useSession } from '../../lib/auth';
import { ErrorNote } from '../../components/ui';
import {
  TAILLES,
  bulletinDuMois,
  cleDeMoisDe,
  compositionsDeLEnfant,
  creerCompositionsDuMois,
  ecrireSurVingt,
  etatDeLaComposition,
  leconsDuMois,
  libelleDuMois,
  matiereDe,
  moisDe,
  moisVoisin,
  parMois,
  questionsEcritesPour,
  supprimerComposition,
  tirerQuestions,
  type Bulletin,
  type CleDeMois,
  type LeconPourTirage,
} from '../../lib/composition';
import { POINTS_ORAL, mention, totalDeLEpreuve } from '../../lib/epreuve';

/**
 * Les compositions, mois par mois.
 *
 * À l’école, on compose chaque mois, une matière à la fois, puis vient le
 * bulletin. Le parent fait donc ici ce que fait l’école en fin de mois : pour
 * le mois choisi, l’app lui propose UNE ÉPREUVE PAR MATIÈRE, avec les leçons
 * datées de ce mois déjà cochées. Il retire ou ajoute des leçons, choisit le
 * barème de chaque épreuve, et donne tout d’un coup.
 *
 * Le tirage des questions, la répartition entre leçons et entre étapes restent
 * l’affaire de l’app (lib/composition.ts, vérifié dans composition.verif.ts).
 * Une matière déjà composée ce mois-ci n’est plus proposée : on ne compose pas
 * deux fois la même matière le même mois. Pour la refaire, on retire l’épreuve
 * tant qu’elle n’est pas commencée.
 */

type LeconCochable = {
  id: string;
  title: string;
  chapter: string | null;
  taught_on: string | null;
  matiere: string;
  questions: number;
  pourTirage: LeconPourTirage;
};

type Projet = { donner: boolean; bareme: number; cochees: Set<string> };

function ligneDEtat(etat: string, justes: number | null, total: number): string {
  if (etat === 'finie') {
    const j = justes ?? 0;
    return `${j} / ${total} · ${mention(j, total)}`;
  }
  return etat === 'en_cours' ? 'Commencée' : `À faire · sur ${total}`;
}

function ResumeBulletin({ b }: { b: Bulletin }) {
  if (b.nombre === 0) return null;
  return (
    <p className="text-kid-xs font-bold text-ink-2">
      {b.faites} épreuve{b.faites > 1 ? 's' : ''} faite{b.faites > 1 ? 's' : ''} sur {b.nombre}
      {b.moyenne !== null
        ? ` · moyenne ${ecrireSurVingt(b.moyenne)} / 20 · ${mention(b.moyenne, 20)}`
        : ''}
      {b.complet ? ' · bulletin complet' : ''}
    </p>
  );
}

export default function NouvelleComposition() {
  const { childId } = useParams();
  const { session } = useSession();
  const parentId = session?.user.id ?? null;

  const [mois, setMois] = useState<CleDeMois>(() => cleDeMoisDe(new Date()));
  const [projets, setProjets] = useState<Map<string, Projet>>(new Map());
  const [ouvertes, setOuvertes] = useState<Set<string>>(new Set());
  const [erreur, setErreur] = useState<unknown>(null);
  const [envoi, setEnvoi] = useState(false);

  const enfant = useQuery({
    // Pas ['child', id] : la page de l'enfant y range une version sans classe.
    queryKey: ['child-classe', childId],
    enabled: Boolean(childId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('children')
        .select('id, first_name, class_id')
        .eq('id', childId!)
        .single();
      if (error) throw error;
      return data;
    },
  });

  const lecons = useQuery({
    queryKey: ['lecons-composables', enfant.data?.class_id],
    enabled: Boolean(enfant.data),
    queryFn: async (): Promise<LeconCochable[]> => {
      const { data, error } = await supabase
        .from('lessons')
        .select(
          'id, title, chapter, taught_on, sort_order, subjects(label), ' +
            'notions(id, status, items(id, level, status))',
        )
        .eq('status', 'approved')
        .eq('class_id', enfant.data!.class_id!)
        .order('sort_order');
      if (error) throw error;
      type Brut = {
        id: string;
        title: string;
        chapter: string | null;
        taught_on: string | null;
        subjects: { label: string } | { label: string }[] | null;
        notions: Array<{
          id: string;
          status: string;
          items: Array<{ id: string; level: number; status: string }> | null;
        }> | null;
      };
      return ((data ?? []) as unknown as Brut[])
        .map((l) => {
          const sujet = Array.isArray(l.subjects) ? l.subjects[0] : l.subjects;
          const notions = (l.notions ?? [])
            .filter((n) => n.status === 'approved')
            .map((n) => ({
              id: n.id,
              items: (n.items ?? []).filter((i) => i.status === 'approved'),
            }))
            .filter((n) => n.items.length > 0);
          return {
            id: l.id,
            title: l.title,
            chapter: l.chapter,
            taught_on: l.taught_on,
            matiere: sujet?.label ?? 'Sans matière',
            questions: notions.reduce((t, n) => t + n.items.length, 0),
            pourTirage: { id: l.id, notions },
          };
        })
        .filter((l) => l.questions > 0);
    },
  });

  const faites = useQuery({
    queryKey: ['compositions', childId],
    enabled: Boolean(childId),
    queryFn: () => compositionsDeLEnfant(childId!),
  });

  const duMois = useMemo(
    () => (faites.data ?? []).filter((c) => moisDe(c) === mois),
    [faites.data, mois],
  );
  const matieresDejaDonnees = useMemo(() => new Set(duMois.map(matiereDe)), [duMois]);

  // Les matières qu'on peut encore composer ce mois-ci, et leurs leçons : celles
  // du mois d'abord (cochées d'office), puis les autres, les plus récentes en tête.
  const parMatiere = useMemo(() => {
    const groupes = new Map<string, LeconCochable[]>();
    for (const l of lecons.data ?? []) {
      if (matieresDejaDonnees.has(l.matiere)) continue;
      groupes.set(l.matiere, [...(groupes.get(l.matiere) ?? []), l]);
    }
    return [...groupes.entries()]
      .map(([matiere, liste]) => {
        const duMoisIci = leconsDuMois(liste, mois);
        const ids = new Set(duMoisIci.map((l) => l.id));
        const autres = liste
          .filter((l) => !ids.has(l.id))
          .sort((a, b) => (b.taught_on ?? '').localeCompare(a.taught_on ?? ''));
        return { matiere, duMois: duMoisIci, autres };
      })
      // Les matières qui ont des leçons ce mois-ci passent devant.
      .sort((a, b) => (b.duMois.length > 0 ? 1 : 0) - (a.duMois.length > 0 ? 1 : 0)
        || a.matiere.localeCompare(b.matiere, 'fr'));
  }, [lecons.data, matieresDejaDonnees, mois]);

  // À chaque changement de mois, la proposition repart de zéro : une épreuve
  // pour chaque matière qui a des leçons datées de ce mois, ces leçons cochées.
  useEffect(() => {
    const suite = new Map<string, Projet>();
    for (const g of parMatiere) {
      suite.set(g.matiere, {
        donner: g.duMois.length > 0,
        bareme: 20,
        cochees: new Set(g.duMois.map((l) => l.id)),
      });
    }
    setProjets(suite);
    setOuvertes(new Set());
  }, [parMatiere]);

  const parId = useMemo(() => new Map((lecons.data ?? []).map((l) => [l.id, l])), [lecons.data]);

  function changer(matiere: string, f: (p: Projet) => Projet) {
    const suite = new Map(projets);
    const p = suite.get(matiere);
    if (!p) return;
    suite.set(matiere, f(p));
    setProjets(suite);
  }

  function basculerLecon(matiere: string, id: string) {
    changer(matiere, (p) => {
      const c = new Set(p.cochees);
      if (c.has(id)) c.delete(id);
      else c.add(id);
      return { ...p, cochees: c, donner: c.size > 0 ? true : p.donner };
    });
  }

  // Ce qui sera vraiment donné : une matière cochée, avec au moins une leçon.
  const aDonner = [...projets.entries()]
    .filter(([, p]) => p.donner && p.cochees.size > 0)
    .map(([matiere, p]) => {
      const choisies = [...p.cochees].map((id) => parId.get(id)).filter((l): l is LeconCochable => Boolean(l));
      const disponibles = choisies.reduce((t, l) => t + l.questions, 0);
      const ecrites = Math.min(questionsEcritesPour(p.bareme), disponibles);
      return { matiere, bareme: p.bareme, choisies, vraiment: totalDeLEpreuve(ecrites) };
    });

  async function donner() {
    if (!parentId || !childId || aDonner.length === 0) return;
    setEnvoi(true);
    setErreur(null);
    try {
      const epreuves = aDonner.map((e) => ({
        matiere: e.matiere,
        lessons: e.choisies.map((l) => l.id),
        questions: tirerQuestions(e.choisies.map((l) => l.pourTirage), questionsEcritesPour(e.bareme)),
      }));
      if (epreuves.every((e) => e.questions.length === 0)) {
        throw new Error('Ces leçons ne portent aucune question.');
      }
      await creerCompositionsDuMois({ parentId, childId, mois, epreuves });
      await faites.refetch();
    } catch (e) {
      setErreur(e);
    } finally {
      setEnvoi(false);
    }
  }

  if (enfant.isLoading || lecons.isLoading || faites.isLoading) {
    return <Chargement label="Les compositions arrivent…" />;
  }
  if (lecons.error) return <ErrorNote error={lecons.error} />;
  if (faites.error) return <ErrorNote error={faites.error} />;

  const bulletin = bulletinDuMois(mois, duMois);
  const passes = parMois(faites.data ?? []).filter((g) => g.mois !== mois);

  return (
    <main className="mx-auto max-w-md p-4 pb-32">
      <Link
        to={`/parent/enfant/${childId}`}
        className="inline-flex min-h-11 items-center text-kid-xs font-bold text-clay-dark"
      >
        ← {enfant.data?.first_name}
      </Link>
      <h1 className="mt-2 text-kid-xl font-extrabold">Les compositions</h1>
      <p className="mt-1 text-kid-sm text-muted">
        Une épreuve par matière, chaque mois, comme à l’école. Chacune a sa situation problème,
        un oral de {POINTS_ORAL} points, puis un exercice par leçon.
      </p>

      {/* Le mois choisi. */}
      <div className="mt-4 flex items-center justify-between gap-2 rounded-[var(--radius-card)] border-2 border-ink bg-white-warm px-2 py-2">
        <button
          type="button"
          aria-label="Mois précédent"
          onClick={() => setMois(moisVoisin(mois, -1))}
          className="grid h-11 w-11 place-items-center rounded-full text-kid-lg font-black"
        >
          ‹
        </button>
        <p className="text-kid-lg font-extrabold first-letter:uppercase">{libelleDuMois(mois)}</p>
        <button
          type="button"
          aria-label="Mois suivant"
          onClick={() => setMois(moisVoisin(mois, 1))}
          className="grid h-11 w-11 place-items-center rounded-full text-kid-lg font-black"
        >
          ›
        </button>
      </div>

      {/* Les épreuves déjà données ce mois-ci. */}
      <section className="mt-4">
        <h2 className="text-kid-sm font-extrabold">Les épreuves du mois</h2>
        {duMois.length === 0 ? (
          <p className="mt-1 text-kid-xs text-muted">Aucune épreuve donnée pour ce mois.</p>
        ) : (
          <>
            <div className="mt-1">
              <ResumeBulletin b={bulletin} />
            </div>
            <div className="mt-2 grid gap-1.5">
              {duMois.map((c) => {
                const ligne = bulletin.lignes.find((l) => l.id === c.id)!;
                return (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-3 rounded-[var(--radius-tile)] border border-line bg-white-warm px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-kid-sm font-bold">{matiereDe(c)}</p>
                      <p className="text-kid-xs text-muted">
                        {ligneDEtat(ligne.etat, ligne.justes, ligne.total)}
                        {ligne.sur20 !== null && ligne.total !== 20
                          ? ` · ${ecrireSurVingt(ligne.sur20)} / 20`
                          : ''}
                      </p>
                    </div>
                    {etatDeLaComposition(c) === 'a_faire' ? (
                      <button
                        type="button"
                        className="shrink-0 text-kid-xs font-bold text-clay-dark underline"
                        onClick={async () => {
                          await supprimerComposition(c.id);
                          await faites.refetch();
                        }}
                      >
                        Retirer
                      </button>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Préparer les épreuves qui manquent encore ce mois-ci. */}
      <section className="mt-6">
        <h2 className="text-kid-sm font-extrabold">
          {duMois.length === 0 ? 'Préparer les compositions' : 'Ajouter une épreuve'}
        </h2>
        <p className="mt-1 text-kid-xs text-muted">
          Les leçons datées de {libelleDuMois(mois)} sont cochées. Décochez, ou ouvrez « autres
          leçons » pour ajouter une leçon plus ancienne.
        </p>

        {parMatiere.length === 0 ? (
          <p className="mt-2 text-kid-xs text-muted">Toutes les matières ont leur épreuve ce mois-ci.</p>
        ) : null}

        {parMatiere.map((g) => {
          const p = projets.get(g.matiere);
          if (!p) return null;
          const ouverte = ouvertes.has(g.matiere) || g.duMois.length === 0 && p.donner;
          const rangee = (l: LeconCochable) => {
            const prise = p.cochees.has(l.id);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => basculerLecon(g.matiere, l.id)}
                className={
                  'flex items-center gap-3 rounded-[var(--radius-tile)] border-2 px-3 py-2 text-left ' +
                  (prise ? 'border-ink bg-sand' : 'border-line bg-white-warm')
                }
              >
                <span
                  className={
                    'grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 text-kid-xs font-black ' +
                    (prise ? 'border-ink bg-ink text-white-warm' : 'border-line')
                  }
                >
                  {prise ? '✓' : ''}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-kid-sm font-bold">{l.title}</span>
                  <span className="block text-kid-xs text-muted">
                    {l.questions} questions
                    {l.taught_on
                      ? ` · ${new Date(l.taught_on + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}`
                      : ''}
                  </span>
                </span>
              </button>
            );
          };
          return (
            <div
              key={g.matiere}
              className={
                'mt-3 rounded-[var(--radius-card)] border-2 px-3 py-3 ' +
                (p.donner ? 'border-ink bg-white-warm' : 'border-line bg-white-warm/60')
              }
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => changer(g.matiere, (x) => ({ ...x, donner: !x.donner }))}
                  className={
                    'grid h-7 w-7 shrink-0 place-items-center rounded-md border-2 text-kid-sm font-black ' +
                    (p.donner ? 'border-ink bg-ink text-white-warm' : 'border-line')
                  }
                  aria-label={`Donner une épreuve de ${g.matiere}`}
                >
                  {p.donner ? '✓' : ''}
                </button>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-kid-sm font-extrabold">{g.matiere}</p>
                  <p className="text-kid-xs text-muted">
                    {g.duMois.length > 0
                      ? `${g.duMois.length} leçon${g.duMois.length > 1 ? 's' : ''} ce mois-ci`
                      : 'Pas de leçon datée ce mois-ci'}
                    {p.cochees.size > 0 ? ` · ${p.cochees.size} cochée${p.cochees.size > 1 ? 's' : ''}` : ''}
                  </p>
                </div>
              </div>

              {p.donner ? (
                <>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="text-kid-xs font-bold text-muted">Sur</span>
                    {TAILLES.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => changer(g.matiere, (x) => ({ ...x, bareme: n }))}
                        className={
                          'rounded-full border-2 px-3 py-1 text-kid-xs font-black ' +
                          (p.bareme === n ? 'border-ink bg-ink text-white-warm' : 'border-line bg-white-warm')
                        }
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 grid gap-1.5">{g.duMois.map(rangee)}</div>
                  {g.autres.length > 0 ? (
                    ouverte ? (
                      <div className="mt-2 grid gap-1.5">
                        <p className="text-kid-xs font-black tracking-wide text-muted">AUTRES LEÇONS</p>
                        {g.autres.map(rangee)}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setOuvertes(new Set([...ouvertes, g.matiere]))}
                        className="mt-2 text-kid-xs font-bold text-clay-dark underline"
                      >
                        Autres leçons de {g.matiere} ({g.autres.length})
                      </button>
                    )
                  ) : null}
                </>
              ) : null}
            </div>
          );
        })}
      </section>

      {/* Les mois passés : le bulletin en une ligne. */}
      {passes.length > 0 ? (
        <section className="mt-6">
          <h2 className="text-kid-sm font-extrabold">Les autres mois</h2>
          <div className="mt-2 grid gap-1.5">
            {passes.map((g) => (
              <button
                key={g.mois}
                type="button"
                onClick={() => setMois(g.mois)}
                className="rounded-[var(--radius-tile)] border border-line bg-white-warm px-3 py-2 text-left"
              >
                <p className="text-kid-sm font-bold first-letter:uppercase">{libelleDuMois(g.mois)}</p>
                <ResumeBulletin b={bulletinDuMois(g.mois, g.epreuves)} />
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {erreur ? <ErrorNote error={erreur} /> : null}

      <div className="fixed inset-x-0 bottom-0 border-t border-line bg-paper/95 p-3 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center gap-3">
          <p className="min-w-0 flex-1 text-kid-xs font-bold text-ink-2">
            {aDonner.length === 0
              ? 'Cochez au moins une matière et une leçon.'
              : aDonner.map((e) => `${e.matiere} sur ${e.vraiment}`).join(' · ')}
            {aDonner.some((e) => e.vraiment < e.bareme) ? (
              <span className="block text-muted">
                Certaines leçons ne portent pas assez de questions pour le barème choisi.
              </span>
            ) : null}
          </p>
          <button
            type="button"
            disabled={aDonner.length === 0 || envoi}
            onClick={donner}
            className="shrink-0 rounded-full bg-ink px-5 py-3 text-kid-sm font-black text-white-warm disabled:opacity-40"
          >
            {envoi
              ? 'Un instant…'
              : `Donner ${aDonner.length > 1 ? `les ${aDonner.length} épreuves` : 'l’épreuve'}`}
          </button>
        </div>
      </div>
    </main>
  );
}
