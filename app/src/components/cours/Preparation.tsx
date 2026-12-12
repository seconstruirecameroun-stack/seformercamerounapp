import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { reprendreEnvoi, useEnvois } from '../../lib/envois';
import { lireEnvoi } from '../../lib/lecture';
import { useSuivi, type CoursSuivi, type LeconSuivie } from '../../lib/suivi';
import Icone from '../parent/Icone';
import { LIEN_PRINCIPAL, LIEN_SECOND } from '../parent/Cadre';
import { ErrorNote, Loading } from '../ui';
import { Annonce, Pied } from './Ecran';

/**
 * Où en est un cours envoyé, et ce qu'il reste à faire.
 *
 * Rien n'oblige à attendre : on peut fermer, revenir aux cours, ou
 * photographier le suivant.
 */
export default function Preparation({
  batch,
  onRelire,
  onPhotos,
  onAutre,
  onCours,
  children,
}: {
  /** null : le dernier cours envoyé. */
  batch: string | null;
  onRelire: (leconId: string) => void;
  /** Reprendre les photos après un échec. */
  onPhotos: () => void;
  onAutre?: () => void;
  onCours?: () => void;
  /** Ce que le parent peut faire pendant l'attente. */
  children?: React.ReactNode;
}) {
  const { cours, charge, erreur } = useSuivi();
  const c = batch ? cours.find((x) => x.batch === batch) : cours[0];
  const autres = (principal: boolean) => (
    <>
      {onAutre ? (
        <button type="button" onClick={onAutre} className={principal ? LIEN_PRINCIPAL : LIEN_SECOND}>
          <Icone nom="photo" />
          Ajouter un autre cours
        </button>
      ) : null}
      {onCours ? (
        <button type="button" onClick={onCours} className={LIEN_SECOND}>
          Retour aux cours
        </button>
      ) : null}
    </>
  );

  if (!c) {
    if (!charge) return <Loading label="Je regarde où il en est…" />;
    return (
      <>
        {erreur ? <ErrorNote error="La connexion a été coupée. Vos cours sont gardés." /> : null}
        <Annonce titre="Plus rien à préparer" humeur="content">
          Ce cours est déjà relu ou publié.
        </Annonce>
        <Pied>{autres(true)}</Pied>
      </>
    );
  }

  if (c.etat === 'panne') return <Coupure cours={c}>{autres(false)}</Coupure>;
  if (c.etat === 'echec' || c.etat === 'a_lire')
    return (
      <Arret cours={c} onPhotos={onPhotos}>
        {autres(false)}
      </Arret>
    );

  const pretes = c.lecons.filter((l) => l.etat !== 'ecriture');
  if (c.etat === 'lu' && pretes.length === c.lecons.length) {
    const manque = pretes.some((l) => l.etat === 'manque');
    return (
      <>
        <Annonce titre={pretes.length > 1 ? `${pretes.length} leçons sont prêtes` : 'La leçon est prête'} humeur="fete">
          {manque
            ? 'Il manque des questions. Vous pourrez les faire réécrire, ou publier sans elles.'
            : `${c.prenom ?? 'Votre enfant'} ne verra rien avant votre accord.`}
        </Annonce>
        {pretes.length > 1 ? <Lecons lecons={pretes} onRelire={onRelire} /> : null}
        <Pied>
          <button type="button" onClick={() => onRelire(pretes[0].id)} className={LIEN_PRINCIPAL}>
            {pretes.length > 1 ? 'Relire la première' : 'Relire la leçon'}
          </button>
          {autres(false)}
        </Pied>
      </>
    );
  }

  const lu = c.etat === 'lu';
  const questions = c.lecons.reduce((t, l) => t + l.questions, 0);
  const attendues = questions + 5 * c.lecons.reduce((t, l) => t + l.manquantes, 0);
  return (
    <>
      <Annonce titre={c.lecons.length > 1 ? 'On prépare les leçons' : 'On prépare la leçon'} humeur="content">
        {c.etat === 'envoi'
          ? 'Gardez l’app ouverte le temps de l’envoi. Vous pouvez déjà photographier un autre cours.'
          : 'Cela prend quelques minutes. Vous pouvez fermer cette page.'}
      </Annonce>
      <ol className="rounded-[var(--radius-card)] bg-white-warm p-5" aria-live="polite">
        <Pas
          etat={c.etat === 'envoi' ? 'ici' : 'fait'}
          titre={c.etat === 'envoi' ? 'Envoi des pages' : 'Pages envoyées'}
          sous={c.etat === 'envoi' ? <Envoyees batch={c.batch} /> : c.pages ? `${c.pages} sur ${c.pages}` : null}
        />
        <Pas
          etat={lu ? 'fait' : c.etat === 'envoi' ? 'plus_tard' : 'ici'}
          titre={lu ? 'Cahier lu' : 'Lecture du cahier'}
          sous={c.lecons.map((l) => l.titre).join(', ') || null}
        />
        <Pas
          etat={lu ? 'ici' : 'plus_tard'}
          titre="Écriture des questions"
          sous={lu ? `${questions} prêtes sur ${attendues}` : null}
        />
        <Pas etat="plus_tard" titre="À vous de relire" sous={null} dernier />
      </ol>
      {pretes.length > 0 ? <Lecons lecons={pretes} onRelire={onRelire} /> : null}
      {children}
      <Pied>
        {autres(true)}
        {lu && pretes.length === 0 ? (
          <button
            type="button"
            onClick={() => onRelire(c.lecons[0].id)}
            className={onAutre ? 'min-h-12 text-base font-bold text-clay-dark' : LIEN_PRINCIPAL}
          >
            Relire sans attendre les questions
          </button>
        ) : null}
      </Pied>
    </>
  );
}

