import type { Autocollant, MatiereResume } from '../lib/dashboard';
import { grouperEnAlbums } from '../lib/rangement';
import Illustration from './Illustration';

/**
 * La collection, rangée en albums.
 *
 * Elle était une seule grille de deux cents images : trente rangées
 * qu-aucun enfant ne parcourt. Un album par matière, replié, montre d-un
 * coup d-oeil où on en est partout, et s-ouvre sur celui qu-on veut.
 *
 * Les albums sont repliés par défaut, sauf s-il n-y en a qu-un : plier une
 * seule section n-économise rien et ajoute un clic.
 */
function Album({ album, seul }: { album: ReturnType<typeof grouperEnAlbums>[number]; seul: boolean }) {
  const complet = album.gagnes === album.total;
  return (
    <details open={seul} className="rounded-[var(--radius-card)] border border-line bg-white-warm/80">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3">
        <span
          aria-hidden="true"
          className="h-8 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: album.couleur ?? 'var(--color-clay)' }}
        />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className="truncate text-kid-sm font-extrabold">
              {album.titre}
              {complet ? <span aria-label="album complet"> 🏅</span> : null}
            </span>
            <span className="shrink-0 text-kid-xs font-black tabular-nums text-muted">
              {album.gagnes}/{album.total}
            </span>
          </span>
          <span className="mt-1 block h-2 overflow-hidden rounded-full bg-line">
            <span
              className="block h-full rounded-full transition-[width] duration-700"
              style={{
                width: `${Math.round((album.gagnes / Math.max(1, album.total)) * 100)}%`,
                backgroundColor: album.couleur ?? 'var(--color-gold)',
              }}
            />
          </span>
        </span>
      </summary>
      <ul className="grid grid-cols-4 gap-2 px-4 pb-4 sm:grid-cols-6">
        {album.images.map((a) => (
          <li key={a.notionId}>
            <div
              title={a.statement}
              className={
                'relative aspect-square overflow-hidden rounded-2xl border-2 ' +
                (a.acquis ? 'border-gold bg-white-warm' : 'border-line bg-line/40')
              }
            >
              <Illustration
                cle={a.illustration}
                forme="objet"
                alt={a.acquis ? a.statement : ''}
                className={
                  'h-full w-full object-cover transition ' +
                  (a.acquis ? '' : 'opacity-35 grayscale')
                }
              />
              {!a.acquis ? (
                <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-white-warm/90 text-kid-sm font-black text-ink-2">
                    ?
                  </span>
                </span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function Collection({
  autocollants,
  matieres,
}: {
  autocollants: Autocollant[];
  matieres: MatiereResume[];
}) {
  const avec = autocollants.filter((a) => a.illustration);
  if (avec.length === 0) return null;
  const gagnes = avec.filter((a) => a.acquis).length;
  const reste = avec.length - gagnes;
  const albums = grouperEnAlbums(autocollants, matieres);

  return (
    <section>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-kid-lg font-extrabold">Ma collection</h2>
        <span className="text-kid-sm font-bold text-muted">
          {gagnes} sur {avec.length}
        </span>
      </div>
      <p className="mt-1 text-kid-sm text-muted">
        {/* Dire ce qui manque, et à quelle condition : « gagne-les en jouant »
            n'apprend pas à l'enfant comment on les gagne. */}
        {gagnes === 0
          ? 'Monte une leçon jusqu’à l’étape 3 pour gagner ta première image.'
          : reste === 0
            ? 'Collection complète. Bravo !'
            : `Encore ${reste} image${reste > 1 ? 's' : ''} à trouver.`}
      </p>
      <div className="mt-3 grid gap-2">
        {albums.map((album) => (
          <Album key={album.matiereId ?? 'autres'} album={album} seul={albums.length === 1} />
        ))}
      </div>
    </section>
  );
}
