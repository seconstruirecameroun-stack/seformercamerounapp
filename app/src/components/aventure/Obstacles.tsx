import { memo, type ReactNode } from 'react';
import type { CleCircuit } from '../../lib/circuits';
import { MONDES, PORTES_PAR_MONDE, type SorteDeBloc, type SorteDeTrou } from '../../lib/aventure';
import { PX } from './Decors';

/**
 * Ce qui se trouve sur la route : les obstacles à sauter, les cauris, les
 * barrières, l'arrivée.
 *
 * Chaque dessin a son origine au sol, au milieu de l'objet. Il est fait une
 * fois, puis déplacé. Ce qui bouge sur place (le serpent, la boule) bouge en
 * CSS. La hauteur dessinée est celle que le saut doit passer (BLOCS).
 */

/** Un dessin posé sur la route, à `e` pixels par unité. */
function Dessin({ e, children }: { e: number; children: ReactNode }) {
  return (
    <svg width={1} height={1} className="absolute top-0 left-0 block overflow-visible">
      <g transform={`scale(${e})`}>{children}</g>
    </svg>
  );
}

/** Pose un dessin à sa place à l'écran, en pixels. */
export function Pose({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 will-change-transform" style={{ transform: `translate3d(${x}px,${y}px,0)` }}>
      {children}
    </div>
  );
}

// ── Les blocs ───────────────────────────────────────────────────────────────

