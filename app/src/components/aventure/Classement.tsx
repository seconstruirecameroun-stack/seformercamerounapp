import { classement, debutDeSemaine } from '../../lib/aventure';
import type { CleCircuit } from '../../lib/circuits';
import type { Parcours } from './donnees';

/** Le classement de la semaine sur un circuit, entre frères : il repart à zéro chaque lundi. */
export default function Classement({ titre, circuit, parcours, noms, childId }: { titre: string; circuit: CleCircuit; parcours: Parcours[]; noms: Map<string, string>; childId: string }) {
  const tableau = classement(parcours.filter((p) => p.circuit === circuit), debutDeSemaine(new Date()), [...noms.keys()]);
  return (
    <section className="rounded-[var(--radius-card)] border border-line bg-white-warm p-5">
      <h2 className="text-kid-lg leading-tight font-bold">{titre}</h2>
      <ol className="mt-3 space-y-2">
        {tableau.map((l, i) => (
          <li
            key={l.child_id}
            className={'flex min-h-[54px] items-center gap-3 rounded-2xl border-2 px-3 py-2 ' + (l.child_id === childId ? 'border-ink bg-gold/30' : 'border-line')}
          >
            <span className="w-7 text-center text-kid-lg font-bold">{l.distance === 0 ? '·' : i + 1}</span>
            <span className="min-w-0 flex-1 truncate text-kid font-bold">{noms.get(l.child_id)}</span>
            <span className="text-kid font-bold tabular-nums">{l.distance} m</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-kid-xs font-medium text-ink-2">Chacun répond aux questions de sa classe. On repart à zéro lundi.</p>
    </section>
  );
}
