import { useState } from 'react';
import Chargement from '../../components/Chargement';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { chargerRapports, type JourDeTravail, type Priorite } from '../../lib/rapport';
import { chargerTableauDeBord } from '../../lib/dashboard';
import { requeteAmis, requeteFiches } from '../../lib/amis';
import type { ClassRow } from '../../types/db';
import { ErrorNote, Vide } from '../../components/ui';
import NouvelEnfant from '../../components/parent/NouvelEnfant';
import ModifierProfil from '../../components/parent/ModifierProfil';
import Icone from '../../components/parent/Icone';
import { LIEN_PRINCIPAL, LIEN_SECOND, SousTitre, Titre } from '../../components/parent/Cadre';
import type { EnfantDuParent } from './ParentSpace';

/**
 * Le suivi : un enfant à la fois, et d'abord ce qu'il y a à faire ce soir.
 *
 * Un parent qui ouvre cet écran à 19 h a dix minutes. Les points à reprendre
 * passent donc avant les chiffres ; le rapport complet reste à un toucher.
 *
 * Les mêmes règles que le rapport s'appliquent : on décrit le travail, jamais
 * l'enfant, et rien n'est affiché qui ne vienne du journal des réponses.
 */

const LIEN_TEXTE = 'min-h-12 text-base font-semibold text-clay-dark underline underline-offset-4';

const FONDS = ['bg-gold', 'bg-sky', 'bg-mint', 'bg-lilac', 'bg-sand'];

const s = (n: number) => (n > 1 ? 's' : '');

function derniereFois(parJour: JourDeTravail[], aDejaJoue: boolean): string {
  const recul = [...parJour].reverse().findIndex((j) => j.minutes > 0);
  if (recul === 0) return 'Dernière séance aujourd’hui.';
  if (recul === 1) return 'Dernière séance hier.';
  if (recul > 1) return `Dernière séance il y a ${recul} jours.`;
  return aDejaJoue ? 'Aucune séance depuis une semaine.' : 'Pas encore de séance.';
}

function Semaine({ jours }: { jours: JourDeTravail[] }) {
  const max = Math.max(10, ...jours.map((j) => j.minutes));
  const nom = (jour: string, style: 'narrow' | 'long') =>
    new Date(jour + 'T12:00:00Z').toLocaleDateString('fr-FR', { weekday: style, timeZone: 'UTC' });
  const dits = jours.filter((j) => j.minutes > 0).map((j) => `${nom(j.jour, 'long')} ${j.minutes}`);
  return (
    <div
      role="img"
      aria-label={dits.length ? `Minutes par jour : ${dits.join(', ')}` : 'Aucune séance ces sept derniers jours'}
      className="flex items-end gap-2"
    >
      {jours.map((j, i) => (
        <div key={j.jour} className="flex flex-1 flex-col items-center gap-1.5">
          <span className="text-sm font-semibold">{j.minutes || ''}</span>
          <span
            className={'w-full max-w-9 rounded-[9px] ' + (j.minutes ? 'bg-leaf' : 'bg-line')}
            style={{ height: j.minutes ? Math.max(12, Math.round((j.minutes / max) * 88)) : 6 }}
          />
          <span className={'text-sm ' + (i === 6 ? 'font-bold' : 'text-ink-2')}>{nom(j.jour, 'narrow')}</span>
        </div>
      ))}
    </div>
  );
}

