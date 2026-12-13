import { memo, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Position } from '../../lib/ile';
import type { Ici } from '../../lib/salle';
import { COTE, PLAN, arriveeDe, cheminAuVillage, marchableAuVillage, type Equipement } from '../../lib/village';
import type { Apparence } from '../avatar/apparence';
import { useTaille } from '../aventure/Decors';
import { Arbre, Bateau, Bibliotheque, Maison } from './Dessins';
import { Bulle, VAGUES } from './Bulle';
import PersonnageIle from './PersonnageIle';
import { H, W, caseSous, ecran } from './Terrain';

/**
 * Le grand village : un seul endroit, le même pour tous.
 *
 * Le même dessin et le même geste que sur l'île : on touche, on y marche. Le
 * décor se dessine une fois. Chaque promeneur refait son chemin tout seul, à
 * partir d'un seul message : d'où il part, où il va.
 */

const PAS = 230;
const GLISSE = `transform ${PAS + 30}ms linear`;
/** Le monde, en unités de dessin, avec la place des toits au-dessus. */
const CADRE = { x: -COTE * (W / 2) - 30, y: -120, l: COTE * W + 60, h: COTE * H + 170 };

export type Promeneur = {
  cle: string;
  nom: string;
  /** Un ami ou un frère : son vrai prénom, et un point vert. */
  ami: boolean;
  apparence: Apparence;
  equipement: Equipement;
  ici: Ici | null;
  phrase: string | null;
};

const losange = `0,${-H / 2 - 0.4} ${W / 2 + 0.6},0 0,${H / 2 + 0.4} ${-W / 2 - 0.6},0`;

const Sol = memo(function Sol() {
  return (
    <svg aria-hidden="true" viewBox={`${CADRE.x} ${CADRE.y} ${CADRE.l} ${CADRE.h}`} className="pointer-events-none absolute inset-0 size-full">
      {/* L'épaisseur du sol, au bord de la mer. */}
      {PLAN.flatMap((l, y) => [...l].map((c, x) => ({ c, x, y }))).map(({ c, x, y }) => {
        if ('~b'.includes(c)) return null;
        const o = ecran({ x, y });
        return <polygon key={'b' + x + '-' + y} points={losange} transform={`translate(${o.x} ${o.y + 10})`} fill="#c9a66b" />;
      })}
      {PLAN.flatMap((l, y) => [...l].map((c, x) => ({ c, x, y }))).map(({ c, x, y }) => {
        if ('~b'.includes(c)) return null;
        const o = ecran({ x, y });
        const pair = (x + y) % 2 === 0;
        const sable = c === ':' || c === 'B';
        return (
          <polygon key={x + '-' + y} points={losange} transform={`translate(${o.x} ${o.y})`} fill={sable ? (pair ? '#f1dcb0' : '#ecd5a6') : pair ? '#a9dba0' : '#a1d598'} />
        );
      })}
    </svg>
  );
});

const Etal = ({ c }: { c: string }) => (
  <g>
    <ellipse cx={0} cy={4} rx={28} ry={10} fill="#1c3b45" opacity={0.13} />
    <path d="M-22,0 V-34 M22,0 V-34" stroke="#7a5230" strokeWidth={3.6} />
    <rect x={-23} y={-16} width={46} height={17} rx={3} fill="#c99f6b" />
    {['#e2672f', '#f2c23e', '#5aa05f', '#d7443a'].map((f, i) => (
      <circle key={f} cx={-15 + i * 10} cy={-18} r={5.2} fill={f} />
    ))}
    <path d="M-28,-32 L-20,-47 H20 L28,-32Z" fill={c} />
    {[-17, -2, 13].map((x) => (
      <path key={x} d={`M${x},-47 h7 l2,15 h-9.5z`} fill="#fffdf8" opacity={0.85} />
    ))}
  </g>
);

const Baobab = () => (
  <g>
    <ellipse cx={0} cy={4} rx={40} ry={14} fill="#1c3b45" opacity={0.13} />
    <path d="M-13,4 C-8,-18 -13,-34 -24,-50 L-12,-46 L-5,-58 L4,-46 L16,-58 L15,-46 L26,-48 C13,-32 9,-16 14,4Z" fill="#96683f" />
    <path d="M14,4 C9,-16 13,-32 26,-48 L15,-46 L10,-30 Q4,-12 6,5Z" fill="#7f5633" />
    <g fill="#68b985">
      <ellipse cx={-24} cy={-62} rx={25} ry={17} />
      <ellipse cx={24} cy={-62} rx={26} ry={17} />
    </g>
    <ellipse cx={0} cy={-74} rx={33} ry={21} fill="#86cf9b" />
    <ellipse cx={-12} cy={-82} rx={16} ry={8} fill="#a0dcae" />
  </g>
);

