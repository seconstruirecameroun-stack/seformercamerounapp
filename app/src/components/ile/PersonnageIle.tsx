import type { Emplacement, ObjetPossede } from '../../lib/avatar';
import type { Apparence } from '../avatar/apparence';

/**
 * Le personnage de l'enfant sur l'île : le même que dans sa page
 * personnage — sa peau, ses habits, ses cheveux, et ce qu'il a gagné —
 * mais à plat et tout petit, pour tenir sur une case.
 *
 * Chaque objet gagné se voit : la capuche, la cape, les ailes, le bébé lion
 * qui le suit. Un objet légendaire éteint (énergie trop basse) se dessine
 * en gris, comme dans sa page. Et quand son énergie est basse, il bâille :
 * l'enfant voit sur l'île ce que le travail lui rend.
 */

export type Equipement = Partial<Record<Emplacement, ObjetPossede>>;

const OR = '#f5b335';

export default function PersonnageIle({
  apparence,
  equipement,
  energie,
  marche = false,
  dort = false,
  course,
}: {
  apparence: Apparence;
  equipement: Equipement;
  energie: number;
  marche?: boolean;
  dort?: boolean;
  /** Dans la grande aventure : il est tourné vers la route, et ses jambes et ses bras courent. */
  course?: 'court' | 'saute' | 'arret';
}) {
  const id = (e: Emplacement) => equipement[e]?.id;
  const gris = (e: Emplacement) => (equipement[e]?.eteint ? '#9ca3af' : undefined);
  const corps = id('corps');
  const haut = corps === 'maillot' ? '#2f7d32' : corps === 'armure' ? '#94a3b8' : corps === 'tenue-or' ? gris('corps') ?? OR : apparence.haut;
  const fatigue = !dort && energie <= 60;
  const aura = id('aura');
  const auraCouleur = aura === 'flammes' ? '#f97316' : aura === 'eclairs' ? '#38bdf8' : aura === 'arc-en-ciel' ? '#c084fc' : null;

  return (
    <g>
      <style>{'@keyframes ile-sautille{50%{transform:translateY(-3px)}}@keyframes ile-foulee{from{transform:rotate(38deg)}to{transform:rotate(-38deg)}}@keyframes ile-aura{50%{opacity:.25}}@keyframes ile-baille{50%{transform:scaleY(1.6)}}'}</style>
      {course ? null : <ellipse cx={0} cy={2} rx={10} ry={4} fill="#00000025" />}
      {auraCouleur ? <ellipse cx={0} cy={-22} rx={17} ry={26} fill={auraCouleur} opacity={0.45} style={{ animation: 'ile-aura 1.4s ease-in-out infinite' }} /> : null}
      <Compagnon id={id('compagnon')} />
      <g style={marche ? { animation: 'ile-sautille 0.21s ease-in-out infinite' } : undefined}>
        <Dos id={id('dos')} gris={gris('dos')} />
        {/* Les jambes et les pieds */}
        {course ? <Bras pose={course} cote={1} haut={haut} peau={apparence.peau} /> : null}
        {course ? (
          <>
            <Jambe pose={course} cote={1} bas={apparence.bas} pied={piedDe(id('pieds'))} />
            <Jambe pose={course} cote={-1} bas={apparence.bas} pied={piedDe(id('pieds'))} />
          </>
        ) : (
          <>
        <rect x={-6} y={-13} width={5} height={13} rx={2} fill={apparence.bas} />
        <rect x={1} y={-13} width={5} height={13} rx={2} fill={apparence.bas} />
        {id('pieds') ? (
          <>
            <rect x={-7.5} y={-3} width={7} height={4} rx={2} fill={id('pieds') === 'bottes' ? '#facc15' : '#f8fafc'} stroke="#00000030" />
            <rect x={0.5} y={-3} width={7} height={4} rx={2} fill={id('pieds') === 'bottes' ? '#facc15' : '#f8fafc'} stroke="#00000030" />
          </>
        ) : null}
          </>
        )}
        {/* Le corps */}
        <rect x={-9} y={-30} width={18} height={19} rx={5} fill={haut} stroke="#00000020" />
        {corps === 'maillot' ? <rect x={-9} y={-24} width={18} height={3} fill="#facc15" /> : null}
        {id('accessoire') === 'chaine-or' ? <path d="M-5,-29 q5,7 10,0" stroke={gris('accessoire') ?? OR} strokeWidth={1.6} fill="none" /> : null}
        {id('accessoire') === 'bandouliere' || id('accessoire') === 'bretelles' ? <line x1={-8} y1={-29} x2={8} y2={-13} stroke="#141416" strokeWidth={2} /> : null}
        <Main id={id('main')} gris={gris('main')} />
        {course ? <Bras pose={course} cote={-1} haut={haut} peau={apparence.peau} /> : null}
        {/* La tête */}
        <circle cx={0} cy={-38} r={9} fill={apparence.peau} />
        {id('tete') !== 'capuche' ? <path d="M-10,-39 q1,-12 10,-12 q10,0 10,12 q-4,-6 -10,-6 q-6,0 -10,6z" fill={apparence.cheveux} /> : null}
        <g transform={course ? 'translate(2.5 0)' : undefined}>
          <Visage dort={dort} fatigue={fatigue} />
          <Lunettes id={id('visage')} />
        </g>
        <Tete id={id('tete')} gris={gris('tete')} haut={apparence.haut} />
        {dort || fatigue ? (
          <text x={10} y={-50} fontSize={11} fontWeight={900} fill="#2f6db5">{dort ? 'z z' : 'z'}</text>
        ) : null}
      </g>
    </g>
  );
}

