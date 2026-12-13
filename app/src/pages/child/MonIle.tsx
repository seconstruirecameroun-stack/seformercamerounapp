import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Chargement from '../../components/Chargement';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { requeteSeances } from '../../lib/seances';
import { chargerTableauDeBord } from '../../lib/dashboard';
import { jourUTC, usePersonnage } from '../../components/avatar/personnage';
import { ErrorNote } from '../../components/ui';
import Ile, { type Visiteur } from '../../components/ile/Ile';
import { BoutonSignaler, Phrases, Signaler } from '../../components/amis/Commandes';
import { Tete } from '../../components/amis/Portrait';
import { useEnsemble } from '../../lib/ensemble';
import { useSalle } from '../../lib/salle';
import { PHRASES } from '../../lib/village';
import { useIleEnDirect } from '../../lib/ileEnDirect';
import { useSession } from '../../lib/auth';
import { LeconAFinir } from '../../components/ile/DialoguesIle';
import { Icone, TresorPose, type NomIcone } from '../../components/ile/Dessins';
import Tiroir, { BoutonPrincipal } from '../../components/ile/Tiroir';
import MesVideos from '../../components/ile/MesVideos';
import { videosDe } from '../../lib/videosDePause';
import Peche from '../../components/ile/Peche';
import { ecrireIleEnBase, fusionner, lireIleEnBase } from '../../lib/ileEnBase';
import { PALIER_DES_FRERES, defiDesFreres, fetesAMontrer, ilotsDeLArchipel, lanternesDesTerres, paroleDuFrere, texteDuDefi, tresorsGagnes, type Tresor } from '../../lib/archipel';
import FeteDesFreres from '../../components/ile/FeteDesFreres';
import { POISSONS, champsDe, pecher, pechesRestantes, poser, recolter, valeurDuSeau, vendre } from '../../lib/activites';
import {
  CARTE,
  DEPART as DEPART_ILE,
  PREMIER_MOIS,
  ORDRE_DES_ZONES,
  POUVOIRS,
  ZONES,
  cristauxDe,
  ileGardeeValide,
  joursSansTravail,
  leconsAFinir,
  leconsPourLeRang,
  nomAuRang,
  pouvoirDeLaMatiere,
  rangsDe,
  secondesRestantes,
  sommeilDe,
  valideesParPouvoir,
  zoneDe,
  zoneOuverte,
  TAILLE,
  TERRES_DE_NOVEMBRE,
  type Cases,
  type IleGardee,
  type Pouvoir,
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

const COUCHE = '(orientation: landscape)';
const estCouche = () => window.matchMedia(COUCHE).matches;
function suivreOrientation(dire: () => void) {
  const m = window.matchMedia(COUCHE);
  m.addEventListener('change', dire);
  return () => m.removeEventListener('change', dire);
}

type QuelTiroir = 'mission' | 'jeux' | 'tresors' | 'bateau' | 'videos';

const TITRES: Record<QuelTiroir, string> = {
  mission: 'Ta mission',
  jeux: 'Mes activités',
  tresors: 'Mes trésors',
  bateau: 'L’archipel',
  videos: 'Mes vidéos',
};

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
  const travail = useQuery({ ...requeteSeances(childId ?? '', jour), enabled: Boolean(childId) });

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
    let reessai: ReturnType<typeof setTimeout> | undefined;
    const recevoir = (b: IleGardee | null) => {
      if (fini) return;
      setGardeBrut((locale) => {
        const f = fusionner(b, locale, jour) ?? locale;
        ecrireGardee(childId, f);
        return f;
      });
      setBaseLue(true);
    };
    // Tant que la base n'a pas répondu, on n'y écrit rien : on redemande.
    const lire = () =>
      lireIleEnBase(childId).then(recevoir, () => {
        if (!fini) reessai = setTimeout(lire, 8000);
      });
    void lire();
    return () => {
      fini = true;
      clearTimeout(reessai);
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
  const { autres, bouger } = useIleEnDirect(session?.user.id ?? null, childId, DEPART_ILE);
  const frereEnDirect = frere ? autres.get(frere.id) : undefined;
  // Ma porte : ceux que j'ai le droit de recevoir entrent dans la même salle que moi.
  const montree = useMemo(() => ({ cases: garde.cases, decorations: garde.decorations }), [garde.cases, garde.decorations]);
  const ens = useEnsemble(childId, baseLue ? montree : undefined);
  const monHabit = ens.habit;
  const maFiche = ens.maFiche;
  const hote = useMemo(() => (maFiche && monHabit ? { fiche: maFiche.fiche, habit: monHabit } : null), [maFiche, monHabit]);
  const recoit = Boolean(maFiche?.amis) || ens.freres.length > 0;
  const salle = useSalle(hote && recoit ? 'ile:' + hote.fiche : null, hote, { depart: DEPART_ILE, cote: TAILLE, cachees: ens.cachees });
  const enVisite = salle.autres.filter((a) => ens.prenoms.has(a.fiche));
  const [signale, setSignale] = useState(false);
  const aSignaler = salle.croises.filter((c) => ens.prenoms.has(c.fiche) && !ens.freres.some((f) => f.fiche?.fiche === c.fiche));
  const bordFrere = useQuery({
    queryKey: ['tableau', frere?.id],
    enabled: Boolean(frere),
    queryFn: () => chargerTableauDeBord(frere!.id),
  });

  const paysage = useSyncExternalStore(suivreOrientation, estCouche);
  const [tiroir, setTiroir] = useState<QuelTiroir | null>(null);
  const [pecheOuverte, setPecheOuverte] = useState(false);
  const [aPoser, setAPoser] = useState<Tresor | null>(null);
  const [annonce, setAnnonce] = useState<string | null>(null);

  const lecons = bord.data?.lecons ?? [];
  const ilots = useMemo(() => ilotsDeLArchipel(lecons, jour), [lecons, jour]);
  const ilotsFrere = useMemo(() => ilotsDeLArchipel(bordFrere.data?.lecons ?? [], jour), [bordFrere.data, jour]);
  const lanternes = ilots.reduce((t, i) => t + i.allumees, 0);
  const lanternesTotal = ilots.reduce((t, i) => t + i.lecons.length, 0);
  const lanternesFrere = ilotsFrere.reduce((t, i) => t + i.allumees, 0);
  const lanternesTotalFrere = ilotsFrere.reduce((t, i) => t + i.lecons.length, 0);
  const defi = defiDesFreres(lanternes, lanternesFrere, lanternesTotal + lanternesTotalFrere);
  // Une fête vue reste gagnée : son trésor ne part pas si une lanterne s'éteint.
  // Le compte des fêtes continue d'un mois à l'autre : il reste rangé sous le premier.
  const fetesVues = garde.paliersVus?.mois === PREMIER_MOIS ? garde.paliersVus.n : 0;
  const tresors = tresorsGagnes(ilots, frere ? Math.max(defi.paliers, fetesVues) : 0);
  // Les fêtes à montrer : seulement quand tout est lu (l'île en base, les deux tableaux),
  // pour ne pas rejouer une fête déjà vue sur l'autre téléphone.
  const fetes = frere && baseLue && bord.data && bordFrere.data ? fetesAMontrer(defi.paliers, garde.paliersVus) : [];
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

  // Quelqu'un entre : on le dit une fois, sans couper le jeu.
  const dejaLa = useRef(new Set<string>());
  const nomsEnVisite = enVisite.map((a) => a.fiche).join(' ');
  useEffect(() => {
    const la = nomsEnVisite ? nomsEnVisite.split(' ') : [];
    const neuf = la.find((f) => !dejaLa.current.has(f));
    dejaLa.current = new Set(la);
    if (!neuf) return;
    setAnnonce(`${ens.prenoms.get(neuf)} est en visite sur ton île !`);
    const t = window.setTimeout(() => setAnnonce(null), 3500);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nomsEnVisite]);

  if (erreur || bord.error || travail.error) return <main className="mx-auto max-w-md p-4"><ErrorNote error={erreur ?? bord.error ?? travail.error} /></main>;
  if (!calcul || !bord.data || travail.isLoading) return <Chargement label="On prépare ton île…" />;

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

  const cristaux = cristauxDe([...(travail.data?.values() ?? [])], cases) + (garde.cristauxBonus ?? 0);
  const baseDesTerres = lanternesDesTerres(ilots);
  const partNov = partDeNovembre(lanternes, baseDesTerres);
  const rangsNov = { ...rangs, novembre: partNov };
  const terreSuivante = TERRES_DE_NOVEMBRE.find((t) => !zoneOuverte(t, rangsNov)) ?? null;
  const aFinir = mission?.lecons[0] ?? leconsAFinir(lecons, null)[0] ?? null;
  const champs = champsDe(garde.cases);
  const seau = valeurDuSeau(garde.seau);
  const poissonsAuSeau = Object.entries(garde.seau ?? {}).map(([c, n]) => (POISSONS.find((p) => p.cle === c)?.emoji ?? '') + '×' + n).join('  ');
  const dire = (t: string) => {
    setAnnonce(t);
    window.setTimeout(() => setAnnonce((a) => (a === t ? null : a)), 3500);
  };
  const min = Math.floor(restantes / 60);
  const sec = String(restantes % 60).padStart(2, '0');

  // Ce que les barres couvrent : le personnage reste au milieu de ce qui se voit.
  const parle = enVisite.length > 0 && peutJouer && garde.guideVu;
  const marges = paysage ? { haut: 80, bas: parle ? 72 : 4, droite: 104 } : { haut: 80, bas: parle ? 166 : 100, droite: 0 };
  // Le frère marche ici comme chez lui ; s'il est vraiment venu en visite, on montre celui-là.
  const lanternesDuFrere = ilotsFrere.reduce((t, i) => t + i.lecons.length, 0);
  const motDuFrere = frere ? paroleDuFrere(frere.first_name, lanternesFrere, lanternesDuFrere, defi) : '';
  const frereVenu = frere ? enVisite.some((a) => ens.freres.some((f) => f.id === frere.id && f.fiche?.fiche === a.fiche)) : false;
  // Les deux arrivent à la même case : on le montre à côté, sinon l'un cache l'autre.
  const enDirectLa = frereEnDirect?.pos;
  const placeDuFrere = !enDirectLa
    ? zoneOuverte('port', rangs) ? { x: 3, y: 10 } : { x: 1, y: 8 }
    : enDirectLa.x === DEPART_ILE.x && enDirectLa.y === DEPART_ILE.y ? { x: DEPART_ILE.x + 1, y: DEPART_ILE.y } : enDirectLa;
  const visiteurs: Visiteur[] = [
    ...(frere && persoFrere.calcul && !frereVenu
      ? [
          {
            cle: frere.id,
            nom: frere.first_name,
            apparence: persoFrere.reglages.apparence,
            equipement: persoFrere.calcul.porte,
            energie: persoFrere.calcul.energie,
            pos: placeDuFrere,
            enDirect: Boolean(frereEnDirect),
            marche: frereEnDirect?.marche ?? false,
            parole: frereEnDirect ? `${frere.first_name} est sur son île en ce moment ! Il marche ici comme chez lui. ${motDuFrere}` : motDuFrere,
          },
        ]
      : []),
    ...enVisite.map((a) => ({
      cle: a.fiche,
      nom: ens.prenoms.get(a.fiche)!,
      apparence: a.habit.apparence,
      equipement: a.habit.equipement,
      energie: 100,
      pos: a.ici?.pos ?? DEPART_ILE,
      marche: a.ici?.marche ?? false,
      enDirect: true,
      bulle: a.phrase ? PHRASES[a.phrase] : null,
      parole: `${ens.prenoms.get(a.fiche)} visite ton île. Dis-lui quelque chose !`,
    })),
  ];
  const recolteFaite = garde.recolteLe === jour;
  const aRecolter = peutJouer && champs > 0 && !recolteFaite;
  const poses = new Set((garde.decorations ?? []).map((d) => d.cle));
  const tresorsAPoser = tresors.filter((t) => !poses.has(t.cle)).length;
  const videos = videosDe(enfant.data?.first_name);
  const boutons: Array<{ quoi: QuelTiroir; texte: string; nouveau?: boolean }> = [
    ...(aFinir ? [{ quoi: 'mission' as const, texte: 'Mission' }] : []),
    { quoi: 'jeux', texte: 'Jeux', nouveau: aRecolter || seau > 0 },
    { quoi: 'tresors', texte: 'Trésors', nouveau: tresorsAPoser > 0 },
    { quoi: 'bateau', texte: 'Bateau' },
    ...(videos.length ? [{ quoi: 'videos' as const, texte: 'Vidéos' }] : []),
  ];

  return (
    <main className="enfant fixed inset-0 overflow-hidden bg-[#8fd3ea] font-kid text-ink">
      <h1 className="sr-only">Mon île</h1>
      <Ile
        couverte={fetes.length > 0 || tiroir !== null || pecheOuverte}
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
          dire(`C’est posé : ${aPoser.nom} !`);
          setAPoser(null);
        }}
        visiteurs={visiteurs}
        bulle={salle.maPhrase ? PHRASES[salle.maPhrase] : null}
        onAnnulerPlacement={() => setAPoser(null)}
        marges={marges}
        onBouge={(p, marche) => {
          bouger(p, marche);
          salle.bouger(p, p, marche);
        }}
      />

      {/* En haut : sortir, et ce qu'il possède. */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center gap-2 p-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <Link
          to={`/enfant/${childId}/mon-ile`}
          className="pointer-events-auto grid size-[54px] shrink-0 place-items-center rounded-full bg-white-warm/95 shadow-[var(--shadow-card)]"
          aria-label="Sortir de l’île"
        >
          <Icone nom="retour" taille={30} />
        </Link>
        <p className="flex min-h-[46px] items-center gap-1.5 rounded-full bg-white-warm/95 py-1 pl-2.5 pr-4 text-kid font-bold tabular-nums shadow-[var(--shadow-card)]" aria-label={`${cristaux} cristaux`}>
          <Icone nom="cristal" taille={28} />
          {cristaux}
        </p>
        <p className="flex min-h-[46px] items-center gap-1.5 rounded-full bg-white-warm/95 py-1 pl-2.5 pr-4 text-kid font-bold tabular-nums shadow-[var(--shadow-card)]" aria-label={`Temps de vidéo : ${min} minutes ${sec}`}>
          <Icone nom="videos" taille={28} />
          {min}:{sec}
        </p>
        {sommeil === 'eveillee' ? null : (
          <p className="flex min-h-[46px] items-center gap-1.5 rounded-full bg-white-warm/95 py-1 pl-2.5 pr-2.5 text-kid-sm font-bold shadow-[var(--shadow-card)] sm:pr-4">
            <Icone nom="lune" taille={26} />
            <span className="sr-only sm:not-sr-only">{sommeil === 'somnolente' ? 'Ton île a sommeil' : 'Ton île dort'}</span>
          </p>
        )}
      </header>

      {/* Sous le pouce : en bas quand l'écran est debout, à droite quand il est couché. */}
      <nav
        aria-label="Que faire sur mon île"
        className={
          'absolute z-20 flex gap-1 rounded-[28px] bg-white-warm/95 p-1.5 shadow-[var(--shadow-card)] ' +
          (paysage ? 'right-3 top-1/2 max-h-[calc(100%-1rem)] -translate-y-1/2 flex-col overflow-y-auto' : 'inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] mx-auto max-w-lg')
        }
      >
        {boutons.map((b) => (
          <button
            key={b.quoi}
            type="button"
            onClick={() => {
              setAPoser(null);
              setTiroir(b.quoi);
            }}
            className={
              'relative grid min-w-0 flex-1 place-items-center content-center rounded-[22px] text-kid-xs font-bold leading-tight ' +
              (paysage ? 'min-h-[62px] w-[78px] shrink-0 ' : 'min-h-[76px] ') +
              (b.quoi === 'mission' ? 'bg-clay text-white-warm' : 'text-ink active:bg-sand')
            }
          >
            <Icone nom={b.quoi as NomIcone} taille={paysage ? 34 : 38} />
            {b.texte}
            {b.nouveau ? (
              <span className="absolute left-1/2 top-1.5 ml-3 size-4 rounded-full border-2 border-white-warm bg-gold">
                <span className="sr-only">, quelque chose t’attend</span>
              </span>
            ) : null}
          </button>
        ))}
      </nav>

      {/* Quelqu'un est là : on peut lui parler, et le signaler. */}
      {parle && !aPoser ? (
        <div className={'absolute z-20 mx-auto max-w-lg ' + (paysage ? 'bottom-3 left-3 right-[116px]' : 'inset-x-2 bottom-[calc(max(0.5rem,env(safe-area-inset-bottom))+96px)]')}>
          <Phrases onDire={salle.parler} className="grid-cols-4" />
        </div>
      ) : null}
      {aSignaler.length > 0 && peutJouer && garde.guideVu ? (
        <div className="absolute left-3 z-20" style={{ top: marges.haut }}>
          <BoutonSignaler onClick={() => setSignale(true)} />
        </div>
      ) : null}
      {signale ? (
        <Signaler
          childId={childId!}
          lieu="ile"
          gens={aSignaler.map((a) => ({ fiche: a.fiche, nom: ens.prenoms.get(a.fiche)!, portrait: <Tete apparence={a.habit.apparence} equipement={a.habit.equipement} fond="bg-white-warm" /> }))}
          onFermer={() => setSignale(false)}
        />
      ) : null}

      {!peutJouer ? (
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center overflow-y-auto p-4" style={{ paddingTop: marges.haut, paddingBottom: marges.bas + 8, paddingRight: marges.droite + 16 }}>
          <div className="pointer-events-auto w-full max-w-sm rounded-[var(--radius-card)] bg-white-warm p-5 text-center shadow-[var(--shadow-card)]">
            <p className="text-kid-lg font-bold">Ton île dort.</p>
            <p className="mt-1 text-kid-sm font-medium text-ink-2">Rien n’est perdu : une séance de travail la réveille.</p>
            <button
              type="button"
              onClick={() => (aFinir ? ouvrirLecon(aFinir.id) : navigate(`/enfant/${childId}`))}
              className="mt-4 min-h-[60px] w-full rounded-full bg-clay px-5 py-2 text-kid font-bold leading-tight text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
            >
              {aFinir ? `Ouvrir « ${aFinir.title} »` : 'Aller à mes leçons'}
            </button>
          </div>
        </div>
      ) : null}

      {tiroir ? (
        <Tiroir
          titre={TITRES[tiroir]}
          onFermer={() => setTiroir(null)}
          pied={
            tiroir === 'mission' && aFinir ? (
              <BoutonPrincipal onClick={() => ouvrirLecon(aFinir.id)}>Ouvrir ma leçon</BoutonPrincipal>
            ) : tiroir === 'bateau' ? (
              <BoutonPrincipal onClick={() => navigate(`/enfant/${childId}/archipel`)}>Partir en bateau</BoutonPrincipal>
            ) : null
          }
        >
          {tiroir === 'mission' && aFinir ? (
            <>
              {mission ? (
                <p className="text-kid font-bold leading-snug">
                  Pour ouvrir <b>{mission.fiche.nom.toLowerCase()}</b>, il te faut le pouvoir{' '}
                  <b style={{ color: POUVOIRS.find((p) => p.cle === mission.fiche.pouvoir)!.encre }}>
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
                <p className="text-kid font-bold leading-snug">
                  {terreSuivante ? (
                    <>
                      Ton île grandit avec tes cours du mois ! Pour réveiller <b>{ZONES[terreSuivante].nom.toLowerCase()}</b>, allume encore{' '}
                      <b>
                        {lanternesPour(terreSuivante, baseDesTerres) - lanternes} lanterne{lanternesPour(terreSuivante, baseDesTerres) - lanternes > 1 ? 's' : ''}
                      </b>{' '}
                      : chaque cours du mois validé en allume une.
                    </>
                  ) : (
                    'Ton île est toute ouverte. Finis tes cours pour la garder forte :'
                  )}
                </p>
              )}
              <LeconAFinir lecon={aFinir} />
            </>
          ) : null}

          {tiroir === 'jeux' ? (
            <div className="grid gap-2.5">
              {!peutJouer ? <p className="text-kid-sm font-medium text-ink-2">Ton île dort : une séance de travail la réveille.</p> : null}
              <Activite
                icone="peche"
                titre="Pêcher"
                detail={pechesRestantes(garde) ? `Encore ${pechesRestantes(garde)} poissons aujourd’hui` : 'Les poissons dorment, reviens demain'}
                actif={peutJouer && pechesRestantes(garde) > 0}
                onClick={() => {
                  setTiroir(null);
                  setPecheOuverte(true);
                }}
              />
              <Activite
                icone="marche"
                titre="Vendre au marché"
                detail={seau ? `${poissonsAuSeau} → ${seau} cristaux` : 'Ton seau est vide : va pêcher'}
                actif={peutJouer && seau > 0}
                onClick={() => {
                  const r = vendre(garde);
                  setGarde(() => r.garde);
                  setTiroir(null);
                  dire(`Mama Ngo t’achète ta pêche : +${r.gain} cristaux !`);
                }}
              />
              <Activite
                icone="recolte"
                titre="Récolter"
                detail={champs === 0 ? 'Plante un champ d’abord' : recolteFaite ? 'Déjà fait aujourd’hui' : `${champs} champ${champs > 1 ? 's' : ''} prêt${champs > 1 ? 's' : ''}`}
                actif={aRecolter}
                onClick={() => {
                  const r = recolter(garde, jour);
                  setGarde(() => r.garde);
                  setTiroir(null);
                  dire(`Tu récoltes ${r.gain} panier${r.gain > 1 ? 's' : ''} de maïs : +${r.gain} cristaux !`);
                }}
              />
            </div>
          ) : null}

          {tiroir === 'tresors' ? (
            tresors.length === 0 ? (
              <>
                <p className="text-kid font-medium leading-snug">Allume toutes les lanternes d’un îlot de l’archipel : son habitant t’offre un trésor à poser sur ton île.</p>
                <button type="button" onClick={() => navigate(`/enfant/${childId}/archipel`)} className="mt-4 min-h-[60px] w-full rounded-full border-2 border-line px-5 text-kid font-bold">
                  Voir l’archipel
                </button>
              </>
            ) : (
              <>
                <p className="text-kid-sm font-medium text-ink-2">Choisis un trésor, puis touche ton île pour le poser.</p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {tresors.map((t) => (
                    <button
                      key={t.cle}
                      type="button"
                      disabled={!peutJouer}
                      onClick={() => {
                        setAPoser(t);
                        setTiroir(null);
                      }}
                      className="grid justify-items-center gap-1 rounded-[var(--radius-tile)] bg-sand p-3 text-center text-kid-xs font-bold leading-tight disabled:opacity-50"
                    >
                      <svg viewBox="-30 -64 60 76" className="h-20 w-full" aria-hidden="true">
                        <TresorPose cle={t.cle} emoji={t.emoji} />
                      </svg>
                      {t.nom.charAt(0).toUpperCase() + t.nom.slice(1)}
                      {poses.has(t.cle) ? <span className="font-medium text-ink-2">Posé</span> : null}
                    </button>
                  ))}
                </div>
              </>
            )
          ) : null}

          {tiroir === 'bateau' ? (
            <>
              <p className="flex items-center gap-2 text-kid font-bold">
                <Icone nom="lanterne" taille={36} />
                {lanternes} lanterne{lanternes > 1 ? 's' : ''} allumée{lanternes > 1 ? 's' : ''} sur {lanternesTotal}
              </p>
              <Jauge part={lanternesTotal ? lanternes / lanternesTotal : 0} couleur="bg-gold" />
              <p className="mt-2 text-kid-sm font-medium leading-snug">Chaque îlot a son habitant et son trésor. Un cours validé allume une lanterne.</p>
              {frere ? (
                <div className="mt-5 rounded-[var(--radius-tile)] bg-sand p-4">
                  <p className="text-kid font-bold">Avec {frere.first_name}</p>
                  <p className="mt-1 text-kid-sm font-medium leading-snug">
                    Ensemble, vous avez allumé <b>{defi.ensemble}</b> lanternes ({defi.miennes} à toi, {defi.siennes} à {frere.first_name}). {texteDuDefi(defi)}
                  </p>
                  {defi.fini ? null : (
                    <Jauge
                      part={(defi.ensemble - (defi.prochainPalier - PALIER_DES_FRERES)) / PALIER_DES_FRERES}
                      couleur="bg-leaf"
                      nom={`Prochaine fête : ${defi.ensemble} lanternes sur ${defi.prochainPalier}`}
                    />
                  )}
                  <p className="mt-2 text-kid-sm font-medium text-ink-2">
                    {frereEnDirect
                      ? `${frere.first_name} est sur son île en ce moment : tu le vois marcher en direct !`
                      : `${frere.first_name} se promène sur ton île : touche-le pour lui parler.`}
                  </p>
                </div>
              ) : null}
            </>
          ) : null}

          {tiroir === 'videos' ? <MesVideos videos={videos} peutRegarder={peutRegarder} min={min} sec={sec} onLecture={setVideoJoue} /> : null}
        </Tiroir>
      ) : null}

      {fetes.length > 0 && frere ? (
        <FeteDesFreres
          frere={frere.first_name}
          defi={defi}
          fetes={fetes}
          onVu={() => setGarde((g) => ({ ...g, paliersVus: { mois: PREMIER_MOIS, n: Math.max(defi.paliers, fetesVues) } }))}
        />
      ) : null}

      {annonce ? (
        <p
          role="status"
          className="ile-monte pointer-events-none absolute z-30 mx-auto w-fit max-w-[min(92vw,26rem)] rounded-[var(--radius-card)] bg-ink px-5 py-3 text-center text-kid-sm font-bold leading-snug text-white-warm shadow-[var(--shadow-card)]"
          style={{ left: 12, right: marges.droite + 12, top: marges.haut }}
        >
          {annonce}
        </p>
      ) : null}

      {pecheOuverte ? (
        <Peche
          restantes={pechesRestantes(garde)}
          peutJouer={peutJouer}
          onPris={(p) => setGarde((g) => pecher(g, p))}
          onFermer={() => setPecheOuverte(false)}
        />
      ) : null}
    </main>
  );
}

function Jauge({ part, couleur, nom }: { part: number; couleur: string; nom?: string }) {
  return (
    <div className="mt-2 h-4 overflow-hidden rounded-full bg-line" role={nom ? 'img' : undefined} aria-label={nom}>
      <div className={'h-full rounded-full ' + couleur} style={{ width: `${Math.round(part * 100)}%` }} />
    </div>
  );
}

function Activite({ icone, titre, detail, actif, onClick }: { icone: NomIcone; titre: string; detail: string; actif: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={!actif}
      onClick={onClick}
      className="flex min-h-[84px] items-center gap-4 rounded-[var(--radius-tile)] bg-sand px-4 py-3 text-left disabled:bg-paper"
    >
      <span className={actif ? '' : 'opacity-50'}>
        <Icone nom={icone} taille={50} />
      </span>
      <span className="min-w-0">
        <span className="block text-kid font-bold leading-tight">{titre}</span>
        <span className="block text-kid-sm font-medium leading-snug text-ink-2">{detail}</span>
      </span>
    </button>
  );
}
