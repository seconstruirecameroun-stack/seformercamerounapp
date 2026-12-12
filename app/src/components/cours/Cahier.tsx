import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { BUCKET } from '../../lib/import';
import Icone from '../parent/Icone';
import { LIEN_SECOND } from '../parent/Cadre';
import { ErrorNote, Loading } from '../ui';
import { BoutonRond } from './Ecran';

/**
 * Les pages photographiées dont la leçon est sortie.
 *
 * Le compartiment est privé : chaque adresse est signée pour une heure, ce
 * qui couvre une relecture sans laisser d'adresse publique traîner.
 */
export default function Cahier({ documentId, batchId }: { documentId: string | null; batchId: string | null }) {
  const [choix, setChoix] = useState(0);
  const [grande, setGrande] = useState(false);
  const pages = useQuery({
    queryKey: ['pages-source', batchId ?? documentId],
    enabled: Boolean(documentId),
    staleTime: 50 * 60 * 1000,
    queryFn: async () => {
      const base = supabase.from('documents').select('id, page_no, storage_path').order('page_no');
      const { data, error } = batchId ? await base.eq('batch_id', batchId) : await base.eq('id', documentId!);
      if (error) throw error;
      return Promise.all(
        (data as Array<{ id: string; page_no: number; storage_path: string | null }>).map(async (p) => {
          const signe = p.storage_path
            ? (await supabase.storage.from(BUCKET).createSignedUrl(p.storage_path, 3600)).data
            : null;
          return { id: p.id, url: signe?.signedUrl ?? null, pdf: Boolean(p.storage_path?.toLowerCase().endsWith('.pdf')) };
        }),
      );
    },
  });
  if (!documentId) return null;
  if (pages.isLoading) return <Loading label="J’ouvre les pages…" />;
  if (!pages.data) return <ErrorNote error="Les pages du cahier ne s’ouvrent pas. Vous pouvez relire sans elles." />;
  const p = pages.data[choix];
  if (!p) return null;
  return (
    <div className="grid min-w-0 gap-3">
      {p.url && !p.pdf ? (
        <button
          type="button"
          aria-label={`Agrandir la page ${choix + 1}`}
          onClick={() => setGrande(true)}
          className="tuile block max-h-72 w-full overflow-hidden rounded-[var(--radius-card)] bg-sand lg:max-h-[65dvh]"
        >
          <img src={p.url} alt={`Page ${choix + 1} du cahier`} className="w-full" />
        </button>
      ) : p.url ? (
        <a href={p.url} target="_blank" rel="noreferrer" className={LIEN_SECOND}>
          <Icone nom="feuille" />
          Ouvrir la page {choix + 1}
        </a>
      ) : (
        <p className="text-base text-ink-2">Cette page ne s’ouvre pas.</p>
      )}
      {pages.data.length > 1 ? (
        <div className="flex gap-2 overflow-x-auto" role="group" aria-label="Les pages du cahier">
          {pages.data.map((x, i) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={i === choix}
              onClick={() => setChoix(i)}
              className={
                'min-h-12 shrink-0 grow rounded-full border-2 px-4 text-base font-semibold ' +
                (i === choix ? 'border-ink bg-ink text-white-warm' : 'border-line bg-white-warm')
              }
            >
              Page {i + 1}
            </button>
          ))}
        </div>
      ) : null}
      {grande && p.url ? (
        <div role="dialog" aria-modal="true" aria-label="Page agrandie" className="fixed inset-0 z-50 overflow-auto bg-ink">
          <img
            src={p.url}
            alt={`Page ${choix + 1} du cahier`}
            className="w-[180%] max-w-none lg:mx-auto lg:w-auto lg:max-w-full"
          />
          <span className="fixed top-4 right-4">
            <BoutonRond nom="croix" label="Refermer la page" onClick={() => setGrande(false)} />
          </span>
        </div>
      ) : null}
    </div>
  );
}
