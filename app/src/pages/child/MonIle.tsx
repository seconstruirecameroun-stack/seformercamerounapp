import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { toutLire } from '../../lib/toutLire';
import { chargerTableauDeBord } from '../../lib/dashboard';
import { jourUTC, usePersonnage } from '../../components/avatar/personnage';
import { ErrorNote, Loading } from '../../components/ui';
import Ile from '../../components/ile/Ile';
import { useIleEnDirect } from '../../lib/ileEnDirect';
import { useSession } from '../../lib/auth';
import { LeconAFinir } from '../../components/ile/DialoguesIle';
import MesVideos from '../../components/ile/MesVideos';
import { videosDe } from '../../lib/videosDePause';
import Peche from '../../components/ile/Peche';
import { ecrireIleEnBase, fusionner, lireIleEnBase } from '../../lib/ileEnBase';
import { defiDesFreres, ilotsDuMois, paroleDuFrere, tresorsGagnes, type Tresor } from '../../lib/archipel';
import { POISSONS, champsDe, pecher, pechesRestantes, poser, recolter, valeurDuSeau, vendre } from '../../lib/activites';
import {
  CARTE,
  DEPART as DEPART_ILE,
  ILE_ARRIVEE,
  ORDRE_DES_ZONES,
  POUVOIRS,
  ZONES,
  cristauxDe,
  ileGardeeValide,
  joursSansTravail,
  leconsAFinir,
  leconsPourLeRang,
  minutesParJour,
  nomAuRang,
  pouvoirDeLaMatiere,
  rangsDe,
  secondesRestantes,
  sommeilDe,
  valideesParPouvoir,
  zoneDe,
  zoneOuverte,
  TERRES_DE_NOVEMBRE,
  type Cases,
  type IleGardee,
  type Pouvoir,
  type Position,
  lanternesPour,
  partDeNovembre,
} from '../../lib/ile';

/**
 * L'île de l'enfant, branchée sur son vrai travail.
 *
 * D'OÙ VIENT CHAQUE CHOSE :
 *   - les pouvoirs : ses leçons validées, rangées par matière, lues dans le
 *     même tableau de bord que sa page d'accueil ;
 *   - le ticket, pour les VIDÉOS seulement : les minutes où il a vraiment
 *     répondu aujourd'hui (ses réponses horodatées, sans les longues
 *     pauses), moins le temps de vidéo déjà regardé aujourd'hui. L'île
 *     elle-même est illimitée (choix du père, 6 décembre) ;
 *   - les cristaux : 10 par tranche de 15 minutes de séance depuis
 *     l'arrivée de l'île, moins ce que l'île porte — rien n'est stocké qui
 *     pourrait se gonfler ;
 *   - le personnage : sa peau, ses objets et son énergie, ceux de sa page
 *     personnage ;
 *   - le sommeil : les jours depuis sa dernière réponse.
 *
 * Seuls l'île bâtie, le guide vu et le temps joué du jour se gardent sur
 * l'appareil, comme les réglages du personnage. S'ils se perdent, l'île
 * revient à son départ et rend les cristaux dépensés ; aucun pouvoir ne se
 * perd, puisqu'il vient des leçons.
 */

const cle = (childId: string) => 'ile-' + childId;

function lireGardee(childId: string, jour: string): IleGardee {
  let g: IleGardee | null = null;
  try {
    g = ileGardeeValide(JSON.parse(localStorage.getItem(cle(childId)) ?? 'null'));
  } catch {
    // navigation privée : une île neuve
  }
  const neuve: IleGardee = { cases: CARTE, guideVu: false, jour, secondesJouees: 0, rangsVus: null };
  if (!g) return neuve;
  // Un nouveau jour remet le compteur de jeu à zéro ; l'île, elle, reste.
  return g.jour === jour ? g : { ...g, jour, secondesJouees: 0 };
}

function ecrireGardee(childId: string, g: IleGardee) {
  try {
    localStorage.setItem(cle(childId), JSON.stringify(g));
  } catch {
    // rien : l'île vaut pour cette visite
  }
}