function piedDe(id?: string): string {
  return id === 'bottes' ? '#facc15' : id ? '#f8fafc' : '#4a3226';
}

/** Une jambe qui court : elle tourne à la hanche. */
function Jambe({ pose, cote, bas, pied }: { pose: 'court' | 'saute' | 'arret'; cote: 1 | -1; bas: string; pied: string }) {
  const x = cote * 2.5;
  return (
    <g
      style={{
        transformOrigin: `${x}px -13px`,
        transform: pose === 'saute' ? `rotate(${cote * -32}deg)` : undefined,
        animation: pose === 'court' ? `ile-foulee 0.19s ease-in-out ${cote > 0 ? '0s' : '-0.19s'} infinite alternate` : undefined,
      }}
    >
      <rect x={x - 2.8} y={-15} width={5.6} height={14} rx={2.6} fill={bas} />
      <rect x={x - 3} y={-4} width={8.5} height={4.5} rx={2.2} fill={pied} />
    </g>
  );
}

/** Un bras qui balance à l'opposé des jambes ; en l'air, les deux se lèvent. */
function Bras({ pose, cote, haut, peau }: { pose: 'court' | 'saute' | 'arret'; cote: 1 | -1; haut: string; peau: string }) {
  const x = cote * 7.5;
  return (
    <g
      style={{
        transformOrigin: `${x}px -27px`,
        transform: pose === 'saute' ? `rotate(${cote * -125}deg)` : undefined,
        animation: pose === 'court' ? `ile-foulee 0.19s ease-in-out ${cote > 0 ? '-0.19s' : '0s'} infinite alternate` : undefined,
      }}
    >
      <rect x={x - 2.6} y={-29} width={5.2} height={12} rx={2.6} fill={haut} stroke="#00000020" strokeWidth={0.8} />
      <circle cx={x} cy={-16.5} r={2.8} fill={peau} />
    </g>
  );
}

function Visage({ dort, fatigue }: { dort: boolean; fatigue: boolean }) {
  if (dort) return <path d="M-5,-37 h3 M2,-37 h3" stroke="#14100d" strokeWidth={1.5} />;
  return (
    <>
      {fatigue ? (
        <path d="M-5,-38 q1.5,1.5 3,0 M2,-38 q1.5,1.5 3,0" stroke="#14100d" strokeWidth={1.4} fill="none" />
      ) : (
        <>
          <circle cx={-3.5} cy={-38} r={1.4} fill="#14100d" />
          <circle cx={3.5} cy={-38} r={1.4} fill="#14100d" />
        </>
      )}
      {fatigue ? (
        <ellipse cx={0} cy={-33.5} rx={1.6} ry={1.4} fill="#3b1d12" style={{ transformOrigin: '0 -33.5px', animation: 'ile-baille 2.2s ease-in-out infinite' }} />
      ) : (
        <path d="M-3,-34 q3,2.5 6,0" stroke="#14100d" strokeWidth={1.3} fill="none" />
      )}
    </>
  );
}

