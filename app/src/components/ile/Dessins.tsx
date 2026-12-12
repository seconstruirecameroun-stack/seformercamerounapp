import type { Sommeil, Zone } from '../../lib/ile';

/**
 * Les dessins de l'île : arbres, maisons, habitants, trésors, icônes.
 *
 * Tous sont posés à l'origine (0,0 = le milieu de la case, au ras du sol) et
 * suivent DESIGN.md : aplats pastel, une lumière qui vient de la gauche, deux
 * tons par volume, pas de contour noir. Aucun emoji : il changeait d'un
 * téléphone à l'autre, et ne ressemblait pas au reste de l'île.
 */

const Ombre = ({ rx = 13, ry = 5, x = 2, y = 2 }: { rx?: number; ry?: number; x?: number; y?: number }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#1c3b45" opacity={0.13} />
);

// ── La végétation, une par terre ────────────────────────────────────────────

function Feuillu({ a = '#68b985', b = '#86cf9b', c = '#54a173' }: { a?: string; b?: string; c?: string }) {
  return (
    <g>
      <Ombre />
      <path d="M-3.5,1 Q-2,-8 -2.5,-20 H2.5 Q2,-8 4,1Z" fill="#a97f5c" />
      <circle cx={7} cy={-24} r={10.5} fill={c} />
      <circle cx={-7} cy={-23} r={10} fill={a} />
      <circle cx={0} cy={-32} r={12.5} fill={a} />
      <circle cx={-4} cy={-36} r={6.5} fill={b} />
    </g>
  );
}

function Palmier({ penche = 1 }: { penche?: number }) {
  return (
    <g transform={`scale(${penche} 1)`}>
      <Ombre rx={10} ry={4} />
      <path d="M-3,1 Q0,-18 7,-36 L10,-35 Q5,-16 3,1Z" fill="#b98f63" />
      {[-165, -125, -75, -25, 15].map((r, i) => (
        <path key={r} d="M0,0 Q11,-9 23,2 Q11,-2 0,3Z" transform={`translate(8.5 -36) rotate(${r})`} fill={i % 2 ? '#5fb37c' : '#7cc98f'} />
      ))}
      <path d="M0,0 Q11,-9 23,2 Q11,-2 0,3Z" transform="translate(8.5 -36) rotate(50)" fill="#54a173" />
      <circle cx={6} cy={-34} r={2.4} fill="#8a5d3b" />
      <circle cx={11} cy={-33} r={2.4} fill="#75492b" />
    </g>
  );
}

function Acacia() {
  return (
    <g>
      <Ombre rx={17} ry={5} />
      <path d="M-2,1 Q-1,-12 -9,-25 M0,-9 Q2,-18 10,-26" stroke="#a5764f" strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <path d="M-24,-24 Q-18,-37 0,-38 Q18,-37 24,-25 Q12,-20 0,-22 Q-12,-20 -24,-24Z" fill="#9fb863" />
      <path d="M-18,-28 Q-8,-36 5,-35 Q-2,-30 -18,-28Z" fill="#bcd07f" />
    </g>
  );
}

function Cacaoyer() {
  return (
    <g>
      <Ombre />
      <path d="M-2.5,1 V-20 H2.5 V1Z" fill="#8d6748" />
      <path d="M-15,-18 Q-16,-36 0,-38 Q16,-36 15,-18 Q8,-13 0,-17 Q-8,-13 -15,-18Z" fill="#5aa86f" />
      <path d="M-11,-23 Q-11,-33 0,-35 Q-5,-29 -11,-23Z" fill="#7cc58b" />
      {[[-5, -11], [5, -8], [9, -17], [-10, -18]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={2.6} ry={4.4} fill={i % 2 ? '#d9803f' : '#e8b44a'} />
      ))}
    </g>
  );
}

function Fleuri() {
  return (
    <g>
      <Ombre />
      <path d="M-3,1 Q-2,-9 -2,-19 H2.5 Q2,-8 3.5,1Z" fill="#9d7a66" />
      <circle cx={7} cy={-23} r={10} fill="#b49bd6" />
      <circle cx={-6} cy={-23} r={10} fill="#c6b0e3" />
      <circle cx={0} cy={-31} r={11.5} fill="#c6b0e3" />
      <circle cx={-4} cy={-34} r={5.5} fill="#ddcdf0" />
    </g>
  );
}

export function Arbre({ zone, n }: { zone: Zone; n: number }) {
  switch (zone) {
    case 'plage':
    case 'port':
    case 'phare':
      return <Palmier penche={n % 2 ? 1 : -1} />;
    case 'savane':
      return <Acacia />;
    case 'plantation':
      return <Cacaoyer />;
    case 'temple':
      return <Fleuri />;
    case 'marche':
      return n % 2 ? <Palmier /> : <Feuillu a="#74c08a" b="#98d9a8" c="#5dab79" />;
    case 'foret':
      return <Feuillu a="#58ab77" b="#78c48f" c="#468f63" />;
    case 'volcan':
      return <Feuillu a="#7fae7a" b="#9cc592" c="#68976a" />;
    default:
      return <Feuillu />;
  }
}

