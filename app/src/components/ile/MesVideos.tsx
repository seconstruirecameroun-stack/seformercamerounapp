import { useEffect, useState } from 'react';
import { lecteurDe, vignetteDe, type VideoDePause } from '../../lib/videosDePause';

/**
 * Le coin vidéo de l'île : la liste que le parent a choisie, à regarder
 * avec le ticket. Quand le ticket finit (`peutRegarder` devient faux), le
 * lecteur est retiré de la page : la vidéo s'arrête net, sans négociation.
 */
export default function MesVideos({
  videos,
  peutRegarder,
  min,
  sec,
  onLecture,
}: {
  videos: VideoDePause[];
  peutRegarder: boolean;
  min: number;
  sec: string;
  /** Une vidéo joue, ou s'arrête : le ticket ne se consume que pendant ce temps. */
  onLecture?: (joue: boolean) => void;
}) {
  const [enCours, setEnCours] = useState<VideoDePause | null>(null);
  const joue = Boolean(enCours && peutRegarder);
  useEffect(() => {
    onLecture?.(joue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [joue]);
  useEffect(() => () => onLecture?.(false), [onLecture]);
  /** La vidéo a été coupée par la fin du ticket : on le lui dit, sans détour. */
  const [coupee, setCoupee] = useState(false);

  useEffect(() => {
    if (!peutRegarder && enCours) {
      setEnCours(null);
      setCoupee(true);
    }
  }, [peutRegarder, enCours]);

  if (videos.length === 0) return null;

  return (
    <section className="mt-3 rounded-[var(--radius-card)] border-2 border-line bg-white-warm p-3">
      <p className="text-kid-xs font-black tracking-wide text-clay-dark">📺 MES VIDÉOS</p>
      <p className="text-kid-xs font-bold text-ink-2">
        {peutRegarder
          ? 'Elles se regardent avec ton ticket. Quand il est fini, la vidéo s’arrête.'
          : 'Gagne un ticket en travaillant tes leçons pour regarder une vidéo.'}
      </p>
      <ul className="mt-2 grid grid-cols-2 gap-2">
        {videos.map((v) => (
          <li key={v.id}>
            <button
              type="button"
              disabled={!peutRegarder}
              onClick={() => setEnCours(v)}
              className={
                'w-full overflow-hidden rounded-[var(--radius-tile)] border-2 border-line text-left ' +
                (peutRegarder ? 'hover:border-ink-2' : 'opacity-50')
              }
            >
              <img src={vignetteDe(v.id)} alt="" width={320} height={180} loading="lazy" className="aspect-video w-full object-cover" />
              <span className="block px-2 pt-1 text-kid-xs leading-tight font-bold">{v.titre}</span>
              <span className="block px-2 pb-1 text-[11px] font-bold text-ink-2 tabular-nums">⏱ {v.duree}</span>
            </button>
          </li>
        ))}
      </ul>

      {coupee ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-4" role="dialog" aria-label="Ticket fini">
          <div className="max-w-xs rounded-[var(--radius-card)] bg-white-warm p-5 text-center shadow-[var(--shadow-card)]">
            <p className="text-kid-lg font-black">⏰ Ton ticket est fini !</p>
            <p className="mt-1 text-kid-sm font-bold text-ink-2">
              La vidéo s’arrête là. Travaille une leçon pour gagner un nouveau ticket.
            </p>
            <button
              type="button"
              onClick={() => setCoupee(false)}
              className="mt-3 min-h-[48px] w-full rounded-full bg-clay px-4 text-kid-sm font-black text-white-warm"
            >
              D’accord
            </button>
          </div>
        </div>
      ) : null}

      {enCours && peutRegarder ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-3" role="dialog" aria-label={enCours.titre}>
          <div className="w-full max-w-2xl">
            <div className="mb-2 flex items-center justify-between gap-2 text-white-warm">
              <p className="text-kid-sm font-black tabular-nums">🎟️ {min}:{sec}</p>
              <button
                type="button"
                onClick={() => setEnCours(null)}
                className="min-h-[48px] rounded-full bg-white-warm px-4 text-kid-sm font-black text-ink"
              >
                Fermer ✕
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-[var(--radius-tile)] bg-black">
              <iframe
                key={enCours.id}
                src={lecteurDe(enCours.id)}
                title={enCours.titre}
                className="h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
