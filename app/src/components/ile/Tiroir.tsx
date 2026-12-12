import { useEffect, useRef, type ReactNode } from 'react';
import { Icone } from './Dessins';

/**
 * Un tiroir par-dessus la carte : il monte du bas quand l'écran est debout,
 * il s'ouvre à droite quand il est couché. La carte reste visible derrière,
 * et la toucher le referme.
 */
export default function Tiroir({ titre, onFermer, pied, children }: { titre: string; onFermer: () => void; /** Le bouton principal : il reste en vue quand le contenu défile. */ pied?: ReactNode; children: ReactNode }) {
  const fermer = useRef<HTMLButtonElement>(null);
  const onFermerRef = useRef(onFermer);
  onFermerRef.current = onFermer;
  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null;
    fermer.current?.focus();
    const touche = (e: KeyboardEvent) => e.key === 'Escape' && onFermerRef.current();
    window.addEventListener('keydown', touche);
    return () => {
      window.removeEventListener('keydown', touche);
      avant?.focus?.();
    };
  }, []);
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-ink/30 landscape:items-stretch landscape:justify-end" onClick={onFermer}>
      <section
        role="dialog"
        aria-modal="true"
        aria-label={titre}
        onClick={(e) => e.stopPropagation()}
        className="ile-monte flex max-h-[82dvh] w-full max-w-xl flex-col rounded-t-[28px] bg-white-warm text-ink shadow-[var(--shadow-card)] landscape:max-h-none landscape:w-[min(27rem,62vw)] landscape:rounded-l-[28px] landscape:rounded-tr-none"
      >
        <header className="flex items-center justify-between gap-3 px-5 pb-2 pt-4">
          <h2 className="text-kid-lg font-bold leading-tight">{titre}</h2>
          <button ref={fermer} type="button" onClick={onFermer} aria-label="Fermer" className="grid size-[54px] shrink-0 place-items-center rounded-full bg-sand">
            <Icone nom="croix" taille={26} />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5">{children}</div>
        {pied ? <div className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-1">{pied}</div> : null}
      </section>
    </div>
  );
}

export function BoutonPrincipal({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="min-h-[60px] w-full rounded-full bg-clay px-5 text-kid font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]">
      {children}
    </button>
  );
}
