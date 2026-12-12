import { memo } from 'react';
import {
  TAILLE,
  sousLaMer,
  sousLeBrouillard,
  zoneDe,
  zoneOuverte,
  type Cases,
  type Position,
  type Rangs,
  type Sommeil,
  type Zone,
} from '../../lib/ile';
import {
  Arbre, Bateau, Bibliotheque, Champ, ChuteDEau, Coffre, Cristaux, Fourre, Habitant, Maison, MontCameroun, Phare, Pont, Porte, Rocher, Temple,
  Terrain as TerrainABatir, Touche, TresorPose,
} from './Dessins';

/**
 * Le terrain de l'île, en couches.
 *
 * Chaque couche se dessine UNE fois, quand l'île change (une maison, un
 * champ, une terre qui s'ouvre), et plus jamais pendant la marche : le
 * téléphone déplace une image déjà peinte. Avant, chaque pas redessinait les
 * quatre cents cases, et une tablette modeste tombait à treize images par
 * seconde.
 */

export const W = 56; // largeur d'une case
export const H = 28; // hauteur d'une case
const E = 11; // épaisseur du sol

/** Le cadre du monde, en unités de dessin : l'île, et de quoi loger le haut des arbres. */
export const MONDE = { x: -600, y: -140, l: 1200, h: 740 };

export const ecran = (p: Position) => ({ x: (p.x - p.y) * (W / 2), y: (p.x + p.y) * (H / 2) });

/** La case sous un point du dessin : l'inverse de `ecran`. */
export function caseSous(x: number, y: number): Position {
  const a = x / (W / 2);
  const b = y / (H / 2);
  return { x: Math.round((a + b) / 2), y: Math.round((b - a) / 2) };
}

const ORDRE: Position[] = [];
for (let s = 0; s < TAILLE * 2; s++)
  for (let x = 0; x < TAILLE; x++) {
    const y = s - x;
    if (y >= 0 && y < TAILLE) ORDRE.push({ x, y });
  }

const losange = (k = 1) => `0,${(-H / 2) * k} ${(W / 2) * k},0 0,${(H / 2) * k} ${(-W / 2) * k},0`;
const melange = (p: Position) => (p.x * 7 + p.y * 13 + ((p.x * p.y) % 5)) % 24;
const cle = (p: Position) => p.x + '-' + p.y;
const a = (p: Position) => {
  const { x, y } = ecran(p);
  return `translate(${x} ${y})`;
};

/** L'herbe de chaque terre, en deux tons voisins : les cases se devinent sans quadrillage. */
const HERBE: Partial<Record<Zone, [string, string]>> = {
  foret: ['#97d39f', '#8dcb96'],
  temple: ['#d3d9c2', '#cad1b8'],
  sommet: ['#cfdccd', '#c6d4c4'],
  riziere: ['#bfe596', '#b5dd8b'],
  grotte: ['#c3cfc9', '#bac7c1'],
  marche: ['#c5e3a6', '#bcdb9c'],
  plantation: ['#a3d891', '#99d087'],
  cascade: ['#a5dfb8', '#9bd7ae'],
  savane: ['#e9dc9c', '#e2d490'],
  volcan: ['#c0cda8', '#b7c49e'],
};
const SABLE: [string, string] = ['#f7e7bd', '#f2dfb1'];

/** Les cases qui portent plus grand qu'elles : le volcan et la chute d'eau. */
export const CURIOSITES: Record<string, { quoi: 'volcan' | 'chute'; message: string }> = {
  '9-15': { quoi: 'volcan', message: 'Le mont Cameroun ! Chez nous, aucune montagne n’est plus haute.' },
  '14-14': { quoi: 'chute', message: 'La chute d’eau ! Écoute comme elle gronde.' },
};

type Etat = { cases: Cases; rangs: Rangs };
export type Emergee = { zone: Zone; n: number } | null;
export type Pose = { x: number; y: number; cle: string; emoji: string };

function eau({ cases, rangs }: Etat, p: Position): boolean {
  const c = cases[p.y]?.[p.x];
  return c === undefined || c === '~' || c === 'r' || sousLaMer(rangs, p);
}

/** Une terre qui vient d'émerger monte de la mer, case après case. */
const monte = (e: Emergee, p: Position) =>
  e && zoneDe(p) === e.zone ? { animation: `ile-emerge 900ms var(--ease-out-quint) ${((p.x + p.y) % 14) * 45}ms both` } : undefined;

