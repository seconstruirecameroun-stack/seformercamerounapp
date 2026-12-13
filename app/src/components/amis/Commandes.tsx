import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import Tiroir, { BoutonPrincipal } from '../ile/Tiroir';
import { ErrorNote } from '../ui';
import { requeteSignalements, signaler, type Raison } from '../../lib/amis';
import { CLES_DE_PHRASE, PHRASES, type Phrase } from '../../lib/village';

/** Ce que partagent l'île d'un ami et le grand village : sortir, parler, signaler. */

const TRAIT = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const ROND = 'grid size-14 shrink-0 place-items-center rounded-full bg-white-warm shadow-[var(--shadow-card)]';

export function Retour({ vers, nom }: { vers: string; nom: string }) {
  return (
    <Link to={vers} aria-label={nom} className={ROND}>
      <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" {...TRAIT}>
        <path d="M15 5l-7 7 7 7" />
      </svg>
    </Link>
  );
}

export function BoutonSignaler({ onClick, className = ROND }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label="Signaler un problème" className={className}>
      <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" {...TRAIT}>
        <path d="M6 21V4h11l-2 4 2 4H6" />
      </svg>
    </button>
  );
}

/** La plaque du haut : où je suis. */
export function Plaque({ titre, sous }: { titre: string; sous: string }) {
  return (
    <div className="min-w-0 rounded-[20px] bg-white-warm px-4 py-1.5 text-center shadow-[var(--shadow-card)]">
      <h1 className="truncate text-kid leading-tight font-bold">{titre}</h1>
      <p className="text-kid-xs leading-tight text-ink-2" role="status">{sous}</p>
    </div>
  );
}

export function Phrases({ onDire, className = 'grid-cols-4' }: { onDire: (p: Phrase) => void; className?: string }) {
  return (
    <div role="group" aria-label="Parler" className={'grid gap-2 ' + className}>
      {CLES_DE_PHRASE.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onDire(c)}
          className="tuile min-h-[54px] rounded-full bg-white-warm px-1 text-kid-sm font-bold whitespace-nowrap shadow-[var(--shadow-tile)]"
        >
          {PHRASES[c]}
        </button>
      ))}
    </div>
  );
}

const RAISONS: Array<{ cle: Raison; texte: string }> = [
  { cle: 'embete', texte: 'On m’embête' },
  { cle: 'peur', texte: 'J’ai peur' },
  { cle: 'autre', texte: 'Autre chose' },
];

/**
 * « Signaler » : qui, pourquoi, et c'est tout. Aucun mot à écrire. L'enfant
 * signalé disparaît aussitôt de cet écran, et le parent le lit chez lui.
 */
export function Signaler({
  childId,
  lieu,
  gens,
  onFermer,
}: {
  childId: string;
  lieu: 'ile' | 'village';
  gens: Array<{ fiche: string; nom: string; portrait: ReactNode }>;
  onFermer: () => void;
}) {
  const qc = useQueryClient();
  const [qui, setQui] = useState<{ fiche: string; nom: string } | null>(gens.length === 1 ? gens[0] : null);
  const [etat, setEtat] = useState<'choix' | 'envoi' | 'fait'>('choix');
  const [erreur, setErreur] = useState<unknown>(null);

  async function envoyer(raison: Raison) {
    if (!qui || etat !== 'choix') return;
    setEtat('envoi');
    setErreur(null);
    try {
      await signaler(childId, qui.fiche, lieu, raison);
      setEtat('fait');
      void qc.invalidateQueries({ queryKey: requeteSignalements.queryKey });
    } catch (e) {
      setErreur(e);
      setEtat('choix');
    }
  }

  return (
    <Tiroir
      titre={etat === 'fait' ? 'Merci, tu as bien fait' : qui ? `Que se passe-t-il avec ${qui.nom} ?` : 'Qui t’embête ?'}
      onFermer={onFermer}
      pied={etat === 'fait' ? <BoutonPrincipal onClick={onFermer}>D’accord</BoutonPrincipal> : null}
    >
      {erreur ? <ErrorNote error={erreur} /> : null}
      {etat === 'fait' ? (
        <p className="text-kid leading-snug">Tu ne verras plus {qui?.nom}. Parles-en à ton parent.</p>
      ) : gens.length === 0 ? (
        <p className="text-kid leading-snug">Il n’y a personne d’autre ici. Si quelque chose t’embête, parles-en à ton parent.</p>
      ) : qui ? (
        <div className="grid gap-3">
          {RAISONS.map((r) => (
            <button
              key={r.cle}
              type="button"
              disabled={etat === 'envoi'}
              onClick={() => void envoyer(r.cle)}
              className="tuile min-h-[60px] rounded-full border-2 border-ink bg-white-warm px-5 text-kid font-bold disabled:opacity-60"
            >
              {r.texte}
            </button>
          ))}
        </div>
      ) : (
        <ul className="grid gap-2">
          {gens.map((g) => (
            <li key={g.fiche}>
              <button type="button" onClick={() => setQui(g)} className="tuile flex min-h-[64px] w-full items-center gap-3 rounded-[var(--radius-tile)] bg-sand px-3 text-left text-kid font-bold">
                {g.portrait}
                {g.nom}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Tiroir>
  );
}

/** Une porte fermée : toujours dire pourquoi, et quoi faire. */
export function PorteFermee({ titre, texte, vers, bouton }: { titre: string; texte: string; vers: string; bouton: string }) {
  return (
    <main className="enfant ciel grid min-h-dvh place-items-center p-4">
      <div className="grid w-full max-w-sm justify-items-center gap-3 rounded-[var(--radius-card)] bg-white-warm p-6 text-center shadow-[var(--shadow-card)]">
        <svg viewBox="-20 -58 40 62" className="h-24" aria-hidden="true">
          <path d="M-15,0 V-38 Q-15,-54 0,-54 Q15,-54 15,-38 V0Z" fill="#b5763f" />
          <path d="M-11,0 V-37 Q-11,-50 0,-50 Q11,-50 11,-37 V0Z" fill="#8f5a2e" />
          <circle cx={6.5} cy={-22} r={2.4} fill="#ebbd57" />
        </svg>
        <h1 className="text-kid-lg leading-tight font-bold">{titre}</h1>
        <p className="text-kid-sm leading-snug">{texte}</p>
        <Link to={vers} className="tuile mt-2 grid min-h-[60px] w-full place-items-center rounded-full bg-clay px-5 text-kid font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]">
          {bouton}
        </Link>
      </div>
    </main>
  );
}
