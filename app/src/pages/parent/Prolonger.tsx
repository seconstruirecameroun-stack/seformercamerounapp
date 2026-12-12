import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import {
  NOM_DU_SERVICE,
  dateLongue,
  demanderPaiement,
  finApres,
  francs,
  numeroValide,
  suivrePaiement,
  usePaiements,
  type Compte,
  type Paiement,
} from '../../lib/compte';
import Icone from '../../components/parent/Icone';
import { LIEN_PRINCIPAL, LIEN_SECOND, SousTitre, Titre } from '../../components/parent/Cadre';

/**
 * Payer, en une page : combien de temps, avec quoi, quel numéro.
 *
 * Le parent confirme sur son téléphone, hors de l'app. Cet écran attend donc
 * une réponse qui peut tarder, et il ne dit « échec » que quand c'est sûr : un
 * parent débité à qui l'on annonce un échec paierait deux fois.
 */

const PAS_MS = 5_000;
/** Au-delà, on rend la main : la tâche planifiée continue de vérifier. */
const PATIENCE_MS = 3 * 60_000;

type Etape =
  | { nom: 'choix'; refus?: string }
  | { nom: 'attente'; ref: string; longue: boolean }
  | { nom: 'paye' };

function Choix(p: {
  groupe: string;
  valeur: string;
  coche: boolean;
  onChoisir: () => void;
  titre: string;
  sous?: string | null;
  fin?: string;
}) {
  return (
    <label
      className={
        'flex min-h-16 cursor-pointer items-center gap-3.5 rounded-[20px] border-2 bg-white-warm px-4 py-2.5 ' +
        (p.coche ? 'border-clay-dark' : 'border-line')
      }
    >
      <input
        type="radio"
        name={p.groupe}
        value={p.valeur}
        checked={p.coche}
        onChange={p.onChoisir}
        className="h-6 w-6 shrink-0 accent-[var(--color-clay-dark)]"
      />
      <span className="flex-1 text-[17px] font-semibold">
        {p.titre}
        {p.sous ? <span className="block text-base font-normal text-ink-2">{p.sous}</span> : null}
      </span>
      {p.fin ? <span className="text-base text-ink-2">{p.fin}</span> : null}
    </label>
  );
}

