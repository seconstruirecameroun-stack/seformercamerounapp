import { useEffect, useRef, useState, type ReactNode } from 'react';
import ItemPlayer, { type Reponse } from './items/ItemPlayer';
import type { ItemRow } from '../types/db';

/**
 * Une question ouverte sous une scène de jeu : la course, le pont du village.
 *
 * Elle s'ouvre sous la scène quand le téléphone est debout, à côté quand il
 * est couché. Le résultat et la suite tiennent toujours en bas, sous le pouce.
 */
export default function PanneauQuestion({
  label,
  titre,
  aCote,
  cours,
  item,
  rang,
  corrige,
  onRepondre,
  verdict,
  suite,
  onSuite,
}: {
  label: string;
  titre: string;
  aCote?: ReactNode;
  /** De quel cours vient la question. */
  cours?: { titre: string; matiere: string; date: string | null };
  item: ItemRow;
  rang: number | null;
  corrige: Reponse | null;
  onRepondre: (r: Reponse) => void;
  verdict: string;
  suite: string;
  onSuite: () => void;
}) {
  // La correction s'ouvre en bas : la bonne réponse doit rester sous les yeux.
  const fiche = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (corrige) fiche.current?.querySelector('.border-leaf')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [corrige]);
  // Une réponse sous le bord de l'écran, ça se dit : répondre sans l'avoir vue serait injuste.
  const [cachees, setCachees] = useState(false);
  useEffect(() => {
    const el = fiche.current;
    if (!el) return setCachees(false);
    const voir = () => setCachees(el.scrollHeight - el.scrollTop - el.clientHeight > 30);
    voir();
    const o = new ResizeObserver(voir);
    o.observe(el);
    if (el.firstElementChild) o.observe(el.firstElementChild);
    el.addEventListener('scroll', voir, { passive: true });
    return () => {
      o.disconnect();
      el.removeEventListener('scroll', voir);
    };
  }, [item.id]);

  return (
    <section
      aria-label={label}
      className="surgit flex min-h-0 flex-1 flex-col bg-white-warm landscape:w-[54%] landscape:max-w-[680px] landscape:flex-none"
    >
      <div ref={fiche} key={item.id} className="question-aventure min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-3 pb-4 sm:px-8 sm:pt-6">
        <div className="mx-auto max-w-2xl">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="text-kid-sm font-semibold">{titre}</p>
            {aCote}
          </div>
          {/* De quel cours vient la question : la matière, le titre, le jour. */}
          {cours ? (
            <p className="mt-1.5 mb-3 rounded-2xl bg-sand px-3 py-1.5 text-kid-xs sm:mb-4 sm:px-4 sm:py-2 leading-snug font-medium">
              {cours.matiere} · <b className="font-semibold">« {cours.titre} »</b>
              {cours.date ? <span className="text-ink-2"> · cours du {jourDuCours(cours.date)}</span> : null}
            </p>
          ) : null}
          <ItemPlayer item={item} rang={rang} verrouille={corrige !== null} onRepondre={onRepondre} />
        </div>
      </div>
      {cachees && !corrige ? (
        <button
          type="button"
          onClick={() => fiche.current?.scrollBy({ top: 260, behavior: 'smooth' })}
          className="min-h-14 shrink-0 bg-sand text-kid-sm font-semibold"
        >
          Voir la suite ↓
        </button>
      ) : null}
      {corrige ? (
        <div
          role="status"
          className={'monte shrink-0 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8 ' + (corrige.correct ? 'bg-mint' : 'bg-sand')}
        >
          <div className="mx-auto max-w-2xl [@media(max-height:500px)]:flex [@media(max-height:500px)]:items-center [@media(max-height:500px)]:gap-4">
            <div className="max-h-[22dvh] overflow-y-auto [@media(max-height:500px)]:flex-1">
              <p className="text-kid font-bold">{verdict}</p>
              {item.explain ? <p className="mt-0.5 text-kid-sm leading-snug font-medium">{item.explain}</p> : null}
            </div>
            <button
              type="button"
              onClick={onSuite}
              className="mt-3 min-h-[60px] w-full rounded-full bg-clay [@media(max-height:500px)]:mt-0 [@media(max-height:500px)]:flex-1 px-4 text-kid font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
            >
              {suite}
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

/** « 19 novembre » : le jour du cours, comme le maître l'a donné. */
function jourDuCours(iso: string): string {
  const [, m, j] = iso.slice(0, 10).split('-').map(Number);
  const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  return `${j} ${mois[m - 1] ?? ''}`;
}