export default function MonIle() {
  const { childId } = useParams<{ childId: string }>();
  const navigate = useNavigate();
  const jour = jourUTC();
  const { calcul, reglages, erreur } = usePersonnage(childId);
  const bord = useQuery({
    queryKey: ['tableau', childId],
    enabled: Boolean(childId),
    queryFn: () => chargerTableauDeBord(childId!),
  });
  const travail = useQuery({
    queryKey: ['seances-ile', childId, jour],
    enabled: Boolean(childId),
    // Les réponses depuis l'arrivée de l'île, lues en entier, page après page.
    queryFn: async () =>
      minutesParJour(
        (
          await toutLire<{ created_at: string }>((de, a) =>
            supabase
              .from('attempts')
              .select('created_at')
              .eq('child_id', childId!)
              .gte('created_at', ILE_ARRIVEE + 'T00:00:00Z')
              .order('created_at')
              .order('id')
              .range(de, a),
          )
        ).map((r) => r.created_at),
      ),
  });

  const enfant = useQuery({
    queryKey: ['enfant-prenom', childId],
    enabled: Boolean(childId),
    queryFn: async () => {
      const { data, error } = await supabase.from('children').select('first_name').eq('id', childId!).single();
      if (error) throw error;
      return data as { first_name: string };
    },
  });

  const [garde, setGardeBrut] = useState<IleGardee>(() => lireGardee(childId ?? '', jour));
  const setGarde = (f: (g: IleGardee) => IleGardee) =>
    setGardeBrut((g) => {
      const n = f(g);
      if (childId) ecrireGardee(childId, n);
      return n;
    });

  // L'île en base : lue une fois, fusionnée avec la copie du navigateur
  // (on garde la plus travaillée), puis renvoyée toutes les dix secondes
  // et quand l'enfant quitte la page.
  const [baseLue, setBaseLue] = useState(false);
  useEffect(() => {
    if (!childId) return;
    let fini = false;
    void lireIleEnBase(childId).then((b) => {
      if (fini) return;
      setGardeBrut((locale) => {
        const f = fusionner(b, locale, jour) ?? locale;
        ecrireGardee(childId, f);
        return f;
      });
      setBaseLue(true);
    });
    return () => {
      fini = true;
    };
  }, [childId, jour]);
  const gardeRef = useRef(garde);
  gardeRef.current = garde;
  useEffect(() => {
    if (!childId || !baseLue) return;
    let envoye = '';
    const envoyer = () => {
      const t = JSON.stringify(gardeRef.current);
      if (t === envoye) return;
      envoye = t;
      void ecrireIleEnBase(childId, gardeRef.current);
    };
    envoyer();
    const t = setInterval(envoyer, 10_000);
    const cache = () => document.visibilityState === 'hidden' && envoyer();
    document.addEventListener('visibilitychange', cache);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', cache);
      envoyer();
    };
  }, [childId, baseLue]);

  // Le frère ou la sœur : son personnage vient en visite, ses lanternes comptent pour le défi commun.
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
  const persoFrere = usePersonnage(frere?.id);
  // En direct : mes pas partent vers mon frère, les siens arrivent ici.
  const { session } = useSession();
  const [monPas, setMonPas] = useState<{ pos: Position; marche: boolean }>({ pos: DEPART_ILE, marche: false });
  const enDirect = useIleEnDirect(session?.user.id ?? null, childId, monPas.pos, monPas.marche);
  const frereEnDirect = frere ? enDirect.get(frere.id) : undefined;
  const bordFrere = useQuery({
    queryKey: ['tableau', frere?.id],
    enabled: Boolean(frere),
    queryFn: () => chargerTableauDeBord(frere!.id),
  });

  const [pecheOuverte, setPecheOuverte] = useState(false);
  const [aPoser, setAPoser] = useState<Tresor | null>(null);
  const [annonce, setAnnonce] = useState<string | null>(null);

  const lecons = bord.data?.lecons ?? [];
  const ilots = useMemo(() => ilotsDuMois(lecons), [lecons]);
  const ilotsFrere = useMemo(() => ilotsDuMois(bordFrere.data?.lecons ?? []), [bordFrere.data]);
  const lanternes = ilots.reduce((t, i) => t + i.allumees, 0);
  const lanternesTotal = ilots.reduce((t, i) => t + i.lecons.length, 0);
  const lanternesFrere = ilotsFrere.reduce((t, i) => t + i.allumees, 0);
  const defi = defiDesFreres(lanternes, lanternesFrere);
  const tresors = tresorsGagnes(ilots, frere ? defi.paliers : 0);
  const validees = useMemo(() => valideesParPouvoir(lecons), [lecons]);
  const cases: Cases = useMemo(() => garde.cases.map((l) => l.split('')), [garde.cases]);
  const minutes = travail.data?.get(jour) ?? 0;
  const restantes = secondesRestantes(minutes, garde.secondesJouees);
  const sansTravail = calcul ? joursSansTravail(calcul.bilan.dernierJour, jour) : 0;
  const sommeil = sommeilDe(sansTravail);
  // L'île est illimitée dans la journée : seul le sommeil (des jours sans
  // travail) la ferme. Le ticket ne sert plus qu'aux vidéos.
  const peutJouer = sommeil !== 'endormie';
  const peutRegarder = restantes > 0 && peutJouer;
  const [videoJoue, setVideoJoue] = useState(false);

  // Le ticket se consume pendant qu'une vidéo joue, et seulement là.
  useEffect(() => {
    if (!videoJoue) return;
    const t = setInterval(() => setGarde((g) => ({ ...g, secondesJouees: g.secondesJouees + 1 })), 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoJoue]);

  if (erreur || bord.error || travail.error) return <main className="mx-auto max-w-md p-4"><ErrorNote error={erreur ?? bord.error ?? travail.error} /></main>;
  if (!calcul || !bord.data || travail.isLoading) return <Loading label="On prépare ton île…" />;

  // Une leçon à valider qui donne ce pouvoir, et sa matière.
  const matiereDu = (p: Pouvoir) => {
    const aFaire = lecons.filter((l) => !l.validee && l.matiereId && l.matiere && pouvoirDeLaMatiere(l.matiere) === p);
    return aFaire[0]?.matiereId ?? null;
  };

  const ouvrirLecon = (id: string) => navigate(`/enfant/${childId}/lecon/${id}`);
  const leconsPour = (p: Pouvoir) => leconsAFinir(lecons, p);

  // La prochaine terre fermée pour laquelle une leçon attend : c'est la mission du moment.
  const rangs = rangsDe(validees);
  const mission = ORDRE_DES_ZONES.filter((z) => !zoneOuverte(z, rangs))
    .map((z) => ({ z, fiche: ZONES[z], lecons: leconsPour(ZONES[z].pouvoir!) }))
    .find((m) => m.lecons.length > 0);
  // Sans terre à ouvrir, les cours du mois restent à finir quand même.
  const aFinir = mission?.lecons[0] ?? leconsAFinir(lecons, null)[0] ?? null;

  const cristaux = cristauxDe([...(travail.data?.values() ?? [])], cases) + (garde.cristauxBonus ?? 0);
  const partNov = partDeNovembre(lanternes, lanternesTotal);
  const rangsNov = { ...rangs, novembre: partNov };
  const terreSuivante = TERRES_DE_NOVEMBRE.find((t) => !zoneOuverte(t, rangsNov)) ?? null;
  const champs = champsDe(garde.cases);
  const seau = valeurDuSeau(garde.seau);
  const poissonsAuSeau = Object.entries(garde.seau ?? {}).map(([c, n]) => (POISSONS.find((p) => p.cle === c)?.emoji ?? '') + '×' + n).join('  ');
  const dire = (t: string) => {
    setAnnonce(t);
    window.setTimeout(() => setAnnonce((a) => (a === t ? null : a)), 3500);
  };
  const min = Math.floor(restantes / 60);
  const sec = String(restantes % 60).padStart(2, '0');

  return (
    <main className="mx-auto max-w-md p-4 pb-24 font-kid">
      <header className="flex items-center gap-2">
        <Link
          to={`/enfant/${childId}`}
          className="grid min-h-[54px] min-w-[54px] place-items-center rounded-full border-2 border-line bg-white-warm text-kid font-black"
          aria-label="Retour à mes leçons"
        >
          ←
        </Link>
        <h1 className="text-kid-xl font-black">Mon île</h1>
      </header>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-[var(--radius-tile)] border border-line bg-white-warm px-3 py-2">
        <p className="text-kid-sm font-black tabular-nums">💎 {cristaux}</p>
        <p
          className="text-kid-sm font-black tabular-nums"
          style={{ color: restantes > 60 ? 'var(--color-leaf)' : 'var(--color-clay-dark)' }}
          title="Ton temps de vidéo"
        >
          📺 {min}:{sec}
        </p>
        <p className="text-kid-xs font-bold text-ink-2">
          {sommeil === 'eveillee' ? '☀️ Île éveillée' : sommeil === 'somnolente' ? '🌙 Île somnolente' : '💤 Île endormie'}
        </p>
      </div>

      <div className="relative mt-3">
        <Ile
          cases={cases}
          validees={validees}
          cristaux={cristaux}
          apparence={reglages.apparence}
          equipement={calcul.porte}
          energie={calcul.energie}
          niveau={`Niveau ${calcul.niveau.actuel.rang} · ${calcul.niveau.actuel.nom}`}
          sommeil={sommeil}
          peutJouer={peutJouer}
          guideVu={garde.guideVu}
          onGuideVu={() => setGarde((g) => ({ ...g, guideVu: true }))}
          rangsVus={garde.rangsVus}
          onRangsVus={(r) => setGarde((g) => ({ ...g, rangsVus: r }))}
          onChange={(c) => setGarde((g) => ({ ...g, cases: c.map((l) => l.join('')) }))}
          peutAllerAuCours={(p) => matiereDu(p) !== null}
          leconsPour={leconsPour}
          onOuvrirLecon={ouvrirLecon}
          onAllerAuCours={(p) => {
            const m = matiereDu(p);
            if (m) navigate(`/enfant/${childId}/matiere/${m}`);
          }}
          onPagePersonnage={() => navigate(`/enfant/${childId}/personnage`)}
          lanternes={partNov}
          lanternesVues={garde.lanternesVues ?? partNov}
          onLanternesVues={(n) => setGarde((g) => (g.lanternesVues === n ? g : { ...g, lanternesVues: n }))}
          decorations={garde.decorations}
          placement={aPoser}
          onPlacer={(p) => {
            if (!aPoser) return;
            if (!zoneOuverte(zoneDe(p), rangsNov)) return dire('Cette terre dort encore. Pose ton trésor sur une terre ouverte.');
            const apres = poser(garde, p.x, p.y, aPoser);
            if (apres === garde) return dire('Pose-le sur une case d’herbe ou de sable libre.');
            setGarde(() => apres);
            dire(`${aPoser.emoji} ${aPoser.nom} est posé sur ton île !`);
            setAPoser(null);
          }}
          visiteur={
            frere && persoFrere.calcul
              ? {
                  nom: frere.first_name,
                  apparence: persoFrere.reglages.apparence,
                  equipement: persoFrere.calcul.porte,
                  energie: persoFrere.calcul.energie,
                  pos: frereEnDirect?.pos ?? { x: 3, y: 10 },
                  enDirect: Boolean(frereEnDirect),
                  marche: frereEnDirect?.marche ?? false,
                  parole: frereEnDirect
                    ? `${frere.first_name} est sur son île en ce moment ! Il marche ici comme chez lui. ` +
                      paroleDuFrere(frere.first_name, lanternesFrere, ilotsFrere.reduce((t, i) => t + i.lecons.length, 0), defi)
                    : paroleDuFrere(frere.first_name, lanternesFrere, ilotsFrere.reduce((t, i) => t + i.lecons.length, 0), defi),
                }
              : null
          }
          onBouge={(pos, marche) => setMonPas({ pos, marche })}
        />
        {!peutJouer ? (
          <div className="absolute inset-0 z-30 grid place-items-center rounded-[var(--radius-card)] bg-ink/35 p-5 will-change-transform">
            <div className="max-w-xs rounded-[var(--radius-card)] bg-white-warm p-4 text-center shadow-[var(--shadow-card)]">
              <p className="text-kid font-black">
                Ton île dort.
              </p>
              <p className="mt-1 text-kid-sm font-bold text-ink-2">Rien n’est perdu : une séance de travail la réveille.</p>
              {aFinir ? (
                <div className="text-left">
                  <LeconAFinir lecon={aFinir} />
                  <button
                    type="button"
                    onClick={() => ouvrirLecon(aFinir.id)}
                    className="mt-3 grid min-h-[54px] w-full place-items-center rounded-full bg-clay px-4 text-kid-sm font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
                  >
                    Ouvrir ma leçon ▶
                  </button>
                </div>
              ) : (
                <Link
                  to={`/enfant/${childId}`}
                  className="mt-3 grid min-h-[54px] place-items-center rounded-full bg-clay px-4 text-kid-sm font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
                >
                  Aller à mes leçons
                </Link>
              )}
            </div>
          </div>
        ) : null}
      </div>

      {aFinir ? (
        <section className="mt-3 rounded-[var(--radius-card)] border-2 border-ink bg-white-warm p-3">
          <p className="text-kid-xs font-black tracking-wide text-clay-dark">🎯 TA MISSION</p>
          {mission ? (
            <p className="text-kid-sm font-bold leading-snug">
              Pour ouvrir <b>{mission.fiche.nom.toLowerCase()}</b>, il te faut le pouvoir{' '}
              <b style={{ color: POUVOIRS.find((p) => p.cle === mission.fiche.pouvoir)!.couleur }}>
                {nomAuRang(mission.fiche.pouvoir!, mission.fiche.rang)}
              </b>
              . Encore{' '}
              {(() => {
                const n = leconsPourLeRang(validees[mission.fiche.pouvoir!], mission.fiche.rang);
                return n > 1 ? `${n} leçons` : 'une leçon';
              })()}{' '}
              à valider, sans aucune faute.
            </p>
          ) : (
            <p className="text-kid-sm font-bold leading-snug">
              {terreSuivante ? (
                <>
                  Ton île grandit avec tes cours de novembre ! Pour réveiller <b>{ZONES[terreSuivante].nom.toLowerCase()}</b>, allume encore{' '}
                  <b>
                    {lanternesPour(terreSuivante, lanternesTotal) - lanternes} lanterne{lanternesPour(terreSuivante, lanternesTotal) - lanternes > 1 ? 's' : ''}
                  </b>{' '}
                  : chaque cours de novembre validé en allume une.
                </>
              ) : (
                'Ton île est toute ouverte. Finis tes cours pour la garder forte :'
              )}
            </p>
          )}
          <LeconAFinir lecon={aFinir} />
          <button
            type="button"
            onClick={() => ouvrirLecon(aFinir.id)}
            className="mt-3 grid min-h-[54px] w-full place-items-center rounded-full bg-clay px-4 text-kid-sm font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
          >
            Ouvrir « {aFinir.title} » ▶
          </button>
        </section>
      ) : null}

      {/* L'archipel de novembre : toujours ouvert, il ne coûte pas de ticket — il mène aux cours. */}
      <section className="mt-3 overflow-hidden rounded-[var(--radius-card)] border-2 border-ink bg-[linear-gradient(180deg,#dbeafe,#fff7ed)] p-3">
        <p className="text-kid-xs font-black tracking-wide text-clay-dark">⛵ L’ARCHIPEL DE NOVEMBRE</p>
        <p className="text-kid-sm font-bold leading-snug">
          🏮 {lanternes} lanterne{lanternes > 1 ? 's' : ''} allumée{lanternes > 1 ? 's' : ''} sur {lanternesTotal}. Chaque îlot a son habitant et son trésor.
        </p>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white-warm">
          <div className="h-full rounded-full bg-gold" style={{ width: `${lanternesTotal ? Math.round((lanternes / lanternesTotal) * 100) : 0}%` }} />
        </div>
        <button
          type="button"
          onClick={() => navigate(`/enfant/${childId}/archipel`)}
          className="mt-3 grid min-h-[54px] w-full place-items-center rounded-full bg-ink px-4 text-kid-sm font-black text-white-warm"
        >
          Partir en bateau ▶
        </button>
      </section>

      {frere ? (
        <section className="mt-3 rounded-[var(--radius-card)] border-2 border-line bg-white-warm p-3">
          <p className="text-kid-xs font-black tracking-wide text-clay-dark">🤝 AVEC {frere.first_name.toUpperCase()}</p>
          <p className="text-kid-sm font-bold leading-snug">
            Ensemble, vous avez allumé <b>{defi.ensemble}</b> lanternes ({defi.miennes} à toi, {defi.siennes} à {frere.first_name}). Encore{' '}
            <b>{defi.manque}</b>, et c’est la fête sur vos deux îles : un trésor pour chacun !
          </p>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-sand">
            <div
              className="h-full rounded-full bg-leaf"
              style={{ width: `${Math.round(((defi.ensemble % 5) / 5) * 100)}%` }}
            />
          </div>
          <p className="mt-1 text-kid-xs font-bold text-ink-2">{frereEnDirect
              ? `${frere.first_name} est sur son île en ce moment : tu le vois marcher en direct !`
              : `${frere.first_name} se promène sur ton île : touche-le pour lui parler.`}</p>
        </section>
      ) : null}

      <section className="mt-3 rounded-[var(--radius-card)] border-2 border-line bg-white-warm p-3">
        <p className="text-kid-xs font-black tracking-wide text-clay-dark">🎒 MES ACTIVITÉS</p>
        {!peutJouer ? <p className="text-kid-xs font-bold text-ink-2">Ton île dort : une séance de travail la réveille.</p> : null}
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={!peutJouer || pechesRestantes(garde) === 0}
            onClick={() => setPecheOuverte(true)}
            className="min-h-[64px] rounded-[var(--radius-tile)] border-2 border-line bg-[#e0f2fe] px-2 text-kid-sm font-black disabled:opacity-50"
          >
            🎣 Pêcher
            <span className="block text-kid-xs font-bold text-ink-2">encore {pechesRestantes(garde)} aujourd’hui</span>
          </button>
          <button
            type="button"
            disabled={!peutJouer || seau === 0}
            onClick={() => {
              const r = vendre(garde);
              setGarde(() => r.garde);
              dire(`Mama Ngo t’achète ta pêche : +${r.gain} 💎 !`);
            }}
            className="min-h-[64px] rounded-[var(--radius-tile)] border-2 border-line bg-[#fef3c7] px-2 text-kid-sm font-black disabled:opacity-50"
          >
            🧺 Vendre au marché
            <span className="block text-kid-xs font-bold text-ink-2">{seau ? `${poissonsAuSeau} → ${seau} 💎` : 'seau vide'}</span>
          </button>
          <button
            type="button"
            disabled={!peutJouer || champs === 0 || garde.recolteLe === jour}
            onClick={() => {
              const r = recolter(garde, jour);
              setGarde(() => r.garde);
              dire(`Tu récoltes ${r.gain} panier${r.gain > 1 ? 's' : ''} de maïs : +${r.gain} 💎 !`);
            }}
            className="min-h-[64px] rounded-[var(--radius-tile)] border-2 border-line bg-[#dcfce7] px-2 text-kid-sm font-black disabled:opacity-50"
          >
            🌽 Récolter
            <span className="block text-kid-xs font-bold text-ink-2">
              {champs === 0 ? 'plante un champ d’abord' : garde.recolteLe === jour ? 'déjà fait aujourd’hui' : `${champs} champ${champs > 1 ? 's' : ''} prêt${champs > 1 ? 's' : ''}`}
            </span>
          </button>
          <button
            type="button"
            onClick={() => navigate(`/enfant/${childId}/archipel`)}
            className="min-h-[64px] rounded-[var(--radius-tile)] border-2 border-line bg-[#ede9fe] px-2 text-kid-sm font-black disabled:opacity-50"
          >
            🏮 Rencontrer les habitants
            <span className="block text-kid-xs font-bold text-ink-2">dans l’archipel</span>
          </button>
        </div>

        <p className="mt-3 text-kid-xs font-black tracking-wide text-clay-dark">🎁 MES TRÉSORS</p>
        {tresors.length === 0 ? (
          <p className="text-kid-xs font-bold text-ink-2">
            Allume toutes les lanternes d’un îlot de l’archipel : son habitant t’offre un trésor à poser sur ton île.
          </p>
        ) : (
          <>
            <div className="mt-1 flex flex-wrap gap-2">
              {tresors.map((t) => {
                const pose = (garde.decorations ?? []).some((d) => d.cle === t.cle);
                return (
                  <button
                    key={t.cle}
                    type="button"
                    disabled={!peutJouer}
                    onClick={() => setAPoser(aPoser?.cle === t.cle ? null : t)}
                    className={
                      'min-h-[48px] rounded-full border-2 px-3 text-kid-xs font-black disabled:opacity-50 ' +
                      (aPoser?.cle === t.cle ? 'border-clay bg-clay/15' : 'border-line bg-white-warm')
                    }
                  >
                    {t.emoji} {t.nom}
                    {pose ? ' ✓' : ''}
                  </button>
                );
              })}
            </div>
            <p className="mt-1 text-kid-xs font-bold text-ink-2">
              {aPoser ? `Touche une case d’herbe sur ton île pour poser ${aPoser.nom}.` : 'Choisis un trésor, puis touche ton île pour le poser.'}
            </p>
          </>
        )}
      </section>

      {annonce ? (
        <div className="fixed inset-x-0 bottom-6 z-40 mx-auto w-[min(92vw,24rem)] rounded-full border-2 border-ink bg-white-warm px-4 py-3 text-center text-kid-sm font-black shadow-[var(--shadow-card)]">
          {annonce}
        </div>
      ) : null}

      {pecheOuverte ? (
        <Peche
          restantes={pechesRestantes(garde)}
          peutJouer={peutJouer}
          onPris={(p) => setGarde((g) => pecher(g, p))}
          onFermer={() => setPecheOuverte(false)}
        />
      ) : null}

      <MesVideos videos={videosDe(enfant.data?.first_name)} peutRegarder={peutRegarder} min={min} sec={sec} onLecture={setVideoJoue} />
    </main>
  );
}
