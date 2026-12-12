import { Link, useLocation, useParams } from 'react-router-dom';
import Chargement from '../../components/Chargement';
import { useQuery } from '@tanstack/react-query';
import { chargerTableauDeBord } from '../../lib/dashboard';
import { PALIERS } from '../../lib/paliers';
import { phraseDAccueil } from '../../lib/jeu';
import type { Serie } from '../../lib/jeu';
import CarteMatiere from '../../components/CarteMatiere';
import CarteLecon from '../../components/CarteLecon';
import type { MatiereResume, LeconResume } from '../../lib/dashboard';
import { grouperParMois } from '../../lib/rangement';
import Illustration from '../../components/Illustration';
import Mascotte from '../../components/jeu/Mascotte';
import type { Humeur } from '../../components/jeu/Mascotte';
import { AnneauObjectif } from '../../components/jeu/Compteurs';
import { Quetes } from '../../components/jeu/Quetes';
import EnTeteEnfant, { useEnfant } from '../../components/EnTeteEnfant';
import Onglets from '../../components/Onglets';
import { ErrorNote } from '../../components/ui';

const JOURS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

/** Les sept derniers jours, du plus ancien à aujourd'hui. */
function derniersJours(): Array<{ cle: string; lettre: string; aujourdhui: boolean }> {
  const sortie = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    sortie.push({
      cle: d.toISOString().slice(0, 10),
      lettre: JOURS[d.getDay()],
      aujourdhui: i === 0,
    });
  }
  return sortie;
}

