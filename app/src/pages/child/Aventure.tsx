import { useEffect, useMemo, useRef, useState } from 'react';
import Chargement from '../../components/Chargement';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useSession } from '../../lib/auth';
import { toutLire } from '../../lib/toutLire';
import { recordAttempt } from '../../lib/progress';
import { rangDeLaClasse } from '../../lib/saisie';
import { jouerSon } from '../../lib/sons';
import { circuitDe, etapesFaites, leconsDuCircuit, type Circuit } from '../../lib/circuits';
import { tirerQuestions } from '../../lib/composition';
import {
  COEURS,
  DEPART_AVENTURE,
  PARTIE_NEUVE,
  PORTES,
  PORTES_PAR_MONDE,
  QUESTIONS_A_TIRER,
  construireNiveau,
  distanceDe,
  notionsARefaire,
  partagerReponses,
  type ReponseDatee,
  meilleur,
  mondeDe,
  melanger,
  ouvrir,
  repondre,
  type Coureur,
  type Niveau,
  type Partie,
} from '../../lib/aventure';
import { usePersonnage } from '../../components/avatar/personnage';
import ItemPlayer, { type Reponse } from '../../components/items/ItemPlayer';
import Comprendre from '../../components/aventure/Comprendre';
import Piste, { Galets, Vignette } from '../../components/aventure/Piste';
import { nomDeBarriere } from '../../components/aventure/Obstacles';
import Classement from '../../components/aventure/Classement';
import { useEnfantEtFrere, useLeconsDeLAventure, useParcours } from '../../components/aventure/donnees';
import { ErrorNote } from '../../components/ui';
import type { ItemRow } from '../../types/db';

/**
 * La grande aventure : la page. La règle du jeu est dans lib/aventure.ts ;
 * ici, on prépare la partie et on pose les questions. La course est dessinée
 * par components/aventure/Piste.tsx.
 */

type Phase = 'accueil' | 'prepare' | 'jeu' | 'question' | 'fin';

/** La page d'un circuit ; une adresse inconnue ramène à la liste. */
export default function Aventure() {
  const { childId, circuit } = useParams();
  const c = circuitDe(circuit);
  return c ? <Course key={c.cle} circuit={c} /> : <Navigate to={`/enfant/${childId}/aventure`} replace />;
}