/** De petites touches sur l'herbe et le sable : sans elles, le sol est vide. */
export function Touche({ zone, n, sable }: { zone: Zone; n: number; sable: boolean }) {
  if (sable)
    return n % 3 === 0 ? (
      <g transform={`translate(${(n % 5) * 4 - 8} ${(n % 3) - 1})`}>
        <path d="M-4,1 Q0,-6 4,1 Q0,3 -4,1Z" fill="#f4c9a8" />
        <path d="M0,-2.5 V1.4 M-2,-1.4 L-1,1.4 M2,-1.4 L1,1.4" stroke="#dba57c" strokeWidth={0.7} />
      </g>
    ) : n % 3 === 1 ? (
      <g fill="#dcc08a">
        <circle cx={-8} cy={2} r={1.1} />
        <circle cx={6} cy={-3} r={1.3} />
        <circle cx={11} cy={2} r={0.9} />
      </g>
    ) : null;
  const tige = zone === 'savane' ? '#c5a94f' : '#6db482';
  if (n % 4 === 0) return <path d="M-9,2 l-2,-6 M-8,2 v-7 M-7,2 l2,-5" stroke={tige} strokeWidth={1.5} strokeLinecap="round" fill="none" />;
  if (n % 4 === 1)
    return (
      <g>
        <path d="M8,3 v-5" stroke={tige} strokeWidth={1.3} />
        <circle cx={8} cy={-3} r={2.3} fill={n % 8 === 1 ? '#fff6dc' : '#f3a9b8'} />
        <circle cx={8} cy={-3} r={0.9} fill="#eeb84c" />
      </g>
    );
  return null;
}

// ── La pierre et l'eau ──────────────────────────────────────────────────────

export function Rocher({ zone, n }: { zone: Zone; n: number }) {
  const [clair, moyen, sombre] = zone === 'volcan' ? ['#a59aa8', '#8b8092', '#73697c'] : zone === 'grotte' ? ['#b9bcd8', '#9fa3c4', '#868bb0'] : ['#c3cbd8', '#a9b3c4', '#909cb0'];
  const t = 0.86 + (n % 4) * 0.09;
  return (
    <g transform={`scale(${n % 2 ? t : -t} ${t})`}>
      <Ombre rx={18} ry={6} />
      <path d="M-18,3 L-10,-18 L3,-28 L8,-9 L2,6Z" fill={clair} />
      <path d="M3,-28 L13,-17 L19,1 L2,6 L8,-9Z" fill={moyen} />
      <path d="M2,6 L8,-9 L19,1 L10,6Z" fill={sombre} opacity={0.6} />
      {zone === 'sommet' ? <path d="M3,-28 L-3,-23.3 L0,-19 L4,-22 L8,-17.5 L10,-20.5Z" fill="#ffffff" /> : null}
    </g>
  );
}

/** Le mont Cameroun : il domine toute sa terre. */
export function MontCameroun() {
  return (
    <g>
      <ellipse cx={4} cy={4} rx={54} ry={17} fill="#1c3b45" opacity={0.12} />
      <path d="M-50,2 Q-28,-28 -15,-76 Q-4,-84 8,-78 Q6,-30 8,16 Q-22,18 -50,2Z" fill="#a1a3bd" />
      <path d="M8,-78 L16,-76 Q28,-30 52,2 Q34,14 8,16 Q4,-30 8,-78Z" fill="#868aa8" />
      <path d="M-15,-76 Q-4,-84 8,-78 L16,-76 Q2,-70 -15,-76Z" fill="#6d5a6b" />
      <path d="M-4,-75 Q-7,-60 -2,-50 Q-5,-40 0,-30 Q4,-40 2,-50 Q6,-62 4,-74Z" fill="#ee9a5b" />
      <path d="M-1,-74 Q-3,-62 0,-54 Q2,-62 2,-74Z" fill="#f8cf72" />
      <path d="M-36,-18 Q-28,-28 -22,-40 M30,-14 Q26,-26 22,-38" stroke="#ffffff" opacity={0.25} strokeWidth={3} fill="none" strokeLinecap="round" />
      <g fill="#ffffff" opacity={0.9}>
        <circle cx={-2} cy={-92} r={6} />
        <circle cx={6} cy={-99} r={8} />
        <circle cx={17} cy={-105} r={6} />
      </g>
    </g>
  );
}

/** La chute d'eau, qui donne son nom à la terre. */
export function ChuteDEau() {
  return (
    <g>
      <Ombre rx={26} ry={8} />
      <path d="M-26,2 Q-25,-40 -16,-52 Q0,-60 16,-52 Q25,-40 26,2 Q0,14 -26,2Z" fill="#a9b3c4" />
      <path d="M-26,2 Q-25,-40 -16,-52 L-9,-53 Q-12,-20 -10,8 Q-19,7 -26,2Z" fill="#c3cbd8" />
      <path d="M-17,-52 Q0,-62 17,-52 Q8,-46 0,-48 Q-9,-46 -17,-52Z" fill="#78c48f" />
      <path d="M-8,-50 Q0,-53 8,-50 Q6,-20 10,8 Q0,12 -10,8 Q-7,-20 -8,-50Z" fill="#9edcf0" />
      <path d="M-4,-48 Q-3,-20 -5,6 M2,-49 Q2,-22 4,7" stroke="#ffffff" strokeWidth={1.8} fill="none" opacity={0.85} />
      <ellipse cx={0} cy={9} rx={16} ry={5} fill="#e8f8fc" />
    </g>
  );
}

