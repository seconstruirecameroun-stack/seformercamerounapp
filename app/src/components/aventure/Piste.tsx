import { memo, useEffect, useState, type MutableRefObject } from 'react';
import { jouerSon } from '../../lib/sons';
import {
  COEURS,
  MONDES,
  PORTES,
  PORTES_PAR_MONDE,
  avancer,
  distanceDe,
  mondeDe,
  sauter,
  xDeLaPorte,
  xDuBloc,
  type Coureur,
  type Niveau,
} from '../../lib/aventure';
import type { Apparence } from '../avatar/apparence';
import { Fond, PX, cadrer, useTaille } from './Decors';
import { Arrivee, Barriere, Bloc, Cauri, FormeCauri, Pose, Tremplin, Trou } from './Obstacles';
import PersonnageIle, { type Equipement } from '../ile/PersonnageIle';

/**
 * La course : le compteur, la route, le personnage et le doigt qui saute.
 *
 * Seul ce composant se redessine à chaque image. La page autour (questions,
 * classement, notions à reprendre) ne bouge pas pendant qu'on court : les
 * petits téléphones gardent leur souffle pour le jeu.
 */

/** Le personnage ne change pas en courant : seul son emplacement bouge. */
const Personnage = memo(PersonnageIle);

type Props = {
  niveau: Niveau;
  coureur: MutableRefObject<Coureur>;
  coeurs: number;
  /** On court ; sinon la route est arrêtée, le temps d'une question. */
  enCourse: boolean;
  /** Une question est ouverte : elle porte déjà les galets. */
  question: boolean;
  apparence: Apparence;
  equipement: Equipement;
  energie: number;
  onPorte: () => void;
  onArrive: () => void;
  onPause: () => void;
};