function Envoyees({ batch }: { batch: string }) {
  const e = useEnvois().find((x) => x.id === batch);
  return <>{e ? `${e.faites} sur ${e.pages.length}` : null}</>;
}

function Pas({ etat, titre, sous, dernier = false }: {
  etat: 'fait' | 'ici' | 'plus_tard';
  titre: string;
  sous: React.ReactNode;
  dernier?: boolean;
}) {
  return (
    <li className={'relative flex gap-3.5 ' + (dernier ? '' : 'min-h-[70px] pb-3')}>
      {dernier ? null : (
        <span
          aria-hidden="true"
          className={'absolute top-9 bottom-0 left-[17px] w-0.5 ' + (etat === 'fait' ? 'bg-leaf' : 'bg-line')}
        />
      )}
      <span
        className={
          'grid size-9 shrink-0 place-items-center rounded-full ' +
          (etat === 'fait'
            ? 'bg-leaf text-white-warm'
            : etat === 'ici'
              ? 'border-[10px] border-clay-dark'
              : 'border-[3px] border-line')
        }
      >
        {etat === 'fait' ? <Icone nom="ok" taille={20} /> : null}
      </span>
      <span className="pt-1">
        <strong className={'block font-kid text-lg font-semibold ' + (etat === 'plus_tard' ? 'text-ink-2' : '')}>
          {titre}
          <span className="sr-only">{etat === 'fait' ? ', fait' : etat === 'ici' ? ', en cours' : ''}</span>
        </strong>
        {sous ? <span className="block text-base text-ink-2">{sous}</span> : null}
      </span>
    </li>
  );
}