const BOIS: Array<[string, string]> = [
  ['#b98f63', '#9d744c'],
  ['#c79a69', '#a87c50'],
  ['#c3cbd8', '#9aa6b8'],
  ['#f0c866', '#d2a540'],
];

export function Pont({ rang }: { rang: number }) {
  if (rang < 1)
    return (
      <g>
        <ellipse cx={-11} cy={2} rx={6} ry={3.2} fill="#b3bccb" />
        <ellipse cx={-12} cy={0.8} rx={4} ry={1.8} fill="#cdd5e0" />
        <ellipse cx={9} cy={-3} rx={5} ry={2.8} fill="#b3bccb" />
      </g>
    );
  const [clair, sombre] = BOIS[rang];
  return (
    <g>
      <path d="M-28,0 L-14,-7 L14,7 L0,14Z" transform="translate(7 -4)" fill={sombre} />
      <path d="M-28,0 L-14,-7 L14,7 L0,14Z" transform="translate(7 -7)" fill={clair} />
      {[-16, -9, -2, 5, 12].map((d) => (
        <path key={d} d={`M${d - 5},${d / 2 - 1.5} l14,-7`} stroke={sombre} strokeWidth={1.3} />
      ))}
      <path d="M-21,-7 v-8 M7,7 v-8 M-21,-13 L7,1" stroke={sombre} strokeWidth={2.4} strokeLinecap="round" fill="none" />
    </g>
  );
}

export function Fourre() {
  return (
    <g>
      {[[-13, -3, 8], [12, -4, 8.5], [0, -11, 10], [-6, 1, 8], [7, 3, 8]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y - 4} r={r} fill={i % 2 ? '#468f63' : '#58ab77'} />
          <circle cx={x - 2.5} cy={y - 7} r={r * 0.42} fill="#78c48f" />
        </g>
      ))}
      <circle cx={-2} cy={-7} r={1.8} fill="#e5798a" />
      <circle cx={9} cy={-1} r={1.8} fill="#e5798a" />
      <circle cx={-11} cy={0} r={1.8} fill="#e5798a" />
    </g>
  );
}