function Tete({ id, gris, haut }: { id?: string; gris?: string; haut: string }) {
  switch (id) {
    case 'casquette':
      return <path d="M-9,-42 q0,-9 9,-9 q9,0 9,9 z M5,-43 h8 v2 h-8z" fill="#d7443a" />;
    case 'bandeau':
      return <rect x={-9.5} y={-45} width={19} height={3.5} rx={1.5} fill="#ef4444" />;
    case 'chapeau':
      return (
        <g fill="#a16207">
          <ellipse cx={0} cy={-44} rx={14} ry={3} />
          <path d="M-7,-44 q0,-9 7,-9 q7,0 7,9z" />
        </g>
      );
    case 'capuche':
      return (
        <g fill={haut} stroke="#00000025">
          <path d="M-11,-36 q0,-17 11,-17 q11,0 11,17 q-3,-9 -11,-9 q-8,0 -11,9z" />
          <circle cx={-7} cy={-51} r={3.5} />
          <circle cx={7} cy={-51} r={3.5} />
        </g>
      );
    case 'couronne':
      return <path d="M-8,-46 l2,-8 l3,5 l3,-7 l3,7 l3,-5 l2,8z" fill={gris ?? OR} stroke="#00000025" />;
    default:
      return null;
  }
}

function Lunettes({ id }: { id?: string }) {
  if (id === 'lunettes')
    return (
      <g fill="none" stroke="#141416" strokeWidth={1.1}>
        <circle cx={-3.5} cy={-38} r={2.8} />
        <circle cx={3.5} cy={-38} r={2.8} />
      </g>
    );
  if (id === 'lunettes-soleil') return <path d="M-7,-40 h5.5 v3 q-2.7,2 -5.5,0z M1.5,-40 h5.5 v3 q-2.7,2 -5.5,0z M-1.5,-39 h3" fill="#141416" stroke="#141416" />;
  if (id === 'cache-cou') return <rect x={-8} y={-32} width={16} height={4} rx={2} fill="#141416" />;
  return null;
}

function Dos({ id, gris }: { id?: string; gris?: string }) {
  switch (id) {
    case 'sac':
      return <rect x={-12} y={-29} width={7} height={13} rx={3} fill="#b45309" />;
    case 'cape':
      return <path d="M-8,-30 h16 l4,26 h-24z" fill="#b91c1c" />;
    case 'ailes':
    case 'ailes-or': {
      const c = id === 'ailes' ? '#f8fafc' : gris ?? OR;
      return (
        <g fill={c} stroke="#00000020">
          <path d="M-7,-26 q-16,-14 -18,2 q8,-2 18,4z" />
          <path d="M7,-26 q16,-14 18,2 q-8,-2 -18,4z" />
        </g>
      );
    }
    default:
      return null;
  }
}

function Main({ id, gris }: { id?: string; gris?: string }) {
  if (id === 'livre') return <rect x={8} y={-20} width={7} height={9} rx={1} fill="#7c3aed" stroke="#00000030" />;
  if (id === 'trophee') return <path d="M8,-22 h8 v3 q0,4 -4,4 q-4,0 -4,-4z M11,-15 h2 v3 h-2z M9,-12 h6 v2 h-6z" fill={gris ?? OR} />;
  return null;
}

function Compagnon({ id }: { id?: string }) {
  if (id === 'balle') return <circle cx={14} cy={-3} r={4} fill="#ef4444" stroke="#ffffff" strokeWidth={1} />;
  if (id === 'etoile') return <path d="M16,-34 l2,5 l5,0 l-4,3 l2,5 l-5,-3 l-5,3 l2,-5 l-4,-3 l5,0z" fill={OR} />;
  if (id === 'lionceau')
    return (
      <g>
        <circle cx={16} cy={-6} r={7} fill="#b45309" />
        <circle cx={16} cy={-6} r={4.6} fill="#f59e0b" />
        <circle cx={14.5} cy={-7} r={0.9} fill="#141416" />
        <circle cx={17.5} cy={-7} r={0.9} fill="#141416" />
      </g>
    );
  return null;
}
