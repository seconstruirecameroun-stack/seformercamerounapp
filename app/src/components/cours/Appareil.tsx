import { useEffect, useRef, useState } from 'react';
import Icone from '../parent/Icone';
import type { PagePrise } from '../../lib/envois';
import { BoutonRond } from './Ecran';

/**
 * L'appareil photo, dans l'app.
 *
 * L'appareil du téléphone rend une photo et referme : trois pages de cahier
 * voulaient dire trois allers-retours. Ici on tourne la page et on appuie.
 */
export default function Appareil({
  pages,
  une = null,
  onPhoto,
  onEffacer,
  onFini,
  onBloque,
}: {
  pages: PagePrise[];
  /** Le numéro de la seule page à reprendre. */
  une?: number | null;
  onPhoto: (f: File) => void;
  onEffacer: () => void;
  onFini: () => void;
  onBloque: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const flux = useRef<MediaStream | null>(null);
  const [pret, setPret] = useState(false);
  const [lampe, setLampe] = useState<boolean | null>(null);
  const [eclat, setEclat] = useState(false);
  /** Les photos prises dont l'aperçu n'est pas encore arrivé. */
  const prises = useRef(0);
  const bloque = useRef(onBloque);
  bloque.current = onBloque;

  useEffect(() => {
    let parti = false;
    if (!navigator.mediaDevices?.getUserMedia) {
      bloque.current();
      return;
    }
    navigator.mediaDevices
      .getUserMedia({
        audio: false,
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 2560 }, height: { ideal: 1920 } },
      })
      .then((f) => {
        if (parti) return f.getTracks().forEach((t) => t.stop());
        flux.current = f;
        if (video.current) video.current.srcObject = f;
        const possible = f.getVideoTracks()[0]?.getCapabilities?.() as { torch?: boolean } | undefined;
        if (possible?.torch) setLampe(false);
      })
      .catch(() => {
        if (!parti) bloque.current();
      });
    return () => {
      parti = true;
      flux.current?.getTracks().forEach((t) => t.stop());
      flux.current = null;
    };
  }, []);

  async function declencher() {
    const v = video.current;
    if (!v || !v.videoWidth) return;
    const toile = document.createElement('canvas');
    toile.width = v.videoWidth;
    toile.height = v.videoHeight;
    toile.getContext('2d')?.drawImage(v, 0, 0);
    setEclat(true);
    window.setTimeout(() => setEclat(false), 140);
    const blob = await new Promise<Blob | null>((r) => toile.toBlob(r, 'image/jpeg', 0.88));
    if (!blob) return;
    prises.current += 1;
    onPhoto(new File([blob], `page-${Date.now()}-${prises.current}.jpg`, { type: 'image/jpeg' }));
  }

  async function allumer() {
    const suite = !lampe;
    try {
      await flux.current?.getVideoTracks()[0]?.applyConstraints({ advanced: [{ torch: suite } as MediaTrackConstraintSet] });
      setLampe(suite);
    } catch {
      setLampe(null);
    }
  }

  return (
    <div role="dialog" aria-modal="true" aria-label="Appareil photo" className="fixed inset-0 z-50 flex flex-col bg-ink text-white-warm">
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <video
          ref={video}
          autoPlay
          muted
          playsInline
          onLoadedMetadata={() => setPret(true)}
          className="absolute inset-0 h-full w-full object-contain"
        />
        {/* Les quatre coins : toute la page doit tenir dedans. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-20 bottom-5">
          {['top-0 left-0 border-t-4 border-l-4', 'top-0 right-0 border-t-4 border-r-4', 'bottom-0 left-0 border-b-4 border-l-4', 'bottom-0 right-0 border-b-4 border-r-4'].map((c) => (
            <span key={c} className={'absolute size-10 border-white-warm ' + c} />
          ))}
        </div>
        {eclat ? <span className="absolute inset-0 bg-white-warm/80" /> : null}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <BoutonRond nom="croix" label="Fermer l’appareil photo" onClick={onFini} className="bg-white-warm text-ink" />
          <span className="rounded-full bg-ink px-4 py-2 font-kid text-lg font-semibold">
            Page {une ?? pages.length + 1}
          </span>
          {lampe === null ? (
            <span className="size-12" />
          ) : (
            <BoutonRond
              nom="eclair"
              label={lampe ? 'Éteindre la lampe' : 'Allumer la lampe'}
              onClick={() => void allumer()}
              className={lampe ? 'bg-gold text-ink' : 'bg-white-warm text-ink'}
            />
          )}
        </div>
      </div>

      <div className="grid shrink-0 gap-4 px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="flex min-h-[72px] items-center gap-2.5 overflow-x-auto">
          {une
            ? null
            : pages.slice(-3).map((p) => (
                <span key={p.id} className="relative h-[72px] w-14 shrink-0 overflow-hidden rounded-lg bg-white-warm">
                  {p.url ? <img src={p.url} alt="" className="h-full w-full object-cover" /> : null}
                  <span className="absolute right-1 bottom-1 grid size-6 place-items-center rounded-full bg-leaf text-sm font-bold">
                    {pages.indexOf(p) + 1}
                  </span>
                </span>
              ))}
          <span aria-live="polite" className="text-base">
            {une
              ? `Reprenez la page ${une}, bien à plat.`
              : pages.length === 0
                ? 'Toute la page dans le cadre.'
                : 'Tournez la page et continuez.'}
          </span>
        </div>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          {une || pages.length === 0 ? (
            <span />
          ) : (
            <button type="button" onClick={onEffacer} className="min-h-12 text-base font-semibold">
              Effacer la dernière
            </button>
          )}
          <button
            type="button"
            disabled={!pret}
            onClick={() => void declencher()}
            aria-label="Prendre la photo"
            className="tuile size-20 rounded-full border-4 border-white-warm p-1 disabled:opacity-40"
          >
            <span className="block h-full w-full rounded-full bg-white-warm" />
          </button>
          {une || pages.length === 0 ? (
            <span />
          ) : (
            <button
              type="button"
              onClick={onFini}
              className="tuile inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-clay-dark px-4 font-kid text-lg font-semibold"
            >
              <Icone nom="ok" taille={20} />
              Terminé
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
