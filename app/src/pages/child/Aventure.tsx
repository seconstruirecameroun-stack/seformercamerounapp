import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useSession } from '../../lib/auth';
import { recordAttempt } from '../../lib/progress';
import { rangDeLaClasse } from '../../lib/saisie';
import { jouerSon } from '../../lib/sons';
import { MOIS_EN_PRIORITE } from '../../lib/ile';
import { tirerQuestions, type LeconPourTirage } from '../../lib/composition';
import {
  COEURS,
  DEPART_AVENTURE,
  MONDES,
  PARTIE_NEUVE,
  PORTES,
  QUESTIONS_A_TIRER,
  avancer,
  classement,
  construireNiveau,
  debutDeSemaine,
  distanceDe,
  meilleur,
  melanger,
  mondeDe,
  ouvrir,
  repondre,
  sauter,
  xDeLaPorte,
  type Coureur,
  type Essai,
  type Niveau,
  type Partie,
} from '../../lib/aventure';
import { usePersonnage } from '../../components/avatar/personnage';
import PersonnageIle from '../../components/ile/PersonnageIle';
import ItemPlayer, { type Reponse } from '../../components/items/ItemPlayer';
import { ErrorNote, Loading } from '../../components/ui';
import type { ItemRow } from '../../types/db';

/**
 * La grande aventure : la page. La règle du jeu est dans lib/aventure.ts ;
 * ici, on dessine, on écoute le doigt, et on pose les questions.
 */

type Phase = 'accueil' | 'prepare' | 'jeu' | 'question' | 'fin';

type EnfantClasse = { first_name: string; class_id: string | null; classes: { rank: number; code: string } | null };

const PX = 36; // pixels par mètre
const LARGEUR = 360;
const HAUTEUR = 220;
const SOL = 176;
const COUREUR_A = 3.2; // mètres à gauche du personnage dans l'écran