export default function Piste({ niveau, coureur, coeurs, enCourse, question, apparence, equipement, energie, onPorte, onArrive, onPause }: Props) {
  const [, setImage] = useState(0);

  // La boucle : le personnage court, et s'arrête aux barrières.
  useEffect(() => {
    if (!enCourse) return;
    let avant = performance.now();
    let id = 0;
    const tour = (t: number) => {
      const dt = Math.max(0, Math.min(0.05, (t - avant) / 1000));
      avant = t;
      const c0 = coureur.current;
      const c = avancer(c0, niveau, dt);
      if (c.cauris > c0.cauris) jouerSon('piece');
      if (c.etat === 'tombe' && c0.etat !== 'tombe') jouerSon('faux');
      // Un rebond : le saut demandé en l'air, ou le tremplin.
      if (c.vy > 0 && c0.vy <= 0) jouerSon('etape');
      coureur.current = c;
      setImage((n) => n + 1);
      if (c.etat === 'porte') return onPorte();
      if (c.etat === 'arrive') return onArrive();
      id = requestAnimationFrame(tour);
    };
    id = requestAnimationFrame(tour);
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enCourse, niveau]);

  // Le saut : un doigt sur l'écran, ou la barre d'espace.
  const saut = () => {
    if (!enCourse) return;
    const c = sauter(coureur.current);
    if (c.vy !== coureur.current.vy) jouerSon('etape');
    coureur.current = c;
  };
  useEffect(() => {
    if (!enCourse) return;
    const touche = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (!e.repeat) saut();
      }
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enCourse]);

  const { ref, l, h } = useTaille<HTMLDivElement>();
  const c = coureur.current;
  const monde = mondeDe(c.x);
  const { echelle: e, fond, solPx, metres } = cadrer(l, h);
  // Le personnage reste à gauche : ce qui compte, c'est ce qui arrive.
  // À la question, la barrière vient au milieu : la croix ne la cache pas.
  const camera = c.x - (question ? metres * 0.47 : Math.max(2.2, Math.min(4, metres * 0.22)));
  const versEcran = (x: number) => (x - camera) * PX * e;
  const visible = (x: number) => x > camera - 4 && x < camera + metres + 3;
  const portes = [];
  for (let n = 1; n <= PORTES; n++) {
    const x = xDeLaPorte(n);
    if (visible(x)) portes.push({ n, x });
  }
  const pose = c.etat === 'tombe' || c.y > 0 ? 'saute' : enCourse && c.etat === 'court' ? 'court' : 'arret';

  return (
    <div
      ref={ref}
      className="absolute inset-0 touch-none overflow-hidden select-none"
      onPointerDown={(ev) => {
        ev.preventDefault();
        saut();
      }}
      role="application"
      aria-label="Touche pour sauter"
    >
      {l > 0 ? (
        <>
          <Fond monde={monde} l={l} h={h} camera={camera} />

          {niveau.obstacles.map((o, i) => {
            if (o.genre === 'porte' || !visible(o.x)) return null;
            if (o.genre === 'cauri' && c.pris.includes(o.x)) return null;
            const x = versEcran(o.genre === 'bloc' ? xDuBloc(o, c.temps) : o.x);
            const y = o.genre === 'cauri' ? solPx - (o.haut ? 1.4 : 0.5) * PX * e : solPx;
            return (
              <Pose key={i} x={x} y={y}>
                {o.genre === 'trou' ? (
                  <Trou largeur={o.largeur} sorte={o.sorte} fond={fond} e={e} />
                ) : o.genre === 'bloc' ? (
                  <Bloc sorte={o.sorte} e={e} />
                ) : o.genre === 'tremplin' ? (
                  <Tremplin e={e} />
                ) : (
                  <Cauri e={e} />
                )}
              </Pose>
            );
          })}

          {portes.map(({ n, x }) => (
            <Pose key={'porte' + n} x={versEcran(x)} y={solPx}>
              <Barriere n={n} ouverte={n <= c.ouvertes} fond={fond} e={e} />
            </Pose>
          ))}

          {visible(niveau.fin) ? (
            <Pose x={versEcran(niveau.fin)} y={solPx}>
              <Arrivee e={e} />
            </Pose>
          ) : null}

          {/* L'ombre reste au sol quand il saute : elle dit où il va retomber. */}
          {c.etat === 'tombe' ? null : (
            <Pose x={versEcran(c.x)} y={solPx}>
              <div className="absolute rounded-[50%] bg-ink" style={{ width: 26 * e, height: 6 * e, left: -13 * e, top: -2 * e, opacity: Math.max(0.06, 0.22 - c.y * 0.06) }} />
            </Pose>
          )}

          {/* Le personnage de l'enfant. */}
          <Pose x={versEcran(c.x)} y={solPx - c.y * PX * e}>
            <svg width={1} height={1} className="absolute top-0 left-0 block overflow-visible" opacity={c.etat === 'trebuche' ? 0.6 : 1}>
              <g transform={`scale(${e * 1.15})`}>
                <Personnage apparence={apparence} equipement={equipement} energie={energie} course={pose} />
              </g>
            </svg>
          </Pose>

          {/* Le nom du monde, seulement quand on y entre. */}
          {enCourse && c.ouvertes % PORTES_PAR_MONDE === 0 && c.ouvertes < PORTES ? (
            <p key={monde} className="annonce pointer-events-none absolute inset-x-0 top-[max(24%,7.5rem)] text-center text-kid-2xl font-bold text-ink">
              {c.etat === 'tombe' ? '' : MONDES[monde].nom}
            </p>
          ) : null}
          {c.etat === 'tombe' || c.etat === 'trebuche' ? (
            <p className="pointer-events-none absolute inset-x-0 top-[34%] text-center">
              <span className="rounded-full bg-white-warm px-5 py-2 text-kid font-bold">{c.etat === 'tombe' ? 'Plouf ! On repart…' : 'Aïe ! On recule…'}</span>
            </p>
          ) : null}
          {enCourse && c.x < 12 ? (
            <p className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
              <span className="rounded-full bg-white-warm px-5 py-2.5 text-kid font-bold">Touche l’écran pour sauter</span>
            </p>
          ) : null}
        </>
      ) : null}

      {/* Le compteur, posé sur le ciel : rien ne vole de place à la route. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 space-y-2 px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between gap-2 text-kid-sm font-semibold">
          <button
            type="button"
            aria-label="Mettre en pause"
            onPointerDown={(ev) => ev.stopPropagation()}
            onClick={onPause}
            className="pointer-events-auto grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-line bg-white-warm shadow-[var(--shadow-tile)]"
          >
            <svg width={22} height={22} viewBox="0 0 22 22" aria-hidden="true">
              <path d="M4,4 L18,18 M18,4 L4,18" stroke="var(--color-ink)" strokeWidth={3.6} strokeLinecap="round" />
            </svg>
          </button>
          <span role="img" aria-label={`${coeurs} cœur${coeurs > 1 ? 's' : ''} sur ${COEURS}`} className="flex h-12 items-center gap-1 rounded-full border-2 border-line bg-white-warm px-3">
            {Array.from({ length: COEURS }, (_, i) => (
              <svg key={i} width={26} height={24} viewBox="0 0 26 24">
                <path d="M13,22 C4,15 1.5,11 1.5,7.5 C1.5,4 4,1.8 7,1.8 C9.6,1.8 11.8,3.2 13,5.6 C14.2,3.2 16.4,1.8 19,1.8 C22,1.8 24.5,4 24.5,7.5 C24.5,11 22,15 13,22Z" fill={i < coeurs ? '#e0453d' : 'var(--color-line)'} />
              </svg>
            ))}
          </span>
          <span className="flex h-12 items-center gap-3 rounded-full border-2 border-line bg-white-warm px-4 tabular-nums">
            <span>{distanceDe(c, niveau)} m</span>
            <span className="flex items-center gap-1" aria-label={`${c.cauris} cauris`}>
              <svg width={20} height={24} viewBox="-10 -12 20 24" aria-hidden="true">
                <FormeCauri />
              </svg>
              {c.cauris}
            </span>
          </span>
        </div>
        {question ? null : (
          <div className="flex justify-center">
            <span className="rounded-full border-2 border-line bg-white-warm px-4 py-2">
              <Galets ouvertes={c.ouvertes} />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/** Les dix barrières du monde où l'on est, en galets : on compte, on ne lit pas un pourcentage. */
export const Galets = memo(function Galets({ ouvertes }: { ouvertes: number }) {
  const monde = Math.min(MONDES.length - 1, Math.floor(ouvertes / PORTES_PAR_MONDE));
  const ici = ouvertes - monde * PORTES_PAR_MONDE;
  return (
    <span role="img" aria-label={`${MONDES[monde].nom} : ${ici} barrières ouvertes sur ${PORTES_PAR_MONDE}`} className="flex items-center gap-1.5">
      {Array.from({ length: PORTES_PAR_MONDE }, (_, i) => (
        <span key={i} className={'block h-4 w-4 rounded-full ' + (i < ici ? 'bg-gold' : i === ici ? 'border-[3px] border-ink bg-white-warm' : 'bg-line')} />
      ))}
    </span>
  );
});

/** La scène arrêtée, en tête de la page d'accueil du jeu. */
export function Vignette({ monde, apparence, equipement, energie, className }: Pick<Props, 'apparence' | 'equipement' | 'energie'> & { monde: number; className: string }) {
  const { ref, l, h } = useTaille<HTMLDivElement>();
  const { echelle: e, fond, solPx, metres } = cadrer(l, h);
  return (
    <div ref={ref} aria-hidden="true" className={'relative w-full overflow-hidden ' + className}>
      {l > 0 ? (
        <>
          <Fond monde={monde} l={l} h={h} camera={1} />
          <Pose x={metres * 0.28 * PX * e} y={solPx}>
            <div className="absolute rounded-[50%] bg-ink/20" style={{ width: 34 * e, height: 8 * e, left: -17 * e, top: -3 * e }} />
            <svg width={1} height={1} className="absolute top-0 left-0 block overflow-visible">
              <g transform={`scale(${e * 1.5})`}>
                <Personnage apparence={apparence} equipement={equipement} energie={energie} course="arret" />
              </g>
            </svg>
          </Pose>
          <Pose x={metres * 0.55 * PX * e} y={solPx}>
            <Bloc sorte={monde === 0 ? 'tronc' : monde === 1 ? 'termitiere' : 'rocher'} e={e} />
          </Pose>
          <Pose x={metres * 0.8 * PX * e} y={solPx}>
            <Barriere n={monde * 10 + 1} ouverte={false} fond={fond} e={e} />
          </Pose>
        </>
      ) : null}
    </div>
  );
}
