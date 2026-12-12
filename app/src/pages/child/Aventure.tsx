import { useEffect, useMemo, useRef, useState } from 'react';
import Chargement from '../../components/Chargement';
import { useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useSession } from '../../lib/auth';
import { toutLire } from '../../lib/toutLire';
import { recordAttempt } from '../../lib/progress';
import { rangDeLaClasse } from '../../lib/saisie';
import { jouerSon } from '../../lib/sons';
import { moisAJouer } from '../../lib/mois';
import { tirerQuestions, type LeconPourTirage } from '../../lib/composition';
import {
  COEURS,
  DEPART_AVENTURE,
  PARTIE_NEUVE,
  PORTES,
  QUESTIONS_A_TIRER,
  classement,
  construireNiveau,
  debutDeSemaine,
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
  type Essai,
  type Niveau,
  type Partie,
} from '../../lib/aventure';
import { usePersonnage } from '../../components/avatar/personnage';
import ItemPlayer, { type Reponse } from '../../components/items/ItemPlayer';
import Comprendre from '../../components/aventure/Comprendre';
import Piste, { Galets, Vignette } from '../../components/aventure/Piste';
import { nomDeBarriere } from '../../components/aventure/Obstacles';
import Onglets from '../../components/Onglets';
import Duel from '../../components/jeu/Duel';
import { chargerDuel } from '../../lib/duel';
import { ErrorNote } from '../../components/ui';
import type { ItemRow } from '../../types/db';

/**
 * La grande aventure : la page. La règle du jeu est dans lib/aventure.ts ;
 * ici, on prépare la partie et on pose les questions. La course est dessinée
 * par components/aventure/Piste.tsx.
 */

type Phase = 'accueil' | 'prepare' | 'jeu' | 'question' | 'fin';

type EnfantClasse = { first_name: string; class_id: string | null; classes: { rank: number; code: string } | null };

