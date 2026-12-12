-- L'abonnement de la famille, et ses paiements Mobile Money.
--
-- Quatre partis pris :
--
-- 1. Un interrupteur général, éteint au départ. Tant que « paiement_actif »
--    ne vaut pas « oui » dans app_config, rien n'est compté ni refusé : l'app
--    reste gratuite et sans limite, comme l'annonce la page d'accueil.
--
-- 2. Le prix vit ici et nulle part ailleurs. Le téléphone du parent envoie le
--    nom d'une formule, jamais un montant.
--
-- 3. Le parent lit son compte, il ne l'écrit pas. Seule la fonction
--    « paiement », une fois l'argent confirmé par MeSomb, appelle
--    valider_paiement.
--
-- 4. Une leçon publiée reste jouable pour toujours. La limite ne porte que
--    sur la lecture de nouveaux cours : c'est elle qui coûte, et un enfant
--    n'a pas à perdre ses cours parce qu'un mois n'a pas été payé.
--
-- Pour ouvrir les paiements à tous :
--   insert into app_config values ('paiement_actif', 'oui')
--   on conflict (cle) do update set valeur = excluded.valeur;
--
-- Pour les essayer d'abord sur un seul compte (il voit aussi la formule
-- d'essai à 100 FCFA) :
--   insert into app_config select 'paiement_testeur', id::text
--   from auth.users where email = 'ADRESSE-DU-COMPTE'
--   on conflict (cle) do update set valeur = excluded.valeur;

-- ───────────────────────────── les formules ─────────────────────────────

create table tarifs (
  code    text primary key,
  libelle text not null,
  detail  text,
  prix    int  not null check (prix > 0),
  -- Une formule prolonge l'abonnement, ou ajoute des leçons.
  mois    int  not null default 0 check (mois >= 0),
  lecons  int  not null default 0 check (lecons >= 0),
  rang    int  not null default 0,
  -- Réservée au compte qui essaie le paiement avant l'ouverture.
  essai   boolean not null default false
);

insert into tarifs (code, libelle, detail, prix, mois, lecons, rang, essai) values
  ('mois',      '1 mois',         null,     3000, 1, 0, 1, false),
  ('trimestre', '1 trimestre',    '3 mois', 8000, 3, 0, 2, false),
  ('annee',     'Année scolaire', '9 mois', 22500, 9, 0, 3, false),
  ('lecons5',   '5 leçons de plus', null,   2000, 0, 5, 4, false),
  ('essai',     'Essai du paiement', 'n’ajoute rien au compte', 100, 0, 0, 5, true);

alter table tarifs enable row level security;
revoke all on tarifs from anon, authenticated;

-- ───────────────────────────── le compte ─────────────────────────────

create table abonnements (
  parent_id  uuid primary key references auth.users (id) on delete cascade,
  -- Début de la période continue en cours : les mois de leçons se comptent
  -- depuis ce jour, pas depuis le premier du mois. Payer un 28 ne doit ni
  -- voler ni offrir un mois.
  debut      timestamptz,
  fin        timestamptz,
  lecons_sup int not null default 0 check (lecons_sup >= 0),
  updated_at timestamptz not null default now()
);

create table paiements (
  id         uuid primary key default gen_random_uuid(),
  parent_id  uuid not null references auth.users (id) on delete cascade,
  -- Notre référence, transmise à MeSomb : elle sert à retrouver un paiement
  -- confirmé en retard, et à ne jamais l'encaisser deux fois. Elle commence
  -- par « klassamy- », car le compte MeSomb sert aussi à une autre activité.
  ref        text not null unique,
  tarif      text not null references tarifs (code),
  montant    int  not null check (montant > 0),
  service    text not null check (service in ('MTN', 'ORANGE')),
  numero     text not null,
  statut     text not null default 'attente' check (statut in ('attente', 'paye', 'echec')),
  created_at timestamptz not null default now(),
  paye_le    timestamptz
);

