import { useEffect, useRef, useState } from 'react';
import { jouerSon } from '../../lib/sons';
import {
  DEPART,
  ENTREES,
  ORDRE_DES_ZONES,
  NOMS_DE_RANG,
  PAROLES_D_HABITANTS,
  POUVOIRS,
  TAILLE,
  ZONES,
  actionSur,
  chemin,
  jouerAction,
  obstacle,
  pouvoirQuiManque,
  prochaineCible,
  prochaineZone,
  rangsDe,
  sousLaMer,
  sousLeBrouillard,
  TERRES_DE_NOVEMBRE,
  zoneDe,
  zoneOuverte,
  type Cases,
  type LeconAGuider,
  type Position,
  type Pouvoir,
  type Rangs,
  type Sommeil,
  type Zone,
} from '../../lib/ile';
import type { Apparence } from '../avatar/apparence';
import { DialoguePouvoir, ETAPES_DU_GUIDE, FichePersonnage, Fete, Guide } from './DialoguesIle';
import PersonnageIle, { type Equipement } from './PersonnageIle';

/**
 * L'île, jouable : vue de trois quarts, dessinée en SVG, sans une image.
 *
 * L'enfant touche une case ; son personnage y marche, case par case, puis
 * fait ce que la case permet — bâtir, planter, parler, ouvrir. Une case
 * fermée ne le laisse jamais sans réponse : elle dit quel pouvoir il faut,
 * et quelle leçon le donne.
 *
 * Le composant ne sait rien du travail : il reçoit les leçons validées,
 * les cristaux, le personnage et le temps qui reste, et rend ce que
 * l'enfant a fait sur l'île. Quand un pouvoir manque, il ne décide pas où
 * aller : il le demande à `onAllerAuCours`, qui ouvre les leçons.
 */

const W = 56; // largeur d'une case
const H = 28; // hauteur d'une case
const E = 9; // épaisseur du sol

const ecran = (p: Position) => ({ x: (p.x - p.y) * (W / 2), y: (p.x + p.y) * (H / 2) });

const losange = (cx: number, cy: number) =>
  `${cx},${cy - H / 2} ${cx + W / 2},${cy} ${cx},${cy + H / 2} ${cx - W / 2},${cy}`;

const SOL: Record<string, string> = {
  '~': '#8fd0ec', '.': '#f3dfae', g: '#a9d98b', t: '#a9d98b', m: '#c9cfb8', h: '#bfe0a0',
  H: '#bfe0a0', F: '#b9d57a', P: '#a9d98b', T: '#d9cfe6', c: '#c9cfb8', o: '#c9cfb8',
  r: '#8fd0ec', f: '#a9d98b', p: '#d9cfe6',
};

const BOIS = ['#9a6b3f', '#b07a45', '#9ca3af', '#f5b335'];

export type Props = {
  cases: Cases;
  /** Les leçons validées, par pouvoir : elles font les rangs. */
  validees: Record<Pouvoir, number>;
  cristaux: number;
  apparence: Apparence;
  equipement: Equipement;
  energie: number;
  niveau?: string;
  sommeil: Sommeil;
  /** Faux quand l'île dort (des jours sans travail) : on la regarde, on n'y joue plus. */
  peutJouer: boolean;
  /** Vrai une fois le guide de la première visite suivi ou passé. */
  guideVu: boolean;
  onGuideVu: () => void;
  onChange: (cases: Cases, cristaux: number) => void;
  /** Le bouton du dialogue : ouvrir les leçons de la matière qui donne ce pouvoir. */
  onAllerAuCours: (p: Pouvoir) => void;
  /** Vrai s'il existe une leçon à valider qui donne ce pouvoir ; vrai par défaut. */
  peutAllerAuCours?: (p: Pouvoir) => boolean;
  /** Les leçons à finir pour un pouvoir, dans l'ordre : le dialogue nomme la première et l'ouvre. */
  leconsPour?: (p: Pouvoir) => LeconAGuider[];
  onOuvrirLecon?: (id: string) => void;
  /**
   * Les rangs déjà fêtés lors d'une visite passée. Un pouvoir gagné depuis
   * se fête à l'ouverture de l'île : c'est le retour de la leçon.
   */
  rangsVus?: Rangs | null;
  onRangsVus?: (r: Rangs) => void;
  onPagePersonnage?: () => void;
  /** Les trésors de l'archipel posés sur l'île. */
  decorations?: Array<{ x: number; y: number; emoji: string }>;
  /** Un trésor choisi, à poser : le prochain toucher le pose, au lieu de marcher. */
  placement?: { emoji: string; nom: string } | null;
  onPlacer?: (p: Position) => void;
  /** Le frère ou la sœur en visite : son personnage, et ce qu'il dit. */
  /** La part (en pour cent) des lanternes de novembre allumées : elle ouvre les terres de novembre. */
  lanternes?: number;
  /** La part déjà fêtée : une terre de novembre ouverte depuis se fête au retour. */
  lanternesVues?: number;
  onLanternesVues?: (n: number) => void;
  visiteur?: {
    nom: string;
    apparence: Apparence;
    equipement: Equipement;
    energie: number;
    pos: Position;
    parole: string;
    /** Il est sur son île en ce moment : il marche ici comme il marche chez lui. */
    enDirect?: boolean;
    marche?: boolean;
  } | null;
  /** Chaque pas de l'enfant, pour que son frère le voie marcher en direct. */
  onBouge?: (pos: Position, marche: boolean) => void;
};

