import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { Compte } from '../../lib/compte';
import { setCurrentChildId } from '../../lib/childSession';
import { envoyerPages } from '../../lib/envois';
import { Titre } from '../../components/parent/Cadre';
import { Entete, Page } from '../../components/cours/Ecran';
import Photos from '../../components/cours/Photos';
import Preparation from '../../components/cours/Preparation';
import Relecture from '../../components/cours/Relecture';
import { Limite } from './Cours';
import type { EnfantDuParent } from './ParentSpace';

/**
 * Un cours, de la photo à la publication.
 *
 * Chaque écran a son adresse : on peut quitter n'importe lequel, y revenir,
 * ou photographier le cours suivant pendant que celui-ci se prépare.
 */
export const ECRANS_DE_COURS = ['ajouter', 'preparation', 'relire'] as const;
export type EcranDeCours = (typeof ECRANS_DE_COURS)[number];

const VERS = '/parent?onglet=cours';
const DERNIER = 'klassamy.dernier-enfant';

function dernierEnfant(): string | null {
  try {
    return localStorage.getItem(DERNIER);
  } catch {
    return null;
  }
}

export default function ParcoursCours({
  ecran,
  enfants,
  compte,
}: {
  ecran: EcranDeCours;
  enfants: EnfantDuParent[];
  compte: Compte | undefined;
}) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const cours = () => navigate(VERS);
  const ajouter = () => navigate(VERS + '&ecran=ajouter');
  const relire = (id: string) => navigate(`${VERS}&ecran=relire&lecon=${id}`);

  if (ecran === 'relire') {
    const id = params.get('lecon') ?? '';
    return (
      <Relecture
        key={id}
        leconId={id}
        onRetour={cours}
        onPlusTard={cours}
        onAutre={ajouter}
        onSuivante={relire}
        onJouer={(enfant, lecon) => {
          setCurrentChildId(enfant);
          navigate(`/enfant/${enfant}/lecon/${lecon}`);
        }}
      />
    );
  }
  if (ecran === 'preparation')
    return (
      <Page>
        <Entete pas={1} onRetour={cours} />
        <Preparation
          key={params.get('envoi')}
          batch={params.get('envoi')}
          onRelire={relire}
          onPhotos={ajouter}
          onAutre={ajouter}
          onCours={cours}
        />
      </Page>
    );
  return <Ajouter enfants={enfants} compte={compte} onRetour={cours} />;
}

function Ajouter({
  enfants,
  compte,
  onRetour,
}: {
  enfants: EnfantDuParent[];
  compte: Compte | undefined;
  onRetour: () => void;
}) {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  // Un seul enfant, ou celui du dernier envoi : rien à choisir, on photographie.
  const [choix, setChoix] = useState(dernierEnfant);
  const enfant = enfants.find((e) => e.id === choix) ?? enfants[0];

  if (compte && !compte.gratuit && compte.restantes === 0)
    return (
      <Page>
        <Entete pas={0} onRetour={onRetour} />
        <Limite abonne={compte.abonne} />
      </Page>
    );

  const classe = enfant.classes?.code;
  return (
    <Page>
      {/* La page agrandie porte son propre retour. */}
      {params.get('vue')?.startsWith('page-') ? null : <Entete pas={0} onRetour={onRetour} />}
      <Photos
        pour={`Pour ${enfant.first_name}${classe ? `, en ${classe}` : ''}`}
        debut={
          enfants.length > 1 ? (
            <div className="grid gap-4">
              <Titre>Pour qui est ce cours ?</Titre>
              <div role="radiogroup" aria-label="L’enfant" className="grid grid-cols-2 gap-3">
                {enfants.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    role="radio"
                    aria-checked={e.id === enfant.id}
                    onClick={() => setChoix(e.id)}
                    className={
                      'tuile grid justify-items-center gap-0.5 rounded-[22px] border-[3px] bg-white-warm px-3 py-4 ' +
                      (e.id === enfant.id ? 'border-clay-dark' : 'border-line')
                    }
                  >
                    <span
                      aria-hidden="true"
                      className="mb-1 grid size-14 place-items-center rounded-full bg-sky font-kid text-2xl font-semibold"
                    >
                      {e.first_name[0]?.toUpperCase()}
                    </span>
                    <strong className="font-kid text-lg font-semibold">{e.first_name}</strong>
                    <span className="text-base text-ink-2">{e.classes?.code}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <Titre>Un cours pour {enfant.first_name}</Titre>
          )
        }
        onEnvoyer={(pages) => {
          try {
            localStorage.setItem(DERNIER, enfant.id);
          } catch {
            /* stockage bloqué : on redemandera l'enfant */
          }
          const id = envoyerPages(qc, { childId: enfant.id, prenom: enfant.first_name, pages });
          // Le retour ne doit pas ramener à des pages déjà parties.
          navigate(`${VERS}&ecran=preparation&envoi=${id}`, { replace: true });
        }}
      />
    </Page>
  );
}