create index paiements_parent_idx on paiements (parent_id, created_at desc);
create index paiements_attente_idx on paiements (created_at) where statut = 'attente';

-- Les leçons lues, comptées à part : compter la table lessons laisserait
-- effacer une leçon pour en regagner une.
create table lecons_comptees (
  lesson_id  uuid primary key,
  parent_id  uuid not null references auth.users (id) on delete cascade,
  source     text not null check (source in ('gratuit', 'decouverte', 'mois', 'sup')),
  created_at timestamptz not null default now()
);

create index lecons_comptees_parent_idx on lecons_comptees (parent_id, source, created_at);

alter table abonnements     enable row level security;
alter table paiements       enable row level security;
alter table lecons_comptees enable row level security;

revoke all on abonnements, paiements, lecons_comptees from anon, authenticated;
grant select on paiements to authenticated;

create policy "parent lit ses paiements" on paiements
  for select to authenticated using (parent_id = auth.uid());

-- ───────────────────────────── l'état du compte ─────────────────────────────

create or replace function etat_du_compte(p_parent uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  a          abonnements%rowtype;
  ouvert     boolean := exists (select 1 from app_config where cle = 'paiement_actif' and valeur = 'oui');
  testeur    boolean := exists (select 1 from app_config where cle = 'paiement_testeur' and valeur = p_parent::text);
  abonne     boolean;
  ecoules    int;
  depuis     timestamptz;
  prochain   timestamptz;
  incluses   int;
  utilisees  int;
  sup        int;
begin
  select * into a from abonnements where parent_id = p_parent;
  abonne := coalesce(a.fin > now(), false);
  sup := coalesce(a.lecons_sup, 0);

  if abonne then
    incluses := 8;
    ecoules := extract(year from age(now(), a.debut))::int * 12
             + extract(month from age(now(), a.debut))::int;
    depuis := a.debut + make_interval(months => ecoules);
    prochain := a.debut + make_interval(months => ecoules + 1);
    if prochain >= a.fin then prochain := null; end if;
    select count(*) into utilisees from lecons_comptees
     where parent_id = p_parent and source = 'mois' and created_at >= depuis;
  else
    -- La découverte : trois leçons, une fois, sans date limite.
    incluses := 3;
    select count(*) into utilisees from lecons_comptees
     where parent_id = p_parent and source = 'decouverte';
  end if;

  return jsonb_build_object(
    'gratuit', not ouvert,
    'paiement_ouvert', ouvert or testeur,
    'abonne', abonne,
    'fin', a.fin,
    'incluses', incluses,
    'utilisees', utilisees,
    'supplement', sup,
    'restantes', greatest(incluses - utilisees, 0) + sup,
    'renouvellement', prochain,
    'tarifs', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'code', t.code, 'libelle', t.libelle, 'detail', t.detail,
        'prix', t.prix, 'mois', t.mois, 'lecons', t.lecons
      ) order by t.rang), '[]'::jsonb)
      from tarifs t where testeur or not t.essai
    )
  );
end;
$$;

create or replace function mon_compte()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select case when auth.uid() is null then null else etat_du_compte(auth.uid()) end;
$$;

-- Appelée par analyze-document avant de lire un cahier.
create or replace function peut_lire_un_cours()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((c->>'gratuit')::boolean or (c->>'restantes')::int > 0, false)
  from (select mon_compte() as c) x;
$$;

-- ───────────────────────────── le compteur ─────────────────────────────
-- Posé sur la table : aucun chemin d'écriture ne peut l'oublier. Seules les
-- leçons tirées d'un document comptent ; la démonstration est offerte.
--
-- Un même envoi peut porter trois leçons alors qu'il n'en restait qu'une. On
-- les garde toutes : jeter deux pages du cahier du soir serait incompris.

create or replace function compter_la_lecon()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  c   jsonb := etat_du_compte(new.parent_id);
  src text;