const cadre = { viewBox: `${MONDE.x} ${MONDE.y} ${MONDE.l} ${MONDE.h}`, className: 'absolute inset-0 size-full', 'aria-hidden': true } as const;

/** Le sol : l'écume des côtes, les hauts-fonds, puis les cases, de l'arrière vers l'avant. */
export const Sol = memo(function Sol({ cases, rangs, emergee }: Etat & { emergee: Emergee }) {
  const etat = { cases, rangs };
  const terres = ORDRE.filter((p) => cases[p.y][p.x] !== '~' && !sousLaMer(rangs, p));
  const cotes = terres.filter(
    (p) => cases[p.y][p.x] !== 'r' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([x, y]) => eau(etat, { x: p.x + x, y: p.y + y })),
  );
  return (
    <svg {...cadre}>
      <g fill="#b6e4f2">{cotes.map((p) => <polygon key={cle(p)} points={losange(1.75)} transform={a(p)} />)}</g>
      <g fill="#d8f2f8">{cotes.map((p) => <polygon key={cle(p)} points={losange(1.38)} transform={`${a(p)} translate(0 5)`} />)}</g>
      {/* Sous la mer : on devine la terre qui attend. */}
      {ORDRE.filter((p) => sousLaMer(rangs, p) && cases[p.y][p.x] !== '~').map((p) => (
        <g key={cle(p)} transform={a(p)}>
          <polygon points={losange(1.02)} fill={(p.x + p.y) % 2 ? '#a9def0' : '#b3e3f2'} />
          {'tmHhPTLAc'.includes(cases[p.y][p.x]) ? <ellipse cy={1} rx={11} ry={5} fill="#93cfe5" /> : null}
        </g>
      ))}
      {terres.map((p) => {
        const c = cases[p.y][p.x];
        const z = zoneDe(p);
        const n = melange(p);
        const ferme = !zoneOuverte(z, rangs);
        const pave = c === 'p' || c === 'T';
        const sable = c === '.';
        const ton = (pave ? ['#e2d9ee', '#d9cfe8'] : sable ? SABLE : HERBE[z] ?? ['#b4e2a6', '#abda9c'])[(p.x + p.y) % 2];
        return (
          <g key={cle(p) + (emergee?.zone === z ? '-' + emergee.n : '')} transform={a(p)}>
            <g style={monte(emergee, p)}>
              {c === 'r' ? (
                <>
                  <polygon points={losange(1.02)} fill="#9bd8ec" />
                  <Pont rang={rangs.batisseur} />
                </>
              ) : (
                <>
                  {eau(etat, { x: p.x, y: p.y + 1 }) ? (
                    <path d={`M${-W / 2},0 L0,${H / 2} v${E} L${-W / 2},${E}Z`} fill={sable ? '#e6cd98' : '#cfa877'} />
                  ) : null}
                  {eau(etat, { x: p.x + 1, y: p.y }) ? (
                    <path d={`M${W / 2},0 L0,${H / 2} v${E} L${W / 2},${E}Z`} fill={sable ? '#d8bb82' : '#b98f61'} />
                  ) : null}
                  <polygon points={losange()} fill={ton} stroke={ton} strokeWidth={0.9} />
                  {c === 'f' && !ferme ? <polygon points={losange(0.62)} fill="#ead7a9" /> : null}
                  {c === 'g' || sable ? <Touche zone={z} n={n} sable={sable} /> : null}
                  {c === 'h' ? <TerrainABatir /> : null}
                  {/* Une terre fermée est pâle : ce qui est vif se joue. */}
                  {ferme ? <polygon points={losange(1.02)} fill="#fffdf6" opacity={0.42} /> : null}
                </>
              )}
            </g>
          </g>
        );
      })}
    </svg>
  );
});

function dessinDe(c: string, p: Position, rangs: Rangs, sommeil: Sommeil): JSX.Element | null {
  const n = melange(p);
  const curieux = CURIOSITES[cle(p)];
  if (curieux) return curieux.quoi === 'volcan' ? <MontCameroun /> : <ChuteDEau />;
  switch (c) {
    case 'L': return <Bibliotheque />;
    case 'A': return <Phare />;
    case 'B': return <Bateau />;
    case 'K': return <Cristaux />;
    case 't': return <Arbre zone={zoneDe(p)} n={n} />;
    case 'm': return <Rocher zone={zoneDe(p)} n={n} />;
    case 'H': return <Maison rang={rangs.batisseur} n={n} />;
    case 'F': return <Champ sommeil={sommeil} />;
    case 'P': return <Habitant n={n} />;
    case 'T': return <Temple />;
    case 'c': return <Coffre ouvert={false} />;
    case 'o': return <Coffre ouvert />;
    case 'p': return <Porte ouverte={zoneOuverte('temple', rangs)} />;
    case 'f': return zoneOuverte(zoneDe(p), rangs) ? null : <Fourre />;
    default: return null;
  }
}

