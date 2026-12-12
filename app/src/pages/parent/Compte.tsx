import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useSession } from '../../lib/auth';
import {
  NOM_DU_SERVICE,
  dateLongue,
  francs,
  usePaiements,
  type Compte as EtatDuCompte,
} from '../../lib/compte';
import { ErrorNote, Loading } from '../../components/ui';
import { verrouiller } from '../../components/PinGate';
import Icone, { type NomIcone } from '../../components/parent/Icone';
import Rappels from '../../components/parent/Rappels';
import CodeParent from '../../components/parent/CodeParent';
import { LIEN_PRINCIPAL, LIEN_SECOND, SousTitre, Titre } from '../../components/parent/Cadre';
import type { EnfantDuParent } from './ParentSpace';

/**
 * Le compte : où en est l'abonnement, ce qui reste, ce qui a été payé.
 *
 * La première phrase répond à la seule question qu'on vient poser ici :
 * « est-ce que je suis à jour ? ». Tant que les paiements ne sont pas ouverts,
 * l'écran le dit et ne montre ni compteur ni tarif.
 */

const PAYER = '/parent?onglet=compte&ecran=payer';
const STATUT = { attente: 'En attente', paye: 'Payé', echec: 'Non abouti' } as const;
const s = (n: number) => (n > 1 ? 's' : '');

function Actif() {
  return (
    <span className="flex items-center gap-2 text-[17px] font-bold">
      <Icone nom="ok" trait={3} />
      Compte actif
    </span>
  );
}

function Statut({ compte }: { compte: EtatDuCompte }) {
  const gros = 'font-kid text-[1.75rem] leading-tight font-semibold text-balance';
  if (compte.gratuit) {
    return (
      <section className="grid gap-3 rounded-[28px] bg-leaf/15 p-5">
        <Actif />
        <p className={gros}>Gratuit pour l’instant</p>
        <p className="text-base leading-relaxed">
          Tous vos enfants, tous vos cours, sans limite. Si un tarif commence un jour, vous le verrez ici
          avant de payer quoi que ce soit.
        </p>
        {compte.paiement_ouvert ? (
          <Link to={PAYER} className={LIEN_PRINCIPAL}>
            Essayer le paiement
          </Link>
        ) : null}
      </section>
    );
  }
  if (compte.abonne && compte.fin) {
    return (
      <section className="grid gap-3.5 rounded-[28px] bg-leaf/15 p-5">
        <Actif />
        <p className={gros}>Payé jusqu’au {dateLongue(compte.fin)}</p>
        <p className="text-base leading-relaxed">
          Formule famille : tous vos enfants, 8 nouvelles leçons par mois.
        </p>
        <Link to={PAYER} className={LIEN_PRINCIPAL}>
          Prolonger
        </Link>
      </section>
    );
  }
  const mois = compte.tarifs.find((t) => t.code === 'mois');
  return (
    <section className="grid gap-3.5 rounded-[28px] bg-sand p-5">
      <p className={gros}>{compte.fin ? `Terminé le ${dateLongue(compte.fin)}` : 'Compte de découverte'}</p>
      <p className="text-base leading-relaxed">
        Les leçons publiées restent jouables, sans limite. La formule famille ajoute 8 nouvelles leçons par
        mois pour tous vos enfants{mois ? `, à ${francs(mois.prix)} par mois` : ''}.
      </p>
      <Link to={PAYER} className={LIEN_PRINCIPAL}>
        {compte.fin ? 'Reprendre' : 'Prendre la formule famille'}
      </Link>
    </section>
  );
}

function Reste({ compte }: { compte: EtatDuCompte }) {
  const sup = compte.tarifs.find((t) => t.code === 'lecons5');
  const n = compte.restantes;
  return (
    <section className="grid gap-3">
      <SousTitre>
        {n === 0 ? 'Plus de nouvelle leçon à lire' : `Encore ${n} nouvelle${s(n)} leçon${s(n)} à lire`}
      </SousTitre>
      <div
        role="img"
        aria-label={`${compte.utilisees} leçons utilisées sur ${compte.incluses}`}
        className="flex gap-1.5"
      >
        {Array.from({ length: compte.incluses }, (_, i) => (
          <span key={i} className={'h-3.5 flex-1 rounded-full ' + (i < compte.utilisees ? 'bg-ink' : 'bg-line')} />
        ))}
      </div>
      <p className="text-base leading-relaxed text-ink-2">
        {compte.utilisees} utilisée{s(compte.utilisees)} sur {compte.incluses}
        {compte.supplement > 0 ? `, et ${compte.supplement} en plus` : ''}.
        {compte.renouvellement ? ` Le compteur repart le ${dateLongue(compte.renouvellement)}.` : ''}
      </p>
      {sup ? (
        <Link to={PAYER + '&formule=lecons5'} className={LIEN_SECOND}>
          Ajouter {sup.lecons} leçons · {francs(sup.prix)}
        </Link>
      ) : null}
    </section>
  );
}

