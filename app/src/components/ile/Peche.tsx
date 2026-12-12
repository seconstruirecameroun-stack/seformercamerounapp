import { useEffect, useRef, useState } from 'react';
import { jouerSon } from '../../lib/sons';
import { tirerPoisson, type Poisson } from '../../lib/activites';

/**
 * La pêche : on lance, on attend que le bouchon plonge, on tire vite.
 *
 * Trop tôt, le poisson a peur ; trop tard, il est parti. Le jeu demande de
 * l'attention, pas de la chance seule. Il se ferme si le ticket finit.
 */
type Etat = 'pret' | 'attend' | 'mord' | 'pris' | 'rate' | 'tot';

export default function Peche({
  restantes,
  peutJouer,
  onPris,
  onFermer,
}: {
  restantes: number;
  peutJouer: boolean;
  onPris: (p: Poisson) => void;
  onFermer: () => void;
}) {
  const [etat, setEtat] = useState<Etat>('pret');
  const [poisson, setPoisson] = useState<Poisson | null>(null);
  const minuteur = useRef<number | null>(null);

  const arreter = () => {
    if (minuteur.current) window.clearTimeout(minuteur.current);
    minuteur.current = null;
  };
  useEffect(() => arreter, []);
  useEffect(() => {
    if (!peutJouer) {
      arreter();
      onFermer();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [peutJouer]);

  function lancer() {
    if (restantes <= 0) return;
    arreter();
    setEtat('attend');
    jouerSon('piece');
    minuteur.current = window.setTimeout(() => {
      setEtat('mord');
      jouerSon('etape');
      // Le poisson ne reste pas : une seconde et quart pour tirer.
      minuteur.current = window.setTimeout(() => setEtat('rate'), 1250);
    }, 1500 + Math.random() * 3000);
  }

  function tirer() {
    if (etat === 'attend') {
      arreter();
      setEtat('tot');
      return jouerSon('faux');
    }
    if (etat !== 'mord') return;
    arreter();
    const p = tirerPoisson(Math.random());
    setPoisson(p);
    setEtat('pris');
    onPris(p);
    jouerSon(p.cle === 'dore' ? 'coffre' : 'fete');
  }

  const titre: Record<Etat, string> = {
    pret: 'Lance ta ligne !',
    attend: 'Chut… attends que ça morde…',
    mord: 'ÇA MORD ! TIRE !',
    pris: poisson ? `Tu as pêché ${poisson.nom} ${poisson.emoji}` : '',
    rate: 'Trop tard, il est parti…',
    tot: 'Trop tôt ! Le poisson a eu peur.',
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/45 p-4" role="dialog" aria-label="La pêche">
      <div className="w-full max-w-md overflow-hidden rounded-[var(--radius-card)] bg-white-warm text-ink shadow-[var(--shadow-card)]">
        <div className="relative h-52">
          <svg viewBox="0 0 360 208" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
            <rect width={360} height={90} fill="#cdebf5" />
            <path d="M220,84 Q270,46 330,84Z M20,84 Q54,62 96,84Z" fill="#9ed3b4" />
            <rect y={82} width={360} height={130} fill="#8fd3ea" />
            <path d="M0,112 q30,-8 60,0 t60,0 t60,0 t60,0 t60,0 t60,0 V210 H0Z" fill="#74c0dc" />
            <path d="M0,160 q30,-8 60,0 t60,0 t60,0 t60,0 t60,0 t60,0 V210 H0Z" fill="#5fb0d0" />
            <path d="M-6,200 Q40,90 150,24" stroke="#a87c50" strokeWidth={7} fill="none" strokeLinecap="round" />
            {etat === 'pris' ? null : <path d={`M150,24 Q186,50 186,${etat === 'attend' || etat === 'mord' ? 118 : 70}`} stroke="#ffffff" strokeWidth={1.8} fill="none" />}
          </svg>
          <p className="absolute left-3 top-3 rounded-full bg-white-warm/95 px-3 py-0.5 text-kid-xs font-bold text-ink">Encore {restantes} aujourd’hui</p>
          {etat === 'attend' || etat === 'mord' ? (
            <div className={'absolute left-[51.6%] top-[53%] -ml-4 ' + (etat === 'mord' ? 'bouchon-plonge' : 'bouchon-flotte')}>
              <svg viewBox="-16 -18 32 36" className="block w-8" aria-hidden="true">
                <ellipse cy={8} rx={15} ry={4.5} fill="#ffffff" opacity={0.6} />
                <path d="M-8,4 a8,8 0 0 1 16,0 q0,6 -8,6 q-8,0 -8,-6Z" fill="#fffaf2" />
                <path d="M-8,3 a8,9 0 0 1 16,0Z" fill="#d9735c" />
                <path d="M0,-6 V-14" stroke="#d9735c" strokeWidth={2.6} strokeLinecap="round" />
              </svg>
            </div>
          ) : null}
          {etat === 'pris' && poisson ? <div className="absolute inset-0 grid place-items-center text-[72px]">{poisson.emoji}</div> : null}
        </div>
        <div className="p-4 text-center">
          <p className={'text-kid-lg font-black ' + (etat === 'mord' ? 'text-clay-dark' : '')}>{titre[etat]}</p>
          {etat === 'attend' || etat === 'mord' ? (
            <button
              type="button"
              onClick={tirer}
              className="mt-3 min-h-[64px] w-full rounded-full bg-clay px-4 text-kid font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
            >
              Tirer !
            </button>
          ) : restantes > 0 ? (
            <button
              type="button"
              onClick={lancer}
              className="mt-3 min-h-[64px] w-full rounded-full bg-clay px-4 text-kid font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
            >
              {etat === 'pret' ? 'Lancer la ligne' : 'Relancer'}
            </button>
          ) : (
            <p className="mt-2 text-kid-sm font-bold text-ink-2">Les poissons dorment. Reviens demain !</p>
          )}
          <button type="button" onClick={onFermer} className="mt-3 min-h-[54px] w-full rounded-full border-2 border-line text-kid-sm font-black">
            Ranger la canne
          </button>
        </div>
      </div>
    </div>
  );
}
