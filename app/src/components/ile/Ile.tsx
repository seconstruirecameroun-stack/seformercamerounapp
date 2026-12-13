import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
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
import { useTaille } from '../aventure/Decors';
import { Bulle, VAGUES } from './Bulle';
import { DialoguePouvoir, ETAPES_DU_GUIDE, FichePersonnage, Fete, Guide } from './DialoguesIle';
import { Icone } from './Dessins';
import PersonnageIle, { type Equipement } from './PersonnageIle';
import { Brouillard, CURIOSITES, Devant, MONDE, Objets, Reflets, Sol, caseSous, ecran, type Emergee, type Pose } from './Terrain';

/**
 * L'île, jouable : vue de trois quarts, en plein écran, sans une image.
 *
 * L'enfant touche une case ; son personnage y marche, case par case, puis
 * fait ce que la case permet — bâtir, planter, parler, ouvrir. Une case
 * fermée ne le laisse jamais sans réponse : elle dit quel pouvoir il faut,
 * et quelle leçon le donne. Il fait glisser l'île du doigt pour regarder
 * plus loin, et la carte montre toutes les terres d'un coup.
 *
 * Le composant remplit la place que son parent lui donne. `marges` dit ce
 * que les barres du parent couvrent : le personnage reste au milieu de ce
 * qui se voit vraiment.
 *
 * Le composant ne sait rien du travail : il reçoit les leçons validées,
 * les cristaux, le personnage et le temps qui reste, et rend ce que
 * l'enfant a fait sur l'île. Quand un pouvoir manque, il ne décide pas où
 * aller : il le demande à `onAllerAuCours`, qui ouvre les leçons.
 */

/** Le temps d'un pas. Le glissement dure un peu plus : d'une case à l'autre, il ne s'arrête pas. */
const PAS = 220;
const GLISSE = `transform ${PAS + 30}ms linear`;

/** Le nom court de chaque terre, pour la carte : les noms entiers se chevauchaient. */
const NOM_COURT: Record<Exclude<Zone, 'plage'>, string> = {
  village: 'Village', foret: 'Forêt', temple: 'Temple', sommet: 'Sommet', port: 'Port', riziere: 'Rizières', bibliotheque: 'Livres', grotte: 'Grotte',
  phare: 'Phare', marche: 'Marché', plantation: 'Cacao', cascade: 'Cascade', savane: 'Savane', volcan: 'Mont Cameroun',
};

/** Le milieu de chaque terre, pour y poser son nom sur la carte. */
const TERRES: Array<{ z: Exclude<Zone, 'plage'>; x: number; y: number }> = (() => {
  const m = new Map<Zone, { x: number; y: number; n: number }>();
  for (let y = 0; y < TAILLE; y++)
    for (let x = 0; x < TAILLE; x++) {
      const t = m.get(zoneDe({ x, y })) ?? { x: 0, y: 0, n: 0 };
      m.set(zoneDe({ x, y }), { x: t.x + x, y: t.y + y, n: t.n + 1 });
    }
  return [...m].filter(([z]) => z !== 'plage').map(([z, t]) => {
    // Le sommet et le temple se touchent : on écarte le premier vers la droite.
    const d = z === 'sommet' ? 1 : 0;
    return { z: z as Exclude<Zone, 'plage'>, x: t.x / t.n + d, y: t.y / t.n - d };
  });
})();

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
  decorations?: Pose[];
  /** Un trésor choisi, à poser : le prochain toucher le pose, au lieu de marcher. */
  placement?: { emoji: string; nom: string } | null;
  onPlacer?: (p: Position) => void;
  onAnnulerPlacement?: () => void;
  /** Vrai quand un panneau ou une fête cache l'île : ce qu'elle dit attend d'être vu. */
  couverte?: boolean;
  /** Ce que les barres du parent couvrent, en pixels. */
  marges?: { haut: number; bas: number; droite: number };
  /** La part (en pour cent) des lanternes de novembre allumées : elle ouvre les terres de novembre. */
  lanternes?: number;
  /** La part déjà fêtée : une terre de novembre ouverte depuis se fête au retour. */
  lanternesVues?: number;
  onLanternesVues?: (n: number) => void;
  /** Le frère, la sœur, les amis : ceux qui marchent aussi sur cette île. */
  visiteurs?: Visiteur[];
  /** Je suis chez un ami, dont voici le prénom : je m'y promène, je n'y touche à rien. */
  chez?: string;
  /** Où l'on arrive ; la plage de départ, sinon. */
  depart?: Position;
  /** Ce que mon personnage vient de dire, au-dessus de sa tête. */
  bulle?: string | null;
  /** Chaque pas de l'enfant, pour que son frère le voie marcher en direct. */
  onBouge?: (pos: Position, marche: boolean) => void;
};

