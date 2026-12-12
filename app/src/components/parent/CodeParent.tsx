import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { deverrouiller } from '../PinGate';
import { Button, Card, ErrorNote, Field } from '../ui';

/** Le code à quatre chiffres qui ferme l'espace parent (voir PinGate). */
export default function CodeParent() {
  const qc = useQueryClient();
  const [pin, setPin] = useState('');
  const [done, setDone] = useState(false);

  const isSet = useQuery({
    queryKey: ['pin-set'],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('parent_pin_is_set');
      if (error) throw error;
      return data as boolean;
    },
  });

  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.rpc('set_parent_pin', { new_pin: pin });
      if (error) throw error;
    },
    onSuccess: () => {
      deverrouiller();
      setPin('');
      setDone(true);
      isSet.refetch();
      qc.invalidateQueries({ queryKey: ['guide'] });
    },
  });

  return (
    <Card
      titre="Code de l’espace parent"
      sous="Quatre chiffres qui protègent l’import, la validation et les réglages."
    >
      <p
        className={
          'rounded-2xl px-4 py-3 text-sm font-semibold ' +
          (isSet.data ? 'bg-leaf/15 text-leaf' : 'bg-gold/25 text-ink-2')
        }
      >
        {isSet.data
          ? 'Un code est défini. Vous pouvez le remplacer ci-dessous.'
          : 'Aucun code pour l’instant : sur cet appareil, l’espace parent est ouvert à tous — y compris à vos enfants.'}
      </p>
      <form
        className="mt-4 flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          save.mutate();
        }}
      >
        <Field
          label="Nouveau code"
          inputMode="numeric"
          maxLength={4}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
        />
        <Button type="submit" disabled={pin.length !== 4 || save.isPending}>
          Enregistrer
        </Button>
      </form>
      {save.error ? <ErrorNote error={save.error} /> : null}
      {done ? <p className="mt-3 text-sm text-leaf">Code enregistré.</p> : null}
    </Card>
  );
}
