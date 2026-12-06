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
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4" role="dialog" aria-label="La pêche">
      <div className="w-full max-w-sm overflow-hidden rounded-[var(--radius-card)] border-2 border-ink bg-white-warm shadow-[var(--shadow-card)]">
        <div className="relative h-48 bg-[linear-gradient(180deg,#bfe6f7_0%,#bfe6f7_38%,#5fb3d9_38%,#2b84b5_100%)]">
          <style>{'@keyframes bouchon{50%{transform:translateY(4px)}}@keyframes plonge{0%,100%{transform:translateY(10px)}50%{transform:translateY(18px)}}'}</style>
          <div className="absolute left-3 top-2 text-kid-xs font-black text-ink">🎣 Encore {restantes} aujourd’hui</div>
          {etat === 'attend' || etat === 'mord' ? (
            <div
              className="absolute left-1/2 top-[38%] -ml-3 text-[28px]"
              style={{ animation: etat === 'mord' ? 'plonge .3s ease-in-out infinite' : 'bouchon 1.4s ease-in-out infinite' }}
            >
              🔴
            </div>
          ) : null}
          {etat === 'pris' && poisson ? <div className="absolute inset-0 grid place-items-center text-[64px]">{poisson.emoji}</div> : null}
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
              className="mt-3 min-h-[64px] w-full rounded-full bg-leaf px-4 text-kid font-black text-white-warm"
            >
              {etat === 'pret' ? 'Lancer la ligne' : 'Relancer'}
            </button>
          ) : (
            <p className="mt-2 text-kid-sm font-bold text-ink-2">Les poissons dorment. Reviens demain !</p>
          )}
          <button type="button" onClick={onFermer} className="mt-2 min-h-[48px] w-full rounded-full border-2 border-line text-kid-sm font-black">
            Ranger la canne
          </button>
        </div>
      </div>
    </div>
  );
}
