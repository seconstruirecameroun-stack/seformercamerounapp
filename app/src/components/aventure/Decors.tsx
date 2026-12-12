import { memo, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { CleCircuit } from '../../lib/circuits';

/**
 * Le décor de la course : le ciel, trois plans qui défilent, le sol.
 *
 * Chaque plan est un motif qui se répète, dessiné UNE fois ; ensuite on ne
 * fait que le glisser. Le téléphone déplace une image au lieu de repeindre
 * l'écran soixante fois par seconde : c'est ce qui permet le plein écran sur
 * un petit Android.
 *
 * Le style est celui de DESIGN.md : aplats pastel, pas de contour noir. Plus
 * un plan est loin, plus il est pâle : ce qui est vif se saute.
 */

/** Unités de dessin par mètre. */
export const PX = 36;

/**
 * Le ciel de chaque étape. Le Grand Tour change de pays à chaque étape ; les
 * autres circuits gardent le leur, et c'est la journée qui avance.
 */
const CIELS: Record<CleCircuit, [string, string, string]> = {
  tour: ['linear-gradient(#a9dcec, #e4f5e4 78%)', 'linear-gradient(#ffc98f, #fff0d2 78%)', 'linear-gradient(#a5cdf0, #eaf4fb 78%)'],
  marche: ['linear-gradient(#ffdca3, #fff4dd 78%)', 'linear-gradient(#a9dcec, #fdf3dc 78%)', 'linear-gradient(#ffbf94, #ffe9cf 78%)'],
  contes: ['linear-gradient(#cdd8f6, #f3ecfb 78%)', 'linear-gradient(#d3c2f0, #fae6ee 78%)', 'linear-gradient(#b3abe3, #e6daf6 78%)'],
  plantation: ['linear-gradient(#b9e6e4, #f2f9df 78%)', 'linear-gradient(#a9dcec, #e4f5e4 78%)', 'linear-gradient(#ffd79a, #fdf5d6 78%)'],
  chefferie: ['linear-gradient(#bfe0f2, #fdf0df 78%)', 'linear-gradient(#ffd3a1, #fff1d8 78%)', 'linear-gradient(#f7b59c, #ffe6cd 78%)'],
};

/** Le paysage (CIEL, LOIN, PROCHE, SOL) : trois pour le Grand Tour, un par circuit. */
const PAYSAGE: Record<CleCircuit, (monde: number) => number> = {
  tour: (monde) => monde,
  marche: () => 3,
  contes: () => 4,
  plantation: () => 5,
  chefferie: () => 6,
};

type Cadre = { largeur: number; echelle: number; fond: number };

/** La taille d'un élément, suivie quand l'écran tourne ou que la question s'ouvre. */
export function useTaille<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [taille, setTaille] = useState({ l: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mesurer = () => setTaille({ l: Math.round(el.clientWidth), h: Math.round(el.clientHeight) });
    mesurer();
    const o = new ResizeObserver(mesurer);
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return { ref, ...taille };
}

/** Ce que l'écran montre : l'échelle des dessins, et la hauteur de terre sous les pieds. */
export function cadrer(l: number, h: number) {
  const echelle = Math.max(0.6, Math.min(l / 300, h / 250));
  const fond = Math.max(44, Math.min(190, (h / echelle) * 0.42 - 60));
  return { echelle, fond, solPx: h - fond * echelle, metres: l / echelle / PX };
}

/** Le décor entier, à la position `camera` (en mètres). */
export function Fond({ circuit, monde, l, h, camera }: { circuit: CleCircuit; monde: number; l: number; h: number; camera: number }) {
  const p = PAYSAGE[circuit](monde);
  const { echelle, fond } = cadrer(l, h);
  const cadre: Cadre = { largeur: l, echelle, fond };
  const avance = camera * PX;
  return (
    <div key={circuit + monde} aria-hidden="true" className="apparait absolute inset-0 overflow-hidden" style={{ background: CIELS[circuit][monde] }}>
      <Glisse bas={fond * echelle} x={avance * 0.04} tuile={520} echelle={echelle}>
        <Plan {...cadre} tuile={520} haut={560} bas={0} dessin={CIEL[p]} />
      </Glisse>
      <Glisse bas={fond * echelle} x={avance * 0.12} tuile={480} echelle={echelle}>
        <Plan {...cadre} tuile={480} haut={300} bas={0} dessin={LOIN[p]} />
      </Glisse>
      <Glisse bas={fond * echelle} x={avance * 0.4} tuile={420} echelle={echelle}>
        <Plan {...cadre} tuile={420} haut={260} bas={0} dessin={PROCHE[p]} />
      </Glisse>
      <Glisse bas={0} x={avance} tuile={240} echelle={echelle}>
        <Plan {...cadre} tuile={240} haut={14} bas={fond} dessin={SOL[p]} />
      </Glisse>
    </div>
  );
}

function Glisse({ x, tuile, echelle, bas, children }: { x: number; tuile: number; echelle: number; bas: number; children: ReactNode }) {
  const reste = ((x % tuile) + tuile) % tuile;
  return (
    <div className="absolute left-0 will-change-transform" style={{ bottom: bas, transform: `translate3d(${-reste * echelle}px,0,0)` }}>
      {children}
    </div>
  );
}

const Plan = memo(function Plan({
  largeur,
  echelle,
  fond,
  tuile,
  haut,
  bas,
  dessin: Dessin,
}: Cadre & { tuile: number; haut: number; bas: number; dessin: (p: { fond: number }) => JSX.Element }) {
  // Une répétition de plus que l'écran : il en reste toujours une à droite.
  const n = Math.ceil(largeur / echelle / tuile) + 1;
  return (
    <svg width={n * tuile * echelle} height={(haut + bas) * echelle} viewBox={`0 ${-haut} ${n * tuile} ${haut + bas}`} className="block">
      {Array.from({ length: n + 2 }, (_, k) => (
        <g key={k} transform={`translate(${(k - 1) * tuile} 0)`}>
          <Dessin fond={fond} />
        </g>
      ))}
    </svg>
  );
});

// ── Le ciel ─────────────────────────────────────────────────────────────────

function Nuage({ x, y, t = 1, c = '#ffffff' }: { x: number; y: number; t?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${t})`} fill={c}>
      <rect x={-38} y={-12} width={76} height={20} rx={10} />
      <circle cx={-12} cy={-14} r={15} />
      <circle cx={12} cy={-18} r={19} />
    </g>
  );
}

const CIEL = [
  () => (
    <g opacity={0.85}>
      <Nuage x={90} y={-200} t={0.9} />
      <Nuage x={330} y={-236} t={1.1} />
      <Nuage x={200} y={-330} t={1.3} />
      <Nuage x={440} y={-420} t={1} />
    </g>
  ),
  () => (
    <g>
      <circle cx={330} cy={-190} r={46} fill="#fff3c4" opacity={0.5} />
      <circle cx={330} cy={-190} r={33} fill="#ffe28a" />
      <g opacity={0.7}>
        <Nuage x={110} y={-230} t={0.9} c="#fff6e6" />
        <Nuage x={230} y={-350} t={1.2} c="#fff6e6" />
        <Nuage x={450} y={-430} t={0.9} c="#fff6e6" />
      </g>
      <path d="M180,-206 q6,-7 12,0 q6,-7 12,0 M210,-218 q5,-6 10,0 q5,-6 10,0" stroke="#b98a64" strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  ),
  () => (
    <g opacity={0.95}>
      <Nuage x={70} y={-170} t={1.1} />
      <Nuage x={290} y={-215} t={0.9} />
      <Nuage x={420} y={-300} t={1.4} />
      <Nuage x={160} y={-390} t={1.1} />
    </g>
  ),
  // Le marché : des nuages légers, haut dans le ciel.
  () => (
    <g opacity={0.75}>
      <Nuage x={120} y={-230} t={1} c="#fffaf0" />
      <Nuage x={360} y={-270} t={0.9} c="#fffaf0" />
      <Nuage x={230} y={-380} t={1.3} c="#fffaf0" />
    </g>
  ),
  // L'arbre à contes : la lune et quelques étoiles, même en plein jour.
  () => (
    <g>
      <path d="M352,-236 a30,30 0 1 0 22,50 a25,25 0 1 1 -22,-50Z" fill="#fff6cf" />
      <g fill="#fffbe6">
        {[[60, -250], [140, -206], [214, -290], [290, -340], [430, -300], [470, -190], [100, -370], [400, -420]].map(([x, y], i) => (
          <path key={x} transform={`translate(${x} ${y}) scale(${i % 2 ? 0.7 : 1})`} d="M0,-9 Q1.5,-1.5 9,0 Q1.5,1.5 0,9 Q-1.5,1.5 -9,0 Q-1.5,-1.5 0,-9Z" />
        ))}
      </g>
    </g>
  ),
  // La plantation : de gros nuages de pluie douce.
  () => (
    <g opacity={0.9}>
      <Nuage x={80} y={-210} t={1.2} />
      <Nuage x={270} y={-250} t={0.9} />
      <Nuage x={430} y={-215} t={1} />
      <Nuage x={330} y={-380} t={1.3} />
    </g>
  ),
  // La chefferie : le soleil bas, et des oiseaux.
  () => (
    <g>
      <circle cx={120} cy={-170} r={50} fill="#fff3c4" opacity={0.5} />
      <circle cx={120} cy={-170} r={36} fill="#ffe08a" />
      <g opacity={0.8}>
        <Nuage x={320} y={-240} t={1} c="#fff8ec" />
        <Nuage x={440} y={-340} t={1.2} c="#fff8ec" />
      </g>
      <path d="M224,-190 q6,-7 12,0 q6,-7 12,0 M256,-206 q5,-6 10,0 q5,-6 10,0" stroke="#b98a64" strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  ),
];

// ── Le plan lointain ────────────────────────────────────────────────────────

const LOIN = [
  () => (
    <g>
      <path d="M0,0 V-96 Q60,-150 120,-104 Q170,-160 240,-112 Q300,-168 360,-110 Q420,-146 480,-96 h1 V0Z" fill="#b5dfc6" />
      <path d="M0,0 V-60 Q50,-96 110,-62 Q180,-106 250,-64 Q330,-104 390,-60 Q440,-84 480,-60 h1 V0Z" fill="#9dd2b3" />
    </g>
  ),
  () => (
    <g>
      <path d="M0,0 V-50 Q90,-104 190,-62 Q270,-30 340,-66 Q420,-96 480,-50 h1 V0Z" fill="#f6cd98" />
      <path d="M0,0 V-26 Q120,-58 240,-28 Q360,-4 480,-26 h1 V0Z" fill="#efbf83" />
      {/* Deux cases au loin */}
      {[92, 126].map((x, i) => (
        <g key={x} transform={`translate(${x} ${-38 + i * 4}) scale(${0.9 - i * 0.2})`}>
          <rect x={-12} y={-14} width={24} height={16} rx={2} fill="#e0a56c" />
          <path d="M-18,-13 Q0,-40 18,-13Z" fill="#c98b54" />
          <rect x={-3.5} y={-9} width={7} height={11} rx={3} fill="#a96f42" />
        </g>
      ))}
    </g>
  ),
  () => (
    <g>
      {/* Le mont Cameroun : large, sombre au sommet, ceint de nuages. */}
      <path d="M0,0 Q104,-70 170,-190 Q186,-212 204,-206 Q218,-200 232,-208 Q250,-212 262,-190 Q338,-66 480,0Z" fill="#a9bbd6" />
      <path d="M140,-146 Q160,-174 170,-190 Q186,-212 204,-206 Q218,-200 232,-208 Q250,-212 262,-190 Q274,-170 292,-144 Q268,-156 250,-142 Q232,-160 212,-142 Q190,-160 172,-142 Q156,-152 140,-146Z" fill="#8c9fbf" />
      <g opacity={0.9}>
        <Nuage x={118} y={-104} t={0.8} />
        <Nuage x={318} y={-92} t={0.9} />
      </g>
      <path d="M0,0 V-34 Q80,-70 160,-40 Q260,-14 340,-46 Q420,-70 480,-34 h1 V0Z" fill="#b4cdc0" />
    </g>
  ),
  // Les maisons du quartier, derrière le marché.
  () => (
    <g>
      <path d="M0,0 V-62 Q90,-104 190,-70 T360,-76 T480,-62 h1 V0Z" fill="#f9dcae" />
      {[[34, 46, '#f0c48c'], [96, 60, '#efb98a'], [168, 44, '#f3cc98'], [250, 56, '#efbf8c'], [322, 44, '#f0c48c'], [396, 62, '#efb98a']].map(([x, h, c]) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <rect x={-26} y={-Number(h)} width={52} height={Number(h)} fill={String(c)} />
          <path d={`M-32,${-Number(h)} L-20,${-Number(h) - 16} H20 L32,${-Number(h)}Z`} fill="#dd9f78" />
          <rect x={-16} y={-Number(h) + 12} width={10} height={12} rx={1.5} fill="#fbe6c4" />
          <rect x={6} y={-Number(h) + 12} width={10} height={12} rx={1.5} fill="#fbe6c4" />
        </g>
      ))}
    </g>
  ),
  // Des collines mauves, douces comme une fin de journée.
  () => (
    <g>
      <path d="M0,0 V-92 Q70,-146 150,-104 Q230,-64 310,-112 Q400,-156 480,-92 h1 V0Z" fill="#c9bdec" />
      <path d="M0,0 V-48 Q80,-88 170,-52 Q260,-20 340,-58 Q420,-88 480,-48 h1 V0Z" fill="#b7aae2" />
    </g>
  ),
  // Les rangées de la plantation montent sur la colline.
  () => (
    <g>
      <path d="M0,0 V-84 Q120,-150 240,-100 Q360,-56 480,-84 h1 V0Z" fill="#b9e0b4" />
      <g stroke="#a1d19f" strokeWidth={7} strokeLinecap="round" strokeDasharray="1 15" fill="none">
        <path d="M10,-70 Q120,-128 240,-82 Q360,-42 474,-66" />
        <path d="M10,-48 Q120,-100 240,-60 Q360,-26 474,-44" />
        <path d="M10,-26 Q120,-70 240,-38 Q360,-12 474,-22" />
      </g>
    </g>
  ),
  // Les hauts toits pointus du village, sur la colline rouge.
  () => (
    <g>
      <path d="M0,0 V-56 Q110,-104 230,-66 Q350,-34 480,-56 h1 V0Z" fill="#f3c9a0" />
      {[[70, 0.9], [122, 0.7], [300, 0.75], [356, 1], [412, 0.7]].map(([x, t]) => (
        <g key={x} transform={`translate(${x} ${x < 200 ? -62 : -42}) scale(${t})`}>
          <rect x={-13} y={-18} width={26} height={24} fill="#dfa678" />
          <path d="M-21,-16 Q-8,-34 0,-74 Q8,-34 21,-16Z" fill="#c48a63" />
        </g>
      ))}
    </g>
  ),
];

// ── Le plan proche ──────────────────────────────────────────────────────────

function Arbre({ x, t = 1, clair = false }: { x: number; t?: number; clair?: boolean }) {
  const [a, b, c] = clair ? ['#86cf9b', '#9bdcab', '#72c08b'] : ['#68b985', '#7fc996', '#57a876'];
  return (
    <g transform={`translate(${x} 0) scale(${t})`}>
      <path d="M-9,0 Q-5,-30 -6,-96 H6 Q5,-30 10,0Z" fill="#c3a183" />
      <path d="M-3,-60 L-24,-92 M3,-70 L22,-98" stroke="#c3a183" strokeWidth={5} strokeLinecap="round" />
      <circle cx={-26} cy={-104} r={26} fill={c} />
      <circle cx={26} cy={-108} r={27} fill={c} />
      <circle cx={0} cy={-128} r={34} fill={a} />
      <circle cx={-10} cy={-138} r={18} fill={b} />
      <circle cx={28} cy={-118} r={12} fill={a} />
    </g>
  );
}

function Acacia({ x, t = 1 }: { x: number; t?: number }) {
  return (
    <g transform={`translate(${x} 0) scale(${t})`}>
      <path d="M-5,0 Q-2,-40 -4,-62 L-26,-88 M3,0 Q1,-40 2,-60 L24,-90 M0,-56 L0,-92" stroke="#cda67f" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M-62,-86 Q-54,-112 -12,-110 Q10,-124 36,-110 Q62,-106 66,-86 Q0,-76 -62,-86Z" fill="#a9c074" />
      <path d="M-44,-96 Q-30,-108 -6,-106 Q8,-114 26,-106 Q0,-98 -44,-96Z" fill="#c0d48d" />
    </g>
  );
}

const PROCHE = [
  () => (
    <g>
      <Arbre x={60} t={1.15} />
      <Arbre x={188} t={0.85} clair />
      <Arbre x={318} t={1.3} />
      <g fill="#8fd0a0">
        <circle cx={118} cy={-4} r={20} />
        <circle cx={142} cy={-2} r={15} />
        <circle cx={246} cy={-2} r={17} />
        <circle cx={392} cy={-4} r={22} />
      </g>
    </g>
  ),
  () => (
    <g>
      <Acacia x={96} t={1.2} />
      <Acacia x={322} t={0.9} />
      {/* Hautes herbes */}
      {[20, 176, 214, 250, 400].map((x) => (
        <path key={x} d={`M${x},0 q-8,-16 -12,-24 M${x},0 q0,-18 1,-30 M${x},0 q8,-16 13,-22`} stroke="#d9ae5f" strokeWidth={4} fill="none" strokeLinecap="round" />
      ))}
    </g>
  ),
  () => (
    <g>
      {/* Des buissons pâles, pas des rochers : un rocher du décor passerait pour un obstacle. */}
      <path d="M22,0 Q24,-30 48,-34 Q62,-52 84,-38 Q112,-38 116,0Z" fill="#a3cab0" />
      <path d="M244,0 Q246,-22 266,-26 Q282,-40 298,-26 Q318,-22 320,0Z" fill="#a3cab0" />
      {/* Fougères de montagne */}
      {[150, 206, 366].map((x) => (
        <g key={x} transform={`translate(${x} 0)`} stroke="#8dbb9c" strokeWidth={5} fill="none" strokeLinecap="round">
          <path d="M0,0 q-4,-26 -22,-32 M0,0 q0,-28 2,-42 M0,0 q6,-24 24,-30" />
        </g>
      ))}
    </g>
  ),
  // Des étals pâles, derrière la route.
  () => (
    <g>
      {[[70, '#f3a99b'], [214, '#a5d3b4'], [352, '#f5d083']].map(([x, c]) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-40,0 V-74 M40,0 V-74" stroke="#d9b48c" strokeWidth={5} strokeLinecap="round" />
          <rect x={-42} y={-30} width={84} height={30} rx={3} fill="#e6c39a" />
          {[-28, -14, 0, 14, 28].map((k, i) => (
            <circle key={k} cx={k} cy={-34} r={8} fill={['#f2b27a', '#c9d98c', '#ee9f8d'][i % 3]} />
          ))}
          <path d="M-52,-72 L-40,-98 H40 L52,-72Z" fill="#fff6e6" />
          <path d="M-52,-72 L-40,-98 H-24 L-31.2,-72Z M-10.4,-72 L-8,-98 H8 L10.4,-72Z M31.2,-72 L24,-98 H40 L52,-72Z" fill={String(c)} />
        </g>
      ))}
    </g>
  ),
  // De grands arbres ronds, avec des feuilles de papier qui s'envolent.
  () => (
    <g>
      {[[84, 1.25], [300, 1]].map(([x, t]) => (
        <g key={x} transform={`translate(${x} 0) scale(${t})`}>
          <path d="M-16,0 Q-6,-30 -12,-70 L-34,-96 M14,0 Q6,-34 12,-70 L34,-98 M0,0 V-90" stroke="#b79cb8" strokeWidth={11} strokeLinecap="round" fill="none" />
          <circle cx={-36} cy={-104} r={30} fill="#9cc9b2" />
          <circle cx={36} cy={-106} r={31} fill="#9cc9b2" />
          <circle cx={0} cy={-128} r={40} fill="#b0d8c2" />
        </g>
      ))}
      <g fill="#fffaf0" stroke="#cfc0ea" strokeWidth={1.5}>
        <path d="M176,-92 l18,-7 l5,13 l-18,7z M212,-132 l16,4 l-4,13 l-16,-4z M392,-86 l17,-5 l4,13 l-17,5z M24,-60 l15,5 l-5,12 l-15,-5z" />
      </g>
      <path d="M160,0 Q164,-20 182,-22 Q196,-34 210,-22 Q226,-20 230,0Z M368,0 Q372,-18 388,-20 Q402,-28 414,0Z" fill="#b5d9c3" />
    </g>
  ),
  // Les cacaoyers, leurs cabosses sur le tronc, et un bananier.
  () => (
    <g>
      {[[64, 1.1], [206, 0.9], [388, 1]].map(([x, t]) => (
        <g key={x} transform={`translate(${x} 0) scale(${t})`}>
          <path d="M0,0 V-72 M0,-46 L-24,-78 M0,-52 L24,-82" stroke="#c9a583" strokeWidth={8} strokeLinecap="round" />
          <path d="M-58,-72 Q-50,-108 -14,-108 Q0,-122 16,-108 Q52,-108 58,-72 Q30,-62 0,-70 Q-30,-62 -58,-72Z" fill="#8ecb92" />
          <path d="M-36,-92 Q-20,-108 2,-102 Q-12,-90 -36,-92Z" fill="#a9dba9" />
          <g fill="#efb06a">
            <ellipse cx={-9} cy={-34} rx={5} ry={9} transform="rotate(14 -9 -34)" />
            <ellipse cx={9} cy={-22} rx={5} ry={9} transform="rotate(-14 9 -22)" />
            <ellipse cx={18} cy={-62} rx={5} ry={9} />
          </g>
        </g>
      ))}
      <g transform="translate(298 0)" strokeLinecap="round" fill="none">
        <path d="M0,0 Q-4,-34 0,-66" stroke="#b9cf8e" strokeWidth={11} />
        <path d="M0,-64 Q-30,-96 -52,-62 M0,-64 Q-16,-112 -28,-108 M0,-64 Q16,-114 30,-104 M0,-64 Q32,-92 52,-58" stroke="#9ed39a" strokeWidth={13} />
      </g>
    </g>
  ),
  // Les cases de la chefferie : murs à motifs, toits pointus.
  () => (
    <g>
      {[[92, 1.1], [302, 0.92]].map(([x, t]) => (
        <g key={x} transform={`translate(${x} 0) scale(${t})`}>
          <rect x={-42} y={-58} width={84} height={58} fill="#eec39a" />
          <path d="M-42,-40 l7,-7 l7,7 l7,-7 l7,7 l7,-7 l7,7 l7,-7 l7,7 l7,-7 l7,7 l7,-7 l7,7" stroke="#c98d63" strokeWidth={3} fill="none" strokeLinejoin="round" />
          <rect x={-12} y={-34} width={24} height={34} rx={2} fill="#cf9a70" />
          <path d="M-58,-54 Q-22,-84 0,-152 Q22,-84 58,-54Z" fill="#d5a67a" />
          <path d="M-58,-54 Q-30,-76 -14,-112 Q-18,-76 -24,-54Z" fill="#e2b98f" />
        </g>
      ))}
      {[186, 206, 390].map((x) => (
        <path key={x} d={`M${x},0 V-48 M${x},-48 q-18,-12 -26,2 M${x},-48 q-8,-20 -20,-18 M${x},-48 q8,-20 20,-18 M${x},-48 q18,-12 26,2`} stroke="#b9c98c" strokeWidth={5} fill="none" strokeLinecap="round" />
      ))}
    </g>
  ),
];

// ── Le sol ──────────────────────────────────────────────────────────────────

/** Le dessus du sol, la terre, et ce qu'elle cache : cailloux et racines. */
function Terre({ fond, herbe, herbeClaire, terre, terreSombre, caillou }: { fond: number; herbe: string; herbeClaire: string; terre: string; terreSombre: string; caillou: string }) {
  return (
    <g>
      <rect x={0} y={4} width={241} height={fond} fill={terre} />
      <path d={`M0,${Math.max(58, fond * 0.45)} q60,-14 120,0 t120,0 h1 V${fond + 4} H0Z`} fill={terreSombre} />
      <g fill={caillou}>
        <ellipse cx={40} cy={34} rx={8} ry={5} />
        <ellipse cx={132} cy={28} rx={5} ry={3.5} />
        <ellipse cx={204} cy={40} rx={9} ry={5.5} />
        <ellipse cx={84} cy={92} rx={11} ry={7} />
        <ellipse cx={180} cy={118} rx={8} ry={5} />
        <ellipse cx={26} cy={146} rx={9} ry={6} />
      </g>
      <path d="M0,0 H241 V12 q-10,9 -20,0 q-10,-5 -20,2 q-10,8 -20,0 q-10,9 -20,1 q-10,-6 -20,0 q-10,8 -20,0 q-10,-5 -20,1 q-10,8 -20,0 q-10,-6 -20,0 q-10,8 -20,0 q-10,-5 -20,-2 q-10,4 -21,-2Z" fill={herbe} />
      <rect x={0} y={0} width={241} height={4} fill={herbeClaire} />
    </g>
  );
}

const SOL = [
  ({ fond }: { fond: number }) => (
    <g>
      <g stroke="#58a457" strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M30,1 q-3,-7 -6,-9 M30,1 q1,-8 2,-11 M150,1 q-3,-6 -5,-8 M150,1 q3,-7 5,-9" />
      </g>
      <circle cx={96} cy={-5} r={3.5} fill="#fff6e0" />
      <circle cx={96} cy={-5} r={1.5} fill="#f3b93f" />
      <path d="M96,0 v-3" stroke="#58a457" strokeWidth={2} />
      <Terre fond={fond} herbe="#62b25f" herbeClaire="#86cd7a" terre="#c08d62" terreSombre="#ab7950" caillou="#d7ab80" />
    </g>
  ),
  ({ fond }: { fond: number }) => (
    <g>
      <g stroke="#cf9d46" strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M36,1 q-4,-8 -8,-10 M36,1 q1,-9 1,-12 M36,1 q4,-7 8,-9 M178,1 q-3,-7 -6,-9 M178,1 q2,-8 4,-11" />
      </g>
      <Terre fond={fond} herbe="#dfae55" herbeClaire="#f0cb7c" terre="#cf8f58" terreSombre="#b97a46" caillou="#e3b07c" />
    </g>
  ),
  ({ fond }: { fond: number }) => (
    <g>
      <g stroke="#7fa372" strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M60,1 q-3,-6 -6,-8 M60,1 q2,-8 4,-10 M200,1 q-2,-7 -4,-9 M200,1 q4,-6 7,-8" />
      </g>
      <Terre fond={fond} herbe="#8fb07c" herbeClaire="#b1cc98" terre="#8d8ba0" terreSombre="#777589" caillou="#a9a8ba" />
    </g>
  ),
  // La terre battue du marché.
  ({ fond }: { fond: number }) => (
    <Terre fond={fond} herbe="#e8b878" herbeClaire="#f6d29c" terre="#cf9a62" terreSombre="#ba8550" caillou="#e3b98a" />
  ),
  // La mousse du grand arbre.
  ({ fond }: { fond: number }) => (
    <g>
      <g stroke="#6da98b" strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M44,1 q-3,-7 -6,-9 M44,1 q1,-8 2,-11 M170,1 q-3,-6 -5,-8 M170,1 q3,-7 5,-9" />
      </g>
      <circle cx={110} cy={-5} r={3.5} fill="#f3d6ff" />
      <path d="M110,0 v-3" stroke="#6da98b" strokeWidth={2} />
      <Terre fond={fond} herbe="#7dbb9a" herbeClaire="#a2d6b8" terre="#9a86b8" terreSombre="#8673a6" caillou="#b6a5d0" />
    </g>
  ),
  // La terre grasse de la plantation.
  ({ fond }: { fond: number }) => (
    <g>
      <g stroke="#4f9d55" strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M30,1 q-3,-7 -6,-9 M30,1 q1,-8 2,-11 M196,1 q-3,-6 -5,-8 M196,1 q3,-7 5,-9" />
      </g>
      <Terre fond={fond} herbe="#5fae62" herbeClaire="#8ccf83" terre="#a56a48" terreSombre="#8f5839" caillou="#c18a66" />
    </g>
  ),
  // La terre rouge de la chefferie.
  ({ fond }: { fond: number }) => (
    <g>
      <g stroke="#b99a4c" strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M76,1 q-4,-8 -8,-10 M76,1 q1,-9 1,-12 M76,1 q4,-7 8,-9" />
      </g>
      <Terre fond={fond} herbe="#d98d5f" herbeClaire="#efae81" terre="#b9633f" terreSombre="#a35233" caillou="#d68a64" />
    </g>
  ),
];