/** Le dessin d'une case debout, sa taille, et ce qu'elle dit quand on la touche. */
function decor(c: string, n: number): { dessin: ReactNode; e: number; dit: string | null } | null {
  switch (c) {
    case 'M': return { dessin: <Maison rang={2 + (n % 2)} n={n} />, e: 1.25, dit: 'C’est une maison du village.' };
    case 't': return { dessin: <Arbre zone="village" n={n} />, e: 1.15, dit: null };
    case 'B': return { dessin: <Baobab />, e: 1.3, dit: 'Le baobab : on se retrouve ici !' };
    case 'E': return { dessin: <Etal c={['#d7443a', '#2f6db5', '#8b5cf6'][n % 3]} />, e: 1.1, dit: 'Le marché sent bon les mangues.' };
    case 'L': return { dessin: <Bibliotheque />, e: 1.4, dit: 'La bibliothèque : chut, on lit !' };
    case 'b': return { dessin: <Bateau />, e: 1.3, dit: 'Le bateau de l’Archipel.' };
    default: return null;
  }
}
const DECORS = PLAN.flatMap((l, y) => [...l].map((c, x) => ({ x, y, ...decor(c, (x * 7 + y * 13) % 24) }))).filter((d) => d.dessin) as Array<{ x: number; y: number; dessin: ReactNode; e: number; dit: string | null }>;

const devant = (p: Position) => (p.x + p.y) * 10;
const placeDe = (p: Position, z: number, ecart = SUR_PLACE) => {
  const o = ecran(p);
  return `translate3d(${(o.x + ecart.x - CADRE.x) * z}px, ${(o.y + ecart.y - CADRE.y) * z}px, 0)`;
};
const SUR_PLACE = { x: 0, y: 0 };
/** Chaque enfant se tient un peu à côté du milieu de sa case : deux sur la même case se voient tous les deux. */
function ecartDe(cle: string) {
  let n = 0;
  for (const c of cle) n = (n * 31 + c.charCodeAt(0)) >>> 0;
  return { x: (n % 2 ? 1 : -1) * (15 + (n % 5)), y: ((n >> 3) % 7) - 3 };
}

const Decor = memo(function Decor({ z }: { z: number }) {
  return (
    <>
      {DECORS.map((d) => (
        <div key={d.x + '-' + d.y} aria-hidden="true" className="pointer-events-none absolute left-0 top-0" style={{ transform: placeDe(d, z), zIndex: devant(d) }}>
          <svg viewBox="-60 -110 120 130" className="absolute overflow-visible" style={{ left: -60 * d.e * z, top: -110 * d.e * z, width: 120 * d.e * z, height: 130 * d.e * z }}>
            {d.dessin}
          </svg>
        </div>
      ))}
    </>
  );
});