function Semaine({ jours, serie }: { jours: string[]; serie: Serie }) {
  const faits = new Set(jours);
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-kid-sm font-extrabold">Ta semaine</h2>
        {serie.pardonUtilise ? (
          // Le pardon est annoncé : sans ça, l'enfant croit que manquer un
          // jour ne coûte rien, et la série cesse de tenir quoi que ce soit.
          <span className="text-kid-xs font-bold text-clay">Un jour rattrapé</span>
        ) : serie.prochainPalier ? (
          <span className="text-kid-xs font-bold text-muted">
            {serie.prochainPalier - serie.jours} jour
            {serie.prochainPalier - serie.jours > 1 ? 's' : ''} → trophée
          </span>
        ) : null}
      </div>
      <ol className="mt-2 flex justify-between gap-1">
        {derniersJours().map((jour) => {
          const fait = faits.has(jour.cle);
          return (
            <li key={jour.cle} className="flex flex-1 flex-col items-center gap-1">
              <span
                className={
                  'grid h-9 w-full max-w-11 place-items-center rounded-xl text-kid-sm font-black ' +
                  (fait
                    ? 'bg-gold text-ink'
                    : jour.aujourdhui
                      ? 'border-2 border-dashed border-gold/70 text-muted'
                      : 'bg-line/60 text-muted')
                }
              >
                {fait ? '★' : jour.lettre}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * Les leçons, par matière ou par date.
 *
 * Deux façons de chercher, parce qu-on cherche deux choses différentes.
 * « Où est la leçon sur le vent ? » se cherche par matière. « Qu-est-ce
 * qu-on a fait en octobre ? » se cherche par date — et c-est cette
 * question-là qu-on se pose la veille d-un contrôle.
 *
 * Le choix tient dans l-URL (#date) plutôt que dans un état React : revenir
 * à la page par le bouton arrière retrouve la vue qu-on avait, et un parent
 * peut envoyer le lien directement.
 */
function MesLecons({
  lecons,
  matieres,
  childId,
  parDate,
}: {
  lecons: LeconResume[];
  matieres: MatiereResume[];
  childId: string;
  parDate: boolean;
}) {
  const mois = grouperParMois(lecons);
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-kid-lg font-extrabold">Mes leçons</h2>
        <div className="flex gap-1 rounded-full bg-line/60 p-1">
          <Link
            replace
            to={`/enfant/${childId}`}
            className={
              'inline-flex min-h-11 items-center rounded-full px-4 text-kid-xs font-black ' +
              (parDate ? 'text-ink-2' : 'bg-white-warm shadow-[var(--shadow-tile)]')
            }
          >
            Par matière
          </Link>
          <Link
            replace
            to={`/enfant/${childId}#date`}
            className={
              'inline-flex min-h-11 items-center rounded-full px-4 text-kid-xs font-black ' +
              (parDate ? 'bg-white-warm shadow-[var(--shadow-tile)]' : 'text-ink-2')
            }
          >
            Par date
          </Link>
        </div>
      </div>

      {parDate ? (
        <div className="mt-2 grid gap-4">
          {mois.map((groupe) => (
            <div key={groupe.cle || 'sans-date'} className="grid gap-2">
              <h3 className="text-kid font-extrabold text-ink-2">{groupe.titre}</h3>
              {groupe.lecons.map((lecon) => (
                <CarteLecon key={lecon.id} lecon={lecon} childId={childId} montrerMatiere />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {matieres.map((matiere) => (
            <CarteMatiere key={matiere.id} matiere={matiere} childId={childId} />
          ))}
        </div>
      )}
    </section>
  );
}

/**
 * L'espace École : ce qu'il y a à faire maintenant, les missions du jour et
 * les leçons. Le reste vit dans les autres espaces (voir Onglets) et dans Ma
 * case : empilé ici, l'enfant ne voyait jamais le bas de la page.
 */
export default function ChildHome() {
  const { childId } = useParams<{ childId: string }>();
  // La vue des leçons tient dans l-ancre : le bouton arrière la retrouve,
  // et un parent peut envoyer le lien de la vue chronologique.
  const parDate = useLocation().hash === '#date';

  const enfant = useEnfant(childId);

  const bord = useQuery({
    queryKey: ['tableau', childId],
    enabled: Boolean(childId),
    queryFn: () => chargerTableauDeBord(childId!),
  });

  if (enfant.isLoading || bord.isLoading) return <Chargement />;
  if (bord.error && !bord.data) return <ErrorNote error={bord.error} />;

  const d = bord.data!;
  const prenom = enfant.data?.first_name ?? '';
  const prochaine = d.lecons.find((l) => l.id === d.prochaineLecon);
  const restantes = d.autocollants.filter((a) => a.illustration && !a.acquis).length;

  const accueil = phraseDAccueil({
    serie: d.serie,
    objectif: d.objectif,
    imagesRestantes: restantes,
    reste: d.duesTotal,
    prenom,
  });

  // L'humeur de Niba dit en un coup d'œil ce que la phrase explique.
  const humeur: Humeur = d.objectif.atteint
    ? 'fete'
    : d.serie.jours > 0 && !d.serie.joueAujourdhui
      ? 'encourage'
      : d.jours.length > 0 && !d.serie.joueAujourdhui && d.serie.jours === 0
        ? 'manque'
        : 'content';

  return (
    <main className="enfant ciel min-h-dvh">
      {/* grid-cols-1 vaut minmax(0, 1fr) : sans lui la colonne prend la
          largeur du plus large de ses enfants, et un en-tête trop garni
          (prénom, flamme, cible, 28 710 K-Points) poussait TOUTE la page de
          vingt pixels hors d-un écran de 375. */}
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 pt-4 sm:px-6">
        <EnTeteEnfant childId={childId!} bord={d} />

        {/* À faire maintenant : une seule grande carte, en haut. */}
        {prochaine ? (
          <Link
            to={`/enfant/${childId}/lecon/${prochaine.id}`}
            className="tuile block overflow-hidden rounded-[var(--radius-card)] bg-sky shadow-[var(--shadow-card)]"
          >
            <Illustration cle={prochaine.illustration} forme="scene" alt="" priorite className="h-40 w-full object-cover sm:h-56" />
            <div className="p-4">
              <p className="text-kid-sm">
                À faire maintenant
                {!prochaine.etapeTerminee ? ` · ${PALIERS[prochaine.etape - 1]?.nom ?? ''}` : ''}
              </p>
              <h1 className={'mt-0.5 line-clamp-3 leading-tight font-bold text-balance ' + (prochaine.title.length > 28 ? 'text-kid-lg' : 'text-kid-xl')}>
                {prochaine.title}
              </h1>
              <p className="mt-1 text-kid-sm">
                {!prochaine.etapeTerminee
                  ? `Encore ${prochaine.etapeTotal - prochaine.etapeFaites} question${prochaine.etapeTotal - prochaine.etapeFaites > 1 ? 's' : ''} pour finir l’étape`
                  : d.duesTotal > 0
                    ? `${d.duesTotal} question${d.duesTotal > 1 ? 's' : ''} à revoir`
                    : 'Tout est à jour. Rejoue quand tu veux !'}
              </p>
              <span className="mt-3 grid min-h-[60px] place-items-center rounded-full bg-clay px-5 text-kid font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]">
                {prochaine.etapeTerminee && d.duesTotal === 0 ? 'Rejouer' : 'Continuer'}
              </span>
            </div>
          </Link>
        ) : (
          <section className="rounded-[var(--radius-card)] border border-line bg-white-warm p-6 text-center">
            <Illustration cle="repos" forme="objet" alt="" className="mx-auto h-28 w-28" />
            <h1 className="mt-3 text-kid-lg font-extrabold">Rien à faire</h1>
            <p className="mt-1 text-kid-sm text-muted">Demande à un parent.</p>
          </section>
        )}

        {/* Niba donne la raison de jouer aujourd'hui. */}
        <section className="monte flex items-center gap-3 rounded-[var(--radius-card)] border border-line bg-white-warm/85 px-4 py-3">
          <Mascotte humeur={humeur} taille={72} className="shrink-0" />
          <div className="min-w-0">
            <p className="text-kid-base leading-tight font-black text-balance">{accueil.titre}</p>
            <p className="mt-0.5 text-kid-sm text-muted">{accueil.sous}</p>
          </div>
        </section>

        {/* L'objectif et la semaine dans la même carte : ce sont deux façons de
            regarder la même habitude, aujourd'hui et sur sept jours. */}
        <section className="rounded-[var(--radius-card)] border border-line bg-white-warm/80 px-4 py-3">
          <div className="flex items-center gap-4">
            <AnneauObjectif objectif={d.objectif} />
            <div className="min-w-0 flex-1">
              <h2 className="text-kid-sm font-extrabold">Objectif du jour</h2>
              <p className="mt-0.5 text-kid-sm text-muted">
                {d.objectif.atteint
                  ? 'Atteint ! Tout le reste est du bonus.'
                  : `Encore ${d.objectif.cible - d.objectif.gagnees} K-Points.`}
              </p>
            </div>
          </div>
          <div className="mt-3 border-t border-line pt-3">
            <Semaine jours={d.jours} serie={d.serie} />
          </div>
        </section>

        <Quetes quetes={d.quetes} />

        {/* Avec une seule leçon, cette liste répéterait la carte du dessus.
            Elle n'apparaît qu'à partir de la deuxième. */}
        {d.lecons.length > 1 ? (
          <MesLecons
            lecons={d.lecons}
            matieres={d.matieres}
            childId={childId!}
            parDate={parDate}
          />
        ) : null}
      </div>
      <Onglets childId={childId!} ici="ecole" />
    </main>
  );
}