/** Un terrain à bâtir : quatre piquets, une corde, un tas de planches. */
export function Terrain() {
  return (
    <g>
      <path d="M0,-9 L18,0 L0,9 L-18,0Z" fill="#e9d3a4" stroke="#fffaf0" strokeWidth={1.6} strokeDasharray="4 3" />
      <path d="M-6,0 l8,-4 l6,3 l-8,4Z" fill="#c79a69" />
      <path d="M-6,-2.6 l8,-4 l6,3 l-8,4Z" fill="#dcb27f" />
      {[[0, -9], [18, 0], [0, 9], [-18, 0]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x},${y + 1} v-7`} stroke="#a87c50" strokeWidth={2.2} strokeLinecap="round" />
      ))}
    </g>
  );
}

// ── Ce qu'on bâtit, ce qu'on cultive ────────────────────────────────────────

export function Maison({ rang, n = 0 }: { rang: number; n?: number }) {
  const murs: [string, string] = rang >= 3 ? ['#fff0c9', '#eed9a0'] : rang >= 2 ? ['#f6d3b8', '#e4b795'] : ['#ecd2a8', '#d8b988'];
  const toits: Array<[string, string]> = rang >= 3 ? [['#f0c866', '#d2a540']] : rang >= 2 ? [['#d9735c', '#bd5a46'], ['#5d9fb8', '#48869e']] : [['#b98f63', '#9d744c']];
  const [toit, toitSombre] = toits[n % toits.length];
  return (
    <g>
      <Ombre rx={23} ry={9} />
      <path d="M-18,-3 L0,6 V-16 L-18,-25Z" fill={murs[0]} />
      <path d="M0,6 L18,-3 V-25 L0,-16Z" fill={murs[1]} />
      <path d="M-22,-23 L-9,-41 L9,-32 L0,-12Z" fill={toit} />
      <path d="M0,-12 L9,-32 L22,-23Z" fill={toitSombre} />
      <path d="M6,3 L12,0 V-12 L6,-9Z" fill="#8a5d3b" />
      <path d="M-13,-8 L-6,-4.5 V-12 L-13,-15.5Z" fill="#a9e0f2" />
      <path d="M-9.5,-6.2 V-13.6" stroke="#ffffff" strokeWidth={1} />
      {rang >= 3 ? <path d="M-9,-41 v-9 l8,3 l-8,3" fill="#5f9d75" stroke="#8a5d3b" strokeWidth={1} /> : null}
    </g>
  );
}

export function Champ({ sommeil }: { sommeil: Sommeil }) {
  const h = sommeil === 'eveillee' ? 17 : 8;
  return (
    <g>
      <path d="M0,-11 L22,0 L0,11 L-22,0Z" fill="#c99f70" />
      <path d="M-15,-4 L7,7 M-8,-7.5 L14,3.5" stroke="#b1875a" strokeWidth={2} />
      {[[-12, -1], [-3, -6], [1, 5], [10, 0]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d={`M0,1 V${-h}`} stroke="#5ca36f" strokeWidth={2.4} strokeLinecap="round" />
          <path d={`M0,${-h * 0.35} q-6,-2 -7,-7 q6,0 7,5 M0,${-h * 0.55} q6,-2 7,-7 q-6,0 -7,5`} fill="#7cc58b" />
          {sommeil === 'eveillee' ? <ellipse cx={1.5} cy={-h + 1} rx={2.5} ry={4.6} fill="#f3c74f" /> : null}
        </g>
      ))}
    </g>
  );
}

const PAGNES: Array<[string, string]> = [['#e0705f', '#f3c74f'], ['#5d9fb8', '#f7e3b0'], ['#e7a13f', '#7a5aa6'], ['#5f9d75', '#f6b7a5']];
const PEAUX = ['#7a4a2c', '#6b3e24', '#8d5a38', '#5d3620'];

export function Habitant({ n }: { n: number }) {
  const [habit, motif] = PAGNES[n % PAGNES.length];
  const peau = PEAUX[(n >> 1) % PEAUX.length];
  const femme = n % 2 === 0;
  return (
    <g>
      <Ombre rx={10} ry={4} />
      <path d={femme ? 'M-6,-25 Q0,-28 6,-25 L10,0 Q0,4 -10,0Z' : 'M-7,-25 Q0,-28 7,-25 L8,-3 Q0,1 -8,-3Z'} fill={habit} />
      {femme ? <path d="M-9,-6 Q0,-2 9,-6 l0.8,4 Q0,2 -9.8,-2Z" fill={motif} /> : <path d="M-2,-26 h4 l-2,9Z" fill={motif} />}
      {femme ? null : <path d="M-6,-3 h5 v4 h-5Z M1,-3 h5 v4 h-5Z" fill="#4c5a75" />}
      <circle cx={-9} cy={-13} r={2.6} fill={peau} />
      <circle cx={9} cy={-13} r={2.6} fill={peau} />
      <circle cx={0} cy={-33} r={8.6} fill={peau} />
      {femme ? (
        <path d="M-9,-34 Q-10,-45 1,-46 Q12,-47 9,-34 Q0,-41 -9,-34Z" fill={motif} />
      ) : (
        <path d="M-8,-37 Q-8,-45 0,-45 Q8,-45 8,-37Z" fill={motif} />
      )}
      <circle cx={-3} cy={-32} r={1.25} fill="#26160d" />
      <circle cx={3} cy={-32} r={1.25} fill="#26160d" />
      <path d="M-2.8,-28.6 q2.8,2.4 5.6,0" stroke="#26160d" strokeWidth={1.2} fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Temple() {
  return (
    <g>
      <Ombre rx={28} ry={10} />
      <path d="M-25,-1 L0,11 L25,-1 V-5 L0,7 L-25,-5Z" fill="#b8a8d6" />
      <path d="M-25,-5 L0,-17 L25,-5 L0,7Z" fill="#ddd2ef" />
      {[[-18, -6], [0, -13], [18, -6], [-9, -1], [9, -1]].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x - 2.6},${y} V${y - 26} H${x + 2.6} V${y}Z`} fill="#f7f1fb" />
          <path d={`M${x + 0.6},${y} V${y - 26} H${x + 2.6} V${y}Z`} fill="#ddd2ef" />
        </g>
      ))}
      <path d="M-26,-30 L0,-18 V-24 L-4,-50Z" fill="#b49bd6" />
      <path d="M0,-18 L26,-30 L-4,-50Z" fill="#967bc0" />
      <circle cx={-2} cy={-52} r={3} fill="#f3c74f" />
    </g>
  );
}

export function Bibliotheque() {
  return (
    <g>
      <Ombre rx={25} ry={9} />
      <path d="M-21,-3 L0,7 V-23 L-21,-33Z" fill="#f3e7fa" />
      <path d="M0,7 L21,-3 V-33 L0,-23Z" fill="#d9c8ec" />
      <path d="M-24,-32 L0,-44 L24,-32 L0,-20Z" fill="#8f76bf" />
      <path d="M-24,-32 L0,-44 L0,-20Z" fill="#a78fd2" />
      <path d="M-17,-10 L-5,-4.3 V-19 L-17,-24.7Z" fill="#8a5d3b" />
      {['#e0705f', '#f3c74f', '#5f9d75', '#5d9fb8'].map((c, i) => (
        <path key={c} d={`M${-16 + i * 2.8},${-11 + i * 1.35} v-10 l2.1,1 v10Z`} fill={c} />
      ))}
      <path d="M7,3.5 L14,0 V-15 L7,-11.5Z" fill="#6d559b" />
    </g>
  );
}