function Course({ circuit }: { circuit: Circuit }) {
  const { childId } = useParams();
  const { session } = useSession();
  const parentId = session?.user.id ?? null;
  const client = useQueryClient();
  const { calcul, reglages } = usePersonnage(childId);

  const { enfant, fratrie, frere } = useEnfantEtFrere(childId);
  const lecons = useLeconsDeLAventure(enfant.data?.class_id);
  // Les questions viennent de ses cours à lui ; les notions à reprendre, elles,
  // peuvent venir d'un autre circuit : on garde donc aussi la liste entière.
  const siennes = useMemo(() => leconsDuCircuit(lecons.data ?? [], circuit.cle, new Date().toISOString()), [lecons.data, circuit.cle]);
  const enfants = [childId!, ...(frere ? [frere.id] : [])];
  const essais = useParcours(enfants, Boolean(childId) && fratrie.isSuccess);

  // Les notions à comprendre : celles des questions ratées à la dernière
  // aventure. Tant qu'elles ne sont pas comprises (toutes leurs marches
  // montées, de la plus facile à la plus difficile), on ne repart pas.
  const dette = useQuery({
    queryKey: ['aventure-a-refaire', childId],
    enabled: Boolean(childId),
    queryFn: async (): Promise<{ pendant: ReponseDatee[]; apres: ReponseDatee[] }> => {
      const derniere = await supabase
        .from('aventures')
        .select('justes, fautes, created_at')
        .eq('child_id', childId!)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (derniere.error) throw derniere.error;
      const a = derniere.data as { justes: number; fautes: number; created_at: string } | null;
      if (!a || a.fautes === 0) return { pendant: [], apres: [] };
      // Toutes, par pages. « .limit(2000) » ne donnait que les mille premières :
      // Supabase coupe là sans le dire. Au-delà, les réponses les plus récentes,
      // celles qui montrent qu'il a compris, manquaient, et il restait bloqué.
      const depuis = await toutLire<ReponseDatee>((de, fin) =>
        supabase
          .from('attempts')
          .select('item_id, correct, created_at')
          .eq('child_id', childId!)
          .gte('created_at', a.created_at)
          .order('created_at')
          .order('id')
          .range(de, fin),
      );
      return partagerReponses(depuis, a);
    },
  });

  // ── La partie ─────────────────────────────────────────────────────────────
  const [phase, setPhase] = useState<Phase>('accueil');
  const [niveau, setNiveau] = useState<Niveau | null>(null);
  const [questions, setQuestions] = useState<ItemRow[]>([]);
  const [qi, setQi] = useState(0);
  const [partie, setPartie] = useState<Partie>(PARTIE_NEUVE);
  const [corrige, setCorrige] = useState<Reponse | null>(null);
  const [erreur, setErreur] = useState<unknown>(null);
  /** La croix met en pause : un doigt mal posé n'arrête pas une aventure. */
  const [pause, setPause] = useState(false);
  /** La partie finie s'enregistre : on attend de connaître les notions à reprendre. */
  const [rangement, setRangement] = useState(false);
  const coureur = useRef<Coureur>(DEPART_AVENTURE);
  const essaiId = useRef<string | null>(null);
  /** Les réponses en train de s'enregistrer, à la file. */
  const ecriture = useRef<Promise<void>>(Promise.resolve());
  const finRaison = useRef<'coeurs' | 'sommet' | 'questions' | 'arret'>('arret');

  // La correction s'ouvre en bas : la bonne réponse doit rester sous les yeux.
  const fiche = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (corrige) fiche.current?.querySelector('.border-leaf')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [corrige]);
  // Une réponse sous le bord de l'écran, ça se dit : répondre sans l'avoir vue coûterait un cœur.
  const [cachees, setCachees] = useState(false);
  useEffect(() => {
    const el = fiche.current;
    if (!el) return setCachees(false);
    const voir = () => setCachees(el.scrollHeight - el.scrollTop - el.clientHeight > 30);
    voir();
    const o = new ResizeObserver(voir);
    o.observe(el);
    if (el.firstElementChild) o.observe(el.firstElementChild);
    el.addEventListener('scroll', voir, { passive: true });
    return () => {
      o.disconnect();
      el.removeEventListener('scroll', voir);
    };
  }, [phase, qi]);

  const rang = rangDeLaClasse(enfant.data?.classes);

  // Chaque question, et le cours d'où elle vient : on le dit à l'enfant.
  const { coursDe, infoDe, marchesDe, leconParId } = useMemo(() => {
    const coursDe = new Map<string, { titre: string; matiere: string; date: string | null }>();
    const infoDe = new Map<string, { notion: string; niveau: number; lecon: string }>();
    const marchesDe = new Map<string, number[]>();
    for (const l of lecons.data ?? [])
      for (const n of l.notions) {
        marchesDe.set(n.id, n.items.map((i) => i.level));
        for (const i of n.items) {
          coursDe.set(i.id, l);
          infoDe.set(i.id, { notion: n.id, niveau: i.level, lecon: l.id });
        }
      }
    return { coursDe, infoDe, marchesDe, leconParId: new Map((lecons.data ?? []).map((l) => [l.id, l])) };
  }, [lecons.data]);
  const aRefaire = dette.data
    ? notionsARefaire(dette.data.pendant, dette.data.apres, (i) => infoDe.get(i), (n) => marchesDe.get(n) ?? [])
    : [];
  const bloquee = aRefaire.some((c) => !c.comprise);

  async function partir() {
    if (siennes.length === 0 || !parentId || !childId || bloquee || rangement) return;
    setErreur(null);
    setPhase('prepare');
    try {
      const graine = (Date.now() ^ (Math.random() * 0x7fffffff)) >>> 0;
      // Un ordre neuf à chaque aventure : les leçons et leurs notions mélangées.
      const melangees = melanger(siennes, graine).map((l, i) => ({ ...l, notions: melanger(l.notions, graine + i + 1) }));
      const ids = tirerQuestions(melangees, QUESTIONS_A_TIRER);
      const { data, error } = await supabase.from('items').select('*').in('id', ids);
      if (error) throw error;
      const par = new Map((data as ItemRow[]).map((i) => [i.id, i]));
      const items = ids.map((id) => par.get(id)).filter((i): i is ItemRow => Boolean(i));
      const ligne = await supabase.from('aventures').insert({ child_id: childId, parent_id: parentId, circuit: circuit.cle }).select('id').single();
      if (ligne.error) throw ligne.error;
      essaiId.current = (ligne.data as { id: string }).id;
      setQuestions(items);
      setQi(0);
      setPartie(PARTIE_NEUVE);
      setCorrige(null);
      setNiveau(construireNiveau(graine, circuit.cle));
      coureur.current = DEPART_AVENTURE;
      setPhase('jeu');
    } catch (e) {
      setErreur(e);
      setPhase('accueil');
    }
  }

  async function garder(p: Partie, finie: boolean) {
    if (!essaiId.current || !niveau) return;
    const c = coureur.current;
    const { error } = await supabase
      .from('aventures')
      .update({
        distance: distanceDe(c, niveau),
        portes: c.ouvertes,
        justes: p.justes,
        fautes: p.fautes,
        cauris: c.cauris,
        finie,
        updated_at: new Date().toISOString(),
      })
      .eq('id', essaiId.current);
    if (error) setErreur(error);
  }

  function terminer(raison: typeof finRaison.current, p: Partie) {
    finRaison.current = raison;
    setRangement(true);
    setPause(false);
    setPhase('fin');
    jouerSon(raison === 'sommet' ? 'coffre' : 'fete');
    void ranger(p);
  }

  /**
   * La dernière réponse d'abord, puis la partie, puis les notions à reprendre :
   * dans cet ordre, une faute ne peut pas être oubliée sur un réseau lent.
   */
  async function ranger(p: Partie) {
    try {
      await ecriture.current;
      await garder(p, true);
      await Promise.all([
        client.invalidateQueries({ queryKey: ['aventures'] }),
        client.invalidateQueries({ queryKey: ['aventure-a-refaire', childId] }),
      ]);
    } catch (e) {
      setErreur(e);
    } finally {
      setRangement(false);
    }
  }

  function aLaBarriere() {
    if (qi >= questions.length) return terminer('questions', partie);
    setPhase('question');
  }

  function repondu(r: Reponse) {
    const item = questions[qi];
    if (!item || corrige || !parentId || !childId) return;
    setCorrige(r);
    jouerSon(r.correct ? 'juste' : 'faux');
    const p = repondre(partie, r.correct);
    setPartie(p);
    // Les réponses comptent comme en révision : le choix du père, comme en composition.
    // L'une après l'autre : une réponse lente ne se fait pas doubler par la suivante.
    const avant = ecriture.current;
    ecriture.current = (async () => {
      await avant;
      try {
        await recordAttempt({ parentId, childId, item, answer: r.donnee, correct: r.correct });
      } catch (e) {
        setErreur(e);
      }
      await garder(p, false);
    })();
  }

  function suite() {
    const r = corrige;
    setCorrige(null);
    setQi((n) => n + 1);
    if (partie.finie) return terminer('coeurs', partie);
    if (r?.correct) {
      coureur.current = ouvrir(coureur.current);
      jouerSon('fete');
      setPhase('jeu');
      return;
    }
    // Une faute : une autre question, à la même barrière.
    if (qi + 1 >= questions.length) return terminer('questions', partie);
  }

  if (enfant.error || lecons.error) return <main className="mx-auto max-w-md p-4"><ErrorNote error={enfant.error ?? lecons.error} /></main>;
  if (!enfant.data || !calcul || lecons.isLoading || dette.isLoading) return <Chargement label="On prépare l’aventure…" />;

  const prenom = enfant.data.first_name;
  const noms = new Map([[childId!, prenom], ...(frere ? [[frere.id, frere.first_name] as [string, string]] : [])]);
  const record = meilleur((essais.data ?? []).filter((e) => e.child_id === childId && e.circuit === circuit.cle));
  const faites = etapesFaites(record?.portes ?? 0);
  const c = coureur.current;

  if (phase === 'accueil' || phase === 'prepare' || phase === 'fin' || !niveau) {
    const fin = phase === 'fin' && niveau;
    return (
      <main className="enfant mx-auto w-full max-w-3xl space-y-4 pb-16 sm:p-4 lg:p-6">
        {/* La scène d'abord : on voit le jeu avant de lire quoi que ce soit. */}
        <section className="relative overflow-hidden rounded-b-[var(--radius-card)] sm:rounded-[var(--radius-card)]">
          <Vignette
            circuit={circuit.cle}
            monde={fin ? mondeDe(c.x) : 0}
            apparence={reglages.apparence}
            equipement={calcul.porte}
            energie={calcul.energie}
            className="h-[clamp(250px,42dvh,440px)]"
          />
          <Link
            to={`/enfant/${childId}/aventure`}
            aria-label="Retour aux circuits"
            className="absolute top-3 left-3 grid size-14 place-items-center rounded-full bg-white-warm shadow-[var(--shadow-tile)]"
          >
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </Link>
        </section>

        <div className="space-y-4 px-4 sm:px-0">
        <div>
          <h1 className="text-kid-xl leading-tight font-bold">{circuit.nom}</h1>
          <p className="text-kid-sm text-ink-2">{circuit.matieres}</p>
        </div>
        {fin ? (
          <section className="rounded-[var(--radius-card)] bg-gold/35 p-5 text-center">
            <p className="text-kid font-bold">
              {finRaison.current === 'sommet'
                ? circuit.victoire
                : finRaison.current === 'coeurs'
                  ? 'Plus de cœur. Bien couru !'
                  : finRaison.current === 'questions'
                    ? 'Toutes les questions sont faites !'
                    : 'Aventure arrêtée'}
            </p>
            <p className="mt-1 text-[56px] leading-none font-bold tabular-nums">{distanceDe(c, niveau)} m</p>
            <p className="mt-2 text-kid-sm font-semibold">
              {c.ouvertes} barrière{c.ouvertes > 1 ? 's' : ''} ouverte{c.ouvertes > 1 ? 's' : ''} sur {PORTES} · {partie.justes} juste
              {partie.justes > 1 ? 's' : ''} · {partie.fautes} faute{partie.fautes > 1 ? 's' : ''} · {c.cauris} cauri{c.cauris > 1 ? 's' : ''}
            </p>
            {partie.fautes > 0 ? (
              <p className="mt-2 text-kid-sm font-semibold text-ink-2">Avant de repartir, comprends bien les notions de tes fautes.</p>
            ) : null}
          </section>
        ) : null}

        {erreur ? <ErrorNote error={erreur} /> : null}
        {dette.error ? <ErrorNote error={dette.error} /> : null}

        {aRefaire.length > 0 && phase !== 'prepare' && !rangement && parentId ? (
          // Avant de rejouer : les notions des questions ratées, comprises pour de bon.
          <Comprendre
            childId={childId!}
            parentId={parentId}
            rang={rang}
            notions={aRefaire}
            lecons={leconParId}
            relire={() => dette.refetch()}
          />
        ) : null}

        {fin || bloquee ? null : (
          <div className="rounded-[var(--radius-tile)] bg-sand px-4 py-3">
            <p className="text-kid leading-snug font-medium">« {circuit.parole} »</p>
            <p className="mt-1 text-kid-sm font-bold">{circuit.guide}</p>
          </div>
        )}

        {bloquee ? null : siennes.length === 0 ? (
          <p className="text-center text-kid-sm font-bold text-ink-2">Pas encore de cours pour ce circuit.</p>
        ) : (
          <button
            type="button"
            disabled={phase === 'prepare' || rangement || !parentId}
            onClick={() => void partir()}
            className="mx-auto block min-h-[68px] w-full max-w-xl rounded-full bg-clay px-4 text-kid-lg font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)] disabled:opacity-60"
          >
            {rangement ? 'On garde ton parcours…' : phase === 'prepare' ? 'On prépare la route…' : fin ? 'Repartir' : 'Partir'}
          </button>
        )}
        {fin ? null : (
          <section className="rounded-[var(--radius-card)] border border-line bg-white-warm p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h2 className="text-kid-lg font-bold">Le chemin</h2>
              <p className="text-kid-sm font-bold tabular-nums">{record && record.distance > 0 ? `Record ${record.distance} m` : `${COEURS} cœurs au départ`}</p>
            </div>
            <ol className="mt-3 space-y-2">
              {circuit.etapes.map((nom, k) => (
                <li key={nom} className="flex min-h-[54px] items-center gap-3">
                  <span
                    className={
                      'grid size-11 shrink-0 place-items-center rounded-full text-kid font-bold ' +
                      (faites[k] === PORTES_PAR_MONDE ? 'bg-gold' : faites[k] > 0 || k === 0 || faites[k - 1] === PORTES_PAR_MONDE ? 'bg-ink text-white-warm' : 'bg-line')
                    }
                  >
                    {faites[k] === PORTES_PAR_MONDE ? '✓' : k + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-kid leading-tight font-bold">{nom}</span>
                    <span className="block text-kid-sm text-ink-2">
                      {faites[k] === PORTES_PAR_MONDE ? 'Les 10 barrières ouvertes' : faites[k] > 0 ? `${faites[k]} barrière${faites[k] > 1 ? 's' : ''} sur 10` : '10 barrières à ouvrir'}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <Classement titre="Le plus loin cette semaine" circuit={circuit.cle} parcours={essais.data ?? []} noms={noms} childId={childId!} />
        </div>
      </main>
    );
  }

  // ── Le jeu ────────────────────────────────────────────────────────────────
  const item = questions[qi];

  return (
    // Tout l'écran est au jeu. La question s'ouvre sous la scène quand le
    // téléphone est debout, à côté quand il est couché : la barrière et le
    // personnage restent toujours visibles.
    <main className="enfant fixed inset-0 z-40 flex flex-col overflow-hidden overscroll-none bg-white-warm landscape:flex-row">
      <div className={phase === 'question' ? 'relative h-[196px] shrink-0 sm:h-[34%] landscape:h-full landscape:flex-1' : 'relative min-h-0 flex-1'}>
        <Piste
          niveau={niveau}
          coureur={coureur}
          coeurs={partie.coeurs}
          enCourse={phase === 'jeu' && !pause}
          question={phase === 'question'}
          apparence={reglages.apparence}
          equipement={calcul.porte}
          energie={calcul.energie}
          onPorte={aLaBarriere}
          onArrive={() => terminer('sommet', partie)}
          onPause={() => setPause(true)}
        />
      </div>

      {phase === 'question' && item ? (
        <section
          aria-label={`Barrière ${c.porte}`}
          className="surgit flex min-h-0 flex-1 flex-col bg-white-warm landscape:w-[54%] landscape:max-w-[680px] landscape:flex-none"
        >
          <div ref={fiche} key={item.id} className="question-aventure min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-3 pb-4 sm:px-8 sm:pt-6">
            <div className="mx-auto max-w-2xl">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <p className="text-kid-sm font-semibold">
                  Barrière {c.porte} : {nomDeBarriere(c.porte, circuit.cle)}
                </p>
                <span className="hidden sm:block">
                  <Galets circuit={circuit.cle} ouvertes={c.ouvertes} />
                </span>
              </div>
              {/* De quel cours vient la question : la matière, le titre, le jour. */}
              {coursDe.get(item.id) ? (
                <p className="mt-1.5 mb-3 rounded-2xl bg-sand px-3 py-1.5 text-kid-xs sm:mb-4 sm:px-4 sm:py-2 leading-snug font-medium">
                  {coursDe.get(item.id)!.matiere} · <b className="font-semibold">« {coursDe.get(item.id)!.titre} »</b>
                  {coursDe.get(item.id)!.date ? <span className="text-ink-2"> · cours du {jourDuCours(coursDe.get(item.id)!.date!)}</span> : null}
                </p>
              ) : null}
              <ItemPlayer item={item} rang={rang} verrouille={corrige !== null} onRepondre={repondu} />
            </div>
          </div>
          {cachees && !corrige ? (
            <button
              type="button"
              onClick={() => fiche.current?.scrollBy({ top: 260, behavior: 'smooth' })}
              className="min-h-14 shrink-0 bg-sand text-kid-sm font-semibold"
            >
              Voir la suite ↓
            </button>
          ) : null}
          {/* Le résultat et la suite, toujours au même endroit, sous le pouce. */}
          {corrige ? (
            <div
              role="status"
              className={'monte shrink-0 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8 ' + (corrige.correct ? 'bg-mint' : 'bg-sand')}
            >
              <div className="mx-auto max-w-2xl [@media(max-height:500px)]:flex [@media(max-height:500px)]:items-center [@media(max-height:500px)]:gap-4">
                <div className="max-h-[22dvh] overflow-y-auto [@media(max-height:500px)]:flex-1">
                  <p className="text-kid font-bold">{corrige.correct ? 'Bravo, c’est juste !' : 'Pas tout à fait : un cœur de moins.'}</p>
                  {item.explain ? <p className="mt-0.5 text-kid-sm leading-snug font-medium">{item.explain}</p> : null}
                </div>
                <button
                  type="button"
                  onClick={suite}
                  className="mt-3 min-h-[60px] w-full rounded-full bg-clay [@media(max-height:500px)]:mt-0 [@media(max-height:500px)]:flex-1 px-4 text-kid font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
                >
                  {corrige.correct ? 'Ouvrir la barrière' : partie.finie ? 'Voir jusqu’où je suis allé' : 'Une autre question'}
                </button>
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {erreur ? (
        <div className="absolute inset-x-4 top-20 z-10 mx-auto max-w-md">
          <ErrorNote error={erreur} />
        </div>
      ) : null}

      {pause ? (
        <div role="dialog" aria-modal="true" aria-label="Pause" className="absolute inset-0 z-20 grid place-items-center bg-ink/50 p-4">
          <div className="surgit w-full max-w-sm rounded-[var(--radius-card)] bg-white-warm p-6 text-center">
            <p className="text-kid-xl font-bold">Pause</p>
            <p className="mt-1 text-kid-sm font-medium">Tu es à {distanceDe(c, niveau)} m. Si tu arrêtes, la prochaine aventure repart du début.</p>
            <button
              type="button"
              autoFocus
              onClick={() => setPause(false)}
              className="mt-5 min-h-[64px] w-full rounded-full bg-clay text-kid-lg font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
            >
              Continuer
            </button>
            <button type="button" onClick={() => terminer('arret', partie)} className="mt-4 min-h-[56px] w-full rounded-full border-2 border-line text-kid-sm font-semibold">
              Arrêter l’aventure
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}

/** « 19 novembre » : le jour du cours, comme le maître l'a donné. */
function jourDuCours(iso: string): string {
  const [, m, j] = iso.slice(0, 10).split('-').map(Number);
  const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  return `${j} ${mois[m - 1] ?? ''}`;
}