/** Suivre une route, une case à la fois. */
function useMarche(depart: Position) {
  const [pos, setPos] = useState(depart);
  const [route, setRoute] = useState<Position[]>([]);
  const [gauche, setGauche] = useState(false);
  useEffect(() => {
    if (!route.length) return;
    const t = setTimeout(() => {
      const dx = ecran(route[0]).x - ecran(pos).x;
      if (dx) setGauche(dx < 0);
      setPos(route[0]);
      setRoute(route.slice(1));
    }, PAS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);
  return { pos, setPos, route, setRoute, gauche, marche: route.length > 0 };
}

function Silhouette({
  z, pos, gauche, marche, apparence, equipement, etiquette, phrase, estMoi = false, onToucher, nom, ecart,
}: {
  z: number; pos: Position; gauche: boolean; marche: boolean; apparence: Apparence; equipement: Equipement; etiquette: ReactNode; phrase: string | null;
  estMoi?: boolean; onToucher?: () => void; nom: string; ecart?: Position;
}) {
  const lieu = { transform: placeDe(pos, z, ecart), transition: marche ? GLISSE : undefined };
  return (
    <>
      <div className="pointer-events-none absolute left-0 top-0 will-change-transform" style={{ ...lieu, zIndex: devant(pos) + (estMoi ? 2 : 1) }}>
        <svg viewBox="-30 -66 60 72" className="absolute block overflow-visible" style={{ left: -33 * z, top: -72.6 * z, width: 66 * z, height: 79.2 * z }} aria-hidden="true">
          <ellipse cx={1} cy={2} rx={12} ry={5} fill="#1c3b45" opacity={0.18} />
          <g transform={gauche ? 'scale(-1 1)' : undefined}>
            <PersonnageIle apparence={apparence} equipement={equipement} energie={100} course={marche ? 'court' : undefined} />
          </g>
        </svg>
      </div>
      {/* Le nom et la phrase passent au-dessus des toits. Le mien est sur ma tête, celui des
          autres à leurs pieds : côte à côte, ils se lisent tous les deux. */}
      <div className="pointer-events-none absolute left-0 top-0" style={{ ...lieu, zIndex: 1000 + devant(pos) + (phrase ? 500 : 0) }}>
        <div className="absolute grid -translate-x-1/2 justify-items-center gap-1" style={{ bottom: 64 * z }}>
          {phrase ? <Bulle texte={phrase} /> : null}
          {onToucher ? null : etiquette}
        </div>
        {onToucher ? (
          <button
            type="button"
            onPointerUp={(e) => e.stopPropagation()}
            onClick={onToucher}
            aria-label={`Voir ${nom}`}
            className="pointer-events-auto absolute grid min-h-[54px] w-max -translate-x-1/2 content-start"
            style={{ top: 7 * z }}
          >
            {etiquette}
          </button>
        ) : null}
      </div>
    </>
  );
}

/** Un autre enfant : il refait sur ce téléphone le chemin qu'il a annoncé. */
function Autre({ p, z, onToucher }: { p: Promeneur; z: number; onToucher: () => void }) {
  const m = useMarche(p.ici?.pos ?? arriveeDe(p.cle));
  const { setPos, setRoute } = m;
  const ecart = useMemo(() => ecartDe(p.cle), [p.cle]);
  const ou = useRef(m.pos);
  ou.current = m.pos;
  const ici = p.ici;
  useEffect(() => {
    if (!ici) return;
    // Il vient de partir d'ici à peu près : il continue d'où on le voit. Sinon, il se remet à sa vraie place.
    const loin = Math.abs(ou.current.x - ici.pos.x) + Math.abs(ou.current.y - ici.pos.y) > 4;
    const de = loin ? ici.pos : ou.current;
    if (!marchableAuVillage(de)) return;
    if (loin) setPos(de);
    setRoute(cheminAuVillage(de, ici.vers) ?? []);
  }, [ici, setPos, setRoute]);
  return (
    <Silhouette
      z={z} pos={m.pos} gauche={m.gauche} marche={m.marche} apparence={p.apparence} equipement={p.equipement} phrase={p.phrase} onToucher={onToucher} nom={p.nom} ecart={ecart}
      etiquette={
        <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white-warm/95 px-3 py-0.5 text-kid-xs font-bold text-ink shadow-[var(--shadow-tile)]">
          {p.ami ? <span className="size-2.5 rounded-full bg-leaf" /> : null}
          {p.nom}
        </span>
      }
    />
  );
}

export default function SceneVillage({
  moi,
  autres,
  onBouge,
  onToucher,
  marges,
  className = '',
}: {
  moi: { cle: string; apparence: Apparence; equipement: Equipement; phrase: string | null };
  autres: Promeneur[];
  onBouge: (pos: Position, vers: Position, marche: boolean) => void;
  onToucher: (p: Promeneur) => void;
  marges: { haut: number; bas: number };
  className?: string;
}) {
  const depart = useMemo(() => arriveeDe(moi.cle), [moi.cle]);
  const m = useMarche(depart);
  const [message, setMessage] = useState<string | null>('Touche un endroit pour y marcher.');
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(null), 4500);
    return () => clearTimeout(t);
  }, [message]);

  const { ref, l, h } = useTaille<HTMLDivElement>();
  const z = Math.min(2, Math.max(1.35, Math.min(l, h) / 300));
  const o = ecran(m.pos);
  const libre = { l, h: h - marges.haut - marges.bas };
  // La caméra suit, sans montrer plus de mer qu'il n'en faut.
  const borner = (v: number, demi: number, min: number, max: number) => (max - min <= 2 * demi ? (min + max) / 2 : Math.max(min + demi, Math.min(max - demi, v)));
  const vue = {
    x: borner(o.x, libre.l / 2 / z, CADRE.x - 10, CADRE.x + CADRE.l + 10),
    y: borner(o.y - 22, libre.h / 2 / z, CADRE.y, CADRE.y + CADRE.h + 10),
  };
  const cam = { x: Math.round(l / 2 - (vue.x - CADRE.x) * z), y: Math.round(marges.haut + libre.h / 2 - (vue.y - CADRE.y) * z) };

  const onBougeRef = useRef(onBouge);
  onBougeRef.current = onBouge;
  const but = useRef(depart);
  // Le départ d'une marche est annoncé une fois ; l'arrivée aussi, pour ceux qui entrent après.
  useEffect(() => {
    onBougeRef.current(m.pos, m.marche ? but.current : m.pos, m.marche);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m.marche]);

  function aller(p: Position) {
    const route = cheminAuVillage(m.pos, p);
    if (!route) return setMessage(PLAN[p.y]?.[p.x] === '~' || !PLAN[p.y]?.[p.x] ? 'La mer est trop profonde ici.' : 'Tu ne peux pas aller là.');
    but.current = p;
    m.setRoute(route);
    if (m.marche) onBougeRef.current(m.pos, p, true);
    setMessage(null);
  }
  function toucher(e: React.PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    const u = { x: (e.clientX - r.left - cam.x) / z + CADRE.x, y: (e.clientY - r.top - cam.y) / z + CADRE.y };
    // Ce qui est debout se touche par le haut aussi.
    const d = [...DECORS].reverse().find((t) => t.dit && Math.abs(u.x - ecran(t).x) < 24 * t.e && u.y > ecran(t).y - 46 * t.e && u.y < ecran(t).y + 6);
    if (d) return setMessage(d.dit);
    aller(caseSous(u.x, u.y));
  }
  function clavier(e: React.KeyboardEvent) {
    const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (!d || e.target !== e.currentTarget || m.marche) return;
    e.preventDefault();
    const p = { x: m.pos.x + d[0], y: m.pos.y + d[1] };
    if (marchableAuVillage(p)) aller(p);
  }

  return (
    <div
      ref={ref}
      tabIndex={0}
      role="application"
      aria-label="Le grand village : touche un endroit pour y marcher"
      className={'relative touch-manipulation select-none overflow-hidden bg-[#8fd3ea] outline-none focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-ink ' + className}
      onPointerUp={toucher}
      onKeyDown={clavier}
    >
      {l > 0 ? (
        <div
          className="absolute left-0 top-0 will-change-transform"
          style={{ width: CADRE.l * z, height: CADRE.h * z, transform: `translate3d(${cam.x}px, ${cam.y}px, 0)`, transition: m.marche ? GLISSE : 'transform 420ms var(--ease-out-quint)' }}
        >
          <div aria-hidden="true" className="ile-vagues pointer-events-none absolute" style={{ inset: -700 * z, backgroundImage: VAGUES, backgroundSize: `${190 * z}px ${120 * z}px` }} />
          <Sol />
          <Decor z={z} />
          {autres.map((p) => (
            <Autre key={p.cle} p={p} z={z} onToucher={() => onToucher(p)} />
          ))}
          <Silhouette
            z={z} pos={m.pos} gauche={m.gauche} marche={m.marche} apparence={moi.apparence} equipement={moi.equipement} phrase={moi.phrase} estMoi nom="toi"
            etiquette={<span className="whitespace-nowrap rounded-full bg-ink px-3.5 py-0.5 text-kid-xs font-bold text-white-warm">Toi</span>}
          />
        </div>
      ) : null}
      {message ? (
        <p
          key={message}
          role="status"
          className="ile-monte pointer-events-none absolute inset-x-3 z-10 mx-auto w-fit max-w-md rounded-[var(--radius-card)] bg-white-warm px-4 py-2.5 text-center text-kid-sm leading-snug font-bold shadow-[var(--shadow-card)]"
          style={{ bottom: marges.bas + 10 }}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
