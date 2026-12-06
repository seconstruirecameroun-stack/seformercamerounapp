-- Se Former Cameroun — l'île de chaque enfant, gardée en base.
--
-- Jusqu'ici, l'île (maisons bâties, champs plantés, temps de jeu du jour)
-- ne vivait que dans le navigateur. Le 6 décembre, le navigateur a été
-- remis à zéro et les deux îles sont reparties de rien. Elle se garde donc
-- ici, une ligne par enfant, et le navigateur n'en est plus que la copie.
--
-- `etat` est le même objet que l'application gardait localement (cases,
-- trésors posés, seau de pêche, temps joué du jour…). L'application le
-- vérifie à la lecture : une valeur abîmée donne une île neuve, jamais
-- une erreur.

create table if not exists iles (
  child_id   uuid primary key references children (id) on delete cascade,
  parent_id  uuid not null references auth.users (id) on delete cascade,
  etat       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table iles enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where tablename = 'iles'
                 and policyname = 'parent lit ses iles') then
    create policy "parent lit ses iles" on iles
      for select using (parent_id = auth.uid());
  end if;
  if not exists (select 1 from pg_policies where tablename = 'iles'
                 and policyname = 'parent ajoute ses iles') then
    create policy "parent ajoute ses iles" on iles
      for insert with check (
        parent_id = auth.uid()
        and exists (select 1 from children c where c.id = child_id and c.parent_id = auth.uid())
      );
  end if;
  if not exists (select 1 from pg_policies where tablename = 'iles'
                 and policyname = 'parent met a jour ses iles') then
    create policy "parent met a jour ses iles" on iles
      for update using (parent_id = auth.uid()) with check (parent_id = auth.uid());
  end if;
end $$;
