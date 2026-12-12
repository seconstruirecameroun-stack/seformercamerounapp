import { useState } from 'react';
import type { ItemRow } from '../../types/db';
import ItemPlayer from '../items/ItemPlayer';
import Mascotte from '../jeu/Mascotte';
import { LIEN_PRINCIPAL } from '../parent/Cadre';
import { BoutonRond } from './Ecran';

/** Jouer la leçon à la place de l'enfant. Rien ne s'enregistre. */
export default function Essai({ items, rang, onFermer }: { items: ItemRow[]; rang: number | null; onFermer: () => void }) {
  const [i, setI] = useState(0);
  const [juste, setJuste] = useState<boolean | null>(null);
  const item = items[i];
  const derniere = i >= items.length - 1;
  return (
    <div role="dialog" aria-modal="true" aria-label="Essai" className="fixed inset-0 z-50 overflow-y-auto bg-sky text-ink">
      <div className="mx-auto flex min-h-full w-full max-w-lg flex-col gap-5 px-5 pt-5 pb-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-kid text-lg font-semibold">
            Essai, question {i + 1} sur {items.length} : rien n’est compté
          </span>
          <BoutonRond nom="croix" label="Quitter l’essai" onClick={onFermer} />
        </div>
        <div className="flex justify-center">
          <Mascotte humeur={juste ? 'fete' : 'content'} taille={88} />
        </div>
        <div>
          <ItemPlayer
            key={item.id}
            item={item}
            rang={rang}
            verrouille={juste !== null}
            onRepondre={(r) => setJuste(r.correct)}
          />
        </div>
        <div aria-live="polite" className="grid gap-1 text-center text-[17px]">
          {juste === null ? null : <strong className="font-kid text-xl">{juste ? 'Bravo !' : 'Pas tout à fait.'}</strong>}
          {juste !== null && item.explain ? <span>{item.explain}</span> : null}
        </div>
        <div className="mt-auto grid gap-2.5">
          {derniere ? null : (
            <button
              type="button"
              onClick={() => {
                setI(i + 1);
                setJuste(null);
              }}
              className={LIEN_PRINCIPAL}
            >
              {juste === null ? 'Passer cette question' : 'Question suivante'}
            </button>
          )}
          <button
            type="button"
            onClick={onFermer}
            className={derniere ? LIEN_PRINCIPAL : 'min-h-12 text-base font-bold'}
          >
            Retour aux questions
          </button>
        </div>
      </div>
    </div>
  );
}
