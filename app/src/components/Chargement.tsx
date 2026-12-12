import { useEffect, useRef, useState } from 'react';
import Mascotte from './jeu/Mascotte';
import { jouerSon } from '../lib/sons';

/**
 * L'attente d'une page, qui se joue.
 *
 * Niba trotte, des lettres et des chiffres passent au-dessus de lui : on le
 * touche, il saute et les attrape. Rien à gagner, rien à perdre, et la page
 * n'attend jamais la fin du jeu.
 *
 * Il ne se montre qu'après un quart de seconde. La plupart des pages
 * s'ouvrent plus vite que cela, et un écran d'attente qui clignote donnerait
 * l'impression d'une app lente.
 */
const PASSANTS = [
  { signe: 'A', fond: 'bg-sky', retard: 0 },
  { signe: '7', fond: 'bg-gold', retard: -1.1 },
  { signe: 'é', fond: 'bg-lilac', retard: -2.2 },
];

export default function Chargement({
  label = 'Ça arrive…',
  dansLaPage = false,
}: {
  label?: string;
  /** Vrai quand la page est déjà là et qu'un seul morceau manque. */
  dansLaPage?: boolean;
}) {
  // Chez l'enfant, le ciel est déjà posé : la page neuve s'ouvre dedans, sans éclair blanc.
  const ciel = !dansLaPage && !window.location.pathname.startsWith('/parent');
  const niba = useRef<HTMLSpanElement>(null);
  const passants = useRef<Array<HTMLSpanElement | null>>([]);
  const saut = useRef<Animation | null>(null);
  const suivi = useRef(0);
  const [attrapes, setAttrapes] = useState(0);
  const [lent, setLent] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLent(true), 9000);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(suivi.current);
    };
  }, []);

  function sauter() {
    const n = niba.current;
    if (!n?.animate || saut.current?.playState === 'running') return;
    const a = n.animate(
      [
        { transform: 'translateY(0) scale(1.08, 0.9)', easing: 'cubic-bezier(0.2, 0.7, 0.4, 1)' },
        { transform: 'translateY(-70px) scale(0.97, 1.04)', offset: 0.5, easing: 'cubic-bezier(0.6, 0, 0.8, 0.4)' },
        { transform: 'translateY(0) scale(1.06, 0.93)', offset: 0.92 },
        { transform: 'none' },
      ],
      { duration: 620 },
    );
    saut.current = a;
    const regarder = () => {
      if (a.playState !== 'running') return;
      const b = n.getBoundingClientRect();
      for (const p of passants.current) {
        if (!p || p.dataset.pris) continue;
        const r = p.getBoundingClientRect();
        if (r.right < b.left + 10 || r.left > b.right - 10 || r.bottom < b.top + 6 || r.top > b.bottom) continue;
        p.dataset.pris = 'oui';
        setAttrapes((x) => x + 1);
        jouerSon('piece');
      }
      suivi.current = requestAnimationFrame(regarder);
    };
    suivi.current = requestAnimationFrame(regarder);
  }

  return (
    <div className={'enfant grid place-items-center px-4 font-kid text-ink ' + (ciel ? 'ciel min-h-dvh' : dansLaPage ? 'py-4' : 'min-h-[70dvh]')}>
      <div className="chargement grid w-full max-w-sm justify-items-center">
        <button
          type="button"
          aria-label="Faire sauter Niba"
          onPointerDown={sauter}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') sauter();
          }}
          className="relative block h-44 w-full cursor-pointer touch-manipulation overflow-hidden rounded-[var(--radius-card)] select-none"
        >
          {PASSANTS.map((p, i) => (
            <span
              key={p.signe}
              ref={(e) => {
                passants.current[i] = e;
              }}
              aria-hidden="true"
              onAnimationIteration={(e) => {
                if (e.target === e.currentTarget) delete e.currentTarget.dataset.pris;
              }}
              className="chargement-passant absolute top-4 left-full"
              style={{ animationDelay: `${p.retard}s` }}
            >
              <span className={'grid size-11 place-items-center rounded-2xl text-kid-lg font-bold ' + p.fond}>{p.signe}</span>
            </span>
          ))}
          <span aria-hidden="true" className="chargement-sol absolute inset-x-0 bottom-5 h-1.5" />
          <span ref={niba} className="absolute bottom-6 left-1/2 -ml-9 block origin-bottom">
            <span className="chargement-trot block origin-bottom">
              <Mascotte humeur={attrapes > 0 ? 'fete' : 'content'} taille={72} />
            </span>
          </span>
        </button>
        <p role="status" className="mt-1 text-center text-kid-sm font-bold text-balance">
          {lent ? 'La connexion est lente, mais ça arrive.' : label}
        </p>
        <p className="mt-1 text-center text-kid-xs font-medium text-ink-2">
          {attrapes === 0 ? 'Touche Niba pour le faire sauter !' : attrapes === 1 ? '1 attrapé !' : `${attrapes} attrapés !`}
        </p>
      </div>
    </div>
  );
}