export default function Prolonger({ compte, formuleDemandee }: { compte: Compte; formuleDemandee: string | null }) {
  const qc = useQueryClient();
  const dernier = usePaiements().data?.find((p) => p.statut === 'paye');

  // Venir pour cinq leçons de plus, c'est avoir déjà choisi : on ne repose
  // pas la question de la durée.
  const seule = compte.tarifs.find((t) => t.code === formuleDemandee && t.lecons > 0) ?? null;
  const formules = seule ? [seule] : compte.tarifs.filter((t) => t.lecons === 0);

  const [code, setCode] = useState(formules[0]?.code ?? '');
  const [service, setService] = useState<Paiement['service'] | null>(null);
  const [saisie, setSaisie] = useState<string | null>(null);
  const [etape, setEtape] = useState<Etape>({ nom: 'choix' });

  const formule = formules.find((f) => f.code === code);
  const moyen = service ?? dernier?.service ?? 'MTN';
  const numero = saisie ?? dernier?.numero ?? '';

  // La référence du paiement que l'écran attend. Une réponse à une tentative
  // précédente, arrivée en retard, ne doit pas conclure la suivante.
  const attendue = useRef<string | null>(null);
  useEffect(
    () => () => {
      attendue.current = null;
    },
    [],
  );

  function conclure(ref: string, statut: Paiement['statut'], message?: string) {
    if (attendue.current !== ref || statut === 'attente') return;
    attendue.current = null;
    setEtape(
      statut === 'paye' ? { nom: 'paye' } : { nom: 'choix', refus: message ?? 'Le paiement n’a pas abouti. Réessayez.' },
    );
    qc.invalidateQueries({ queryKey: ['compte'] });
  }

  // Le suivi tourne à côté de la demande, qui peut rester suspendue tant que
  // le parent n'a pas tapé son code : la première des deux réponses suffit.
  const ref = etape.nom === 'attente' ? etape.ref : null;
  useEffect(() => {
    if (!ref) return;
    let inconnus = 0;
    const depart = Date.now();
    const minuterie = setInterval(async () => {
      const statut = await suivrePaiement(ref);
      if (statut === 'inconnu') {
        // Une demande jamais arrivée au serveur n'arrivera plus.
        inconnus += 1;
        if (inconnus >= 6) conclure(ref, 'echec', 'La demande n’est pas partie. Vérifiez la connexion, puis réessayez.');
        return;
      }
      inconnus = 0;
      conclure(ref, statut);
      if (statut === 'attente' && Date.now() - depart > PATIENCE_MS) {
        setEtape((e) => (e.nom === 'attente' ? { ...e, longue: true } : e));
      }
    }, PAS_MS);
    return () => clearInterval(minuterie);
  }, [ref]);

  async function payer(event: FormEvent) {
    event.preventDefault();
    if (!formule || etape.nom !== 'choix') return;
    const propre = numeroValide(numero);
    if (!propre) {
      setEtape({ nom: 'choix', refus: 'Écrivez les neuf chiffres du numéro, en commençant par 6.' });
      return;
    }
    const nouvelle = crypto.randomUUID();
    attendue.current = nouvelle;
    setEtape({ nom: 'attente', ref: nouvelle, longue: false });
    window.scrollTo(0, 0);
    const r = await demanderPaiement({ ref: nouvelle, tarif: formule.code, service: moyen, numero: propre });
    conclure(nouvelle, r.statut, r.message);
  }

  const cadre = 'mx-auto grid w-full max-w-5xl px-5 pt-6 pb-10 lg:px-12';
  const colonne = 'grid w-full max-w-xl gap-6';
  const rond = 'grid h-24 w-24 place-items-center rounded-full ';

  if (!compte.paiement_ouvert || formules.length === 0) {
    return (
      <div className={cadre}>
        <div className={colonne}>
          <Titre>Rien à payer pour l’instant</Titre>
          <p className="text-[17px] leading-relaxed">KlassAmy est gratuit, sans limite, pour tous vos enfants.</p>
          <Link to="/parent?onglet=compte" className={LIEN_SECOND}>
            Retour au compte
          </Link>
        </div>
      </div>
    );
  }

  if (etape.nom === 'attente') {
    return (
      <div className={cadre} role="status">
        <div className={colonne}>
          <span className={rond + 'flamme bg-sky'}>
            <Icone nom="telephone" taille={48} />
          </span>
          <Titre>Regardez votre téléphone</Titre>
          <p className="text-[17px] leading-relaxed">
            {NOM_DU_SERVICE[moyen]} vous demande votre code secret pour {francs(formule?.prix ?? 0)}. La demande
            arrive sur le {numeroValide(numero)?.replace(/(\d{3})(\d\d)(\d\d)(\d\d)/, '$1 $2 $3 $4')}.
          </p>
          <p className="text-base leading-relaxed text-ink-2">
            {etape.longue
              ? 'La réponse tarde. Vous pouvez quitter cette page : si vous avez confirmé, votre compte se mettra à jour tout seul. Ne payez pas une deuxième fois.'
              : 'Gardez cette page ouverte, elle change dès que le paiement est confirmé.'}
          </p>
          {etape.longue ? (
            <Link to="/parent?onglet=compte" className={LIEN_SECOND}>
              Retour au compte
            </Link>
          ) : null}
        </div>
      </div>
    );
  }

  if (etape.nom === 'paye') {
    return (
      <div className={cadre} role="status">
        <div className={colonne}>
          <span className={rond + 'bg-leaf'}>
            <Icone nom="ok" taille={52} trait={3} />
          </span>
          <Titre>Merci, c’est payé</Titre>
          <p className="text-[17px] leading-relaxed">
            {formule?.lecons
              ? `${formule.lecons} nouvelles leçons vous attendent.`
              : formule?.mois && compte.abonne && compte.fin
                ? `Votre compte est actif jusqu’au ${dateLongue(compte.fin)}.`
                : 'Votre paiement est bien arrivé.'}
          </p>
          <Link to="/parent?onglet=cours&ecran=ajouter" className={LIEN_PRINCIPAL}>
            Photographier un cours
          </Link>
          <Link to="/parent?onglet=compte" className={LIEN_SECOND}>
            Voir mon compte
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={payer} noValidate className={cadre}>
      <div className={colonne}>
        <div className="grid gap-2.5">
          <Titre>{seule ? `${seule.lecons} leçons de plus` : 'Pour combien de temps ?'}</Titre>
          <p className="text-base leading-relaxed">
            {seule
              ? 'Elles s’ajoutent à celles du mois et ne se perdent pas.'
              : 'Pour tous vos enfants, avec 8 nouvelles leçons par mois.'}
          </p>
        </div>

        {seule ? null : (
          <fieldset className="grid gap-2.5">
            <legend className="sr-only">Durée</legend>
            {formules.map((f) => (
              <Choix
                key={f.code}
                groupe="formule"
                valeur={f.code}
                coche={f.code === code}
                onChoisir={() => setCode(f.code)}
                titre={f.libelle}
                sous={f.detail}
                fin={francs(f.prix)}
              />
            ))}
          </fieldset>
        )}

        <fieldset className="grid gap-2.5">
          <legend className="mb-3">
            <SousTitre>Payer avec</SousTitre>
          </legend>
          {(['MTN', 'ORANGE'] as const).map((x) => (
            <Choix
              key={x}
              groupe="service"
              valeur={x}
              coche={moyen === x}
              onChoisir={() => setService(x)}
              titre={NOM_DU_SERVICE[x]}
            />
          ))}
          <label className="mt-2 grid gap-2">
            <span className="text-base font-semibold">Numéro qui paie</span>
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="6XX XX XX XX"
              value={numero}
              aria-invalid={Boolean(etape.refus)}
              onChange={(e) => {
                setSaisie(e.target.value);
                if (etape.refus) setEtape({ nom: 'choix' });
              }}
              className="h-14 w-full rounded-[18px] border-2 border-line bg-white-warm px-4 text-[19px] font-semibold outline-none focus:border-clay-dark"
            />
          </label>
        </fieldset>

        {etape.refus ? (
          <p
            role="alert"
            className="rounded-2xl border-2 border-clay/40 bg-clay/10 px-4 py-3 text-base font-semibold text-clay-dark"
          >
            {etape.refus}
          </p>
        ) : null}

        <div className="grid gap-3.5 border-t border-line pt-4">
          <p className="flex items-baseline justify-between gap-4">
            <span className="text-[17px]">
              {formule?.mois ? `Jusqu’au ${dateLongue(finApres(compte.fin, formule.mois))}` : 'Total'}
            </span>
            <strong className="font-kid text-2xl font-semibold whitespace-nowrap">{francs(formule?.prix ?? 0)}</strong>
          </p>
          <button type="submit" className={LIEN_PRINCIPAL}>
            Payer
          </button>
          <p className="text-center text-base leading-relaxed text-ink-2">
            Vous confirmez sur votre téléphone, avec votre code Mobile Money. KlassAmy ne le voit jamais.
          </p>
        </div>
      </div>
    </form>
  );
}