function Lecons({ lecons, onRelire }: { lecons: LeconSuivie[]; onRelire: (id: string) => void }) {
  return (
    <ul className="grid gap-2.5">
      {lecons.map((l) => (
        <li key={l.id}>
          <button
            type="button"
            onClick={() => onRelire(l.id)}
            className="tuile flex w-full items-center gap-3.5 rounded-[22px] bg-gold p-4 text-left"
          >
            <Icone nom="feuille" taille={28} />
            <span className="min-w-0 flex-1">
              <strong className="block text-[17px] leading-snug">{l.titre}</strong>
              <span className="block text-base">
                {[l.matiere, `${l.questions} questions`].filter(Boolean).join(' · ')}
              </span>
            </span>
            <Icone nom="droite" taille={22} />
          </button>
        </li>
      ))}
    </ul>
  );
}

function Coupure({ cours, children }: { cours: CoursSuivi; children: React.ReactNode }) {
  const qc = useQueryClient();
  const e = useEnvois().find((x) => x.id === cours.batch);
  const reseau = /fetch|network|réseau|load failed/i.test(cours.message ?? '') || !navigator.onLine;
  return (
    <>
      <Annonce titre={reseau ? 'La connexion est coupée' : 'L’envoi s’est arrêté'} icone="coupe">
        Vos photos sont gardées tant que l’app reste ouverte. L’envoi reprendra où il s’est arrêté.
      </Annonce>
      {reseau || !cours.message ? null : <ErrorNote error={cours.message} />}
      <ul className="grid grid-cols-3 gap-3">
        {(e?.pages ?? []).map((p, i) => (
          <li key={p.id} className="text-center text-base">
            {p.url ? (
              <img src={p.url} alt="" className="aspect-[3/4] w-full rounded-xl bg-sand object-cover" />
            ) : (
              <span className="grid aspect-[3/4] place-items-center rounded-xl bg-sand">
                <Icone nom="feuille" taille={28} />
              </span>
            )}
            <span className={'mt-1 block ' + (i < (e?.faites ?? 0) ? 'font-semibold' : 'text-ink-2')}>
              {i < (e?.faites ?? 0) ? 'Envoyée' : 'En attente'}
            </span>
          </li>
        ))}
      </ul>
      <Pied>
        <button type="button" onClick={() => reprendreEnvoi(qc, cours.batch)} className={LIEN_PRINCIPAL}>
          <Icone nom="refaire" />
          Réessayer maintenant
        </button>
        {children}
      </Pied>
    </>
  );
}

function Arret({ cours, onPhotos, children }: { cours: CoursSuivi; onPhotos: () => void; children: React.ReactNode }) {
  const qc = useQueryClient();
  const limite = cours.message?.startsWith('Vos nouvelles leçons') ? cours.message : null;
  const lire = useMutation({
    mutationFn: () => lireEnvoi(cours.batch),
    onSettled: () =>
      Promise.all(['documents', 'validation', 'compte'].map((c) => qc.invalidateQueries({ queryKey: [c] }))),
  });
  return (
    <>
      <Annonce titre={limite ? 'Vos leçons du mois sont lues' : 'Le cahier n’a pas pu être lu'} icone="alerte">
        {limite ?? 'Les pages sont gardées. Réessayez ; si cela recommence, reprenez les photos de plus près, sans ombre.'}
      </Annonce>
      {lire.error ? <ErrorNote error={lire.error instanceof Error && lire.error.message.startsWith('Vos nouvelles') ? lire.error : 'La lecture n’a pas abouti. Réessayez dans quelques minutes.'} /> : null}
      <Pied>
        {limite ? (
          <Link to="/parent?onglet=compte&ecran=payer" className={LIEN_PRINCIPAL}>
            Voir les formules
          </Link>
        ) : null}
        <button type="button" onClick={() => lire.mutate()} disabled={lire.isPending} className={limite ? LIEN_SECOND : LIEN_PRINCIPAL}>
          <Icone nom="refaire" />
          {lire.isPending ? 'Lecture en cours…' : 'Réessayer la lecture'}
        </button>
        {limite ? null : (
          <button type="button" onClick={onPhotos} className={LIEN_SECOND}>
            <Icone nom="photo" />
            Reprendre les photos
          </button>
        )}
        {children}
      </Pied>
    </>
  );
}