export default function Aventure() {
  const { childId } = useParams();
  const { session } = useSession();
  const parentId = session?.user.id ?? null;
  const client = useQueryClient();
  const { calcul, reglages } = usePersonnage(childId);

  const enfant = useQuery({
    queryKey: ['aventure-enfant', childId],
    enabled: Boolean(childId),
    queryFn: async () => {
      const { data, error } = await supabase.from('children').select('first_name, class_id, classes(rank, code)').eq('id', childId!).single();
      if (error) throw error;
      return data as unknown as EnfantClasse;
    },
  });
  const fratrie = useQuery({
    queryKey: ['fratrie', childId],
    enabled: Boolean(childId),
    queryFn: async () => {
      const { data, error } = await supabase.from('children').select('id, first_name').neq('id', childId!).order('created_at');
      if (error) throw error;
      return (data ?? []) as Array<{ id: string; first_name: string }>;
    },
  });
  const frere = fratrie.data?.[0] ?? null;

  // Les cours récents de sa classe, avec leurs questions, pour le tirage.
  const lecons = useQuery({
    queryKey: ['aventure-lecons', enfant.data?.class_id],
    enabled: Boolean(enfant.data?.class_id),
    queryFn: async (): Promise<Array<LeconPourTirage & { titre: string; matiere: string; date: string | null }>> => {
      const { data, error } = await supabase
        .from('lessons')
        .select('id, title, taught_on, subjects(label), notions(id, status, items(id, level, status))')
        .eq('status', 'approved')
        .eq('class_id', enfant.data!.class_id!);
      if (error) throw error;
      type Brut = {
        id: string;
        title: string;
        taught_on: string | null;
        subjects: { label: string } | { label: string }[] | null;
        notions: Array<{ id: string; status: string; items: Array<{ id: string; level: number; status: string }> | null }> | null;
      };
      const prets = ((data ?? []) as unknown as Brut[])
        .map((l) => ({
          id: l.id,
          titre: l.title,
          matiere: (Array.isArray(l.subjects) ? l.subjects[0]?.label : l.subjects?.label) ?? 'Autres cours',
          date: l.taught_on,
          notions: (l.notions ?? [])
            .filter((n) => n.status === 'approved')
            .map((n) => ({ id: n.id, items: (n.items ?? []).filter((i) => i.status === 'approved') }))
            .filter((n) => n.items.length > 0),
        }))
        .filter((l) => l.notions.length > 0);
      const mois = moisAJouer(prets.map((l) => l.date), new Date().toISOString());
      return prets.filter((l) => mois.some((m) => l.date?.startsWith(m)));
    },
  });

  const enfants = [childId!, ...(frere ? [frere.id] : [])];
  const essais = useQuery({
    queryKey: ['aventures', ...enfants],
    enabled: Boolean(childId) && fratrie.isSuccess,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('aventures')
        .select('child_id, distance, fautes, created_at')
        .in('child_id', enfants)
        .order('created_at', { ascending: false })
        .limit(500);
      if (error) throw error;
      return (data ?? []) as Essai[];
    },
  });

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

  const duel = useQuery({
    queryKey: ['duel', childId],
    enabled: Boolean(childId),
    queryFn: () => chargerDuel(childId!),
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
    if (!lecons.data || !parentId || !childId || bloquee || rangement) return;
    setErreur(null);
    setPhase('prepare');
    try {
      const graine = (Date.now() ^ (Math.random() * 0x7fffffff)) >>> 0;
      // Un ordre neuf à chaque aventure : les leçons et leurs notions mélangées.
      const melangees = melanger(lecons.data, graine).map((l, i) => ({ ...l, notions: melanger(l.notions, graine + i + 1) }));
      const ids = tirerQuestions(melangees, QUESTIONS_A_TIRER);
      const { data, error } = await supabase.from('items').select('*').in('id', ids);
      if (error) throw error;
      const par = new Map((data as ItemRow[]).map((i) => [i.id, i]));
      const items = ids.map((id) => par.get(id)).filter((i): i is ItemRow => Boolean(i));
      const ligne = await supabase.from('aventures').insert({ child_id: childId, parent_id: parentId }).select('id').single();
      if (ligne.error) throw ligne.error;
      essaiId.current = (ligne.data as { id: string }).id;
      setQuestions(items);
      setQi(0);
      setPartie(PARTIE_NEUVE);
      setCorrige(null);
      setNiveau(construireNiveau(graine));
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
  const semaine = debutDeSemaine(new Date());
  const tableau = classement(essais.data ?? [], semaine, enfants);
  const record = meilleur((essais.data ?? []).filter((e) => e.child_id === childId));
  const c = coureur.current;

  if (phase === 'accueil' || phase === 'prepare' || phase === 'fin' || !niveau) {
    const fin = phase === 'fin' && niveau;
    return (
      <main className="enfant mx-auto w-full max-w-5xl space-y-4 pb-16 sm:p-4 lg:p-6">
        {/* La scène d'abord : on voit le jeu avant de lire quoi que ce soit. */}
        <section className="relative overflow-hidden rounded-b-[var(--radius-card)] sm:rounded-[var(--radius-card)]">
          <Vignette
            monde={fin ? mondeDe(c.x) : 0}
            apparence={reglages.apparence}
            equipement={calcul.porte}
            energie={calcul.energie}
            className="h-[clamp(250px,42dvh,440px)]"
          />
          <h1 className="absolute top-3 right-3 left-4 flex min-h-14 items-center text-kid-lg leading-tight font-bold sm:text-kid-xl">La grande aventure</h1>
        </section>

        <div className="space-y-4 px-4 sm:px-0">
        {fin ? (
          <section className="rounded-[var(--radius-card)] bg-gold/35 p-5 text-center">
            <p className="text-kid font-bold">
              {finRaison.current === 'sommet'
                ? 'Tu as atteint le sommet !'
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

        {bloquee ? null : (lecons.data ?? []).length === 0 ? (
          <p className="text-center text-kid-sm font-bold text-ink-2">Pas encore de questions pour ta classe.</p>
        ) : (
          <button
            type="button"
            disabled={phase === 'prepare' || rangement || !parentId}
            onClick={() => void partir()}
            className="mx-auto block min-h-[68px] w-full max-w-xl rounded-full bg-clay px-4 text-kid-lg font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)] disabled:opacity-60"
          >
            {rangement ? 'On garde ton parcours…' : phase === 'prepare' ? 'On prépare la route…' : fin ? 'Repartir à l’aventure ▶' : 'Partir à l’aventure ▶'}
          </button>
        )}
        <div className="grid gap-4 md:grid-cols-2">
        {/* Le classement de la semaine entre frères : il repart à zéro chaque lundi. */}
        <section className={'rounded-[var(--radius-card)] bg-white-warm p-5' + (fin ? ' md:col-span-2' : '')}>
          <h2 className="text-kid-lg font-bold">Le plus loin cette semaine</h2>
          <ol className="mt-2 space-y-2">
            {tableau.map((l, i) => (
              <li
                key={l.child_id}
                className={
                  'flex items-center gap-3 rounded-2xl border-2 px-3 py-2 ' +
                  (l.child_id === childId ? 'border-ink bg-gold/30' : 'border-line')
                }
              >
                <span className="text-kid-lg font-black">{l.distance === 0 ? '·' : i === 0 ? '🥇' : '🥈'}</span>
                <span className="flex-1 text-kid font-black">{noms.get(l.child_id)}</span>
                <span className="text-kid font-black tabular-nums">{l.distance} m</span>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-kid-xs font-bold text-ink-2">
            Chacun répond aux questions de SA classe. Le classement repart à zéro lundi.
            {record ? ` Ton record : ${record.distance} m.` : ''}
          </p>
        </section>

        {fin ? null : (
          <section className="rounded-[var(--radius-card)] bg-white-warm p-5">
            <h2 className="text-kid-lg font-bold">Comment on joue</h2>
            <ul className="mt-3 space-y-3 text-kid-sm leading-snug font-medium">
              <li>Touche l’écran pour sauter les trous et les obstacles.</li>
              <li>Une barrière ? Réponds juste à une question de tes derniers cours pour l’ouvrir.</li>
              <li>Une faute coûte un cœur. Tu en as {COEURS} pour tout le parcours : réfléchis bien.</li>
            </ul>
          </section>
        )}
        </div>
        {duel.data && !fin ? <Duel duel={duel.data} childId={childId!} /> : null}
        </div>
        {phase === 'prepare' ? null : <Onglets childId={childId!} ici="aventure" />}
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
                  Barrière {c.porte} : {nomDeBarriere(c.porte)}
                </p>
                <span className="hidden sm:block">
                  <Galets ouvertes={c.ouvertes} />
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