export function Phare() {
  return (
    <g>
      <Ombre rx={15} ry={6} />
      <path d="M-14,0 Q0,9 14,0 L11,-6 H-11Z" fill="#b3bccb" />
      <path d="M-9,-4 L-6,-50 H6 L9,-4 Q0,1 -9,-4Z" fill="#fffaf2" />
      <path d="M3,-50 H6 L9,-4 Q6,-2 3,-1.5Z" fill="#e6dccd" />
      <path d="M-8.3,-14 Q0,-10 8.3,-14 L7.6,-24 Q0,-20 -7.6,-24Z M-7,-33 Q0,-29 7,-33 L6.4,-42 Q0,-38 -6.4,-42Z" fill="#d9735c" />
      <path d="M-9,-50 H9 V-53 H-9Z" fill="#8a96aa" />
      <path d="M-5.5,-53 V-62 H5.5 V-53Z" fill="#fde7a0" />
      <path d="M-8,-62 Q0,-74 8,-62Z" fill="#bd5a46" />
      <circle cy={-58} r={17} fill="#fff0b3" opacity={0.4} />
    </g>
  );
}

export function Bateau() {
  return (
    <g>
      <ellipse cx={0} cy={3} rx={24} ry={6} fill="#ffffff" opacity={0.45} />
      <path d="M-22,-8 H22 Q18,4 9,5 H-11 Q-19,3 -22,-8Z" fill="#b07a50" />
      <path d="M-22,-8 H22 L21,-4.5 H-21Z" fill="#d09a6a" />
      <path d="M-1,-8 V-44 H1.4 V-8Z" fill="#8a5d3b" />
      <path d="M3,-42 Q20,-26 19,-11 H3Z" fill="#fffaf2" />
      <path d="M-3,-36 Q-15,-22 -15,-11 H-3Z" fill="#f3c74f" />
      <path d="M1,-44 l8,-3 l-8,-3Z" fill="#d9735c" />
    </g>
  );
}

export function Cristaux() {
  return (
    <g>
      <Ombre rx={17} ry={6} />
      {[
        [-9, 1, 22, '#9edcf0', '#6fc1dc'],
        [9, 2, 20, '#a6e6d3', '#74c9b1'],
        [0, 3, 34, '#c9b7ea', '#a58fd2'],
      ].map(([x, y, h, a, b]) => (
        <g key={String(x)} transform={`translate(${x} ${y})`}>
          <path d={`M0,${-Number(h)} L-6.5,${-Number(h) + 9} L-5,-2 L0,1Z`} fill={String(a)} />
          <path d={`M0,${-Number(h)} L6.5,${-Number(h) + 9} L5,-2 L0,1Z`} fill={String(b)} />
        </g>
      ))}
    </g>
  );
}

export function Coffre({ ouvert }: { ouvert: boolean }) {
  return (
    <g>
      <Ombre rx={15} ry={6} />
      <path d="M-13,-2 L2,5 V-8 L-13,-15Z" fill="#c08a58" />
      <path d="M2,5 L13,-1 V-14 L2,-8Z" fill="#a2703f" />
      {ouvert ? (
        <>
          <path d="M-13,-15 L-2,-21 L13,-14 L2,-8Z" fill="#6f4a2b" />
          <path d="M-13,-15 L-2,-21 L-2,-31 L-13,-25Z" fill="#b07a50" transform="translate(0 -1)" />
        </>
      ) : (
        <>
          <path d="M-13,-15 Q-12,-24 -5,-25 Q8,-24 13,-14 L2,-8 Q1,-18 -13,-15Z" fill="#d09a6a" />
          <path d="M-7.5,-5.5 L-3.5,-3.6 V-10 L-7.5,-12Z" fill="#f0c866" />
        </>
      )}
    </g>
  );
}

export function Porte({ ouverte }: { ouverte: boolean }) {
  return (
    <g>
      <Ombre rx={20} ry={7} />
      <path d="M-19,3 V-24 Q-19,-43 0,-43 Q19,-43 19,-24 V3 H12 V-23 Q12,-36 0,-36 Q-12,-36 -12,-23 V3Z" fill="#b49bd6" />
      <path d="M19,3 V-24 Q19,-43 0,-43 Q14,-41 14,-24 V3Z" fill="#967bc0" />
      {ouverte ? null : (
        <>
          <path d="M-12,3 V-23 Q-12,-36 0,-36 Q12,-36 12,-23 V3Z" fill="#ddd2ef" />
          <path d="M-4.5,-21 q0,-5.5 4.8,-5.5 q4.7,0 4.7,4.4 q0,3 -3,4.6 q-1.7,1 -1.7,3.4" stroke="#6d559b" strokeWidth={3} fill="none" strokeLinecap="round" />
          <circle cx={0.3} cy={-8} r={2} fill="#6d559b" />
        </>
      )}
      <circle cx={0} cy={-39.5} r={2.8} fill="#f3c74f" />
    </g>
  );
}