export type Visiteur = {
  cle: string;
  nom: string;
  apparence: Apparence;
  equipement: Equipement;
  energie: number;
  pos: Position;
  /** Ce qu'il répond quand on le touche. */
  parole: string;
  /** Il est là en ce moment : il marche ici comme il marche chez lui. */
  enDirect?: boolean;
  marche?: boolean;
  /** La phrase qu'il vient de dire. */
  bulle?: string | null;
};

type Dialogue =
  | { type: 'pouvoir'; pouvoir: Pouvoir; rang: number; ou: Position; par?: string }
  | { type: 'fete'; pouvoir: Pouvoir; rang: number; zone: Exclude<Zone, 'plage'> };

export default function Ile(props: Props) {
  const { cases, validees, cristaux, apparence, equipement, energie, sommeil, peutJouer, guideVu, onChange } = props;
  const { batisseur, parole: paroleV, mainVerte, explorateur } = validees;
  const part = props.lanternes ?? 0;
  // Le même objet tant que rien n'a été gagné : les couches du terrain ne se redessinent pas.
  const rangs: Rangs = useMemo(
    () => ({ ...rangsDe({ batisseur, parole: paroleV, mainVerte, explorateur }), novembre: part }),
    [batisseur, paroleV, mainVerte, explorateur, part],
  );
  const [pos, setPos] = useState<Position>(props.depart ?? DEPART);
  const [route, setRoute] = useState<Position[]>([]);
  const [message, setMessage] = useState<string | null>(() => (props.chez ? `Bienvenue chez ${props.chez} ! Promène-toi.` : accueil(rangs)));
  const [effet, setEffet] = useState<{ p: Position; n: number } | null>(null);
  const [ensemble, setEnsemble] = useState(false);
  const [dialogue, setDialogue] = useState<Dialogue | null>(null);
  const [fiche, setFiche] = useState(false);
  // La terre qui vient de sortir de la mer : elle monte, une fois.
  const [emergee, setEmergee] = useState<Emergee>(null);
  // Ce que la caméra regarde quand l'enfant a fait glisser l'île ; null : elle suit le personnage.
  const [regard, setRegard] = useState<{ x: number; y: number } | null>(null);
  const [versLaGauche, setVersLaGauche] = useState(false);
  const [etape, setEtape] = useState<number | null>(guideVu ? null : 0);
  const viseRef = useRef<Position | null>(null);
  const parole = useRef(0);

  useEffect(() => {
    if (!guideVu && etape === null) setEtape(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guideVu]);

  // Le message s'efface quand il a eu le temps d'être lu : l'île reprend toute la place.
  const messageVisible = !props.couverte && !dialogue && !fiche && etape === null && !ensemble && !props.placement;
  useEffect(() => {
    if (!message || !messageVisible) return;
    const t = setTimeout(() => setMessage(null), Math.max(6000, message.length * 95));
    return () => clearTimeout(t);
  }, [message, messageVisible]);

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
      const dx = ecran(route[0]).x - ecran(pos).x;
      if (dx) setVersLaGauche(dx < 0);
      setPos(route[0]);
      setRoute(route.slice(1));
    }, PAS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);

  // Un pouvoir qui arrive ouvre une zone : on le fête, et on la montre.
  const avant = useRef(props.rangsVus ?? rangs);
  useEffect(() => {
    const ouverte = ORDRE_DES_ZONES.find((z) => zoneOuverte(z, rangs) && !zoneOuverte(z, avant.current));
    // Le plus haut déjà fêté : une page ouverte sur la mémoire d'hier ne rejoue pas la fête d'aujourd'hui.
    const vu = avant.current;
    avant.current = Object.fromEntries(Object.entries({ ...vu, ...rangs }).map(([c, n]) => [c, Math.max(n ?? 0, vu[c as keyof Rangs] ?? 0)])) as Rangs;
    props.onRangsVus?.(avant.current);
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
    lanternesAvant.current = Math.max(n, avantN);
    props.onLanternesVues?.(lanternesAvant.current);
    const neuve = TERRES_DE_NOVEMBRE.find((z) => (ZONES[z].lanternes ?? 0) <= n && (ZONES[z].lanternes ?? 0) > avantN);
    if (neuve) {
      setEffet({ p: ENTREES[neuve], n: Date.now() });
      setEmergee({ zone: neuve, n: Date.now() });
      setRegard(ecran(ENTREES[neuve]));
      setMessage(`Tes lanternes ont réveillé ${ZONES[neuve].nom.toLowerCase()} ! Elle sort de la mer. Va voir.`);
      jouerSon('fete');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.lanternes]);

  function agir(p: Position) {
    const a = actionSur(cases, rangs, p);
    if (props.chez) {
      const curiosite = CURIOSITES[p.x + '-' + p.y]?.message;
      if (curiosite) setMessage(curiosite);
      else if (a.type !== 'marcher') setMessage(`C’est à ${props.chez}. Ici, on regarde.`);
      return;
    }
    if (a.type === 'marcher') return;
    if (a.type === 'bloque' || a.type === 'rien') return setMessage(CURIOSITES[p.x + '-' + p.y]?.message ?? a.message);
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

  function toucher(p: Position, enPassant = false) {
    if (!peutJouer || dialogue || fiche) return;
    if (props.placement && props.onPlacer) {
      props.onPlacer(p);
      return;
    }
    const manque = pouvoirQuiManque(rangs, p);
    if (manque && props.chez) return setMessage(`Cette terre dort encore chez ${props.chez}.`);
    if (manque) {
      jouerSon('faux');
      if (etape !== null) return;
      return setDialogue({ type: 'pouvoir', pouvoir: manque.pouvoir, rang: manque.rang, ou: p });
    }
    const a = actionSur(cases, rangs, p);
    if (a.type === 'rien' && cases[p.y][p.x] !== 'P') return setMessage(CURIOSITES[p.x + '-' + p.y]?.message ?? a.message);
    const r = chemin(cases, rangs, pos, p);
    if (!r) {
      // La case est ouverte, mais une zone fermée barre la route : on le dit, et quoi faire.
      const o = obstacle(cases, rangs, pos, p);
      if (!o || props.chez) return setMessage('Tu ne peux pas aller là d’ici.');
      jouerSon('faux');
      if (etape !== null) return;
      if (!o.pouvoir) return setMessage(`${ZONES[o.zone].nom} barre la route. ${ZONES[o.zone].indice}`);
      return setDialogue({ type: 'pouvoir', pouvoir: o.pouvoir, rang: o.rang, ou: ENTREES[o.zone], par: ZONES[o.zone].nom });
    }
    viseRef.current = a.type === 'marcher' || (props.chez && a.type === 'planter') || (enPassant && a.type === 'planter') ? null : p;
    setRoute(r);
    setRegard(null);
    if (a.type === 'marcher') setMessage(ZONES[zoneDe(p)].nom);
    if (etape === 0) setEtape(1);
  }

  // Ce que la flèche montre : l'étape du guide, sinon la prochaine chose à faire.
  const cibleGuide = etape === null ? null : ETAPES_DU_GUIDE[etape].cible;
  const fleche: Position | null =
    dialogue || fiche || !peutJouer || props.chez
      ? null
      : cibleGuide === 'sable'
        ? { x: 3, y: 6 }
        : cibleGuide === 'riviere'
          ? ENTREES.village
          : cibleGuide === 'personnage'
            ? pos
            : cibleGuide === 'ticket'
              ? null
              : route.length || props.placement
                ? null
                : prochaineCible(cases, rangs, cristaux);

  // La caméra va voir ce dont on parle : la zone qui s'ouvre, la case fermée, la rivière du guide.
  const focus =
    dialogue?.type === 'fete' ? ENTREES[dialogue.zone] : dialogue?.type === 'pouvoir' ? dialogue.ou : cibleGuide === 'riviere' ? ENTREES.village : null;

  const { ref, l, h } = useTaille<HTMLDivElement>();
  const marges = props.marges ?? { haut: 8, bas: 8, droite: 0 };
  const paysage = l > h;
  const carte = ensemble && !focus;
  const zProche = Math.min(2.1, Math.max(1.4, Math.min(l, h) / 250));
  // Sur un téléphone, l'île entière est trop petite pour y écrire des noms : la liste des terres l'accompagne.
  const liste = carte && (l < 768 || h < 500);
  const listeL = liste && paysage ? Math.min(330, l * 0.4) : 0;
  const listeH = liste && !paysage ? Math.min(400, h * 0.44) : 0;
  const zCarte = Math.max(0.28, Math.min((l - marges.droite - listeL - 12) / 1150, (h - marges.haut - marges.bas - listeH - 12) / 640));
  const z = carte ? zCarte : zProche;
  const moi = ecran(pos);
  // Le point de l'écran où se place ce qu'on regarde : pendant un dialogue, à côté de la carte qui parle.
  const parleIci = Boolean(dialogue || etape !== null);
  const centre = {
    x: paysage && parleIci ? (l - Math.min(416, l * 0.55)) / 2 : (l - marges.droite - listeL) / 2,
    y: !paysage && parleIci ? marges.haut + (h - marges.haut) * 0.27 : (marges.haut + h - marges.bas - listeH) / 2,
  };
  const demi = { x: l / 2 / z, y: h / 2 / z };
  const borner = (c: { x: number; y: number }) => ({ x: Math.max(-540, Math.min(540, c.x)), y: Math.max(10, Math.min(540, c.y)) });
  // Au bord de l'île, la caméra penche vers l'intérieur : on voit de la terre plutôt que de la mer vide.
  const penche = (v: number, milieu: number, max: number) => v + Math.max(-max, Math.min(max, (milieu - v) * 0.28));
  const suivie = { x: penche(moi.x, 0, demi.x * 0.45), y: penche(moi.y - 18, 262, demi.y * 0.35) };
  const vue = focus ? ecran(focus) : carte ? { x: 0, y: 258 } : regard ?? suivie;
  const cam = { x: Math.round(centre.x - (vue.x - MONDE.x) * z), y: Math.round(centre.y - (vue.y - MONDE.y) * z) };

  // Le doigt : un appui court touche une case, un glissement déplace l'île.
  const monde = useRef<HTMLDivElement>(null);
  const doigt = useRef<{ id: number; x: number; y: number; bouge: boolean; dx: number; dy: number } | null>(null);

  function appuyer(e: React.PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    doigt.current = { id: e.pointerId, x: e.clientX, y: e.clientY, bouge: false, dx: 0, dy: 0 };
  }
  function glisser(e: React.PointerEvent) {
    const d = doigt.current;
    if (!d || d.id !== e.pointerId || carte || parleIci || fiche) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.bouge) {
      if (Math.hypot(dx, dy) < 9) return;
      d.bouge = true;
      // La caméra lâche le personnage : s'il marche encore, ses pas ne tirent plus l'île sous le doigt.
      setRegard(vue);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    d.dx = dx;
    d.dy = dy;
    // On déplace la couche à la main : React n'a rien à recalculer pendant le geste.
    if (monde.current) {
      monde.current.style.transition = 'none';
      monde.current.style.transform = `translate3d(${cam.x + dx}px, ${cam.y + dy}px, 0)`;
    }
  }
  function poserLaCarte(d: { dx: number; dy: number }) {
    const nouveau = borner({ x: vue.x - d.dx / z, y: vue.y - d.dy / z });
    setRegard(nouveau);
    // Au bord, React peut retrouver la même valeur : on remet la couche à sa place nous-mêmes.
    if (monde.current)
      monde.current.style.transform = `translate3d(${Math.round(centre.x - (nouveau.x - MONDE.x) * z)}px, ${Math.round(centre.y - (nouveau.y - MONDE.y) * z)}px, 0)`;
  }
  function lacher(e: React.PointerEvent) {
    const d = doigt.current;
    doigt.current = null;
    if (!d || d.id !== e.pointerId) return;
    if (d.bouge) {
      poserLaCarte(d);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const u = { x: (e.clientX - r.left - cam.x) / z + MONDE.x, y: (e.clientY - r.top - cam.y) / z + MONDE.y };
    if (carte) {
      // Sur la carte, les cases sont trop petites pour un doigt : on s'approche.
      setEnsemble(false);
      return setRegard(borner(u));
    }
    // Un personnage se touche sur son corps, pas sur le vide autour : la case derrière lui reste libre.
    if (!props.placement) {
      const m = [...marcheurs].reverse().find(({ pos: q }) => {
        const o = ecran(q);
        return Math.abs(u.x - o.x) < 15 && u.y > o.y - 50 && u.y < o.y + 6;
      });
      if (m) return m.onClick();
    }
    const p = viser(u);
    if (p) toucher(p);
  }

  /**
   * La case visée : ce qui est debout se touche aussi par le haut, pas
   * seulement au pied — sauf là où l'on peut marcher derrière, ou pour poser un trésor.
   */
  function viser(u: { x: number; y: number }): Position | null {
    const sol = caseSous(u.x, u.y);
    const dedans = sol.x >= 0 && sol.y >= 0 && sol.x < TAILLE && sol.y < TAILLE ? sol : null;
    if (props.placement) return dedans;
    const libre = dedans && !pouvoirQuiManque(rangs, dedans) && ['marcher', 'planter'].includes(actionSur(cases, rangs, dedans).type);
    const haut = libre ? 20 : 42;
    let vise: Position | null = null;
    for (let y = 0; y < TAILLE; y++)
      for (let x = 0; x < TAILLE; x++) {
        const c = cases[y][x];
        const p = { x, y };
        if (!'PcoHTLABKp'.includes(c) || sousLaMer(rangs, p) || sousLeBrouillard(rangs, p)) continue;
        const o = ecran(p);
        if (Math.abs(u.x - o.x) < 19 && u.y > o.y - haut && u.y < o.y + 8 && (!vise || x + y > vise.x + vise.y)) vise = p;
      }
    return vise ?? dedans;
  }

  function clavier(e: React.KeyboardEvent) {
    // Les flèches traversent l'herbe sans dépenser ; Entrée plante là où l'on est.
    if (e.key === 'Enter' && e.target === e.currentTarget && !route.length && peutJouer && !dialogue && !fiche) return agir(pos);
    const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (!d || e.target !== e.currentTarget || route.length) return;
    e.preventDefault();
    const p = { x: pos.x + d[0], y: pos.y + d[1] };
    if (cases[p.y]?.[p.x]) toucher(p, true);
  }

  /** Depuis la carte : on s'approche d'une terre ; fermée, elle dit comment l'ouvrir. */
  const allerVoir = (terre: Exclude<Zone, 'plage'>) => {
    setEnsemble(false);
    setRegard(borner(ecran(ENTREES[terre])));
    if (!zoneOuverte(terre, rangs)) toucher(ENTREES[terre]);
  };

  const voirPersonnage = () => {
    if (dialogue || carte || props.chez) return;
    setFiche(true);
    if (etape === ETAPES_DU_GUIDE.length - 1) finirGuide();
  };

  const visiteurs = props.visiteurs ?? [];
  const sol = { cases, rangs };
  const debout = { cases, rangs, sommeil, poses: props.decorations };
  const marche = route.length > 0;
  const marcheurs = [
    {
      cle: 'moi',
      pos,
      marche,
      gauche: versLaGauche,
      nom: 'Voir mon personnage',
      onClick: voirPersonnage,
      dessin: <PersonnageIle apparence={apparence} equipement={equipement} energie={energie} course={marche ? 'court' : undefined} dort={!peutJouer} />,
    },
    ...visiteurs.map((v) => ({
      cle: v.cle,
      pos: v.pos,
      marche: Boolean(v.enDirect),
      gauche: false,
      nom: 'Parler à ' + v.nom,
      onClick: () => {
        if (dialogue || fiche || carte) return;
        setMessage(v.parole);
        jouerSon('etape');
      },
      dessin: <PersonnageIle apparence={v.apparence} equipement={v.equipement} energie={v.energie} marche={Boolean(v.enDirect && v.marche)} />,
    })),
  ].sort((p, q) => p.pos.x + p.pos.y - q.pos.x - q.pos.y);
  const place = (p: { x: number; y: number }) => `translate3d(${(p.x - MONDE.x) * z}px, ${(p.y - MONDE.y) * z}px, 0)`;

  return (
    <div
      ref={ref}
      tabIndex={0}
      role="application"
      aria-label={props.chez ? `L’île de ${props.chez} : touche une case pour y marcher` : 'L’île de ton personnage : touche une case pour y marcher'}
      className="absolute inset-0 touch-none select-none overflow-hidden bg-[#8fd3ea] outline-none focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-ink"
      onPointerDown={appuyer}
      onPointerMove={glisser}
      onPointerUp={lacher}
      onPointerCancel={() => {
        const d = doigt.current;
        doigt.current = null;
        if (d?.bouge) poserLaCarte(d);
      }}
      onKeyDown={clavier}
    >
      {l > 0 ? (
        <div
          ref={monde}
          className="absolute left-0 top-0 will-change-transform"
          style={{
            width: MONDE.l * z,
            height: MONDE.h * z,
            transform: `translate3d(${cam.x}px, ${cam.y}px, 0)`,
            transition: marche && !regard ? GLISSE : doigt.current?.bouge ? 'none' : 'transform 420ms var(--ease-out-quint)',
          }}
        >
          <div
            aria-hidden="true"
            className="ile-vagues pointer-events-none absolute"
            style={{ inset: -900 * z, backgroundImage: VAGUES, backgroundSize: `${190 * z}px ${120 * z}px` }}
          />
          <Sol {...sol} emergee={emergee} />
          <Reflets {...sol} />
          <Objets {...debout} emergee={emergee} />

          {marcheurs.map((m) => (
            <Fragment key={m.cle}>
              <div
                className="absolute left-0 top-0 will-change-transform"
                style={{ transform: place(ecran(m.pos)), transition: m.marche ? GLISSE : undefined }}
              >
                <button
                  type="button"
                  aria-label={m.nom}
                  tabIndex={carte ? -1 : 0}
                  onClick={m.onClick}
                  className="pointer-events-none absolute block"
                  style={{ left: -30 * z, top: -66 * z, width: 60 * z, height: 72 * z }}
                >
                  <svg viewBox="-30 -66 60 72" className="size-full overflow-visible" aria-hidden="true">
                    <ellipse cx={1} cy={2} rx={12} ry={5} fill="#1c3b45" opacity={0.18} />
                    <g transform={m.gauche && m.marche ? 'scale(-1 1)' : undefined}>{m.dessin}</g>
                  </svg>
                </button>
              </div>
              {carte ? null : <Devant {...debout} x={m.pos.x} y={m.pos.y} z={z} />}
            </Fragment>
          ))}

          <Brouillard rangs={rangs} />

          {/* Au-dessus de tout : les noms, les phrases, la flèche, les étincelles. */}
          {carte
            ? null
            : visiteurs.map((v) => (
                <div
                  key={v.cle}
                  className="pointer-events-none absolute left-0 top-0"
                  style={{ transform: place(ecran(v.pos)), transition: v.enDirect ? GLISSE : undefined }}
                >
                  <div className="absolute grid -translate-x-1/2 justify-items-center gap-1" style={{ bottom: 60 * z }}>
                    {v.bulle ? <Bulle texte={v.bulle} /> : null}
                    <p className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white-warm/95 px-3 py-0.5 text-kid-xs font-bold text-ink shadow-[var(--shadow-tile)]">
                      {v.enDirect ? <span className="size-2.5 rounded-full bg-leaf" /> : null}
                      {v.nom}
                    </p>
                  </div>
                </div>
              ))}
          {props.bulle && !carte ? (
            <div className="pointer-events-none absolute left-0 top-0" style={{ transform: place(moi), transition: marche ? GLISSE : undefined }}>
              <div className="absolute -translate-x-1/2" style={{ bottom: 60 * z }}>
                <Bulle texte={props.bulle} />
              </div>
            </div>
          ) : null}
          {fleche && !carte ? (
            <div className="pointer-events-none absolute left-0 top-0" style={{ transform: place(ecran(fleche)) }}>
              <div className="ile-fleche absolute" style={{ left: -18 * z, bottom: (cibleGuide === 'personnage' ? 62 : 34) * z, width: 36 * z }}>
                <svg viewBox="-18 -20 36 40" className="block w-full" aria-hidden="true">
                  <path d="M-7,-16 Q-7,-18 -5,-18 H5 Q7,-18 7,-16 V-2 H12 Q16,-2 13,2 L3,14 Q0,17 -3,14 L-13,2 Q-16,-2 -12,-2 H-7Z" fill="#f0b73f" stroke="#fffaf2" strokeWidth={3} strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          ) : null}
          {effet ? (
            <svg
              key={effet.n}
              aria-hidden="true"
              viewBox="-40 -60 80 80"
              className="pointer-events-none absolute left-0 top-0 overflow-visible"
              style={{ width: 80 * z, height: 80 * z, transform: place({ x: ecran(effet.p).x - 40, y: ecran(effet.p).y - 60 }) }}
            >
              <Etincelles />
            </svg>
          ) : null}

          {carte && !liste
            ? TERRES.map((t) => {
                const ouverte = zoneOuverte(t.z, rangs);
                return (
                  <div key={t.z} className="absolute left-0 top-0" style={{ transform: place(ecran(t)) }}>
                    <button
                      type="button"
                      aria-label={ouverte ? `Aller voir : ${ZONES[t.z].nom}` : `${ZONES[t.z].nom} : terre fermée. Comment l’ouvrir ?`}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => allerVoir(t.z)}
                      className="absolute grid min-h-[54px] min-w-[54px] -translate-x-1/2 -translate-y-1/2 place-items-center"
                    >
                      {ouverte ? (
                        <span className="whitespace-nowrap rounded-full bg-white-warm/95 px-3 py-1 text-kid-xs font-bold text-ink shadow-[var(--shadow-tile)]">
                          {NOM_COURT[t.z]}
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 whitespace-nowrap rounded-full bg-white-warm p-1 pr-3 text-kid-xs font-bold text-ink shadow-[var(--shadow-tile)]">
                          <Icone nom="cadenas" taille={26} />
                          {NOM_COURT[t.z]}
                        </span>
                      )}
                    </button>
                  </div>
                );
              })
            : null}
        </div>
      ) : null}

      {/* Le soir tombe sur une île qu'on n'a pas travaillée : un voile, pas un filtre qui repeint tout. */}
      {sommeil === 'eveillee' ? null : (
        <div aria-hidden="true" className={'pointer-events-none absolute inset-0 ' + (sommeil === 'somnolente' ? 'bg-[#5b5f9e]/25' : 'bg-[#2b3564]/50')} />
      )}

      {dialogue || fiche || etape !== null || props.placement ? null : (
        <div className="absolute z-10 grid justify-items-end gap-2" style={{ top: marges.haut, right: marges.droite + 12 }} onPointerDown={(e) => e.stopPropagation()}>
          <BoutonRond
            icone={ensemble ? 'moi' : 'carte'}
            texte={ensemble ? 'Revenir à moi' : 'Toute l’île'}
            onClick={() => {
              setEnsemble((e) => !e);
              setRegard(null);
            }}
          />
          {regard && !ensemble ? <BoutonRond icone="moi" texte="Revenir à moi" onClick={() => setRegard(null)} /> : null}
        </div>
      )}

      {liste ? (
        <ul
          aria-label="Les terres de l’île"
          className="absolute z-10 grid touch-pan-y auto-rows-min grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2 overflow-y-auto overscroll-contain px-3 pb-2"
          style={paysage ? { top: marges.haut + 62, right: marges.droite, bottom: 4, width: listeL } : { left: 0, right: 0, bottom: marges.bas + 8, height: listeH }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          {TERRES.map(({ z: t }) => {
            const ouverte = zoneOuverte(t, rangs);
            return (
              <li key={t}>
                <button
                  type="button"
                  aria-label={ouverte ? `Aller voir : ${ZONES[t].nom}` : `${ZONES[t].nom} : terre fermée. Comment l’ouvrir ?`}
                  onClick={() => allerVoir(t)}
                  className="flex min-h-[54px] w-full items-center gap-2 rounded-[var(--radius-tile)] bg-white-warm px-3 text-left text-kid-xs font-bold leading-tight text-ink shadow-[var(--shadow-tile)]"
                >
                  <Icone nom={ouverte ? 'moi' : 'cadenas'} taille={26} />
                  {NOM_COURT[t]}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      {/* Ce que l'île répond. Pendant un dialogue, c'est la carte qui parle. */}
      <div
        aria-live="polite"
        className="pointer-events-none absolute left-0 z-10 grid justify-items-center px-3"
        style={{ right: marges.droite, bottom: marges.bas + 10 }}
      >
        {props.placement ? (
          <div className="pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-[var(--radius-card)] bg-white-warm p-3 shadow-[var(--shadow-card)]" onPointerDown={(e) => e.stopPropagation()}>
            <p className="min-w-0 flex-1 text-kid-sm font-bold leading-snug text-ink">Touche une case d’herbe pour poser {props.placement.nom}.</p>
            <button type="button" onClick={props.onAnnulerPlacement} className="min-h-[54px] shrink-0 rounded-full border-2 border-line px-4 text-kid-sm font-bold text-ink">
              Annuler
            </button>
          </div>
        ) : message && !dialogue && !fiche && etape === null && !carte ? (
          <p key={message} className="ile-monte max-w-md rounded-[var(--radius-card)] bg-white-warm px-4 py-3 text-kid-sm font-bold leading-snug text-ink shadow-[var(--shadow-card)]">
            {message}
          </p>
        ) : carte && !liste && !fiche ? (
          <p className="rounded-full bg-white-warm px-4 py-2 text-kid-sm font-bold text-ink shadow-[var(--shadow-card)]">Touche une terre pour t’approcher.</p>
        ) : null}
      </div>

      <div onPointerDown={(e) => e.stopPropagation()}>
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
        {dialogue?.type === 'fete' ? (
          <Fete
            pouvoir={dialogue.pouvoir}
            rang={dialogue.rang}
            zone={ZONES[dialogue.zone].nom}
            sortDeLaMer={ZONES[dialogue.zone].cachee === 'mer'}
            onVoir={() => {
              setRegard(borner(ecran(ENTREES[dialogue.zone])));
              setDialogue(null);
            }}
          />
        ) : null}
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
    </div>
  );
}

function BoutonRond({ icone, texte, onClick }: { icone: 'carte' | 'moi'; texte: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[54px] items-center gap-2 rounded-full bg-white-warm/95 py-1 pl-3 pr-4 text-kid-sm font-bold text-ink shadow-[var(--shadow-card)]"
    >
      <Icone nom={icone} taille={30} />
      {texte}
    </button>
  );
}

function Etincelles() {
  return (
    <>
      {[0, 60, 120, 180, 240, 300].map((ang) => (
        <circle key={ang} cx={0} cy={-16} r={3.4} fill="#f3c74f">
          <animate attributeName="cx" from="0" to={Math.cos((ang * Math.PI) / 180) * 28} dur="0.7s" fill="freeze" />
          <animate attributeName="cy" from="-16" to={-16 + Math.sin((ang * Math.PI) / 180) * 20} dur="0.7s" fill="freeze" />
          <animate attributeName="opacity" from="1" to="0" dur="0.7s" fill="freeze" />
        </circle>
      ))}
    </>
  );
}

function accueil(r: Rangs): string {
  const z = prochaineZone(r);
  if (z) return 'Touche une case pour marcher. ' + ZONES[z].indice;
  // Les pouvoirs ont tout ouvert : ce sont les lanternes de l'archipel qui font grandir l'île.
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
            <p className="text-kid-xs font-black" style={{ color: r ? p.encre : undefined }}>
              {r ? '★'.repeat(r) : '☆'} {p.nom}
            </p>
            <p className="text-kid-xs font-bold leading-tight text-ink-2">{r ? NOMS_DE_RANG[r] : 'Avec : ' + p.matieres}</p>
          </div>
        );
      })}
    </div>
  );
}
