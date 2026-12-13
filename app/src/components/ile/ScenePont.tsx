import { useEffect, useRef, useState } from 'react';
import { PAROLES, PLANCHES, type CleDeParole, type Planche } from '../../lib/chantier';
import type { Apparence } from '../avatar/apparence';
import { usePersonnage } from '../avatar/personnage';
import { Arbre, Maison } from './Dessins';
import PersonnageIle from './PersonnageIle';

/**
 * Le pont du village, vu de côté : la rive, l'eau, le village en face.
 *
 * Chaque planche porte la couleur de celui qui l'a posée. Ceux qui sont là
 * avancent avec le pont ; les autres dorment sur la rive en attendant.
 */
export type Membre = { id: string; nom: string; present: boolean; apparence?: Apparence };

const COULEURS = ['#b5763f', '#e0ab45', '#8c5a8f', '#4f8f86', '#b9574a'];
export const couleurDe = (equipe: string[], enfant: string) => COULEURS[Math.max(0, equipe.indexOf(enfant)) % COULEURS.length];

const DEBUT = 84;
const PAS = 11.5;
const FIN = DEBUT + PLANCHES * PAS;
const SOL = 138;

export default function ScenePont({
  equipe,
  membres,
  planches,
  paroles,
  className,
}: {
  /** Tous les enfants, toujours dans le même ordre : il donne les couleurs. */
  equipe: string[];
  membres: Membre[];
  planches: Planche[];
  paroles: Map<string, CleDeParole>;
  className?: string;
}) {
  const bout = DEBUT + planches.length * PAS;
  const la = membres.filter((m) => m.present);
  const absents = membres.filter((m) => !m.present);
  return (
    <div className={'relative overflow-hidden bg-sky ' + (className ?? '')}>
      <svg
        viewBox="0 0 390 196"
        preserveAspectRatio="xMidYMax meet"
        className="absolute inset-0 size-full overflow-visible"
        role="img"
        aria-label={`Le pont du village : ${planches.length} planches posées sur ${PLANCHES}`}
      >
        <path d="M-600,120 Q-200,84 0,112 T200,104 T400,108 T1000,112 V150 H-600Z" fill="#a9d9b8" />
        <rect x={-600} y={148} width={1600} height={60} fill="#6fb9d8" />
        <path d="M112,168 q7,-6 14,0 t14,0 M208,182 q7,-6 14,0 t14,0 M262,165 q6,-5 12,0" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={2.5} strokeLinecap="round" fill="none" />
        {/* Les deux rives */}
        <path d={`M-600,${SOL} H${DEBUT - 4} q4,30 -14,58 H-600Z`} fill="#8cc79a" />
        <path d={`M-600,${SOL + 9} H${DEBUT - 3} q3,24 -15,49 H-600Z`} fill="#c99f6b" />
        <path d={`M1000,${SOL} H${FIN + 4} q-4,30 14,58 H1000Z`} fill="#8cc79a" />
        <path d={`M1000,${SOL + 9} H${FIN + 3} q-3,24 15,49 H1000Z`} fill="#c99f6b" />
        <g transform={`translate(358 ${SOL - 6}) scale(1.5)`}>
          <Maison rang={2} />
        </g>
        {/* Les pieux et la corde : le pont se devine avant d'être fait. */}
        <path
          d={[0, 5, 10, 15, 20].map((i) => `M${DEBUT + i * PAS},${SOL - 22} V${i % 20 ? 172 : SOL + 4}`).join(' ')}
          stroke="#7a5230"
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path d={`M${DEBUT},${SOL - 20}` + ` q${2.5 * PAS},12 ${5 * PAS},0`.repeat(4)} fill="none" stroke="#e9d3a6" strokeWidth={3} />
        {Array.from({ length: PLANCHES }, (_, i) => {
          const p = planches[i];
          const x = DEBUT + i * PAS;
          return p ? (
            <rect key={`p${i}`} className="monte" x={x + 0.6} y={SOL - 2} width={PAS - 1.2} height={10} rx={2} fill={couleurDe(equipe, p.enfant)} stroke="#00000030" />
          ) : (
            <rect key={`v${i}`} x={x + 1.4} y={SOL - 1} width={PAS - 2.8} height={8} rx={2} fill="#ffffff40" stroke="#4d6f77" strokeWidth={1.2} strokeDasharray="3 2.4" />
          );
        })}
        <g transform={`translate(-14 ${SOL - 2}) scale(1.4)`}>
          <Arbre zone="village" n={1} />
        </g>
        {absents.map((m, i) => (
          <Ouvrier key={m.id} membre={m} couleur={couleurDe(equipe, m.id)} x={24 + i * Math.min(26, 40 / Math.max(1, absents.length - 1))} />
        ))}
        {la.map((m, i) => (
          <Ouvrier key={m.id} membre={m} couleur={couleurDe(equipe, m.id)} x={Math.max(DEBUT - 18 - i * 14, bout - 10 - i * 34)} parole={paroles.get(m.id)} />
        ))}
      </svg>
    </div>
  );
}

function Ouvrier({ membre, couleur, x, parole }: { membre: Membre; couleur: string; x: number; parole?: CleDeParole }) {
  const { calcul, reglages } = usePersonnage(membre.id);
  // Il marche le temps d'aller à sa nouvelle place.
  const [marche, setMarche] = useState(false);
  const avant = useRef(x);
  useEffect(() => {
    if (avant.current === x) return;
    avant.current = x;
    setMarche(true);
    const t = setTimeout(() => setMarche(false), 800);
    return () => clearTimeout(t);
  }, [x]);
  const texte = parole ? PAROLES[parole] : null;
  const large = texte ? texte.length * 9.5 + 22 : 0;
  // La bulle reste dans l'image, et à gauche du bouton de retour.
  const decalage = Math.min(Math.max(0, large / 2 + 6 - x), 314 - large / 2 - x);
  return (
    <g style={{ transform: `translate(${x}px, ${SOL - 2}px)`, transition: 'transform 800ms var(--ease-out-quint)' }}>
      <g transform="scale(1.25)">
        <PersonnageIle
          apparence={membre.apparence ?? reglages.apparence}
          equipement={calcul?.porte ?? {}}
          energie={membre.present ? 100 : (calcul?.energie ?? 100)}
          dort={!membre.present}
          marche={marche}
        />
      </g>
      {/* La couleur de ses planches : on sait qui est qui. */}
      {texte ? null : <path d="M0,-76 l-6,-8 a6.500,6.500 0 1 1 12,0z" fill={couleur} stroke="#fffdf8" strokeWidth={2} />}
      {texte ? (
        <g transform={`translate(${decalage} -84)`}>
          <g className="monte">
            <rect x={-large / 2} y={-16} width={large} height={30} rx={15} fill="#fffdf8" stroke="#00000018" />
            <text y={5.5} textAnchor="middle" fontSize={17} fontWeight={700} fill="#0d343c">
              {texte}
            </text>
          </g>
        </g>
      ) : null}
    </g>
  );
}