/** Une lanterne de l'archipel : elle brille, ou elle attend. */
export function Lanterne({ allumee, prochaine = false }: { allumee: boolean; prochaine?: boolean }) {
  return (
    <g>
      {allumee ? <circle r={17} fill="#ffd873" opacity={0.38} /> : null}
      <path d="M-3.5,-13.5 a3.5,3.5 0 0 1 7,0" stroke={allumee ? '#a8662f' : '#8e98ab'} strokeWidth={1.6} fill="none" />
      <rect x={-5} y={-13} width={10} height={3} rx={1.4} fill={allumee ? '#a8662f' : '#8e98ab'} />
      <rect x={-9} y={-10.5} width={18} height={20} rx={8} fill={allumee ? '#f7a94b' : prochaine ? '#f3dccb' : '#c9d0dc'} />
      <ellipse cy={-0.5} rx={4} ry={9.5} fill={allumee ? '#ffe9a3' : prochaine ? '#fbeee4' : '#dbe0e9'} />
      <rect x={-5} y={9} width={10} height={3} rx={1.4} fill={allumee ? '#a8662f' : '#8e98ab'} />
    </g>
  );
}

// ── Les trésors, posés sur l'île ────────────────────────────────────────────

/** Le dessin d'un trésor, d'après sa clé (« feu-3 », « etal-2026-12 »). Un trésor inconnu garde son emoji. */
export function TresorPose({ cle, emoji }: { cle: string; emoji: string }) {
  switch (cle.replace(/(-\d+)+$/, '')) {
    case 'etal':
      return (
        <g>
          <Ombre rx={20} ry={7} />
          <path d="M-16,2 V-26 M16,2 V-26" stroke="#a87c50" strokeWidth={2.6} strokeLinecap="round" />
          <path d="M-17,-12 H17 V0 H-17Z" fill="#c79a69" />
          <path d="M-17,-12 H17 V-9 H-17Z" fill="#dcb27f" />
          {['#e0705f', '#f3c74f', '#7cc58b', '#e7a13f', '#e0705f'].map((c, i) => (
            <circle key={i} cx={-12 + i * 6} cy={-14} r={3.4} fill={c} />
          ))}
          <path d="M-21,-25 L-16,-36 H16 L21,-25Z" fill="#fffaf2" />
          <path d="M-21,-25 L-16,-36 H-9.6 L-12.6,-25Z M-4.2,-25 L-3.2,-36 H3.2 L4.2,-25Z M12.6,-25 L9.6,-36 H16 L21,-25Z" fill="#d9735c" />
        </g>
      );
    case 'tambour':
      return (
        <g>
          <Ombre rx={13} ry={5} />
          <path d="M-11,-25 Q-3,-12 -9,0 Q0,5 9,0 Q3,-12 11,-25Z" fill="#b07a50" />
          <path d="M-9,-22 L-5,-12 L-8,-2 M0,-20 L2,-11 L0,1 M9,-22 L5,-12 L8,-2" stroke="#f7e3b0" strokeWidth={1.3} fill="none" />
          <ellipse cy={-25} rx={11.5} ry={4.6} fill="#f7e8cf" />
          <path d="M3,-30 L15,-40 M-1,-29 L8,-43" stroke="#8a5d3b" strokeWidth={2} strokeLinecap="round" />
        </g>
      );
    case 'fontaine':
      return (
        <g>
          <Ombre rx={20} ry={7} />
          <path d="M-18,-6 Q-18,5 0,6 Q18,5 18,-6Z" fill="#b3bccb" />
          <ellipse cy={-6} rx={18} ry={6.5} fill="#cfd7e2" />
          <ellipse cy={-6} rx={14.5} ry={4.6} fill="#9edcf0" />
          <path d="M-2.5,-6 V-22 H2.5 V-6Z" fill="#c3cbd8" />
          <path d="M0,-30 Q-12,-27 -11,-8 M0,-30 Q12,-27 11,-8 M0,-34 V-22" stroke="#d5f1f9" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'statue':
      return (
        <g>
          <Ombre rx={14} ry={5} />
          <path d="M-12,2 V-5 H12 V2 Q0,6 -12,2Z" fill="#b3bccb" />
          <path d="M-8,-5 V-30 Q-8,-41 0,-41 Q8,-41 8,-30 V-5Z" fill="#a9a3a0" />
          <path d="M2,-41 Q8,-40 8,-30 V-5 H3Z" fill="#8f8986" />
          <path d="M-5,-30 h3.4 M1.6,-30 h3.4 M0,-29 v6 M-3,-18.5 h6" stroke="#5f5a58" strokeWidth={1.8} strokeLinecap="round" />
          <path d="M-8,-34 H8 V-36.5 H-8Z" fill="#e7a13f" />
        </g>
      );
    case 'drapeau':
      return (
        <g>
          <Ombre rx={8} ry={4} />
          <path d="M-1.4,2 V-44 H1.4 V2Z" fill="#a87c50" />
          <path d="M1.4,-43 q11,-4 22,0 v15 q-11,-4 -22,0Z" fill="#d9735c" />
          <path d="M12,-40.5 l1.6,3.2 3.5,0.5 -2.5,2.5 0.6,3.5 -3.2,-1.7 -3.2,1.7 0.6,-3.5 -2.5,-2.5 3.5,-0.5Z" fill="#f3c74f" />
        </g>
      );
    case 'feu':
      return (
        <g>
          <Ombre rx={10} ry={4} />
          <path d="M-5,1 V-12 H5 V1Z" fill="#8f76bf" />
          <path d="M-5,-12 L0,-18 L5,-12Z" fill="#e0705f" />
          <path d="M0,-19 V-30" stroke="#f7e3b0" strokeWidth={1.6} strokeDasharray="2 2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((r, i) => (
            <g key={r} transform={`translate(0 -42) rotate(${r})`}>
              <path d="M4,0 H12" stroke={['#f3c74f', '#e0705f', '#7cc58b', '#5d9fb8'][i % 4]} strokeWidth={2.6} strokeLinecap="round" />
              <circle cx={16} r={1.7} fill={['#f3c74f', '#e0705f', '#7cc58b', '#5d9fb8'][i % 4]} />
            </g>
          ))}
        </g>
      );
    case 'arbre':
      return (
        <g>
          <Ombre rx={24} ry={8} />
          <path d="M-13,3 Q-5,-4 -5,-32 H5 Q5,-4 14,3 Q5,0 1,4 Q-4,0 -13,3Z" fill="#c2a487" />
          <path d="M1,4 Q3,-10 2,-32 H5 Q5,-4 14,3 Q5,0 1,4Z" fill="#a68769" />
          <circle cx={15} cy={-42} r={13} fill="#54a173" />
          <circle cx={-15} cy={-41} r={13} fill="#68b985" />
          <circle cx={0} cy={-52} r={17} fill="#68b985" />
          <circle cx={-6} cy={-58} r={8} fill="#86cf9b" />
        </g>
      );
    case 'case':
      return (
        <g>
          <Ombre rx={22} ry={8} />
          <path d="M-16,-2 V-19 H16 V-2 Q0,8 -16,-2Z" fill="#ecc79a" />
          <path d="M5,-19 H16 V-2 Q11,2 5,3Z" fill="#d8ae7c" />
          <path d="M-24,-16 Q-8,-28 0,-46 Q8,-28 24,-16 Q0,-6 -24,-16Z" fill="#d9b06a" />
          <path d="M0,-46 Q8,-28 24,-16 Q14,-11 6,-10.6 Q4,-28 0,-46Z" fill="#bf9450" />
          <path d="M-5,3.4 V-8 Q-5,-12 0,-12 Q5,-12 5,-8 V3.4Z" fill="#8a5d3b" />
        </g>
      );
    case 'ballon':
      return (
        <g>
          <path d="M0,-13 L26,0 L0,13 L-26,0Z" fill="#7cc98f" />
          <path d="M0,-10 L20,0 L0,10 L-20,0Z M-10,-5 L10,5" fill="none" stroke="#ffffff" strokeWidth={1.3} />
          <path d="M-22,0 V-15 L-11,-20.5 V-5.5" fill="none" stroke="#fffaf2" strokeWidth={2.2} strokeLinejoin="round" />
          <circle cx={5} cy={-4} r={5.5} fill="#fffaf2" />
          <path d="M5,-7 l2.8,2 -1,3.2 h-3.6 l-1,-3.2Z" fill="#3c4a5e" />
        </g>
      );
    default:
      return (
        <text y={2} fontSize={30} textAnchor="middle">
          {emoji}
        </text>
      );
  }
}