begin
  if (c->>'gratuit')::boolean then
    src := 'gratuit';
  elsif (c->>'utilisees')::int < (c->>'incluses')::int or (c->>'supplement')::int = 0 then
    src := case when (c->>'abonne')::boolean then 'mois' else 'decouverte' end;
  else
    src := 'sup';
    update abonnements set lecons_sup = lecons_sup - 1, updated_at = now()
     where parent_id = new.parent_id and lecons_sup > 0;
  end if;
  insert into lecons_comptees (lesson_id, parent_id, source)
  values (new.id, new.parent_id, src)
  on conflict (lesson_id) do nothing;
  return new;
end;
$$;

create trigger lessons_compter
  after insert on lessons
  for each row when (new.document_id is not null)
  execute function compter_la_lecon();

-- ───────────────────────────── l'argent est arrivé ─────────────────────────────
-- Appelée une ou dix fois pour la même référence, elle ne crédite qu'une
-- fois : la ligne est verrouillée, et un paiement déjà crédité ressort.

create or replace function valider_paiement(p_ref text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  p paiements%rowtype;
  t tarifs%rowtype;
begin
  select * into p from paiements where ref = p_ref for update;
  if not found then raise exception 'paiement inconnu'; end if;
  if p.statut = 'paye' then return false; end if;

  select * into t from tarifs where code = p.tarif;

  insert into abonnements (parent_id) values (p.parent_id) on conflict do nothing;
  update abonnements set
    debut = case when t.mois = 0 then debut when fin > now() then debut else now() end,
    -- Payer en avance prolonge : les jours restants ne sont pas perdus.
    fin = case when t.mois = 0 then fin
               else greatest(coalesce(fin, now()), now()) + make_interval(months => t.mois) end,
    lecons_sup = lecons_sup + t.lecons,
    updated_at = now()
  where parent_id = p.parent_id;

  update paiements set statut = 'paye', paye_le = now() where ref = p_ref;
  return true;
end;
$$;

revoke all on function etat_du_compte(uuid)   from public, anon, authenticated;
revoke all on function compter_la_lecon()     from public, anon, authenticated;
revoke all on function valider_paiement(text) from public, anon, authenticated;
revoke all on function mon_compte()           from public, anon;
revoke all on function peut_lire_un_cours()   from public, anon;
grant execute on function mon_compte()         to authenticated;
grant execute on function peut_lire_un_cours() to authenticated;
grant execute on function valider_paiement(text) to service_role;
grant select, insert, update on paiements to service_role;
grant select on tarifs, app_config to service_role;

-- ───────────────────────────── les paiements en retard ─────────────────────────────
-- Un parent qui confirme après avoir fermé l'app a payé : toutes les cinq
-- minutes, on redemande à MeSomb où en sont les paiements restés en attente.
-- L'adresse se déduit de celle du rappel du soir, déjà posée.

insert into app_config (cle, valeur)
values ('paiement_secret', replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''))
on conflict (cle) do nothing;

create or replace function rattraper_paiements()
returns void
language plpgsql
security definer
set search_path = public, extensions, net
as $$
declare
  adresse text;
  secret  text;
begin
  if not exists (select 1 from paiements
                  where statut = 'attente' and created_at < now() - interval '2 minutes') then
    return;
  end if;
  select replace(valeur, 'rappel-du-soir', 'paiement') into adresse from app_config where cle = 'rappel_url';
  select valeur into secret from app_config where cle = 'paiement_secret';
  if adresse is null then return; end if;
  perform net.http_post(
    url := adresse,
    body := '{"action":"rattraper"}'::jsonb,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-paiement-secret', secret)
  );
end;
$$;

revoke all on function rattraper_paiements() from public, anon, authenticated;

do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('rattraper-paiements', '*/5 * * * *', 'select rattraper_paiements();');
  end if;
end
$$;