function CeSoir({ points, prenom, vide }: { points: Priorite[]; prenom: string; vide: boolean }) {
  if (points.length === 0) {
    return (
      <section className="rounded-[28px] bg-ink p-5 text-white-warm">
        <SousTitre>{vide ? 'On attend la première séance' : 'Rien à reprendre ce soir'}</SousTitre>
        <p className="mt-2 text-base leading-relaxed">
          {vide
            ? `Dès que ${prenom} aura joué, vous verrez ici les points à revoir ensemble.`
            : 'Aucune question n’a été ratée plusieurs fois ces sept derniers jours.'}
        </p>
      </section>
    );
  }
  return (
    <section className="rounded-[28px] bg-ink px-5 pt-5 pb-2 text-white-warm">
      <SousTitre>À reprendre ce soir</SousTitre>
      <ul className="mt-3">
        {points.map((p) => (
          <li key={p.notionId} className="grid gap-1 border-t border-white-warm/20 py-3.5">
            <strong className="font-kid text-[19px] leading-snug font-semibold">{p.enonce}</strong>
            <span className="text-base leading-relaxed">
              {p.erreur
                ? `${p.erreur.habituelle ? 'Réponse qui revient' : 'Dernière erreur'} : «\u00a0${p.erreur.texte}\u00a0». `
                : ''}
              {p.fautes} erreur{s(p.fautes)} sur {p.essais} essai{s(p.essais)}
              {p.lecon ? `, leçon «\u00a0${p.lecon}\u00a0»` : ''}.
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Suite({ enfant }: { enfant: EnfantDuParent }) {
  const rapport = useQuery({
    queryKey: ['rapport', enfant.id],
    queryFn: () => chargerRapports(enfant.id),
  });
  // La même clé que l'espace enfant : le parent lit exactement ses chiffres.
  const bord = useQuery({
    queryKey: ['tableau', enfant.id],
    queryFn: () => chargerTableauDeBord(enfant.id),
  });

  if (rapport.isLoading) return <Chargement label="Je relis ses séances…" />;
  if (rapport.error) return <ErrorNote error={rapport.error} />;
  if (!rapport.data) return null;

  const { semaine, debut, parJour } = rapport.data;
  const minutes = parJour.reduce((t, j) => t + j.minutes, 0);
  const jours = parJour.filter((j) => j.minutes > 0).length;
  const d = bord.data;
  const terminees = d?.lecons.filter((l) => l.etapeTerminee).length ?? 0;
  const validees = semaine.leconsValidees;

  return (
    <>
      <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-10">
        <CeSoir points={semaine.aTravailler} prenom={enfant.first_name} vide={debut.vide} />
        <div className="grid gap-7">
          <section className="grid gap-2">
            <SousTitre>
              {minutes > 0 ? `Ces 7 jours, ${minutes} minute${s(minutes)}` : 'Rien ces 7 derniers jours'}
            </SousTitre>
            <p className="text-base text-ink-2">
              {jours > 0 ? `${jours} jour${s(jours)} de travail. ` : ''}
              {derniereFois(parJour, !debut.vide)}
            </p>
            <Semaine jours={parJour} />
          </section>
          {semaine.matiereForte || validees > 0 ? (
            <section className="rounded-[var(--radius-card)] bg-leaf/15 px-5 py-4">
              <SousTitre>Ce qui est réussi</SousTitre>
              <p className="mt-1.5 text-[17px] leading-relaxed">
                {semaine.matiereForte
                  ? `${semaine.matiereForte.label} : ${Math.round(semaine.matiereForte.part * 100)} % de bonnes réponses cette semaine. `
                  : ''}
                {validees > 0 ? `${validees} leçon${s(validees)} validée${s(validees)} depuis le début.` : ''}
              </p>
            </section>
          ) : null}
          {d && !debut.vide ? (
            <p className="text-base leading-relaxed text-ink-2">
              Dans son espace : {d.points} K-Points, {terminees} leçon{s(terminees)} terminée
              {s(terminees)}, grade {`«\u00a0${d.rang.rang.nom}\u00a0»`}.
            </p>
          ) : null}
        </div>
      </div>
      <div className="grid gap-2.5 sm:flex sm:flex-wrap">
        <Link to={`/parent/enfant/${enfant.id}`} className={LIEN_PRINCIPAL}>
          Son rapport complet
        </Link>
        <Link to={`/parent/enfant/${enfant.id}/composition`} className={LIEN_SECOND}>
          Préparer une composition
        </Link>
        <Link to={`/enfant/${enfant.id}`} className={LIEN_SECOND}>
          Ouvrir son espace
        </Link>
      </div>
      <SesAmis enfant={enfant} />
    </>
  );
}

/** La porte vers ses amis. Elle passe en couleur quand une demande attend l'accord du parent. */
function SesAmis({ enfant }: { enfant: EnfantDuParent }) {
  const fiches = useQuery(requeteFiches(enfant.id));
  const fiche = fiches.data?.find((f) => f.child_id === enfant.id);
  const liens = useQuery({ ...requeteAmis(enfant.id), enabled: Boolean(fiche) });
  if (!fiche) return null;
  const demandes = (liens.data ?? []).filter((l) => l.etat === 'mon_parent').length;
  const ouvert = [fiche.amis ? 'son île' : '', fiche.village ? 'le grand village' : ''].filter(Boolean).join(' et ');
  return (
    <Link
      to={`/parent?onglet=enfants&ecran=amis&enfant=${enfant.id}`}
      className={'tuile flex min-h-[72px] items-center gap-4 rounded-[var(--radius-card)] px-5 py-3 ' + (demandes ? 'bg-sand' : 'border border-line bg-white-warm')}
    >
      <span className="min-w-0 flex-1">
        <strong className="block font-kid text-[19px] leading-snug font-semibold">Ses amis et le village</strong>
        <span className="block text-base leading-snug text-ink-2">
          {demandes ? `${demandes} demande${s(demandes)} attend${demandes > 1 ? 'ent' : ''} votre accord` : ouvert ? `Ouvert : ${ouvert}` : 'Fermé. Vous décidez de l’ouvrir.'}
        </span>
      </span>
      {demandes ? <span className="grid h-7 min-w-7 place-items-center rounded-full bg-gold px-2 text-base font-bold" aria-hidden="true">{demandes}</span> : null}
      <Icone nom="droite" taille={20} />
    </Link>
  );
}

export default function Suivi({
  enfants,
  classes,
  ajouter,
}: {
  enfants: EnfantDuParent[];
  classes: ClassRow[];
  /** Arrivé depuis le guide : l'assistant s'ouvre tout seul. */
  ajouter: boolean;
}) {
  const [choisi, setChoisi] = useState<string | null>(null);
  const [assistant, setAssistant] = useState(ajouter);
  const [profil, setProfil] = useState(false);
  const enfant = enfants.find((e) => e.id === choisi) ?? enfants[0];
  // Presque toujours la même école d'un enfant à l'autre : on la propose.
  const ecole = enfants.map((e) => e.school).find((x) => x?.trim()) ?? null;

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-6 px-5 pt-6 pb-10 lg:gap-8 lg:px-12 lg:pt-12">
      <Titre>Vos enfants</Titre>

      {assistant ? (
        <NouvelEnfant classes={classes} ecoleConnue={ecole} onFini={() => setAssistant(false)} />
      ) : enfants.length === 0 ? (
        <Vide
          titre="Aucun profil pour l’instant"
          texte="Ajoutez un premier enfant : c’est lui qui recevra les cours que vous photographierez."
          action={
            <button type="button" onClick={() => setAssistant(true)} className={LIEN_PRINCIPAL}>
              Ajouter un enfant
            </button>
          }
        />
      ) : (
        <>
          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Choisir l’enfant">
            {enfants.map((e, i) => (
              <button
                key={e.id}
                type="button"
                aria-pressed={e.id === enfant.id}
                onClick={() => {
                  setChoisi(e.id);
                  setProfil(false);
                }}
                className={
                  'tuile flex min-w-36 flex-1 items-center gap-2.5 rounded-full border-2 bg-white-warm py-1.5 pr-5 pl-2 text-left sm:flex-none ' +
                  (e.id === enfant.id ? 'border-ink' : 'border-line')
                }
              >
                <span
                  aria-hidden="true"
                  className={
                    'grid h-11 w-11 shrink-0 place-items-center rounded-full font-kid text-xl font-semibold ' +
                    FONDS[i % FONDS.length]
                  }
                >
                  {e.avatar ?? e.first_name.slice(0, 1).toUpperCase()}
                </span>
                <span className="min-w-0">
                  <strong className="block truncate text-[17px] leading-tight">{e.first_name}</strong>
                  <span className="text-sm text-ink-2">{e.classes?.code ?? 'Classe à définir'}</span>
                </span>
              </button>
            ))}
          </div>
          {profil ? (
            <ModifierProfil key={enfant.id} enfantId={enfant.id} classes={classes} onFini={() => setProfil(false)} />
          ) : (
            <Suite key={enfant.id} enfant={enfant} />
          )}
          <div className="flex flex-wrap gap-x-6">
            {profil ? null : (
              <button type="button" onClick={() => setProfil(true)} className={LIEN_TEXTE}>
                Modifier son profil
              </button>
            )}
            <button type="button" onClick={() => setAssistant(true)} className={LIEN_TEXTE}>
              Ajouter un enfant
            </button>
          </div>
        </>
      )}
    </div>
  );
}