type Dialogue =
  | { type: 'pouvoir'; pouvoir: Pouvoir; rang: number; ou: Position; par?: string }
  | { type: 'fete'; pouvoir: Pouvoir; rang: number; zone: Exclude<Zone, 'plage'> };

export default function Ile(props: Props) {
  const { cases, validees, cristaux, apparence, equipement, energie, sommeil, peutJouer, guideVu, onChange } = props;
  const rangs = { ...rangsDe(validees), novembre: props.lanternes ?? 0 };
  const [pos, setPos] = useState<Position>(DEPART);
  const [route, setRoute] = useState<Position[]>([]);
  const [message, setMessage] = useState(() => accueil(rangs));
  const [effet, setEffet] = useState<{ p: Position; n: number } | null>(null);
  const [ensemble, setEnsemble] = useState(false);
  const [dialogue, setDialogue] = useState<Dialogue | null>(null);
  const [fiche, setFiche] = useState(false);
  // La terre qui vient de sortir de la mer : elle monte, une fois.
  const [emergee, setEmergee] = useState<{ zone: Zone; n: number } | null>(null);
  const [etape, setEtape] = useState<number | null>(guideVu ? null : 0);
  const viseRef = useRef<Position | null>(null);
  const parole = useRef(0);

  useEffect(() => {
    if (!guideVu && etape === null) setEtape(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guideVu]);

  const finirGuide = () => {
    setEtape(null);
    props.onGuideVu();
  };

  // Chaque pas se dit au-dehors : le frère sur son île le voit marcher.
  const marcheEnCours = route.length > 0;
  useEffect(() => {
    props.onBouge?.(pos, marcheEnCours);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos.x, pos.y, marcheEnCours]);

  // Le personnage marche une case à la fois ; arrivé, il agit.
  useEffect(() => {
    if (route.length === 0) {
      const vise = viseRef.current;
      if (vise) {
        viseRef.current = null;
        agir(vise);
      }
      return;
    }
    const t = setTimeout(() => {
      setPos(route[0]);
      setRoute(route.slice(1));
    }, 210);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);

  // Un pouvoir qui arrive ouvre une zone : on le fête, et on la montre.
  const avant = useRef(props.rangsVus ?? rangs);
  useEffect(() => {
    const ouverte = ORDRE_DES_ZONES.find((z) => zoneOuverte(z, rangs) && !zoneOuverte(z, avant.current));
    avant.current = rangs;
    props.onRangsVus?.(rangs);
    if (ouverte) {
      const f = ZONES[ouverte];
      setDialogue({ type: 'fete', pouvoir: f.pouvoir!, rang: f.rang, zone: ouverte });
      setEffet({ p: ENTREES[ouverte], n: Date.now() });
      if (f.cachee === 'mer') setEmergee({ zone: ouverte, n: Date.now() });
      setMessage(f.cachee === 'mer' ? `${f.nom} sort de la mer ! Va voir.` : `${f.nom} s’ouvre ! Va voir.`);
      jouerSon('fete');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rangs.batisseur, rangs.parole, rangs.mainVerte, rangs.explorateur]);

  // Une terre de novembre qui s'ouvre sort de la mer, et on va la voir.
  const lanternesAvant = useRef(props.lanternesVues ?? props.lanternes ?? 0);
  useEffect(() => {
    const n = props.lanternes ?? 0;
    const avantN = lanternesAvant.current;
    lanternesAvant.current = n;
    props.onLanternesVues?.(n);
    const neuve = TERRES_DE_NOVEMBRE.find((z) => (ZONES[z].lanternes ?? 0) <= n && (ZONES[z].lanternes ?? 0) > avantN);
    if (neuve) {
      setEffet({ p: ENTREES[neuve], n: Date.now() });
      setEmergee({ zone: neuve, n: Date.now() });
      setMessage(`🏮 Tes lanternes de novembre ont réveillé ${ZONES[neuve].nom.toLowerCase()} ! Elle sort de la mer. Va voir.`);
      jouerSon('fete');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.lanternes]);

  function agir(p: Position) {
    const a = actionSur(cases, rangs, p);
    if (a.type === 'marcher') return;
    if (a.type === 'bloque' || a.type === 'rien') return setMessage(a.message);
    if (a.type === 'parler') {
      setMessage('« ' + PAROLES_D_HABITANTS[parole.current++ % PAROLES_D_HABITANTS.length] + ' »');
      return jouerSon('etape');
    }
    const r = jouerAction(cases, cristaux, p, a);
    if (!r.ok) {
      setMessage(`Il te faut ${'prix' in a ? a.prix : 0} cristaux. Une séance de travail t’en donne !`);
      return jouerSon('faux');
    }
    onChange(r.cases, r.cristaux);
    setEffet({ p, n: Date.now() });
    if (a.type === 'batir') setMessage('Tu as bâti une maison ! Un habitant va s’y installer.');
    if (a.type === 'planter') setMessage('Un champ de maïs pousse. Ta Main verte travaille !');
    if (a.type === 'ouvrir') setMessage('Un coffre au trésor : +10 cristaux !');
    jouerSon(a.type === 'ouvrir' ? 'coffre' : 'piece');
  }

  function toucher(p: Position) {
    if (!peutJouer || dialogue || fiche) return;
    if (props.placement && props.onPlacer) {
      props.onPlacer(p);
      return;
    }
    const manque = pouvoirQuiManque(rangs, p);
    if (manque) {
      jouerSon('faux');
      if (etape !== null) return;
      return setDialogue({ type: 'pouvoir', pouvoir: manque.pouvoir, rang: manque.rang, ou: p });
    }
    const a = actionSur(cases, rangs, p);
    if (a.type === 'rien' && cases[p.y][p.x] !== 'P') return setMessage(a.message);
    const r = chemin(cases, rangs, pos, p);
    if (!r) {
      // La case est ouverte, mais une zone fermée barre la route : on le dit, et quoi faire.
      const o = obstacle(cases, rangs, pos, p);
      if (!o) return setMessage('Tu ne peux pas aller là d’ici.');
      jouerSon('faux');
      if (etape !== null) return;
      if (!o.pouvoir) return setMessage(`${ZONES[o.zone].nom} barre la route. ${ZONES[o.zone].indice}`);
      return setDialogue({ type: 'pouvoir', pouvoir: o.pouvoir, rang: o.rang, ou: ENTREES[o.zone], par: ZONES[o.zone].nom });
    }
    viseRef.current = a.type === 'marcher' ? null : p;
    setRoute(r);
    if (a.type === 'marcher') setMessage(ZONES[zoneDe(p)].nom);
    if (etape === 0) setEtape(1);
  }

  const ordre: Position[] = [];
  for (let s = 0; s < TAILLE * 2; s++)
    for (let x = 0; x < TAILLE; x++) {
      const y = s - x;
      if (y >= 0 && y < TAILLE) ordre.push({ x, y });
    }

  // Une terre qui vient d'émerger monte de la mer, case après case.
  const monte = (p: Position) =>
    emergee && zoneDe(p) === emergee.zone ? { animation: `ile-emerge 900ms var(--ease-out-quint) ${(p.x + p.y) * 35}ms both` } : undefined;

  const objet = (p: Position) => {
    const c = cases[p.y][p.x];
    const { x, y } = ecran(p);
    if (sousLaMer(rangs, p)) return null;
    return (
      <g key={'o' + p.x + '-' + p.y + (emergee && zoneDe(p) === emergee.zone ? '-' + emergee.n : '')} style={monte(p)}>
        {c === 'L' ? <Bibliotheque x={x} y={y} /> : null}
        {c === 'A' ? <Phare x={x} y={y} /> : null}
        {c === 'B' ? <Bateau x={x} y={y} /> : null}
        {c === 'K' ? <Cristaux x={x} y={y} /> : null}
        {c === 't' ? <Arbre x={x} y={y} /> : null}
        {c === 'm' ? <Rocher x={x} y={y} /> : null}
        {c === 'H' ? <Maison x={x} y={y} rang={rangs.batisseur} /> : null}
        {c === 'F' ? <Champ x={x} y={y} sommeil={sommeil} /> : null}
        {c === 'P' ? <Habitant x={x} y={y} /> : null}
        {c === 'T' ? <Temple x={x} y={y} /> : null}
        {c === 'c' || c === 'o' ? <Coffre x={x} y={y} ouvert={c === 'o'} /> : null}
        {c === 'p' ? <Porte x={x} y={y} ouverte={zoneOuverte('temple', rangs)} /> : null}
        {(props.decorations ?? [])
          .filter((d) => d.x === p.x && d.y === p.y)
          .map((d) => (
            <text key={d.emoji} x={x} y={y + 2} fontSize={30} textAnchor="middle">
              {d.emoji}
            </text>
          ))}
        {effet && effet.p.x === p.x && effet.p.y === p.y ? <Etincelles key={effet.n} x={x} y={y} /> : null}
      </g>
    );
  };

  // Ce que la flèche montre : l'étape du guide, sinon la prochaine chose à faire.
  const cibleGuide = etape === null ? null : ETAPES_DU_GUIDE[etape].cible;
  const fleche: Position | null =
    dialogue || fiche || !peutJouer
      ? null
      : cibleGuide === 'sable'
        ? { x: 3, y: 6 }
        : cibleGuide === 'riviere'
          ? ENTREES.village
          : cibleGuide === 'personnage'
            ? pos
            : cibleGuide === 'ticket'
              ? null
              : route.length
                ? null
                : prochaineCible(cases, rangs, cristaux);

  // La caméra va voir ce dont on parle : la zone qui s'ouvre, la case fermée, la rivière du guide.
  const focus =
    dialogue?.type === 'fete' ? ENTREES[dialogue.zone] : dialogue?.type === 'pouvoir' ? dialogue.ou : cibleGuide === 'riviere' ? ENTREES.village : null;

  const filtre = sommeil === 'eveillee' ? undefined : sommeil === 'somnolente' ? 'saturate(0.55)' : 'saturate(0.2) brightness(0.85)';
  const a = ecran(pos);
  // Ce qu'on montre se place en haut du cadre : la bulle occupe le bas.
  const cam = camera(focus ? { x: ecran(focus).x, y: ecran(focus).y + 70 } : a, ensemble && !focus);
  const fl = fleche ? ecran(fleche) : null;

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-card)] border-2 border-ink bg-[linear-gradient(180deg,#bfe6f7,#e9f6fb)]">
      <svg viewBox={`0 0 ${CADRE.l} ${CADRE.h}`} className="block w-full touch-manipulation" style={{ filter: filtre }} role="img" aria-label="L’île de ton personnage">
        <style>{'@keyframes ile-fleche{50%{transform:translateY(-7px)}}@keyframes ile-emerge{from{transform:translateY(22px);opacity:0}}@keyframes ile-vague{50%{opacity:.35}}'}</style>
        <g style={{ transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.z})`, transformOrigin: '0 0', transition: focus ? 'transform 500ms var(--ease-out-quint)' : 'transform 200ms linear' }}>
          {/* Le sol, de l'arrière vers l'avant. */}
          {ordre.map((p) => {
            const c = cases[p.y][p.x];
            const { x, y } = ecran(p);
            const ferme = !zoneOuverte(zoneDe(p), rangs);
            // Sous la mer : un haut-fond qui scintille, là où la terre attend.
            if (sousLaMer(rangs, p))
              return (
                <g key={'s' + p.x + '-' + p.y} onClick={() => toucher(p)} className={peutJouer ? 'cursor-pointer' : ''}>
                  <polygon points={losange(x, y)} fill="#8fd0ec" />
                  <polygon
                    points={losange(x, y)}
                    fill="#bfe8f6"
                    stroke="#ffffff"
                    strokeWidth={1.2}
                    strokeDasharray="4 4"
                    transform={`translate(${x} ${y}) scale(0.72) translate(${-x} ${-y})`}
                    style={{ animation: `ile-vague 2.4s ease-in-out ${((p.x * 7 + p.y * 3) % 10) * 0.2}s infinite` }}
                  />
                </g>
              );
            return (
              <g
                key={'s' + p.x + '-' + p.y + (emergee && zoneDe(p) === emergee.zone ? '-' + emergee.n : '')}
                onClick={() => toucher(p)}
                className={peutJouer ? 'cursor-pointer' : ''}
                style={monte(p)}
              >
                {c !== '~' && c !== 'r' ? (
                  <polygon points={`${x - W / 2},${y} ${x},${y + H / 2} ${x + W / 2},${y} ${x + W / 2},${y + E} ${x},${y + H / 2 + E} ${x - W / 2},${y + E}`} fill="#c9a46b" />
                ) : null}
                <polygon points={losange(x, y)} fill={SOL[c] ?? '#a9d98b'} stroke="#00000010" />
                {c === 'r' ? <Pont x={x} y={y} rang={rangs.batisseur} /> : null}
                {c === 'f' && ferme ? <Fourre x={x} y={y} /> : null}
                {c === 'f' && !ferme ? <polygon points={losange(x, y)} fill="#e7d3a2" transform={`translate(${x} ${y}) scale(0.6) translate(${-x} ${-y})`} /> : null}
                {c === 'h' ? <polygon points={losange(x, y)} fill="none" stroke="#ffffffcc" strokeWidth={2} strokeDasharray="5 4" transform={`translate(${x} ${y}) scale(0.7) translate(${-x} ${-y})`} /> : null}
              </g>
            );
          })}

          {/* Ce qui se tient debout : derrière le personnage, lui, puis devant. */}
          <g pointerEvents="none">{ordre.filter((p) => p.x + p.y <= pos.x + pos.y).map(objet)}</g>
          <g
            style={{ transform: `translate(${a.x}px, ${a.y}px)`, transition: 'transform 200ms linear' }}
            className="cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              if (dialogue) return;
              setFiche(true);
              if (etape === ETAPES_DU_GUIDE.length - 1) finirGuide();
            }}
            role="button"
            aria-label="Voir mon personnage"
          >
            <rect x={-16} y={-58} width={32} height={62} fill="transparent" />
            <PersonnageIle apparence={apparence} equipement={equipement} energie={energie} marche={route.length > 0} dort={!peutJouer} />
          </g>
          <g pointerEvents="none">{ordre.filter((p) => p.x + p.y > pos.x + pos.y).map(objet)}</g>

          {/* Le frère ou la sœur en visite : on le touche, il parle. */}
          {props.visiteur ? (
            <g
              style={{
                transform: `translate(${ecran(props.visiteur.pos).x}px, ${ecran(props.visiteur.pos).y}px)`,
                // En direct, il glisse de case en case au pas de son frère.
                transition: props.visiteur.enDirect ? 'transform 210ms linear' : undefined,
              }}
              className="cursor-pointer"
              role="button"
              aria-label={'Parler à ' + props.visiteur.nom}
              onClick={(e) => {
                e.stopPropagation();
                if (dialogue || fiche) return;
                setMessage(props.visiteur!.parole);
                jouerSon('etape');
              }}
            >
              <rect x={-16} y={-58} width={32} height={62} fill="transparent" />
              <PersonnageIle
                apparence={props.visiteur.apparence}
                equipement={props.visiteur.equipement}
                energie={props.visiteur.energie}
                marche={Boolean(props.visiteur.enDirect && props.visiteur.marche)}
              />
              <g transform="translate(0 -66)">
                <rect
                  x={props.visiteur.enDirect ? -32 : -26}
                  y={-11}
                  width={props.visiteur.enDirect ? 64 : 52}
                  height={16}
                  rx={8}
                  fill={props.visiteur.enDirect ? '#dcfce7' : '#ffffff'}
                  stroke="#1f2937"
                  strokeWidth={1.2}
                />
                {props.visiteur.enDirect ? <circle cx={-23} cy={-3} r={3} fill="#16a34a" /> : null}
                <text x={props.visiteur.enDirect ? 4 : 0} y={1} fontSize={10} fontWeight={800} textAnchor="middle" fill="#1f2937">
                  {props.visiteur.nom}
                </text>
              </g>
            </g>
          ) : null}

          {/* Le brouillard du sommet, tant que l'Explorateur dort. */}
          {ordre.filter((p) => sousLeBrouillard(rangs, p)).map((p) => {
            const { x, y } = ecran(p);
            return (
              <g key={'b' + p.x + '-' + p.y} onClick={() => toucher(p)}>
                <ellipse cx={x} cy={y - 8} rx={W * 0.62} ry={H * 0.95} fill="#ffffff" opacity={0.92} />
              </g>
            );
          })}

          {/* La flèche du jeu : elle montre où toucher. */}
          {fl ? (
            <g pointerEvents="none" transform={`translate(${fl.x} ${fl.y - (cibleGuide === 'personnage' ? 66 : 34)})`}>
              <g style={{ animation: 'ile-fleche 0.9s ease-in-out infinite' }}>
                <path d="M-7,-16 h14 v10 h7 l-14,14 l-14,-14 h7z" fill="#f5b335" stroke="#7c2d12" strokeWidth={1.5} strokeLinejoin="round" />
              </g>
            </g>
          ) : null}
        </g>
      </svg>

      {dialogue || fiche || etape !== null ? null : (
        <button
          type="button"
          onClick={() => setEnsemble((e) => !e)}
          className="absolute right-2 top-2 z-10 will-change-transform min-h-[54px] rounded-full border-2 border-ink bg-white-warm/95 px-4 text-kid-xs font-black text-ink shadow-[var(--shadow-tile)]"
        >
          {ensemble ? '🔍 Suivre mon personnage' : '🗺️ Toute l’île'}
        </button>
      )}

      <p aria-live="polite" className="min-h-[3.6rem] border-t-2 border-ink bg-white-warm px-3 py-2 text-kid-sm font-bold leading-snug text-ink">
        {message}
      </p>

      {etape !== null && peutJouer && !fiche ? (
        <Guide
          etape={etape}
          onSuivant={() => (etape >= ETAPES_DU_GUIDE.length - 1 ? finirGuide() : setEtape(etape + 1))}
          onPasser={finirGuide}
        />
      ) : null}
      {dialogue?.type === 'pouvoir' ? (
        <DialoguePouvoir
          pouvoir={dialogue.pouvoir}
          validees={validees[dialogue.pouvoir]}
          rang={dialogue.rang}
          disponible={props.peutAllerAuCours ? props.peutAllerAuCours(dialogue.pouvoir) : true}
          lecons={props.leconsPour?.(dialogue.pouvoir)}
          par={dialogue.par}
          onOuvrir={props.onOuvrirLecon}
          onFermer={() => setDialogue(null)}
          onAller={() => {
            setDialogue(null);
            props.onAllerAuCours(dialogue.pouvoir);
          }}
        />
      ) : null}
      {dialogue?.type === 'fete' ? <Fete pouvoir={dialogue.pouvoir} rang={dialogue.rang} zone={ZONES[dialogue.zone].nom} sortDeLaMer={ZONES[dialogue.zone].cachee === 'mer'} onVoir={() => setDialogue(null)} /> : null}
      {fiche ? (
        <FichePersonnage
          apparence={apparence}
          equipement={equipement}
          energie={energie}
          rangs={rangs}
          validees={validees}
          niveau={props.niveau}
          onFermer={() => setFiche(false)}
          onPage={props.onPagePersonnage}
        />
      ) : null}
    </div>
  );
}

/**
 * La caméra. Sur un téléphone, l'île entière ne fait que deux cents pixels
 * de haut : les cases sont trop petites pour un doigt d'enfant. On la voit
 * donc de près, centrée sur le personnage, et elle le suit quand il marche.
 * Elle s'arrête aux bords de l'île, pour ne jamais montrer que de la mer.
 * La vue d'ensemble reste à un bouton.
 */
const CADRE = { l: 340, h: 400 };
const ZOOM = 1.45;
const ILE = { gauche: -W * TAILLE / 2, droite: W * TAILLE / 2, haut: -H, bas: H * TAILLE };

function camera(a: { x: number; y: number }, ensemble: boolean) {
  const z = ensemble ? CADRE.l / (ILE.droite - ILE.gauche + W * 0.4) : ZOOM;
  const borne = (v: number, min: number, max: number) => (min > max ? (min + max) / 2 : Math.min(max, Math.max(min, v)));
  const demiL = CADRE.l / 2 / z;
  const demiH = CADRE.h / 2 / z;
  const cx = ensemble ? 0 : borne(a.x, ILE.gauche + demiL, ILE.droite - demiL);
  const cy = ensemble ? (ILE.haut + ILE.bas) / 2 : borne(a.y - 20, ILE.haut - 30 + demiH, ILE.bas + 10 - demiH);
  return { x: CADRE.l / 2 - cx * z, y: CADRE.h / 2 - cy * z, z };
}

function accueil(r: Rangs): string {
  const z = prochaineZone(r);
  if (z) return 'Touche une case pour marcher. ' + ZONES[z].indice;
  // Les pouvoirs ont tout ouvert : ce sont les cours de novembre qui font grandir l'île.
  const terre = TERRES_DE_NOVEMBRE.find((t) => !zoneOuverte(t, r));
  return terre ? 'Ton île grandit encore ! ' + ZONES[terre].indice : 'Toute l’île est à toi ! Bâtis, plante, pêche, explore.';
}

/** Les pouvoirs, avec leur rang et ce qu'ils font. */
export function BarreDesPouvoirs({ rangs }: { rangs: Rangs }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {POUVOIRS.map((p) => {
        const r = rangs[p.cle];
        return (
          <div key={p.cle} className="rounded-[var(--radius-tile)] border-2 bg-white-warm p-2.5" style={{ borderColor: r ? p.couleur : 'var(--color-line)', opacity: r ? 1 : 0.7 }}>
            <p className="text-kid-xs font-black" style={{ color: r ? p.couleur : undefined }}>
              {r ? '★'.repeat(r) : '☆'} {p.nom}
            </p>
            <p className="text-kid-xs font-bold leading-tight text-ink-2">{r ? NOMS_DE_RANG[r] : 'Avec : ' + p.matieres}</p>
          </div>
        );
      })}
    </div>
  );
}

// ── Les dessins ─────────────────────────────────────────────────────────────

type XY = { x: number; y: number };

function Pont({ x, y, rang }: XY & { rang: number }) {
  if (rang < 1) {
    return (
      <g>
        <ellipse cx={x - 10} cy={y + 2} rx={5} ry={3} fill="#9ca3af" />
        <ellipse cx={x + 9} cy={y - 3} rx={4} ry={2.5} fill="#9ca3af" />
      </g>
    );
  }
  const bois = BOIS[rang];
  return (
    <g>
      <polygon points={`${x - W / 2 + 4},${y} ${x + 2},${y + H / 2 - 3} ${x + W / 2 - 4},${y} ${x - 2},${y - H / 2 + 3}`} fill={bois} />
      {[-12, -4, 4, 12].map((d) => (
        <line key={d} x1={x + d - 8} y1={y + d / 2 - 4} x2={x + d + 8} y2={y + d / 2 + 4} stroke="#00000022" strokeWidth={1.5} />
      ))}
      <line x1={x - W / 2 + 4} y1={y - 7} x2={x + 2} y2={y + H / 2 - 10} stroke={bois} strokeWidth={2.5} />
    </g>
  );
}

function Fourre({ x, y }: XY) {
  return (
    <g>
      {[[-12, -2], [0, -6], [11, -1], [-4, 4], [7, 5]].map(([dx, dy], i) => (
        <circle key={i} cx={x + dx} cy={y + dy - 6} r={9} fill={i % 2 ? '#2f7d32' : '#3d9440'} />
      ))}
      <path d={`M${x - 14},${y - 2} q6,-10 12,0 q6,-10 14,0`} stroke="#1f5c22" strokeWidth={2} fill="none" />
    </g>
  );
}

function Arbre({ x, y }: XY) {
  return (
    <g>
      <ellipse cx={x} cy={y + 3} rx={13} ry={5} fill="#00000018" />
      <rect x={x - 3} y={y - 16} width={6} height={18} rx={2} fill="#8a5a33" />
      <circle cx={x} cy={y - 26} r={15} fill="#4caf50" />
      <circle cx={x - 6} cy={y - 31} r={7} fill="#6cc46f" />
    </g>
  );
}

function Rocher({ x, y }: XY) {
  return (
    <g>
      <polygon points={`${x - 16},${y + 2} ${x - 8},${y - 20} ${x + 6},${y - 26} ${x + 17},${y - 4} ${x + 8},${y + 6}`} fill="#8b8f99" />
      <polygon points={`${x - 8},${y - 20} ${x + 6},${y - 26} ${x + 2},${y - 8}`} fill="#a4a8b1" />
    </g>
  );
}

function Maison({ x, y, rang }: XY & { rang: number }) {
  const mur = rang >= 3 ? '#fde68a' : rang >= 2 ? '#e8a87c' : '#d9b48a';
  const toit = rang >= 3 ? '#d4a017' : rang >= 2 ? '#b4442f' : '#8a5a33';
  return (
    <g>
      <polygon points={`${x - 18},${y - 4} ${x},${y + 5} ${x},${y - 17} ${x - 18},${y - 26}`} fill={mur} />
      <polygon points={`${x},${y + 5} ${x + 18},${y - 4} ${x + 18},${y - 26} ${x},${y - 17}`} fill={mur} style={{ filter: 'brightness(0.86)' }} />
      <polygon points={`${x - 21},${y - 25} ${x},${y - 46} ${x + 21},${y - 25} ${x},${y - 14}`} fill={toit} />
      <polygon points={`${x + 6},${y + 2} ${x + 11},${y - 0.5} ${x + 11},${y - 11.5} ${x + 6},${y - 9}`} fill="#5b3a1f" />
    </g>
  );
}

function Champ({ x, y, sommeil }: XY & { sommeil: Sommeil }) {
  const haut = sommeil === 'eveillee' ? 14 : 7;
  return (
    <g>
      {[-12, -4, 4, 12].map((d) => (
        <g key={d}>
          <line x1={x + d} y1={y + d / 3} x2={x + d} y2={y + d / 3 - haut} stroke="#5a9e2f" strokeWidth={3} strokeLinecap="round" />
          {sommeil === 'eveillee' ? <ellipse cx={x + d + 2} cy={y + d / 3 - haut + 3} rx={2.5} ry={4.5} fill="#f5c542" /> : null}
        </g>
      ))}
    </g>
  );
}

function Habitant({ x, y }: XY) {
  return (
    <g>
      <ellipse cx={x} cy={y + 2} rx={9} ry={3.5} fill="#00000020" />
      <rect x={x - 7} y={y - 22} width={14} height={20} rx={6} fill="#d7443a" />
      <circle cx={x} cy={y - 29} r={8} fill="#6b3e1e" />
      <rect x={x - 9} y={y - 38} width={18} height={5} rx={2.5} fill="#f5b335" />
    </g>
  );
}

function Temple({ x, y }: XY) {
  return (
    <g>
      <polygon points={`${x - 22},${y - 2} ${x},${y + 9} ${x + 22},${y - 2} ${x},${y - 13}`} fill="#cbbfe0" />
      {[-15, -5, 5, 15].map((d) => (
        <rect key={d} x={x + d - 2.5} y={y + Math.abs(d) * -0.2 - 32} width={5} height={30} fill="#efe9f7" />
      ))}
      <polygon points={`${x - 24},${y - 32} ${x},${y - 50} ${x + 24},${y - 32}`} fill="#8b5cf6" />
    </g>
  );
}

function Coffre({ x, y, ouvert }: XY & { ouvert: boolean }) {
  return (
    <g>
      <rect x={x - 11} y={y - 14} width={22} height={13} rx={2} fill="#9a5b2c" />
      <rect x={x - 11} y={y - 14} width={22} height={3} fill="#f5b335" />
      {ouvert ? (
        <polygon points={`${x - 11},${y - 14} ${x + 11},${y - 14} ${x + 8},${y - 24} ${x - 8},${y - 24}`} fill="#7a4520" />
      ) : (
        <>
          <path d={`M${x - 11},${y - 14} q11,-10 22,0`} fill="#7a4520" />
          <rect x={x - 2} y={y - 12} width={4} height={5} fill="#f5b335" />
        </>
      )}
    </g>
  );
}

function Porte({ x, y, ouverte }: XY & { ouverte: boolean }) {
  return (
    <g>
      <path d={`M${x - 14},${y + 2} v-24 a14,14 0 0 1 28,0 v24`} fill="none" stroke="#8b5cf6" strokeWidth={6} />
      {ouverte ? null : (
        <>
          <path d={`M${x - 11},${y + 2} v-22 a11,11 0 0 1 22,0 v22 z`} fill="#c4b5fd" />
          <text x={x} y={y - 10} textAnchor="middle" fontSize={14} fontWeight={900} fill="#5b21b6">?</text>
        </>
      )}
    </g>
  );
}

function Etincelles({ x, y }: XY) {
  return (
    <g>
      {[0, 60, 120, 180, 240, 300].map((ang) => (
        <circle key={ang} cx={x} cy={y - 16} r={3} fill="#f5b335">
          <animate attributeName="cx" from={x} to={x + Math.cos((ang * Math.PI) / 180) * 26} dur="0.6s" fill="freeze" />
          <animate attributeName="cy" from={y - 16} to={y - 16 + Math.sin((ang * Math.PI) / 180) * 18} dur="0.6s" fill="freeze" />
          <animate attributeName="opacity" from="1" to="0" dur="0.6s" fill="freeze" />
        </circle>
      ))}
    </g>
  );
}

function Bibliotheque({ x, y }: XY) {
  return (
    <g>
      <polygon points={`${x - 20},${y - 3} ${x},${y + 7} ${x},${y - 19} ${x - 20},${y - 29}`} fill="#e9d5ff" />
      <polygon points={`${x},${y + 7} ${x + 20},${y - 3} ${x + 20},${y - 29} ${x},${y - 19}`} fill="#d8b4fe" />
      <polygon points={`${x - 22},${y - 28} ${x},${y - 40} ${x + 22},${y - 28} ${x},${y - 17}`} fill="#7c3aed" />
      {[-15, -9].map((d) => (
        <rect key={d} x={x + d} y={y - 21 - d * 0.5} width={4} height={9} fill={d === -15 ? '#f59e0b' : '#16a34a'} />
      ))}
      <polygon points={`${x + 5},${y + 2} ${x + 11},${y - 1} ${x + 11},${y - 12} ${x + 5},${y - 9}`} fill="#5b21b6" />
    </g>
  );
}

function Phare({ x, y }: XY) {
  return (
    <g>
      <ellipse cx={x} cy={y + 2} rx={13} ry={5} fill="#00000018" />
      <polygon points={`${x - 9},${y} ${x + 9},${y} ${x + 6},${y - 46} ${x - 6},${y - 46}`} fill="#f8fafc" stroke="#00000020" />
      <polygon points={`${x - 8.4},${y - 10} ${x + 8.4},${y - 10} ${x + 7.8},${y - 20} ${x - 7.8},${y - 20}`} fill="#d7443a" />
      <polygon points={`${x - 7.2},${y - 30} ${x + 7.2},${y - 30} ${x + 6.6},${y - 40} ${x - 6.6},${y - 40}`} fill="#d7443a" />
      <rect x={x - 6} y={y - 54} width={12} height={8} rx={2} fill="#fde68a" />
      <polygon points={`${x - 8},${y - 54} ${x},${y - 62} ${x + 8},${y - 54}`} fill="#d7443a" />
      <circle cx={x} cy={y - 50} r={14} fill="#fde68a" opacity={0.35}>
        <animate attributeName="opacity" values="0.1;0.45;0.1" dur="2s" repeatCount="indefinite" />
      </circle>
    </g>
  );
}

function Bateau({ x, y }: XY) {
  return (
    <g>
      <path d={`M${x - 18},${y - 6} h36 l-7,9 h-22z`} fill="#9a5b2c" />
      <line x1={x} y1={y - 6} x2={x} y2={y - 34} stroke="#5b3a1f" strokeWidth={2} />
      <polygon points={`${x + 1},${y - 33} ${x + 15},${y - 10} ${x + 1},${y - 10}`} fill="#f8fafc" stroke="#00000020" />
      <polygon points={`${x - 1},${y - 28} ${x - 12},${y - 10} ${x - 1},${y - 10}`} fill="#f5b335" />
    </g>
  );
}

function Cristaux({ x, y }: XY) {
  return (
    <g>
      {[
        [-9, 0, '#38bdf8'],
        [0, -4, '#a78bfa'],
        [9, 1, '#22d3ee'],
      ].map(([dx, dy, c]) => (
        <polygon
          key={String(dx)}
          points={`${x + Number(dx)},${y + Number(dy) - 26} ${x + Number(dx) + 6},${y + Number(dy) - 8} ${x + Number(dx)},${y + Number(dy)} ${x + Number(dx) - 6},${y + Number(dy) - 8}`}
          fill={String(c)}
          stroke="#ffffff88"
        />
      ))}
    </g>
  );
}