const CIELS = [
  ['#bfe6c8', '#e9f7df'], // forêt
  ['#ffd9a0', '#fff3d6'], // savane
  ['#b9d7f0', '#eef5fb'], // mont
];
const SOLS = ['#5a9e3c', '#c99a4b', '#8a7f72'];
const TERRES = ['#7a4f2a', '#a0703a', '#5f574e'];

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

  // Les leçons de novembre de sa classe, avec leurs questions, pour le tirage.
  const lecons = useQuery({
    queryKey: ['aventure-lecons', enfant.data?.class_id],
    enabled: Boolean(enfant.data?.class_id),
    queryFn: async (): Promise<LeconPourTirage[]> => {
      const { data, error } = await supabase
        .from('lessons')
        .select('id, taught_on, notions(id, status, items(id, level, status))')
        .eq('status', 'approved')
        .eq('class_id', enfant.data!.class_id!);
      if (error) throw error;
      type Brut = {
        id: string;
        taught_on: string | null;
        notions: Array<{ id: string; status: string; items: Array<{ id: string; level: number; status: string }> | null }> | null;
      };
      return ((data ?? []) as unknown as Brut[])
        .filter((l) => (l.taught_on ?? '').startsWith(MOIS_EN_PRIORITE))
        .map((l) => ({
          id: l.id,
          notions: (l.notions ?? [])
            .filter((n) => n.status === 'approved')
            .map((n) => ({ id: n.id, items: (n.items ?? []).filter((i) => i.status === 'approved') }))
            .filter((n) => n.items.length > 0),
        }))
        .filter((l) => l.notions.length > 0);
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

  // ── La partie ─────────────────────────────────────────────────────────────
  const [phase, setPhase] = useState<Phase>('accueil');
  const [niveau, setNiveau] = useState<Niveau | null>(null);
  const [questions, setQuestions] = useState<ItemRow[]>([]);
  const [qi, setQi] = useState(0);
  const [partie, setPartie] = useState<Partie>(PARTIE_NEUVE);
  const [corrige, setCorrige] = useState<Reponse | null>(null);
  const [erreur, setErreur] = useState<unknown>(null);
  const [, setImage] = useState(0);
  const coureur = useRef<Coureur>(DEPART_AVENTURE);
  const essaiId = useRef<string | null>(null);
  const finRaison = useRef<'coeurs' | 'sommet' | 'questions' | 'arret'>('arret');

  const rang = rangDeLaClasse(enfant.data?.classes);

  async function partir() {
    if (!lecons.data || !parentId || !childId) return;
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
    if (finie) void client.invalidateQueries({ queryKey: ['aventures'] });
  }

  function terminer(raison: typeof finRaison.current, p: Partie) {
    finRaison.current = raison;
    void garder(p, true);
    setPhase('fin');
    jouerSon(raison === 'sommet' ? 'coffre' : 'fete');
  }

  // La boucle : le personnage court, et s'arrête aux barrières.
  useEffect(() => {
    if (phase !== 'jeu' || !niveau) return;
    let avant = performance.now();
    let id = 0;
    const tour = (t: number) => {
      const dt = Math.min(0.05, (t - avant) / 1000);
      avant = t;
      const c0 = coureur.current;
      const c = avancer(c0, niveau, dt);
      if (c.cauris > c0.cauris) jouerSon('piece');
      if (c.etat === 'tombe' && c0.etat !== 'tombe') jouerSon('faux');
      coureur.current = c;
      setImage((n) => n + 1);
      if (c.etat === 'porte') {
        if (qi >= questions.length) return terminer('questions', partie);
        setPhase('question');
        return;
      }
      if (c.etat === 'arrive') return terminer('sommet', partie);
      id = requestAnimationFrame(tour);
    };
    id = requestAnimationFrame(tour);
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, niveau]);

  // Le saut : un doigt sur l'écran, ou la barre d'espace.
  const saut = () => {
    if (phase !== 'jeu') return;
    const c = sauter(coureur.current);
    if (c !== coureur.current) jouerSon('etape');
    coureur.current = c;
  };
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        saut();
      }
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  });

  async function repondu(r: Reponse) {
    const item = questions[qi];
    if (!item || corrige || !parentId || !childId) return;
    setCorrige(r);
    jouerSon(r.correct ? 'juste' : 'faux');
    const p = repondre(partie, r.correct);
    setPartie(p);
    try {
      // Les réponses comptent comme en révision : le choix du père, comme en composition.
      await recordAttempt({ parentId, childId, item, answer: r.donnee, correct: r.correct });
    } catch (e) {
      setErreur(e);
    }
    void garder(p, false);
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
  if (!enfant.data || !calcul || lecons.isLoading) return <Loading label="On prépare l’aventure…" />;

  const prenom = enfant.data.first_name;
  const noms = new Map([[childId!, prenom], ...(frere ? [[frere.id, frere.first_name] as [string, string]] : [])]);
  const semaine = debutDeSemaine(new Date());
  const tableau = classement(essais.data ?? [], semaine, enfants);
  const record = meilleur((essais.data ?? []).filter((e) => e.child_id === childId));
  const c = coureur.current;
  const monde = mondeDe(c.x);

  if (phase === 'accueil' || phase === 'prepare' || phase === 'fin' || !niveau) {
    const fin = phase === 'fin' && niveau;
    return (
      <main className="mx-auto max-w-md space-y-4 p-4 pb-16">
        <header className="flex items-center gap-3">
          <Link to={`/enfant/${childId}`} aria-label="Retour" className="grid h-11 w-11 place-items-center rounded-full border-2 border-line bg-white-warm text-kid-lg font-black">
            ←
          </Link>
          <h1 className="text-kid-xl font-black">🏃🏾 La grande aventure</h1>
        </header>

        {fin ? (
          <section className="rounded-[var(--radius-card)] border-2 border-ink bg-[linear-gradient(135deg,#fde68a,#fef3c7)] p-4 text-center">
            <p className="text-kid-xs font-black tracking-wide text-clay-dark">
              {finRaison.current === 'sommet'
                ? '🏔️ TU AS ATTEINT LE SOMMET !'
                : finRaison.current === 'coeurs'
                  ? '💔 PLUS DE CŒUR'
                  : finRaison.current === 'questions'
                    ? 'TOUTES LES QUESTIONS SONT FAITES'
                    : 'AVENTURE ARRÊTÉE'}
            </p>
            <p className="mt-1 text-[44px] font-black leading-none tabular-nums">{distanceDe(c, niveau)} m</p>
            <p className="mt-2 text-kid-sm font-bold">
              {c.ouvertes} barrière{c.ouvertes > 1 ? 's' : ''} ouverte{c.ouvertes > 1 ? 's' : ''} sur {PORTES} · {partie.justes} juste
              {partie.justes > 1 ? 's' : ''} · {partie.fautes} faute{partie.fautes > 1 ? 's' : ''} · 🐚 {c.cauris}
            </p>
            {partie.fautes > 0 ? (
              <p className="mt-2 text-kid-xs font-bold text-ink-2">Les questions ratées reviendront dans tes leçons : c’est là qu’on les apprend.</p>
            ) : null}
          </section>
        ) : (
          <section className="rounded-[var(--radius-card)] border-2 border-ink bg-[linear-gradient(135deg,var(--color-mint),var(--color-sky))] p-4">
            <p className="text-kid font-black leading-snug">
              Cours à travers la forêt, la savane et le mont Cameroun. Touche l’écran pour sauter les trous et les rochers.
            </p>
            <p className="mt-2 text-kid-sm font-bold leading-snug text-ink-2">
              Une barrière bloque la route ? Réponds juste à la question de ton cours de novembre pour l’ouvrir. Une faute coûte un cœur : tu en as{' '}
              {COEURS}.
            </p>
          </section>
        )}

        {/* Le classement de la semaine entre frères : il repart à zéro chaque lundi. */}
        <section className="rounded-[var(--radius-card)] border-2 border-ink bg-white-warm p-4">
          <p className="text-kid-xs font-black tracking-wide text-clay-dark">🏆 QUI EST ALLÉ LE PLUS LOIN CETTE SEMAINE ?</p>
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

        {erreur ? <ErrorNote error={erreur} /> : null}

        {(lecons.data ?? []).length === 0 ? (
          <p className="text-center text-kid-sm font-bold text-ink-2">Pas encore de questions de novembre pour ta classe.</p>
        ) : (
          <button
            type="button"
            disabled={phase === 'prepare' || !parentId}
            onClick={() => void partir()}
            className="min-h-[64px] w-full rounded-full bg-clay px-4 text-kid-lg font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)] disabled:opacity-60"
          >
            {phase === 'prepare' ? 'On prépare la route…' : fin ? 'Repartir à l’aventure ▶' : 'Partir à l’aventure ▶'}
          </button>
        )}
      </main>
    );
  }

  // ── Le jeu ────────────────────────────────────────────────────────────────
  const camera = c.x - COUREUR_A;
  const versEcran = (x: number) => (x - camera) * PX;
  const visibles = niveau.obstacles.filter((o) => o.x > camera - 4 && o.x < camera + LARGEUR / PX + 2);
  const portes = [];
  for (let n = 1; n <= PORTES; n++) {
    const x = xDeLaPorte(n);
    if (x > camera - 4 && x < camera + LARGEUR / PX + 2) portes.push({ n, x });
  }
  const item = questions[qi];

  return (
    <main className="mx-auto max-w-md space-y-3 p-3 pb-16">
      <header className="flex items-center justify-between gap-2 rounded-full border-2 border-line bg-white-warm px-4 py-2 text-kid-sm font-black">
        <span aria-label={`${partie.coeurs} cœurs`}>{'❤️'.repeat(partie.coeurs)}{'🤍'.repeat(Math.max(0, COEURS - partie.coeurs))}</span>
        <span className="tabular-nums">{distanceDe(c, niveau)} m</span>
        <span className="tabular-nums">🚧 {c.ouvertes}/{PORTES}</span>
        <span className="tabular-nums">🐚 {c.cauris}</span>
      </header>

      <div
        className="relative touch-none select-none overflow-hidden rounded-[var(--radius-card)] border-2 border-ink"
        onPointerDown={(e) => {
          e.preventDefault();
          saut();
        }}
        role="application"
        aria-label="Touche pour sauter"
      >
        <svg viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`} className="block w-full">
          <defs>
            <linearGradient id="ciel" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={CIELS[monde][0]} />
              <stop offset="1" stopColor={CIELS[monde][1]} />
            </linearGradient>
          </defs>
          <rect width={LARGEUR} height={HAUTEUR} fill="url(#ciel)" />
          <Decor monde={monde} camera={camera} />

          {/* Le sol, avec ses trous. */}
          <rect x={0} y={SOL} width={LARGEUR} height={HAUTEUR - SOL} fill={TERRES[monde]} />
          <rect x={0} y={SOL} width={LARGEUR} height={8} fill={SOLS[monde]} />
          {visibles.map((o, i) => {
            if (o.genre === 'trou')
              return (
                <g key={'t' + i}>
                  <rect x={versEcran(o.x)} y={SOL} width={o.largeur * PX} height={HAUTEUR - SOL} fill="#2b5f8a" />
                  <path
                    d={`M${versEcran(o.x)},${SOL + 14} q${(o.largeur * PX) / 4},-5 ${(o.largeur * PX) / 2},0 t${(o.largeur * PX) / 2},0`}
                    stroke="#8cc8ef"
                    strokeWidth={2}
                    fill="none"
                  />
                </g>
              );
            if (o.genre === 'rocher')
              return (
                <polygon
                  key={'r' + i}
                  points={`${versEcran(o.x) - 13},${SOL} ${versEcran(o.x) - 9},${SOL - 18} ${versEcran(o.x) + 3},${SOL - 22} ${versEcran(o.x) + 13},${SOL}`}
                  fill="#8b8f97"
                  stroke="#4b5563"
                  strokeWidth={1.5}
                />
              );
            if (o.genre === 'cauri' && !c.pris.includes(o.x))
              return (
                <g key={'c' + i} transform={`translate(${versEcran(o.x)} ${SOL - (o.haut ? 1.3 : 0.35) * PX})`}>
                  <ellipse rx={6} ry={8} fill="#fffaf0" stroke="#b08850" strokeWidth={1.5} />
                  <path d="M0,-6 L0,6" stroke="#b08850" strokeWidth={1.2} />
                </g>
              );
            return null;
          })}

          {portes.map(({ n, x }) => (
            <Barriere key={n} n={n} x={versEcran(x)} monde={Math.min(MONDES.length - 1, Math.floor((n - 1) / 10))} ouverte={n <= c.ouvertes} />
          ))}

          {/* L'arrivée, au sommet. */}
          {niveau.fin - camera < LARGEUR / PX + 2 ? (
            <g transform={`translate(${versEcran(niveau.fin)} ${SOL})`}>
              <rect x={-2} y={-90} width={4} height={90} fill="#1f2937" />
              <path d="M2,-90 L40,-78 L2,-66 z" fill="#16a34a" />
              <path d="M2,-78 L40,-78 L2,-66 z" fill="#facc15" opacity={0.9} />
            </g>
          ) : null}

          {/* Le personnage de l'enfant. */}
          <g transform={`translate(${versEcran(c.x)} ${SOL - c.y * PX})`} opacity={c.etat === 'trebuche' ? 0.6 : 1}>
            <PersonnageIle apparence={reglages.apparence} equipement={calcul.porte} energie={calcul.energie} marche={c.etat === 'court'} />
          </g>

          <text x={10} y={20} fontSize={12} fontWeight={900} fill="#1f2937">
            {MONDES[monde].nom}
          </text>
          {c.etat === 'tombe' ? (
            <text x={LARGEUR / 2} y={60} fontSize={16} fontWeight={900} textAnchor="middle" fill="#1f2937">
              Plouf ! On repart…
            </text>
          ) : null}
        </svg>
        {phase === 'jeu' && c.x < 3 ? (
          <p className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-kid-sm font-black text-white-warm drop-shadow">
            Touche l’écran pour sauter !
          </p>
        ) : null}
      </div>

      {phase === 'question' && item ? (
        <section className="rounded-[var(--radius-card)] border-2 border-ink bg-white-warm p-4 shadow-[var(--shadow-card)]">
          <p className="mb-2 text-kid-xs font-black tracking-wide text-clay-dark">
            🚧 BARRIÈRE {c.porte} · {MONDES[Math.min(MONDES.length - 1, Math.floor((c.porte - 1) / 10))].barriere.toUpperCase()} : réponds juste pour passer
          </p>
          <ItemPlayer key={item.id} item={item} rang={rang} verrouille={corrige !== null} onRepondre={(r) => void repondu(r)} />
          {corrige ? (
            <button
              type="button"
              onClick={suite}
              className={
                'sticky bottom-3 z-10 mt-4 min-h-[56px] w-full rounded-full px-4 text-kid font-black text-white-warm ' +
                (corrige.correct ? 'bg-leaf' : 'bg-ink')
              }
            >
              {corrige.correct ? 'Ouvrir la barrière ▶' : partie.finie ? 'Voir jusqu’où je suis allé' : `Une autre question (${partie.coeurs} cœur${partie.coeurs > 1 ? 's' : ''})`}
            </button>
          ) : null}
        </section>
      ) : null}

      {erreur ? <ErrorNote error={erreur} /> : null}

      <button
        type="button"
        onClick={() => terminer('arret', partie)}
        className="min-h-[48px] w-full rounded-full border-2 border-line text-kid-sm font-black text-ink-2"
      >
        Arrêter l’aventure
      </button>
    </main>
  );
}

/** Le décor qui défile lentement derrière : arbres, acacias, montagnes. */
function Decor({ monde, camera }: { monde: number; camera: number }) {
  const lent = camera * PX * 0.35;
  const elements = [];
  for (let k = Math.floor(lent / 90) - 1; k < Math.floor(lent / 90) + 6; k++) {
    const x = k * 90 - lent;
    if (monde === 0)
      elements.push(
        <g key={k} transform={`translate(${x} ${SOL})`}>
          <rect x={-4} y={-70} width={8} height={70} fill="#6b4423" />
          <circle cx={0} cy={-78} r={26} fill="#3f8f3a" />
          <circle cx={-18} cy={-62} r={16} fill="#4fa847" />
          <circle cx={20} cy={-64} r={15} fill="#4fa847" />
        </g>,
      );
    else if (monde === 1)
      elements.push(
        <g key={k} transform={`translate(${x} ${SOL})`}>
          <rect x={-3} y={-50} width={6} height={50} fill="#7a5230" />
          <ellipse cx={0} cy={-54} rx={34} ry={9} fill="#7c9a3a" />
          {k % 2 === 0 ? <ellipse cx={40} cy={-6} rx={14} ry={6} fill="#e0b050" opacity={0.7} /> : null}
        </g>,
      );
    else
      elements.push(
        <g key={k} transform={`translate(${x} ${SOL})`}>
          <polygon points="-60,0 0,-110 60,0" fill="#7d8a99" />
          <polygon points="-18,-77 0,-110 18,-77 8,-82 0,-74 -8,-82" fill="#ffffff" />
        </g>,
      );
  }
  return <g opacity={0.55}>{elements}</g>;
}

/** Une barrière : un tronc couché, une rivière, un rocher géant. Ouverte, elle s'efface. */
function Barriere({ n, x, monde, ouverte }: { n: number; x: number; monde: number; ouverte: boolean }) {
  return (
    <g transform={`translate(${x} ${SOL})`} opacity={ouverte ? 0.35 : 1}>
      {monde === 0 ? (
        <g transform={ouverte ? 'translate(0 -90) rotate(-70)' : undefined}>
          <rect x={-10} y={-72} width={20} height={72} rx={6} fill="#7a4a24" stroke="#3f2611" strokeWidth={2} />
          <ellipse cx={0} cy={-72} rx={10} ry={4} fill="#c08a55" />
        </g>
      ) : monde === 1 ? (
        <g>
          <rect x={-22} y={-4} width={44} height={HAUTEUR - SOL + 4} fill="#3a8fd1" />
          {ouverte ? <rect x={-26} y={-8} width={52} height={6} fill="#8a5a33" /> : <rect x={-14} y={-60} width={28} height={56} fill="#3a8fd1" opacity={0.5} />}
        </g>
      ) : (
        <polygon points={ouverte ? '-30,0 -26,-14 26,-14 30,0' : '-24,0 -20,-64 4,-80 22,-60 26,0'} fill="#6b7280" stroke="#374151" strokeWidth={2} />
      )}
      {!ouverte ? (
        <g transform="translate(0 -104)">
          <rect x={-16} y={-14} width={32} height={26} rx={6} fill="#facc15" stroke="#1f2937" strokeWidth={2} />
          <text x={0} y={5} fontSize={16} fontWeight={900} textAnchor="middle" fill="#1f2937">
            ?
          </text>
          <text x={0} y={26} fontSize={9} fontWeight={900} textAnchor="middle" fill="#1f2937">
            {n}
          </text>
        </g>
      ) : null}
    </g>
  );
}
