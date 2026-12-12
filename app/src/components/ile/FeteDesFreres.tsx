import { useEffect } from 'react';
import { jouerSon } from '../../lib/sons';
import { tresorDuPalier, type DefiDesFreres } from '../../lib/archipel';
import { Confettis } from '../jeu/Coffre';
import { TresorPose } from './Dessins';

/**
 * La fête des frères : promise toutes les cinq lanternes allumées à deux, elle
 * a enfin lieu. Elle se montre une fois par palier, au retour sur l'île, et
 * dit le trésor que chacun gagne. Plusieurs paliers passés pendant
 * l'absence se fêtent ensemble.
 */
export default function FeteDesFreres({
  frere,
  defi,
  fetes,
  onVu,
}: {
  frere: string;
  defi: DefiDesFreres;
  /** Les numéros des fêtes à montrer. */
  fetes: number[];
  onVu: () => void;
}) {
  useEffect(() => {
    jouerSon('coffre');
  }, []);
  const tresors = fetes.map(tresorDuPalier);
  const plusieurs = fetes.length > 1;
  return (
    <div className="fixed inset-0 z-50 grid grid-rows-[minmax(0,1fr)] place-items-center bg-ink/45 p-5" role="dialog" aria-modal="true" aria-label="La fête des frères">
      <Confettis nombre={40} />
      <section className="surgit flex max-h-full w-full max-w-sm flex-col overflow-hidden rounded-[var(--radius-card)] bg-white-warm p-5 text-ink text-center shadow-[var(--shadow-card)]">
        <div className="min-h-0 overflow-y-auto overscroll-contain">
        <svg viewBox="-30 -64 60 70" className="mx-auto h-28 shrink-0 [@media(max-height:500px)]:hidden" aria-hidden="true">
          <TresorPose cle={tresors[0].cle} emoji={tresors[0].emoji} />
        </svg>
        <p className="mt-2 text-kid font-bold text-clay-dark">La fête des frères !</p>
        <p className="mt-1 text-kid-lg font-black leading-snug">
          Avec {frere}, vous avez allumé {defi.ensemble} lanternes de novembre.
        </p>
        <p className="mt-2 text-kid-sm font-bold leading-snug">
          {plusieurs
            ? `${fetes.length} fêtes d’un coup : vous gagnez chacun ${fetes.length} trésors !`
            : `C’est la fête n°${fetes[0]} : vous gagnez chacun un trésor !`}
        </p>
        <ul className="mt-3 space-y-1.5">
          {tresors.map((t) => (
            <li key={t.cle} className="rounded-full bg-sand px-3 py-2 text-kid-sm font-black">
              {t.nom.charAt(0).toUpperCase() + t.nom.slice(1)}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-kid-xs font-bold text-ink-2">
          {plusieurs ? 'Ils t’attendent' : 'Il t’attend'} dans « Mes trésors » : pose-{plusieurs ? 'les' : 'le'} sur ton île.
        </p>
        </div>
        <button
          type="button"
          onClick={onVu}
          className="mt-4 min-h-[60px] w-full shrink-0 rounded-full bg-clay px-4 text-kid font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
        >
          Super !
        </button>
      </section>
    </div>
  );
}
