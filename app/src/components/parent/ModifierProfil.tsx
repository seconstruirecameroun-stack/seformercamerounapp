import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import type { ClassRow } from '../../types/db';
import { Button, ErrorNote, Field, Loading } from '../ui';
import { SousTitre } from './Cadre';
import ChoixClasse from './ChoixClasse';
import ChoixEmoji from './ChoixEmoji';

type Profil = {
  first_name: string;
  avatar: string | null;
  class_id: string | null;
  school: string | null;
  birth_date: string | null;
};

/** Corriger ou compléter le profil d'un enfant : ce que l'accueil n'a pas demandé. */
export default function ModifierProfil({
  enfantId,
  classes,
  onFini,
}: {
  enfantId: string;
  classes: ClassRow[];
  onFini: () => void;
}) {
  const profil = useQuery({
    // Hors de « children », que l'appareil garde en mémoire : une date de
    // naissance n'a pas à y rester.
    queryKey: ['profil-enfant', enfantId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('children')
        .select('first_name, avatar, class_id, school, birth_date')
        .eq('id', enfantId)
        .single();
      if (error) throw error;
      return data as Profil;
    },
  });
  if (profil.error) return <ErrorNote error={profil.error} />;
  if (!profil.data || classes.length === 0) return <Loading />;
  return <Formulaire enfantId={enfantId} depart={profil.data} classes={classes} onFini={onFini} />;
}

function Formulaire({
  enfantId,
  depart,
  classes,
  onFini,
}: {
  enfantId: string;
  depart: Profil;
  classes: ClassRow[];
  onFini: () => void;
}) {
  const qc = useQueryClient();
  const [p, setP] = useState(depart);
  const garder = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('children')
        .update({
          first_name: p.first_name.trim(),
          avatar: p.avatar,
          class_id: p.class_id,
          school: p.school?.trim() || null,
          birth_date: p.birth_date || null,
        })
        .eq('id', enfantId);
      if (error) throw error;
    },
    onSuccess: () => {
      // La classe décide des leçons : tout ce qui parle de l'enfant se relit.
      void qc.invalidateQueries();
      onFini();
    },
  });

  return (
    <form
      className="grid max-w-xl gap-5 rounded-[var(--radius-card)] border border-line bg-white-warm p-5"
      onSubmit={(e) => {
        e.preventDefault();
        garder.mutate();
      }}
    >
      <SousTitre>Son profil</SousTitre>
      <Field
        label="Son prénom"
        required
        value={p.first_name}
        onChange={(e) => setP({ ...p, first_name: e.target.value })}
      />
      <ChoixClasse classes={classes} valeur={p.class_id ?? ''} onChange={(id) => setP({ ...p, class_id: id })} />
      {p.class_id && p.class_id !== depart.class_id ? (
        <p className="rounded-2xl bg-sand px-4 py-3 text-base">
          Il verra les leçons de sa nouvelle classe. Celles de l’ancienne restent dans vos cours.
        </p>
      ) : null}
      <div>
        <p className="mb-2 text-sm font-bold">Son emoji</p>
        <ChoixEmoji valeur={p.avatar ?? '🦁'} onChange={(avatar) => setP({ ...p, avatar })} />
      </div>
      <Field
        label="Son école"
        hint="Facultative."
        value={p.school ?? ''}
        onChange={(e) => setP({ ...p, school: e.target.value })}
      />
      <Field
        label="Sa date de naissance"
        hint="Facultative."
        type="date"
        value={p.birth_date ?? ''}
        onChange={(e) => setP({ ...p, birth_date: e.target.value })}
      />
      {garder.error ? <ErrorNote error="Le profil n’a pas pu être enregistré. Vérifiez la connexion, puis réessayez." /> : null}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={garder.isPending || !p.first_name.trim() || !p.class_id}>
          {garder.isPending ? 'Un instant…' : 'Enregistrer'}
        </Button>
        <Button type="button" variant="ghost" onClick={onFini}>
          Annuler
        </Button>
      </div>
    </form>
  );
}
