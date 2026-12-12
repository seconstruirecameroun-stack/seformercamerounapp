-- KlassAmy : les cinq circuits de l'aventure.
--
-- Chaque parcours dit maintenant sur quel circuit il a été couru, pour que
-- chaque circuit ait son record et son classement de la semaine. Les
-- parcours déjà faits mélangeaient toutes les matières : c'est le Grand Tour.
--
-- À passer AVANT de publier l'app des circuits. L'ancienne app continue de
-- marcher après ce changement.

alter table aventures add column if not exists circuit text not null default 'tour';

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'aventures_circuit_connu') then
    alter table aventures add constraint aventures_circuit_connu
      check (circuit in ('tour', 'marche', 'contes', 'plantation', 'chefferie'));
  end if;
end $$;
