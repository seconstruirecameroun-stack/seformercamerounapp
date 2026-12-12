import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../Logo';
import { verrouiller } from '../PinGate';
import Icone, { type NomIcone } from './Icone';

/**
 * Le cadre de l'espace parent : quatre onglets, et rien d'autre autour.
 *
 * L'ancienne page empilait tout, réglages compris. Un parent y vient pour une
 * chose à la fois : apprendre à s'en servir, ajouter le cours du soir, voir
 * où en est l'enfant, ou régler son compte. Une barre sous le pouce sur le
 * téléphone, une colonne à gauche sur l'ordinateur.
 */

export type Onglet = 'guide' | 'cours' | 'enfants' | 'compte';

const ONGLETS: Array<{ cle: Onglet; nom: string }> = [
  { cle: 'guide', nom: 'Guide' },
  { cle: 'cours', nom: 'Cours' },
  { cle: 'enfants', nom: 'Enfants' },
  { cle: 'compte', nom: 'Compte' },
];

/** Les boutons d'action, quand ce sont des liens. Mêmes formes que Button. */
export const LIEN_PRINCIPAL =
  'tuile inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-clay-dark px-6 ' +
  'text-center font-kid text-lg font-semibold text-white-warm shadow-[0_3px_0_var(--color-ink)] disabled:opacity-50';
export const LIEN_SECOND =
  'tuile inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border-2 border-line ' +
  'bg-white-warm px-6 text-center font-kid text-lg font-semibold text-ink hover:border-ink-2';

export function Titre({ children }: { children: ReactNode }) {
  return <h1 className="font-kid text-kid-xl leading-tight font-semibold text-balance lg:text-kid-2xl">{children}</h1>;
}

export function SousTitre({ children, id }: { children: ReactNode; id?: string }) {
  return <h2 id={id} className="scroll-mt-6 font-kid text-[1.375rem] leading-tight font-semibold">{children}</h2>;
}

/** Les leçons du guide, une barre chacune. */
export function Avancee({ faites, className = '' }: { faites: boolean[]; className?: string }) {
  const n = faites.filter(Boolean).length;
  return (
    <div role="img" aria-label={`${n} leçons faites sur ${faites.length}`} className={'flex gap-1.5 ' + className}>
      {faites.map((f, i) => (
        <span key={i} className={'h-3 flex-1 rounded-full ' + (f ? 'bg-gold' : 'bg-white-warm')} />
      ))}
    </div>
  );
}

export default function Cadre({
  onglet,
  aRelire,
  guide,
  retour,
  ecran,
  nu = false,
  children,
}: {
  onglet: Onglet;
  /** Les leçons qui attendent une relecture : le seul chiffre de la barre. */
  aRelire: number;
  guide: { faites: boolean[]; prochaine: string | null } | null;
  /** Posé sur les écrans où l'on est entré depuis un onglet. */
  retour?: { vers: string; titre: string };
  /** Change à chaque écran : on repart alors du haut de la page. */
  ecran: string;
  /** L'écran porte son propre en-tête : ni barre, ni retour autour de lui. */
  nu?: boolean;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [ecran]);

  // Quitter l'espace parent le referme : sinon le code ne protégerait que la
  // première visite de l'onglet du navigateur.
  const versEnfant = () => {
    verrouiller();
    navigate('/');
  };

  const pastille = (cle: Onglet) =>
    cle === 'cours' && aRelire > 0 ? (
      <span className="grid h-6 min-w-6 place-items-center rounded-full bg-gold px-1.5 text-sm font-bold text-ink">
        {aRelire}
        <span className="sr-only"> à relire</span>
      </span>
    ) : null;

  return (
    <div className="min-h-dvh bg-paper text-ink lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col gap-6 overflow-y-auto border-r border-line bg-white-warm px-5 py-7 lg:flex">
        <Logo />
        <nav aria-label="Espace parent" className="grid gap-1.5">
          {ONGLETS.map(({ cle, nom }) => (
            <Link
              key={cle}
              to={`/parent?onglet=${cle}`}
              aria-current={cle === onglet ? 'page' : undefined}
              className={
                'flex min-h-[52px] items-center gap-3 rounded-full px-4 text-[17px] font-semibold ' +
                (cle === onglet ? 'bg-clay/10 text-clay-dark' : 'hover:bg-paper')
              }
            >
              <Icone nom={cle as NomIcone} />
              <span className="flex-1">{nom}</span>
              {pastille(cle)}
            </Link>
          ))}
        </nav>
        <div className="mt-auto grid gap-4">
          {guide?.prochaine ? (
            <Link to="/parent?onglet=guide" className="tuile grid gap-2.5 rounded-[var(--radius-card)] bg-sky p-4">
              <strong className="font-kid text-lg font-semibold">Votre guide</strong>
              <Avancee faites={guide.faites} />
              <span className="text-base">{guide.prochaine}</span>
            </Link>
          ) : null}
          <button type="button" onClick={versEnfant} className={LIEN_SECOND}>
            Espace enfant
          </button>
        </div>
      </aside>

      <div className="flex min-h-dvh min-w-0 flex-col">
        {nu ? null : retour ? (
          <header className="mx-auto flex w-full max-w-5xl items-center gap-3 px-5 pt-4 lg:px-12 lg:pt-10">
            <Link
              to={retour.vers}
              aria-label="Retour"
              className="tuile grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white-warm"
            >
              <Icone nom="gauche" />
            </Link>
            <span className="text-base font-semibold text-ink-2">{retour.titre}</span>
          </header>
        ) : (
          <header
            className={
              'flex items-center justify-between gap-3 px-5 pt-4 lg:hidden ' + (onglet === 'guide' ? 'bg-sky' : '')
            }
          >
            <Logo taille={36} />
            <button
              type="button"
              onClick={versEnfant}
              className="tuile min-h-11 shrink-0 rounded-full bg-white-warm px-4 text-base font-semibold"
            >
              Espace enfant
            </button>
          </header>
        )}

        <main className="flex-1">{children}</main>

        {/* Pas de barre sur les écrans où l'on est entré : une seule sortie,
            le retour, pour ne pas abandonner un paiement d'un coup de pouce. */}
        {nu || retour ? null : (
          <nav
            aria-label="Espace parent"
            className="sticky bottom-0 z-20 flex border-t border-line bg-white-warm px-2 pt-1.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] lg:hidden"
          >
            {ONGLETS.map(({ cle, nom }) => (
              <Link
                key={cle}
                to={`/parent?onglet=${cle}`}
                aria-current={cle === onglet ? 'page' : undefined}
                className={
                  'relative flex flex-1 flex-col items-center gap-0.5 py-1 text-sm ' +
                  (cle === onglet ? 'font-bold text-clay-dark' : 'font-medium text-ink-2')
                }
              >
                <span className={'rounded-full px-4 py-1 ' + (cle === onglet ? 'bg-clay/10' : '')}>
                  <Icone nom={cle as NomIcone} taille={26} />
                </span>
                {nom}
                {cle === 'cours' && aRelire > 0 ? (
                  <span className="absolute top-0 left-1/2 ml-2">{pastille(cle)}</span>
                ) : null}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