function Paiements({ compte }: { compte: EtatDuCompte }) {
  const paiements = usePaiements();
  const liste = paiements.data ?? [];
  if (paiements.error) return <ErrorNote error={paiements.error} />;
  if (liste.length === 0) return null;
  return (
    <section>
      <SousTitre>Paiements</SousTitre>
      <ul className="mt-3">
        {liste.map((p) => (
          <li key={p.ref} className="flex items-center gap-3.5 border-t border-line py-3">
            <span className="text-ink-2">
              <Icone nom="recu" />
            </span>
            <span className="min-w-0 flex-1">
              <strong className="block text-[17px] font-semibold">{dateLongue(p.created_at)}</strong>
              <span className="block text-base text-ink-2">
                {compte.tarifs.find((t) => t.code === p.tarif)?.libelle ?? 'Paiement'} ·{' '}
                {NOM_DU_SERVICE[p.service]} · {francs(p.montant)}
              </span>
            </span>
            <span className={'shrink-0 text-base font-semibold ' + (p.statut === 'paye' ? '' : 'text-ink-2')}>
              {STATUT[p.statut]}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Rang({ icone, titre, sous }: { icone: NomIcone; titre: string; sous: string }) {
  return (
    <>
      <span className="text-ink-2">
        <Icone nom={icone} />
      </span>
      <span className="min-w-0 flex-1">
        <strong className="block text-[17px] font-semibold">{titre}</strong>
        <span className="block truncate text-base text-ink-2">{sous}</span>
      </span>
    </>
  );
}

const RANG = 'flex min-h-16 w-full items-center gap-3.5 py-2 text-left';

function Reglage({
  ouvert,
  onBascule,
  children,
  ...rang
}: {
  icone: NomIcone;
  titre: string;
  sous: string;
  ouvert: boolean;
  onBascule: () => void;
  children: ReactNode;
}) {
  return (
    <li className="border-t border-line">
      <button type="button" aria-expanded={ouvert} onClick={onBascule} className={RANG}>
        <Rang {...rang} />
        <span className={'text-ink-2 transition-transform ' + (ouvert ? 'rotate-90' : '')}>
          <Icone nom="droite" taille={20} />
        </span>
      </button>
      {ouvert ? <div className="pb-5">{children}</div> : null}
    </li>
  );
}

export default function Compte({
  compte,
  erreur,
  enfants,
  reglage,
}: {
  compte: EtatDuCompte | undefined;
  erreur: unknown;
  enfants: EnfantDuParent[];
  /** Arrivé depuis le guide : ce réglage est déjà déplié. */
  reglage: string | null;
}) {
  const { session } = useSession();
  const [ouvert, setOuvert] = useState<string | null>(reglage);
  const basculer = (cle: string) => setOuvert(ouvert === cle ? null : cle);

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-8 px-5 pt-6 pb-10 lg:px-12 lg:pt-12">
      <Titre>Votre compte</Titre>
      {erreur ? <ErrorNote error={erreur} /> : null}
      {!compte && !erreur ? <Loading /> : null}

      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        {compte ? (
          <div className="grid min-w-0 gap-8">
            <Statut compte={compte} />
            {compte.gratuit ? null : <Reste compte={compte} />}
            <Paiements compte={compte} />
          </div>
        ) : null}

        <section className="min-w-0">
          <SousTitre>Réglages</SousTitre>
          <ul className="mt-3">
            <li className="border-t border-line">
              <Link to="/parent?onglet=enfants" className={RANG}>
                <Rang
                  icone="enfants"
                  titre="Profils des enfants"
                  sous={enfants.map((e) => e.first_name).join(', ') || 'Aucun pour l’instant'}
                />
                <span className="text-ink-2">
                  <Icone nom="droite" taille={20} />
                </span>
              </Link>
            </li>
            <Reglage
              icone="cloche"
              titre="Rappels du soir"
              sous="Vers 18 h, sans séance ce jour-là"
              ouvert={ouvert === 'rappels'}
              onBascule={() => basculer('rappels')}
            >
              {session ? <Rappels parentId={session.user.id} enfants={enfants} /> : null}
            </Reglage>
            <Reglage
              icone="code"
              titre="Code de l’espace parent"
              sous="Quatre chiffres pour le fermer"
              ouvert={ouvert === 'code'}
              onBascule={() => basculer('code')}
            >
              <CodeParent />
            </Reglage>
            <li className="border-y border-line">
              <button
                type="button"
                onClick={() => {
                  verrouiller();
                  supabase.auth.signOut();
                }}
                className={RANG}
              >
                <Rang icone="sortie" titre="Se déconnecter" sous={session?.user.email ?? 'Sur cet appareil'} />
              </button>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