const DESSINS: Record<SorteDeBloc, () => JSX.Element> = {
  rocher: () => (
    <g>
      <path d="M-16,0 Q-18,-11 -9,-19 Q0,-25 9,-18 Q18,-11 16,0Z" fill="#7f889d" />
      <path d="M-11,-9 Q-9,-17 0,-20 Q7,-19 9,-14 Q-1,-15 -11,-9Z" fill="#a5adbf" />
      <path d="M16,0 Q17,-9 11,-15 Q12,-5 4,0Z" fill="#687087" />
    </g>
  ),
  tronc: () => (
    <g>
      <rect x={-19} y={-18} width={34} height={18} rx={9} fill="#9b6238" />
      <path d="M-14,-13 h18 M-10,-6 h16" stroke="#7f4d29" strokeWidth={2} strokeLinecap="round" />
      <path d="M-15,-17 q8,-5 15,0 q4,1 6,0 q-2,5 -8,4 q-8,1 -13,-4Z" fill="#6fb565" />
      <ellipse cx={14} cy={-9} rx={7} ry={9} fill="#e8bd88" />
      <ellipse cx={14} cy={-9} rx={4} ry={5.5} fill="none" stroke="#c48f5a" strokeWidth={1.6} />
      <circle cx={14} cy={-9} r={1.4} fill="#c48f5a" />
    </g>
  ),
  serpent: () => (
    <g className="bete-ondule">
      <path d="M18,-3 q-5,-9 -10,-1 q-5,7 -10,0 q-4,-7 -9,-4" stroke="#3f8f4c" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M18,-3 q-5,-9 -10,-1 q-5,7 -10,0 q-4,-7 -9,-4" stroke="#f2cf52" strokeWidth={2} fill="none" strokeLinecap="round" strokeDasharray="1 7" />
      <path d="M-23,-9 l-6,1 m0,0 l-3,-2 m3,2 l-2,3" stroke="#d94f45" strokeWidth={1.6} strokeLinecap="round" />
      <ellipse cx={-17} cy={-10} rx={7.5} ry={5.5} fill="#4fa55a" />
      <circle cx={-19} cy={-12} r={2.2} fill="#fffdf5" />
      <circle cx={-19.5} cy={-12} r={1.1} fill="#22363a" />
    </g>
  ),
  buisson: () => (
    <g>
      <path d="M-18,-8 l-5,-5 l7,0z M-11,-20 l-3,-7 l7,4z M2,-24 l2,-7 l4,6z M14,-17 l6,-4 l-2,7z M18,-6 l6,0 l-5,4z" fill="#e9d9ae" />
      <circle cx={-9} cy={-9} r={11} fill="#56803a" />
      <circle cx={9} cy={-9} r={11} fill="#4b7233" />
      <circle cx={0} cy={-16} r={10} fill="#6b9a49" />
      <circle cx={-7} cy={-13} r={2.4} fill="#e0574b" />
      <circle cx={6} cy={-18} r={2.4} fill="#e0574b" />
      <circle cx={10} cy={-7} r={2.4} fill="#e0574b" />
    </g>
  ),
  termitiere: () => (
    <g>
      <path d="M-17,0 Q-15,-15 -10,-19 Q-9,-30 -4,-36 Q0,-39 3,-34 Q5,-27 9,-25 Q12,-11 17,0Z" fill="#944318" />
      <path d="M17,0 Q12,-11 9,-25 Q5,-27 3,-34 Q2,-14 6,0Z" fill="#74310f" />
      <path d="M-10,-6 q2,-8 4,-10 M-5,-22 q1,-5 2,-7" stroke="#c9713a" strokeWidth={2.4} strokeLinecap="round" fill="none" />
      <circle cx={-3} cy={-10} r={2.2} fill="#4f1f09" />
      <circle cx={3} cy={-21} r={1.8} fill="#4f1f09" />
    </g>
  ),
  phacochere: () => (
    <g>
      <g className="bete-trotte">
        <path d="M-9,-6 v6 M-3,-6 v6 M7,-6 v6 M13,-6 v6" stroke="#5d4942" strokeWidth={4} strokeLinecap="round" />
      </g>
      <path d="M18,-16 q6,-2 5,-8" stroke="#5d4942" strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M-13,-9 Q-12,-24 4,-23 Q19,-22 18,-11 Q17,-4 4,-4 Q-10,-3 -13,-9Z" fill="#86695d" />
      <path d="M-11,-18 Q-4,-29 12,-22 Q2,-22 -5,-16Z" fill="#4f3c35" />
      <path d="M-8,-19 l1,-6 l4,4z" fill="#6d534a" />
      <path d="M-5,-12 Q-7,-20 -14,-19 Q-21,-15 -24,-9 Q-24,-5 -19,-5 Q-9,-4 -5,-12Z" fill="#9a7b6d" />
      <path d="M-20,-7 q-5,-1 -5,-7" stroke="#fff5df" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <circle cx={-14} cy={-14} r={1.7} fill="#22363a" />
    </g>
  ),
  boule: () => (
    <g className="bete-roule">
      <circle cx={0} cy={-14.4} r={14.4} fill="#75606b" />
      <path d="M-12,-22 A14.4,14.4 0 0 1 8,-26.4 Q-2,-24 -12,-22Z" fill="#a38d98" />
      <path d="M-7,-18 l6,4 l-2,6 M5,-20 l4,6" stroke="#513f49" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  panier: () => (
    <g>
      <circle cx={-9} cy={-16} r={6} fill="#e0574b" />
      <circle cx={8} cy={-16} r={6} fill="#f0942f" />
      <circle cx={0} cy={-18} r={6} fill="#f5c542" />
      <path d="M-18,-14 H18 L13,0 H-13Z" fill="#a86c38" />
      <path d="M-18,-14 H18 L17,-10 H-17Z" fill="#c98a50" />
      <path d="M-9,-9 l2,9 M0,-9 v9 M9,-9 l-2,9 M-15,-5 H15" stroke="#7f4d24" strokeWidth={1.8} />
    </g>
  ),
  canari: () => (
    <g>
      <path d="M-7,-27 H7 L5,-21 Q17,-17 16,-9 Q14,0 0,0 Q-14,0 -16,-9 Q-17,-17 -5,-21Z" fill="#a8502a" />
      <path d="M-7,-27 H7 L6,-24 H-6Z" fill="#7e3717" />
      <path d="M-15,-12 l5,-4 l5,4 l5,-4 l5,4 l5,-4 l5,4" stroke="#f5d9a8" strokeWidth={2} fill="none" strokeLinejoin="round" />
      <path d="M-11,-16 q2,-3 6,-4" stroke="#cf7a4d" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </g>
  ),
  sac: () => (
    <g>
      <path d="M-15,0 Q-21,-14 -10,-23 H10 Q21,-14 15,0Z" fill="#b98a52" />
      <path d="M-10,-23 q-3,-5 -1,-6 q6,3 11,0 q5,3 11,0 q2,1 -1,6Z" fill="#96693a" />
      <path d="M15,0 Q21,-14 10,-23 Q13,-10 6,0Z" fill="#9d7140" />
      <ellipse cx={-2} cy={-11} rx={5} ry={7} fill="#7a3f1e" transform="rotate(18 -2 -11)" />
      <path d="M-4,-16 q3,5 2,10" stroke="#d9a06c" strokeWidth={1.6} fill="none" />
    </g>
  ),
  tambour: () => (
    <g>
      <path d="M-13,-25 Q-4,-13 -11,0 H11 Q4,-13 13,-25Z" fill="#8f4f26" />
      <path d="M-11,-22 L-5,-12 L-9,-2 M0,-21 V-1 M11,-22 L5,-12 L9,-2" stroke="#f2d5a0" strokeWidth={1.8} fill="none" />
      <ellipse cx={0} cy={-25} rx={13.5} ry={3.6} fill="#f8ead2" />
      <path d="M-13.5,-25 a13.5,3.6 0 0 0 27,0" stroke="#d94f45" strokeWidth={2.4} fill="none" />
    </g>
  ),
  poule: () => (
    <g className="bete-trotte">
      <path d="M-2,-5 v5 h-3 M5,-5 v5 h-3" stroke="#dd8a2a" strokeWidth={2.2} fill="none" strokeLinecap="round" />
      <path d="M-13,-11 Q-12,-15 -8,-12 Q0,-9 7,-13 L16,-19 Q17,-5 6,-3 Q-9,-1 -13,-11Z" fill="#b5532a" />
      <path d="M-2,-9 Q6,-13 11,-9 Q6,-4 -2,-9Z" fill="#8a3a1a" />
      <path d="M-13,-11 Q-15,-17 -10,-18 Q-5,-18 -5,-11Z" fill="#c96a3a" />
      <path d="M-13,-18 q0,-4 3,-2 q2,-3 4,2Z" fill="#e0342c" />
      <path d="M-14,-15 l-5,1.5 l5,1.5Z" fill="#f2b233" />
      <circle cx={-10.5} cy={-15} r={1.2} fill="#22363a" />
    </g>
  ),
};

export const Bloc = memo(function Bloc({ sorte, e }: { sorte: SorteDeBloc; e: number }) {
  const D = DESSINS[sorte];
  return (
    <Dessin e={e}>
      <ellipse cx={0} cy={1} rx={19} ry={3.5} fill="#22363a" opacity={0.18} />
      <D />
    </Dessin>
  );
});

// ── Les trous ───────────────────────────────────────────────────────────────

const TROUS: Record<SorteDeTrou, { paroi: string; fond: string; clair: string }> = {
  eau: { paroi: '#8d6342', fond: '#3f94c4', clair: '#9fd8ef' },
  boue: { paroi: '#9c6337', fond: '#7a4b2b', clair: '#a3704a' },
  crevasse: { paroi: '#5d5b70', fond: '#34324a', clair: '#4a4862' },
};

/** Le trou part de son bord gauche et descend jusqu'au bas de l'écran. */
export const Trou = memo(function Trou({ largeur, sorte, fond, e }: { largeur: number; sorte: SorteDeTrou; fond: number; e: number }) {
  const l = largeur * PX;
  const c = TROUS[sorte];
  const bas = fond + 4;
  return (
    <Dessin e={e}>
      <path d={`M0,-1 H${l} V${bas} H0Z`} fill={c.paroi} />
      {sorte === 'crevasse' ? (
        <>
          <path d={`M5,-1 H${l - 5} L${l - 9},22 L${l - 5},40 L${l - 11},${bas} H11 L6,44 L10,20Z`} fill={c.fond} />
          <path d={`M${l / 2 - 5},30 l5,12 l-4,14`} stroke={c.clair} strokeWidth={3} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d={`M5,-1 H${l - 5} V16 H5Z`} fill="#22363a" opacity={0.22} />
          <path d={`M4,15 q${(l - 8) / 8},-6 ${(l - 8) / 4},0 t${(l - 8) / 4},0 t${(l - 8) / 4},0 t${(l - 8) / 4},0 V${bas} H4Z`} fill={c.fond} />
          <path d={`M12,24 h${l * 0.25} M${l * 0.5},32 h${l * 0.22}`} stroke={c.clair} strokeWidth={3} strokeLinecap="round" />
        </>
      )}
    </Dessin>
  );
});

// ── Les cauris, le tremplin, l'arrivée ──────────────────────────────────────

export function FormeCauri() {
  return (
    <g>
      <path d="M0,-10 Q8.5,-8 8,1 Q7,10 0,10 Q-7,10 -8,1 Q-8.5,-8 0,-10Z" fill="#fff3d9" />
      <path d="M0,-10 Q8.5,-8 8,1 Q7,10 0,10 Q4,4 3.5,-1 Q3,-7 0,-10Z" fill="#f0d3a0" />
      <path d="M0,-7 Q2,0 0,7" stroke="#a8713c" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <path d="M-2.6,-3.5 h2 M-2.8,0 h2.4 M-2.6,3.5 h2 M1.4,-3.5 h2 M1.4,0 h2.4 M1.4,3.5 h2" stroke="#a8713c" strokeWidth={1.2} strokeLinecap="round" />
    </g>
  );
}

export const Cauri = memo(function Cauri({ e }: { e: number }) {
  return (
    <Dessin e={e}>
      <g className="cauri-flotte">
        <circle r={14} fill="#fff8dc" opacity={0.55} />
        <FormeCauri />
      </g>
    </Dessin>
  );
});

export const Tremplin = memo(function Tremplin({ e }: { e: number }) {
  return (
    <Dessin e={e}>
      <ellipse cx={0} cy={1} rx={20} ry={3.5} fill="#22363a" opacity={0.18} />
      <path d="M-13,0 L-9,-9 M13,0 L9,-9 M-9,0 L9,-9 M9,0 L-9,-9" stroke="#8a5a36" strokeWidth={3.4} strokeLinecap="round" />
      <rect x={-19} y={-14} width={38} height={7} rx={3.5} fill="#e8574c" />
      <rect x={-16} y={-13} width={32} height={2.4} rx={1.2} fill="#ff9c8e" />
      <path d="M-6,-22 L0,-28 L6,-22" stroke="#fffdf5" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Dessin>
  );
});

export const Arrivee = memo(function Arrivee({ e }: { e: number }) {
  return (
    <Dessin e={e}>
      <path d="M-26,0 Q-18,-12 0,-12 Q18,-12 26,0Z" fill="#8f8ca3" />
      <rect x={-2.5} y={-108} width={5} height={100} rx={2.5} fill="#8a5a36" />
      <g className="drapeau">
        <rect x={2.5} y={-106} width={18} height={36} fill="#2f8f5b" />
        <rect x={20.5} y={-106} width={18} height={36} fill="#d94f45" />
        <path d="M38.5,-106 h16 q4,0 4,4 v28 q0,4 -4,4 h-16z" fill="#f5cb45" />
        <path d="M29.5,-96 l2.4,5 l5.4,0.7 l-4,3.8 l1,5.4 l-4.8,-2.6 l-4.8,2.6 l1,-5.4 l-4,-3.8 l5.4,-0.7z" fill="#f5cb45" />
      </g>
    </Dessin>
  );
});

// ── Les barrières ───────────────────────────────────────────────────────────

const NOMS = [
  'le tronc couché', 'le rideau de lianes', 'le pont cassé',
  'la rivière', 'la clôture de bambou', 'les racines du baobab',
  'le rocher géant', 'la grotte fermée', 'l’éboulement',
  'l’étal fermé', 'le grand livre', 'le tas de cabosses', 'la porte du palais',
];
/** Les barrières de chaque circuit, qui alternent. Le Grand Tour en a trois par monde. */
const BARRIERES: Record<Exclude<CleCircuit, 'tour'>, [number, number, number]> = {
  marche: [4, 9, 2],
  contes: [1, 10, 5],
  plantation: [3, 11, 4],
  chefferie: [4, 12, 3],
};
function mondeDeLaBarriere(n: number) {
  return Math.min(MONDES.length - 1, Math.floor((n - 1) / PORTES_PAR_MONDE));
}
function sorteDeBarriere(n: number, circuit: CleCircuit): number {
  return circuit === 'tour' ? mondeDeLaBarriere(n) * 3 + (n % 3) : BARRIERES[circuit][n % 3];
}
export function nomDeBarriere(n: number, circuit: CleCircuit = 'tour'): string {
  return NOMS[sorteDeBarriere(n, circuit)];
}

function Pierre({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-r},${r * 0.5} Q${-r},${-r * 0.7} ${-r * 0.1},${-r} Q${r},${-r * 0.8} ${r},${r * 0.4} Q${r * 0.6},${r} 0,${r} Q${-r * 0.7},${r} ${-r},${r * 0.5}Z`} fill="#7c7a92" />
      <path d={`M${-r * 0.6},${-r * 0.2} Q${-r * 0.4},${-r * 0.75} ${r * 0.2},${-r * 0.75}`} stroke="#a9a7bd" strokeWidth={r * 0.26} fill="none" strokeLinecap="round" />
    </g>
  );
}

function DessinDeBarriere({ sorte, ouverte, fond }: { sorte: number; ouverte: boolean; fond: number }) {
  const bas = fond + 4;
  switch (sorte) {
    case 0: // le tronc couché
      return ouverte ? (
        <g>
          <path d="M-12,0 V-12 q6,-5 12,0 q6,-4 12,0 V0Z" fill="#9b6238" />
          <ellipse cx={0} cy={-12} rx={12} ry={4} fill="#e8bd88" />
        </g>
      ) : (
        <g>
          <path d="M-15,0 Q-12,-10 -12,-74 Q0,-82 12,-74 Q12,-10 16,0Z" fill="#9b6238" />
          <path d="M-5,-12 V-58 M4,-24 V-66" stroke="#7f4d29" strokeWidth={2.6} strokeLinecap="round" />
          <ellipse cx={0} cy={-75} rx={12} ry={5} fill="#e8bd88" />
          <ellipse cx={0} cy={-75} rx={6} ry={2.4} fill="none" stroke="#c48f5a" strokeWidth={1.6} />
          <path d="M-13,-36 q8,-7 14,0 q-6,8 -14,0Z" fill="#6fb565" />
        </g>
      );
    case 1: // le rideau de lianes
      return (
        <g>
          <path d="M-28,0 V-88 M28,0 V-88" stroke="#8a5a36" strokeWidth={7} strokeLinecap="round" />
          <rect x={-33} y={-96} width={66} height={9} rx={4.5} fill="#9b6238" />
          {[-18, -9, 0, 9, 18].map((k, i) => {
            const h = ouverte ? 12 : 72 + (i % 2) * 8;
            return (
              <g key={k}>
                <path d={`M${k},-88 q4,${h / 4} 0,${h / 2} q-4,${h / 4} 0,${h / 2}`} stroke={i % 2 ? '#4c9c5c' : '#3b8350'} strokeWidth={5} fill="none" strokeLinecap="round" />
                {ouverte ? null : <ellipse cx={k + 4} cy={-88 + h * 0.6} rx={5} ry={3} fill="#7cc47e" />}
              </g>
            );
          })}
        </g>
      );
    case 2: // le pont cassé
      return (
        <g>
          <rect x={-28} y={-1} width={56} height={bas} fill="#8d6342" />
          <path d={`M-24,18 q6,-6 12,0 t12,0 t12,0 t12,0 V${bas} H-24Z`} fill="#3f94c4" />
          <path d="M-31,0 V-26 M31,0 V-26" stroke="#8a5a36" strokeWidth={6} strokeLinecap="round" />
          {ouverte ? (
            <>
              <path d="M-31,-22 Q0,-10 31,-22" stroke="#d9b07c" strokeWidth={3} fill="none" />
              {[-24, -12, 0, 12, 24].map((k) => (
                <rect key={k} x={k - 5} y={-4} width={10} height={6} rx={2} fill="#b97a46" />
              ))}
            </>
          ) : (
            <>
              <rect x={-29} y={-4} width={11} height={6} rx={2} fill="#b97a46" />
              <rect x={18} y={0} width={16} height={6} rx={2} fill="#b97a46" transform="rotate(48 20 0)" />
              <path d="M-31,-22 Q-20,-12 -18,6" stroke="#d9b07c" strokeWidth={3} fill="none" strokeLinecap="round" />
            </>
          )}
        </g>
      );
    case 3: // la rivière
      return (
        <g>
          <path d={`M-26,-1 H26 V${bas} H-26Z`} fill="#9c6337" />
          <path d={`M-23,4 q6,-6 11.5,0 t11.5,0 t11.5,0 t11.5,0 V${bas} H-23Z`} fill="#3f94c4" />
          {ouverte ? (
            <g fill="#b97a46">
              <rect x={-31} y={-6} width={62} height={8} rx={4} />
              <rect x={-27} y={-10} width={54} height={5} rx={2.5} fill="#d39a64" />
            </g>
          ) : (
            <g>
              <path d="M-15,6 Q-18,-44 -8,-62 Q-2,-38 0,-72 Q6,-42 10,-58 Q18,-36 15,6Z" fill="#6fbbe0" />
              <path d="M-6,0 Q-8,-28 -3,-42 M7,0 Q9,-22 7,-36" stroke="#c9ecf8" strokeWidth={4} fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
      );
    case 4: // la clôture de bambou
      return (
        <g>
          {[-21, -10.5, 0, 10.5, 21].map((k, i) => {
            const h = ouverte && i > 0 && i < 4 ? 12 : 72 + (i % 2) * 8;
            return (
              <g key={k}>
                <rect x={k - 4.5} y={-h} width={9} height={h} rx={3.5} fill={i % 2 ? '#d9b24a' : '#c79a35'} />
                {h > 20 ? <path d={`M${k - 4.5},${-h * 0.35} h9 M${k - 4.5},${-h * 0.7} h9`} stroke="#9a7222" strokeWidth={2} /> : null}
              </g>
            );
          })}
          {ouverte ? null : <path d="M-27,-52 H27 M-27,-20 H27" stroke="#9b6238" strokeWidth={5} strokeLinecap="round" />}
        </g>
      );
    case 5: // les racines du baobab
      return ouverte ? (
        <path d="M-34,0 Q-26,-12 -14,-8 Q0,-14 14,-8 Q26,-12 34,0Z" fill="#a0694a" />
      ) : (
        <g fill="none" strokeLinecap="round">
          <path d="M-32,0 Q-30,-44 -6,-70" stroke="#855339" strokeWidth={11} />
          <path d="M32,0 Q30,-40 4,-74" stroke="#855339" strokeWidth={11} />
          <path d="M-16,0 Q-16,-34 8,-56" stroke="#a0694a" strokeWidth={10} />
          <path d="M16,0 Q18,-26 -8,-50" stroke="#a0694a" strokeWidth={10} />
          <path d="M0,0 V-64" stroke="#b98061" strokeWidth={9} />
        </g>
      );
    case 6: // le rocher géant
      return ouverte ? (
        <g>
          <Pierre x={-24} y={-6} r={7} />
          <Pierre x={24} y={-7} r={8} />
        </g>
      ) : (
        <g>
          <path d="M-30,0 Q-36,-34 -20,-58 Q-4,-84 18,-66 Q36,-44 30,0Z" fill="#7c7a92" />
          <path d="M-20,-34 Q-16,-58 2,-66 Q14,-66 18,-54 Q-4,-54 -20,-34Z" fill="#a9a7bd" />
          <path d="M30,0 Q36,-40 20,-62 Q26,-26 10,0Z" fill="#64627a" />
          <path d="M-8,-30 l8,8 l-4,12" stroke="#64627a" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 7: // la grotte fermée
      return (
        <g>
          <path d="M-42,0 Q-46,-56 -22,-74 Q0,-90 24,-74 Q46,-54 42,0Z" fill="#7c7a92" />
          <path d="M-30,-46 Q-22,-68 0,-74 Q14,-74 22,-66 Q-8,-64 -30,-46Z" fill="#a9a7bd" />
          <path d="M-22,0 V-30 Q-20,-54 0,-54 Q20,-54 22,-30 V0Z" fill="#34324a" />
          {ouverte ? null : (
            <g>
              <path d="M-18,0 V-30 Q-16,-49 0,-49 Q16,-49 18,-30 V0Z" fill="#b97a46" />
              <path d="M-6,0 V-48 M6,0 V-48" stroke="#8f5a30" strokeWidth={2.4} />
              <path d="M-18,-16 H18 M-17,-34 H17" stroke="#5d5b70" strokeWidth={4} />
            </g>
          )}
        </g>
      );
    case 9: // l'étal fermé
      return (
        <g>
          <path d="M-30,0 V-78 M30,0 V-78" stroke="#8a5a36" strokeWidth={6} strokeLinecap="round" />
          {ouverte ? null : (
            <g>
              <rect x={-30} y={-70} width={60} height={68} rx={3} fill="#2f7fa3" />
              <path d="M-30,-54 H30 M-30,-38 H30 M-30,-22 H30" stroke="#f5cb45" strokeWidth={4} />
              <path d="M-18,-70 V-2 M18,-70 V-2" stroke="#236580" strokeWidth={2.4} />
            </g>
          )}
          <path d="M-40,-74 L-30,-96 H30 L40,-74Z" fill="#fff6e6" />
          <path d="M-40,-74 L-30,-96 H-18 L-24,-74Z M-8,-74 L-6,-96 H6 L8,-74Z M24,-74 L18,-96 H30 L40,-74Z" fill="#d94f45" />
        </g>
      );
    case 10: // le grand livre : fermé, il barre la route ; ouvert, on passe dessus
      return ouverte ? (
        <g>
          <path d="M-34,0 V-5 Q-16,-12 0,-5 Q16,-12 34,-5 V0Z" fill="#fffaf0" />
          <path d="M-36,1 H36" stroke="#7a4fb0" strokeWidth={4} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M-24,-2 V-82 Q-24,-88 -18,-88 H22 V-2Z" fill="#7a4fb0" />
          <path d="M22,-84 H27 V-6 H22Z" fill="#fffaf0" />
          <path d="M-24,-4 Q-24,0 -18,0 H27 V-6 H-18 Q-24,-6 -24,-2Z" fill="#5f3a90" />
          <path d="M-15,-88 V-6" stroke="#5f3a90" strokeWidth={3} />
          <rect x={-7} y={-70} width={22} height={26} rx={3} fill="#f5cb45" />
          <path d="M-2,-49 L4,-65 L10,-49 M0,-54 H8" stroke="#5f3a90" strokeWidth={2.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 11: // le tas de cabosses
      return ouverte ? (
        <g>
          <ellipse cx={-26} cy={-5} rx={9} ry={5} fill="#e08a2e" />
          <ellipse cx={26} cy={-5} rx={9} ry={5} fill="#c8542c" />
        </g>
      ) : (
        <g>
          {[[-24, -8], [0, -8], [24, -8], [-13, -24], [12, -24], [-22, -38], [2, -40], [22, -38], [-10, -55], [12, -55], [1, -70]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${i % 2 ? 16 : -14})`}>
              <ellipse rx={14} ry={9} fill={['#e08a2e', '#c8542c', '#eab043'][i % 3]} />
              <path d="M-12,-2 Q0,-7 12,-2 M-12,3 Q0,7 12,3" stroke="#7d3417" strokeWidth={1.5} fill="none" opacity={0.55} />
            </g>
          ))}
        </g>
      );
    case 12: // la porte du palais, aux piliers sculptés
      return (
        <g>
          {ouverte ? null : (
            <g>
              <rect x={-22} y={-68} width={44} height={68} fill="#8f4f26" />
              <path d="M0,-68 V0" stroke="#5f2f12" strokeWidth={3} />
              <path d="M-11,-54 l6,7 l-6,7 l-6,-7z M11,-54 l6,7 l-6,7 l-6,-7z M-11,-28 l6,7 l-6,7 l-6,-7z M11,-28 l6,7 l-6,7 l-6,-7z" fill="#f2d5a0" />
            </g>
          )}
          {[-29, 29].map((x) => (
            <g key={x}>
              <rect x={x - 7} y={-74} width={14} height={74} rx={2} fill="#6d3413" />
              <path d={`M${x - 6},-60 l6,-6 l6,6 M${x - 6},-44 l6,-6 l6,6 M${x - 6},-28 l6,-6 l6,6 M${x - 6},-12 l6,-6 l6,6`} stroke="#f5cb45" strokeWidth={2.6} fill="none" />
            </g>
          ))}
          <path d="M-48,-70 Q-16,-82 0,-104 Q16,-82 48,-70Z" fill="#c9975c" />
          <path d="M-48,-70 Q-22,-80 -8,-94 Q-14,-80 -18,-70Z" fill="#dfb37c" />
        </g>
      );
    default: // l'éboulement
      return ouverte ? (
        <g>
          <Pierre x={-26} y={-6} r={7} />
          <Pierre x={26} y={-5} r={6} />
        </g>
      ) : (
        <g>
          <Pierre x={-18} y={-13} r={15} />
          <Pierre x={16} y={-14} r={16} />
          <Pierre x={-3} y={-35} r={14} />
          <Pierre x={15} y={-44} r={10} />
          <Pierre x={-3} y={-58} r={10} />
        </g>
      );
  }
}

/** Une barrière, de treize sortes. Ouverte, la voie est libre. */
export const Barriere = memo(function Barriere({ n, circuit, ouverte, fond, e }: { n: number; circuit: CleCircuit; ouverte: boolean; fond: number; e: number }) {
  return (
    <Dessin e={e}>
      <DessinDeBarriere sorte={sorteDeBarriere(n, circuit)} ouverte={ouverte} fond={fond} />
      {ouverte ? null : (
        <g transform="translate(0 -114)">
          <path d="M-6,11 H6 L0,20Z" fill="#f3bf45" />
          <rect x={-15} y={-16} width={30} height={30} rx={10} fill="#f3bf45" />
          <path d="M-4.5,-5 Q-4,-10 0.5,-10 Q5.5,-10 5.5,-5.5 Q5.5,-2 0.5,0 V2" stroke="#2a3f44" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={0.5} cy={7.6} r={2.2} fill="#2a3f44" />
        </g>
      )}
    </Dessin>
  );
});
