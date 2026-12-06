-- Se Former Cameroun — la grande aventure : jusqu'où chaque enfant est allé.
--
-- Le jeu de plateforme où chaque barrière est une question de cours. Les
-- réponses vont dans `attempts`, comme en révision (le choix du père, le
-- même que pour les compositions) ; ici ne se garde que le parcours : la
-- distance, les barrières ouvertes, les fautes. C'est ce que lit le
-- classement de la semaine entre les frères.
--
-- La ligne naît au départ et se met à jour à chaque barrière : un enfant
-- qui quitte en route garde la distance qu'il a faite.

create table if not exists aventures (
  id         uuid primary key default gen_random_uuid(),
  child_id   uuid not null references children (id) on delete cascade,
  parent_id  uuid not null references auth.users (id) on delete cascade,
  distance   integer not null default 0 check (distance >= 0),
  portes     integer not null default 0 check (portes >= 0),
  justes     integer not null default 0 check (justes >= 0),
  fautes     integer not null default 0 check (fautes >= 0),
  cauris     integer not null default 0 check (cauris >= 0),
  finie      boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists aventures_par_enfant on aventures (child_id, created_at desc);

alter table aventures enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where tablename = 'aventures'
                 and policyname = 'parent lit ses aventures') then
    create policy "parent lit ses aventures" on aventures
      for select using (parent_id = auth.uid());
  end if;
  if not exists (select 1 from pg_policies where tablename = 'aventures'
                 and policyname = 'parent ajoute ses aventures') then
    create policy "parent ajoute ses aventures" on aventures
      for insert with check (
        parent_id = auth.uid()
        and exists (select 1 from children c where c.id = child_id and c.parent_id = auth.uid())
      );
  end if;
  if not exists (select 1 from pg_policies where tablename = 'aventures'
                 and policyname = 'parent met a jour ses aventures') then
    create policy "parent met a jour ses aventures" on aventures
      for update using (parent_id = auth.uid()) with check (parent_id = auth.uid());
  end if;
end $$;
