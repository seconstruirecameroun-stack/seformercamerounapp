import { memo, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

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

const CIELS = [
  'linear-gradient(#a9dcec, #e4f5e4 78%)',
  'linear-gradient(#ffc98f, #fff0d2 78%)',
  'linear-gradient(#a5cdf0, #eaf4fb 78%)',
];

type Cadre = { monde: number; largeur: number; echelle: number; fond: number };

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
export function Fond({ monde, l, h, camera }: { monde: number; l: number; h: number; camera: number }) {
  const { echelle, fond } = cadrer(l, h);
  const cadre: Cadre = { monde, largeur: l, echelle, fond };
  const avance = camera * PX;
  return (
    <div key={monde} aria-hidden="true" className="apparait absolute inset-0 overflow-hidden" style={{ background: CIELS[monde] }}>
      <Glisse bas={fond * echelle} x={avance * 0.04} tuile={520} echelle={echelle}>
        <Plan {...cadre} tuile={520} haut={560} bas={0} dessin={CIEL[monde]} />
      </Glisse>
      <Glisse bas={fond * echelle} x={avance * 0.12} tuile={480} echelle={echelle}>
        <Plan {...cadre} tuile={480} haut={300} bas={0} dessin={LOIN[monde]} />
      </Glisse>
      <Glisse bas={fond * echelle} x={avance * 0.4} tuile={420} echelle={echelle}>
        <Plan {...cadre} tuile={420} haut={260} bas={0} dessin={PROCHE[monde]} />
      </Glisse>
      <Glisse bas={0} x={avance} tuile={240} echelle={echelle}>
        <Plan {...cadre} tuile={240} haut={14} bas={fond} dessin={SOL[monde]} />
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
];