// ── Les icônes des boutons ──────────────────────────────────────────────────

export type NomIcone = 'mission' | 'jeux' | 'tresors' | 'bateau' | 'videos' | 'carte' | 'moi' | 'cristal' | 'cadenas' | 'croix' | 'retour' | 'lune' | 'peche' | 'marche' | 'recolte' | 'lanterne';

export function Icone({ nom, taille = 34 }: { nom: NomIcone; taille?: number }) {
  return (
    <svg viewBox="-20 -20 40 40" width={taille} height={taille} aria-hidden="true" className="shrink-0">
      {ICONES[nom]}
    </svg>
  );
}

const ICONES: Record<NomIcone, JSX.Element> = {
  mission: (
    <g>
      <circle r={17} fill="#fffaf2" />
      <circle r={12.5} fill="#d9735c" />
      <circle r={8} fill="#fffaf2" />
      <circle r={3.8} fill="#d9735c" />
      <path d="M1,-1 L14,-14" stroke="#3c5560" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M11,-17 V-11 H17 L19,-15 H15 V-19Z" fill="#f3c74f" />
    </g>
  ),
  jeux: (
    <g>
      <path d="M-13,16 Q-12,-10 10,-17" stroke="#a87c50" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M10,-17 V1" stroke="#8fa3ad" strokeWidth={1.6} />
      <path d="M-2,8 Q7,-2 15,8 Q7,18 -2,8Z" fill="#5fb3cf" />
      <path d="M0,8 L-7,2.5 V13.5Z" fill="#48869e" />
      <circle cx={10.5} cy={6.5} r={1.5} fill="#17313a" />
    </g>
  ),
  tresors: (
    <g transform="translate(0 11) scale(1.18)">
      <Coffre ouvert={false} />
    </g>
  ),
  bateau: (
    <g transform="translate(0 12) scale(0.68)">
      <Bateau />
    </g>
  ),
  videos: (
    <g>
      <rect x={-17} y={-12} width={34} height={25} rx={6} fill="#5d9fb8" />
      <rect x={-13.5} y={-8.5} width={27} height={18} rx={3.5} fill="#e4f5fb" />
      <path d="M-4,-5.5 L7,0.5 L-4,6.5Z" fill="#d9735c" />
      <path d="M-8,-18 L-2,-12 M8,-18 L2,-12" stroke="#48869e" strokeWidth={2.6} strokeLinecap="round" />
    </g>
  ),
  carte: (
    <g>
      <path d="M-17,-11 L-6,-15 V11 L-17,15Z" fill="#a9dd9c" />
      <path d="M-6,-15 L6,-11 V15 L-6,11Z" fill="#8fd3ea" />
      <path d="M6,-11 L17,-15 V11 L6,15Z" fill="#f3dfae" />
      <path d="M-12,6 Q-4,-4 2,3 Q7,7 11,-2" stroke="#d9735c" strokeWidth={2.4} strokeDasharray="3 3" fill="none" strokeLinecap="round" />
      <path d="M11,-3 Q5,-9 11,-13 Q17,-9 11,-3Z" fill="#d9735c" />
    </g>
  ),
  moi: (
    <g>
      <circle r={14} fill="none" stroke="#48869e" strokeWidth={3} />
      <path d="M0,-19 V-11 M0,19 V11 M-19,0 H-11 M19,0 H11" stroke="#48869e" strokeWidth={3} strokeLinecap="round" />
      <circle r={5} fill="#d9735c" />
    </g>
  ),
  cristal: (
    <g>
      <path d="M0,17 L-15,-4 L-8,-14 H8 L15,-4Z" fill="#8fd3ea" />
      <path d="M0,17 L-6,-4 L0,-14 L6,-4Z" fill="#d5f1f9" />
      <path d="M0,17 L6,-4 H15Z" fill="#5fb3cf" />
      <path d="M-15,-4 L-8,-14 L-6,-4Z" fill="#b5e4f3" />
    </g>
  ),
  cadenas: (
    <g>
      <path d="M-7,-2 V-8 a7,7 0 0 1 14,0 V-2" stroke="#7d8b9e" strokeWidth={4} fill="none" />
      <rect x={-12} y={-3} width={24} height={19} rx={6} fill="#f0c866" />
      <circle cy={5} r={2.8} fill="#8a5d3b" />
      <rect x={-1.2} y={5} width={2.4} height={6} rx={1.2} fill="#8a5d3b" />
    </g>
  ),
  croix: <path d="M-9,-9 L9,9 M9,-9 L-9,9" stroke="currentColor" strokeWidth={4.6} strokeLinecap="round" />,
  retour: <path d="M4,-11 L-7,0 L4,11" stroke="currentColor" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  lune: <path d="M5,-15 A15,15 0 1 0 15,7 A12,12 0 0 1 5,-15Z" fill="#8f9fd0" />,
  peche: (
    <g transform="scale(1.05)">
      <path d="M-16,0 Q-2,-15 13,0 Q-2,15 -16,0Z" fill="#5fb3cf" transform="scale(-1 1)" />
      <path d="M11,0 L19,-8 V8Z" fill="#48869e" />
      <circle cx={-7} cy={-2} r={2} fill="#17313a" />
      <path d="M-1,-6 Q3,0 -1,6" stroke="#d5f1f9" strokeWidth={2} fill="none" />
    </g>
  ),
  marche: (
    <g>
      <path d="M-9,-3 Q0,-22 9,-3" stroke="#a87c50" strokeWidth={3} fill="none" />
      <path d="M-16,-4 H16 L11,15 H-11Z" fill="#dcb27f" />
      <path d="M-14,2 H14 M-13,8 H13 M-6,-4 L-4,15 M6,-4 L4,15" stroke="#b98f63" strokeWidth={1.8} />
    </g>
  ),
  recolte: (
    <g>
      <path d="M0,17 Q-15,10 -13,-6 Q-3,0 0,17 Q3,0 13,-6 Q15,10 0,17Z" fill="#7cc58b" />
      <path d="M0,-18 Q8,-12 6,2 Q4,12 0,14 Q-4,12 -6,2 Q-8,-12 0,-18Z" fill="#f3c74f" />
      <path d="M-5,-7 H5 M-6,-1 H6 M-5,5 H5 M0,-15 V11" stroke="#d2a540" strokeWidth={1.4} />
    </g>
  ),
  lanterne: (
    <g transform="translate(0 1) scale(1.1)">
      <Lanterne allumee />
    </g>
  ),
};