type Debout = Etat & { sommeil: Sommeil; poses: Pose[] | undefined };

function objet({ cases, rangs, sommeil, poses }: Debout, p: Position, emergee: Emergee = null) {
  if (sousLaMer(rangs, p)) return null;
  const d = dessinDe(cases[p.y][p.x], p, rangs, sommeil);
  const ici = poses?.filter((t) => t.x === p.x && t.y === p.y) ?? [];
  if (!d && ici.length === 0) return null;
  return (
    <g key={cle(p) + (emergee?.zone === zoneDe(p) ? '-' + emergee.n : '')} transform={a(p)}>
      <g style={monte(emergee, p)}>
        {d}
        {ici.map((t) => (
          <TresorPose key={t.cle} cle={t.cle} emoji={t.emoji} />
        ))}
      </g>
    </g>
  );
}

/** Ce qui se tient debout. */
export const Objets = memo(function Objets({ emergee, ...etat }: Debout & { emergee: Emergee }) {
  return <svg {...cadre}>{ORDRE.map((p) => objet(etat, p, emergee))}</svg>;
});

/**
 * Ce qui passe devant un personnage : les quelques objets des cases plus
 * proches de nous, redessinés par-dessus lui. Dix dessins au plus, au lieu
 * de couper toute l'île en deux à chaque pas.
 */
export const Devant = memo(function Devant({ x, y, z, ...etat }: Debout & { x: number; y: number; z: number }) {
  const o = ecran({ x, y });
  const boite = { x: o.x - 60, y: o.y - 70, l: 120, h: 190 };
  return (
    <svg
      aria-hidden="true"
      viewBox={`${boite.x} ${boite.y} ${boite.l} ${boite.h}`}
      className="pointer-events-none absolute"
      style={{ left: (boite.x - MONDE.x) * z, top: (boite.y - MONDE.y) * z, width: boite.l * z, height: boite.h * z }}
    >
      {ORDRE.filter((p) => {
        const devant = p.x + p.y - x - y;
        const cote = Math.abs(p.x - p.y - x + y);
        return devant > 0 && (CURIOSITES[cle(p)] ? devant <= 8 && cote <= 4 : devant <= 4 && cote <= 2);
      }).map((p) => objet(etat, p))}
    </svg>
  );
});

/** Le brouillard du sommet et de la grotte. Il dérive d'un bloc, comme une seule image. */
export const Brouillard = memo(function Brouillard({ rangs }: { rangs: Rangs }) {
  const cachees = ORDRE.filter((p) => sousLeBrouillard(rangs, p));
  if (cachees.length === 0) return null;
  return (
    <div className="ile-derive pointer-events-none absolute inset-0">
      <svg {...cadre}>
        {cachees.map((p) => (
          <g key={cle(p)} transform={a(p)}>
            <ellipse cx={0} cy={2} rx={36} ry={19} fill="#dfe8f2" />
            <circle cx={-12} cy={-12} r={17} fill="#eef4f9" />
            <circle cx={13} cy={-15} r={19} fill="#f8fbfd" />
          </g>
        ))}
      </svg>
    </div>
  );
});

/** L'éclat de l'eau sur les terres qui dorment : une seule image qui pâlit et revient. */
export const Reflets = memo(function Reflets({ cases, rangs }: Etat) {
  const fonds = ORDRE.filter((p) => sousLaMer(rangs, p) && cases[p.y][p.x] !== '~' && melange(p) % 3 === 0);
  if (fonds.length === 0) return null;
  return (
    <div className="ile-reflet pointer-events-none absolute inset-0">
      <svg {...cadre}>
        <g stroke="#ffffff" strokeWidth={2.2} strokeLinecap="round" fill="none">
          {fonds.map((p) => (
            <path key={cle(p)} d="M-12,0 q4,-4 8,0 q4,4 8,0 M2,6 q3,-3 6,0" transform={a(p)} />
          ))}
        </g>
      </svg>
    </div>
  );
});
