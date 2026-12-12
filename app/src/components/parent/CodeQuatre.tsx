import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { deverrouiller } from '../PinGate';
import { ErrorNote } from '../ui';
import { LIEN_SECOND, SousTitre } from './Cadre';

/**
 * Les quatre chiffres qui ferment l'espace parent, choisis pendant l'accueil.
 * Rien ne s'affiche si un code existe déjà.
 */
export default function CodeQuatre({ intro }: { intro: string }) {
  const qc = useQueryClient();
  const [code, setCode] = useState('');
  const defini = useQuery({
    queryKey: ['pin-set'],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('parent_pin_is_set');
      if (error) throw error;
      return data as boolean;
    },
  });
  const garder = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.rpc('set_parent_pin', { new_pin: code });
      if (error) throw error;
      // Avant de relire : sinon le verrou se ferme sur le parent lui-même.
      deverrouiller();
      await Promise.all([
        qc.invalidateQueries({ queryKey: ['pin-set'] }),
        qc.invalidateQueries({ queryKey: ['guide'] }),
      ]);
    },
  });

  if (garder.isSuccess)
    return (
      <p role="status" className="rounded-[var(--radius-card)] bg-mint p-5 text-center text-[17px] font-semibold">
        Code enregistré. Gardez-le pour vous.
      </p>
    );
  if (defini.data !== false) return null;

  return (
    <form
      className="grid gap-3 rounded-[var(--radius-card)] bg-white-warm p-5 shadow-[var(--shadow-card)]"
      onSubmit={(e) => {
        e.preventDefault();
        garder.mutate();
      }}
    >
      <SousTitre>{intro}</SousTitre>
      <p className="text-base text-ink-2">
        Quatre chiffres. Sans eux, votre enfant pourrait entrer dans l’espace parent.
      </p>
      <div className="flex gap-2">
        <input
          aria-label="Code à quatre chiffres"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
          className="min-h-[54px] w-full min-w-0 flex-1 rounded-2xl border-2 border-line bg-white px-4 text-center text-2xl font-bold tracking-[0.5em] outline-none transition focus:border-clay"
        />
        <button type="submit" disabled={code.length !== 4 || garder.isPending} className={LIEN_SECOND + ' disabled:opacity-50'}>
          Garder
        </button>
      </div>
      {garder.error ? <ErrorNote error="Le code n’a pas pu être enregistré. Réessayez." /> : null}
    </form>
  );
}
