import { useState } from 'react';
import type { ClassRow } from '../../types/db';

const SYSTEMES = [
  ['francophone', 'Francophone'],
  ['anglophone', 'Anglophone'],
] as const;

/** La classe, en pastilles : douze niveaux, montrés six par six. */
export default function ChoixClasse({
  classes,
  valeur,
  onChange,
}: {
  classes: ClassRow[];
  valeur: string;
  onChange: (id: string) => void;
}) {
  const [systeme, setSysteme] = useState<string>(classes.find((c) => c.id === valeur)?.subsystem ?? 'francophone');
  const pastille = (actif: boolean) =>
    'tuile min-h-[54px] rounded-2xl border-2 px-2 text-[17px] font-bold ' +
    (actif ? 'border-ink bg-gold/30' : 'border-line bg-white-warm hover:border-ink-2');

  return (
    <div className="grid gap-4">
      <div role="group" aria-label="Son école" className="grid gap-2">
        <p className="text-base font-bold">Son école est</p>
        <div className="grid grid-cols-2 gap-2">
          {SYSTEMES.map(([cle, nom]) => (
            <button
              key={cle}
              type="button"
              aria-pressed={systeme === cle}
              onClick={() => {
                if (cle === systeme) return;
                setSysteme(cle);
                onChange('');
              }}
              className={pastille(systeme === cle)}
            >
              {nom}
            </button>
          ))}
        </div>
      </div>
      <div role="group" aria-label="Sa classe" className="grid gap-2">
        <p className="text-base font-bold">Sa classe</p>
        <div className="grid grid-cols-3 gap-2">
          {classes
            .filter((c) => c.subsystem === systeme)
            .sort((a, b) => a.rank - b.rank)
            .map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={valeur === c.id}
                onClick={() => onChange(c.id)}
                className={pastille(valeur === c.id)}
              >
                {c.code}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
