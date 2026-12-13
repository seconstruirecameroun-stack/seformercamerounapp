-- KlassAmy — les amis en visite et le grand village.
--
-- POUR LA PREMIÈRE FOIS, des enfants de familles différentes se croisent.
-- Tout ce qui les protège est donc décidé ICI, dans la base, et jamais
-- seulement à l'écran :
--
--   FERMÉ PAR DÉFAUT. Un enfant n'est ni visitable ni au village tant que
--   son parent ne l'a pas ouvert. La date de cet accord est gardée.
--
--   PAS D'INCONNUS SUR UNE ÎLE. Un ami s'invite avec un code donné de la
--   main à la main, et il faut quatre accords : l'enfant qui demande et son
--   parent, puis l'enfant invité et son parent. Le prénom du premier ne part
--   qu'après l'accord de SON parent ; celui du second, qu'à la fin.
--
--   PAS DE VRAI NOM AU VILLAGE. On y porte un surnom tiré d'une liste : la
--   base n'en garde que le numéro, personne ne peut donc y écrire un mot.
--
--   AUCUN TEXTE LIBRE. Rien ici ne stocke une phrase d'enfant.
--
--   LES CANAUX EN DIRECT SONT FERMÉS À CLÉ. Entrer sur une île ou au village
--   passe par peut_entrer(), que le serveur temps réel interroge lui-même.
--
-- Le compte est celui du parent : la base ne sait pas qui, du parent ou de
-- l'enfant, tient le téléphone. Les accords du parent vivent derrière le
-- code de l'espace parent, comme le reste.
--
-- Ce fichier peut se relancer sans rien casser.

-- ───────────────────────────── les tables ─────────────────────────────

-- La fiche est ce que les autres familles peuvent voir d'un enfant. Son
-- identifiant n'est pas celui de l'enfant, qui ne sort jamais de sa famille.
create table if not exists fiches (
  child_id    uuid primary key references children (id) on delete cascade,
  parent_id   uuid not null references auth.users (id) on delete cascade,
  fiche       uuid not null unique default gen_random_uuid(),
  -- Le code à donner à un ami : sans 0, O, 1, I, L, qu'on confond en recopiant.
  code        text not null unique check (code ~ '^[A-HJKMNP-Z2-9]{6}$'),
  -- Un numéro dans la liste de l'app (douze animaux, douze qualités).
  surnom      smallint not null check (surnom between 0 and 143),
  amis        boolean not null default false,
  village     boolean not null default false,
  accord_le   timestamptz,
  -- Les heures où il peut recevoir des amis et aller au village.
  heure_debut smallint not null default 7  check (heure_debut between 0 and 23),
  heure_fin   smallint not null default 20 check (heure_fin between 1 and 24),
  -- Posé par la base après trois signalements de trois familles.
  suspendu    boolean not null default false,
  -- L'île et le personnage tels que ses amis les voient, sans rien d'autre.
  vitrine     jsonb not null default '{}'::jsonb check (octet_length(vitrine::text) < 20000),
  created_at  timestamptz not null default now(),
  check (heure_debut < heure_fin)
);
create index if not exists fiches_parent_idx on fiches (parent_id);

create table if not exists amities (
  id          uuid primary key default gen_random_uuid(),
  de          uuid not null references children (id) on delete cascade,
  a           uuid not null references children (id) on delete cascade,
  de_parent   boolean not null default false,
  a_enfant    boolean not null default false,
  a_parent    boolean not null default false,
  refusee     boolean not null default false,
  created_at  timestamptz not null default now(),
  check (de <> a)
);
create unique index if not exists amities_paire on amities (least(de, a), greatest(de, a));
create index if not exists amities_a_idx on amities (a);
create index if not exists amities_de_idx on amities (de);

-- Les codes essayés, pour qu'on ne puisse pas les deviner un par un.
create table if not exists essais_code (
  id         bigint generated always as identity primary key,
  parent_id  uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists essais_code_idx on essais_code (parent_id, created_at);

create table if not exists signalements (
  id         uuid primary key default gen_random_uuid(),
  parent_id  uuid not null references auth.users (id) on delete cascade,
  child_id   uuid not null references children (id) on delete cascade,
  cible      uuid not null references fiches (fiche) on delete cascade,
  lieu       text not null check (lieu in ('ile', 'village')),
  raison     text not null check (raison in ('embete', 'peur', 'autre')),
  created_at timestamptz not null default now()
);
create index if not exists signalements_cible_idx on signalements (cible, created_at);

alter table fiches       enable row level security;
alter table amities      enable row level security;
alter table essais_code  enable row level security;
alter table signalements enable row level security;

-- Supabase donne d'office tous les droits aux nouvelles tables : on les
-- reprend, puis on rend le strict nécessaire.
revoke all on fiches, amities, essais_code, signalements from anon, authenticated;
grant select on fiches, signalements to authenticated;
-- Ni le code, ni la fiche, ni la suspension ne se changent depuis l'app.
grant update (amis, village, heure_debut, heure_fin, vitrine) on fiches to authenticated;

drop policy if exists fiches_lire on fiches;
create policy fiches_lire on fiches for select to authenticated using (parent_id = auth.uid());
drop policy if exists fiches_regler on fiches;
create policy fiches_regler on fiches for update to authenticated
  using (parent_id = auth.uid()) with check (parent_id = auth.uid());
drop policy if exists signalements_lire on signalements;
create policy signalements_lire on signalements for select to authenticated using (parent_id = auth.uid());
-- amities et essais_code : aucune politique, donc aucun accès direct.

-- L'accord est celui du parent : sans code sur son espace, rien ne dirait que
-- ce n'est pas l'enfant qui s'est ouvert la porte tout seul.
create or replace function public.fiche_accord()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (new.amis and not old.amis) or (new.village and not old.village) then
    if not exists (select 1 from parent_settings p where p.parent_id = new.parent_id and p.pin_hash is not null) then
      raise exception 'refus : choisissez d''abord le code de l''espace parent' using errcode = '42501';
    end if;
    new.accord_le := now();
  end if;
  return new;
end;
$$;
drop trigger if exists fiches_accord on fiches;
create trigger fiches_accord before update on fiches for each row execute function public.fiche_accord();

-- ───────────────────────────── les outils ─────────────────────────────
-- Ces fonctions-là ne sont ouvertes à personne : les autres s'en servent.

create or replace function public.exiger_mon_enfant(enfant uuid)
returns uuid language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null or not exists (select 1 from children c where c.id = enfant and c.parent_id = auth.uid()) then
    raise exception 'enfant inconnu' using errcode = '42501';
  end if;
  return auth.uid();
end;
$$;

create or replace function public.code_neuf()
returns text language plpgsql volatile security definer set search_path = public, extensions as $$
declare
  lettres constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  c text;
  octets bytea;
begin
  loop
    octets := gen_random_bytes(6);
    c := '';
    for i in 0..5 loop
      c := c || substr(lettres, 1 + get_byte(octets, i) % 31, 1);
    end loop;
    exit when not exists (select 1 from fiches f where f.code = c);
  end loop;
  return c;
end;
$$;

create or replace function public.dans_ses_heures(debut smallint, fin smallint)
returns boolean language sql stable as $$
  select extract(hour from now() at time zone 'Africa/Douala') >= debut
     and extract(hour from now() at time zone 'Africa/Douala') < fin;
$$;

create or replace function public.nombre_d_amis(enfant uuid)
returns integer language sql stable security definer set search_path = public as $$
  select count(*)::int from amities
   where enfant in (de, a) and de_parent and a_enfant and a_parent and not refusee;
$$;

-- L'un des deux a signalé l'autre : plus de visite, ni dans un sens ni dans
-- l'autre, tant que le parent de celui qui a signalé ne lève pas.
create or replace function public.en_froid(x uuid, y uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from signalements s join fiches f on f.fiche = s.cible
     where (s.child_id = x and f.child_id = y) or (s.child_id = y and f.child_id = x)
  );
$$;

-- L'île de cette fiche est-elle ouverte à un enfant de ce compte ?
-- Chez soi et chez son frère, toujours. Chez un ami : les deux portes
-- ouvertes, tous les accords donnés, et aux heures des deux familles.
create or replace function public.ile_ouverte_a(compte uuid, cible uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from fiches h
     where h.fiche = cible
       and (
         h.parent_id = compte
         or (
           h.amis and dans_ses_heures(h.heure_debut, h.heure_fin)
           and exists (
             select 1
               from amities l
               join fiches v on v.child_id = case when l.de = h.child_id then l.a else l.de end
              where h.child_id in (l.de, l.a)
                and l.de_parent and l.a_enfant and l.a_parent and not l.refusee
                and v.parent_id = compte and v.amis and dans_ses_heures(v.heure_debut, v.heure_fin)
                and not en_froid(h.child_id, v.child_id)
           )
         )
       )
  );
$$;

create or replace function public.village_ouvert_a(compte uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from fiches f
     where f.parent_id = compte and f.village and not f.suspendu
       and dans_ses_heures(f.heure_debut, f.heure_fin)
  );
$$;

-- ───────────────────────── les canaux en direct ─────────────────────────
-- Les noms des canaux : ile-famille-<compte> et chantier-famille-<compte>
-- (entre frères), ile:<fiche> (chez un ami), village:<salle>.

create or replace function public.peut_entrer(sujet text)
returns boolean language plpgsql stable security definer set search_path = public as $$
declare
  moi uuid := auth.uid();
begin
  if moi is null or sujet is null then return false; end if;
  if sujet in ('ile-famille-' || moi, 'chantier-famille-' || moi) then return true; end if;
  if sujet ~ '^village:[1-9]$' then return village_ouvert_a(moi); end if;
  if sujet ~ '^ile:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
    return ile_ouverte_a(moi, substr(sujet, 5)::uuid);
  end if;
  return false;
end;
$$;

drop policy if exists klassamy_ecouter on realtime.messages;
create policy klassamy_ecouter on realtime.messages for select to authenticated
  using (realtime.messages.extension in ('broadcast', 'presence') and public.peut_entrer((select realtime.topic())));
drop policy if exists klassamy_parler on realtime.messages;
create policy klassamy_parler on realtime.messages for insert to authenticated
  with check (realtime.messages.extension in ('broadcast', 'presence') and public.peut_entrer((select realtime.topic())));

-- ───────────────────────── ce que l'app appelle ─────────────────────────

-- La fiche de mon enfant, créée fermée à la première demande.
create or replace function public.ma_fiche(enfant uuid)
returns setof fiches language plpgsql volatile security definer set search_path = public as $$
declare
  moi uuid := exiger_mon_enfant(enfant);
begin
  insert into fiches (child_id, parent_id, code, surnom)
  values (enfant, moi, code_neuf(), floor(random() * 144)::smallint)
  on conflict (child_id) do nothing;
  return query select * from fiches f where f.child_id = enfant;
end;
$$;

create or replace function public.changer_surnom(enfant uuid)
returns smallint language plpgsql volatile security definer set search_path = public as $$
declare
  neuf smallint;
begin
  perform exiger_mon_enfant(enfant);
  -- Jamais deux fois le même de suite.
  update fiches f set surnom = (f.surnom + 1 + floor(random() * 143)::int) % 144
   where f.child_id = enfant returning f.surnom into neuf;
  return neuf;
end;
$$;

-- Le code a trop circulé : un neuf le remplace, l'ancien n'ouvre plus rien.
create or replace function public.changer_code(enfant uuid)
returns text language plpgsql volatile security definer set search_path = public as $$
declare
  neuf text;
begin
  perform exiger_mon_enfant(enfant);
  update fiches f set code = code_neuf() where f.child_id = enfant returning f.code into neuf;
  return neuf;
end;
$$;

-- L'enfant tape le code d'un ami. La réponse ne dit jamais un prénom.
create or replace function public.demander_ami(enfant uuid, code_ami text)
returns text language plpgsql volatile security definer set search_path = public as $$
declare
  moi uuid := exiger_mon_enfant(enfant);
  lui fiches%rowtype;
  lien amities%rowtype;
begin
  if not exists (select 1 from fiches f where f.child_id = enfant and f.amis) then return 'ferme'; end if;
  if (select count(*) from essais_code e where e.parent_id = moi and e.created_at > now() - interval '1 day') >= 20 then
    return 'trop';
  end if;
  insert into essais_code (parent_id) values (moi);

  select * into lui from fiches f where f.code = upper(btrim(code_ami)) and f.amis;
  if not found then return 'inconnu'; end if;
  if lui.child_id = enfant then return 'soi'; end if;
  -- Les frères se visitent déjà, sans rien demander.
  if lui.parent_id = moi then return 'famille'; end if;
  -- Une demande en attente prend une place, pour ne pas en semer partout.
  if (select count(*) from amities l where not l.refusee and (l.de = enfant or (l.a = enfant and l.a_parent))) >= 4 then
    return 'plein';
  end if;

  select * into lien from amities l
   where least(l.de, l.a) = least(enfant, lui.child_id) and greatest(l.de, l.a) = greatest(enfant, lui.child_id);
  if found then
    -- Celui qui avait refusé change d'avis : c'est lui qui demande, maintenant.
    if lien.refusee and lien.a = enfant then
      update amities l set de = enfant, a = lui.child_id, de_parent = false, a_enfant = false, a_parent = false,
             refusee = false, created_at = now() where l.id = lien.id;
      return 'envoyee';
    end if;
    -- Un refus ne se dit pas, et ne se force pas non plus.
    return case when lien.refusee then 'envoyee' else 'deja' end;
  end if;
  insert into amities (de, a) values (enfant, lui.child_id);
  return 'envoyee';
end;
$$;

-- Les amis et les demandes d'un enfant, avec seulement ce qu'il a le droit de
-- savoir à cette étape.
create or replace function public.mes_amis(enfant uuid)
returns table (lien uuid, etat text, fiche uuid, prenom text, classe text, ouverte boolean, apparence jsonb, equipement jsonb)
language plpgsql stable security definer set search_path = public as $$
begin
  perform exiger_mon_enfant(enfant);
  return query
  select x.id, x.etape,
         case when x.etape = 'ami' then f.fiche end,
         case when x.connu then c.first_name end,
         case when x.connu then k.code end,
         x.etape = 'ami' and f.amis and not en_froid(enfant, x.autre),
         case when x.connu then f.vitrine -> 'apparence' end,
         case when x.connu then f.vitrine -> 'equipement' end
    from (
      select l.id, l.created_at,
             case when l.de = enfant then l.a else l.de end as autre,
             case
               when l.de_parent and l.a_enfant and l.a_parent then 'ami'
               when l.de = enfant and not l.de_parent then 'mon_parent'
               when l.de = enfant then 'envoyee'
               when not l.a_enfant then 'frappe'
               else 'mon_parent'
             end as etape,
             -- Le demandeur ne sait rien de l'autre avant la fin ; l'invité sait qui frappe.
             (l.a = enfant or (l.de_parent and l.a_enfant and l.a_parent)) as connu
        from amities l
       where enfant in (l.de, l.a) and not l.refusee
         -- Tant que le parent du demandeur n'a pas dit oui, l'invité ne voit rien.
         and (l.de = enfant or l.de_parent)
    ) x
    join children c on c.id = x.autre
    join fiches f on f.child_id = x.autre
    left join classes k on k.id = c.class_id
   order by (x.etape = 'ami') desc, x.created_at;
end;
$$;

-- Dire oui ou non : l'enfant ouvre sa porte, le parent donne son accord.
create or replace function public.repondre_ami(lien_id uuid, qui text, oui boolean)
returns text language plpgsql volatile security definer set search_path = public as $$
declare
  moi uuid := auth.uid();
  l amities%rowtype;
  demandeur boolean;
begin
  if moi is null or qui not in ('enfant', 'parent') then raise exception 'refus' using errcode = '42501'; end if;
  select * into l from amities x where x.id = lien_id and not x.refusee for update;
  if not found then return 'introuvable'; end if;
  if exists (select 1 from children c where c.id = l.de and c.parent_id = moi) then demandeur := true;
  elsif l.de_parent and exists (select 1 from children c where c.id = l.a and c.parent_id = moi) then demandeur := false;
  else return 'introuvable';
  end if;

  if not oui then
    -- Le demandeur renonce : la ligne part. L'invité refuse : elle reste, pour que l'autre n'insiste pas.
    if demandeur then delete from amities x where x.id = l.id;
    else update amities x set refusee = true where x.id = l.id;
    end if;
    return 'non';
  end if;

  if demandeur then
    if qui = 'parent' then update amities x set de_parent = true where x.id = l.id; end if;
    return 'oui';
  end if;
  if qui = 'enfant' then
    update amities x set a_enfant = true where x.id = l.id;
    return 'oui';
  end if;
  -- L'accord du parent vient après celui de son enfant, et ferme la marche.
  if not l.a_enfant then return 'enfant_dabord'; end if;
  if l.a_parent then return 'oui'; end if;
  if nombre_d_amis(l.a) >= 4 or nombre_d_amis(l.de) >= 4 then return 'plein'; end if;
  update amities x set a_parent = true where x.id = l.id;
  return 'oui';
end;
$$;

-- Ne plus être amis : tout de suite, d'un seul côté, sans explication.
create or replace function public.retirer_ami(enfant uuid, lien_id uuid)
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  perform exiger_mon_enfant(enfant);
  -- Il garde la main : l'autre ne pourra pas redemander, lui oui.
  update amities l set de = case when l.de = enfant then l.a else l.de end, a = enfant, refusee = true
   where l.id = lien_id and enfant in (l.de, l.a);
end;
$$;

-- L'île d'un frère ou d'un ami ; rien du tout si la porte est fermée.
create or replace function public.ile_a_visiter(cible uuid)
returns table (prenom text, vitrine jsonb) language sql stable security definer set search_path = public as $$
  select c.first_name, f.vitrine
    from fiches f join children c on c.id = f.child_id
   where f.fiche = cible and ile_ouverte_a(auth.uid(), cible);
$$;

-- Les meilleurs de la semaine, parmi les enfants du village : surnoms,
-- classes et bonnes réponses depuis lundi, à l'heure de Douala.
create or replace function public.meilleurs_semaine(enfant uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  lundi timestamptz := date_trunc('week', now() at time zone 'Africa/Douala') at time zone 'Africa/Douala';
  r jsonb;
begin
  perform exiger_mon_enfant(enfant);
  if not exists (select 1 from fiches f where f.child_id = enfant and f.village and not f.suspendu) then
    return null;
  end if;
  with points as (
    select f.child_id, f.fiche, f.surnom, k.code as classe, k.rank as rang_classe, f.vitrine,
           (select count(*) from attempts t where t.child_id = f.child_id and t.correct and t.created_at >= lundi)::int as n
      from fiches f
      join children c on c.id = f.child_id
      left join classes k on k.id = c.class_id
     where f.village and not f.suspendu
  ), rangs as (
    select p.*, row_number() over (order by p.n desc, p.surnom, p.fiche) as place
      from points p where p.n > 0 or p.child_id = enfant
  ), moi as (
    select place from rangs where child_id = enfant
  )
  select jsonb_build_object(
    'places', (
      select jsonb_agg(jsonb_build_object(
               'place', g.place, 'surnom', g.surnom, 'classe', g.classe, 'rang', g.rang_classe, 'points', g.n,
               'moi', g.child_id = enfant, 'apparence', g.vitrine -> 'apparence', 'equipement', g.vitrine -> 'equipement'
             ) order by g.place)
        from rangs g, moi
       where g.place <= 3 or abs(g.place - moi.place) <= 1
    ),
    'equipes', (
      select jsonb_agg(jsonb_build_object('rang', e.rang_classe, 'points', e.total) order by e.total desc, e.rang_classe)
        from (select rang_classe, sum(n)::int as total from points where rang_classe is not null group by rang_classe having sum(n) > 0) e
    )
  ) into r;
  return r;
end;
$$;

create or replace function public.signaler(enfant uuid, cible_fiche uuid, ou_ca text, pourquoi text)
returns void language plpgsql volatile security definer set search_path = public as $$
declare
  moi uuid := exiger_mon_enfant(enfant);
begin
  -- On ne signale ni un inconnu de la base, ni son frère.
  if not exists (select 1 from fiches f where f.fiche = cible_fiche and f.parent_id <> moi) then return; end if;
  if exists (select 1 from signalements s where s.child_id = enfant and s.cible = cible_fiche and s.created_at > now() - interval '1 day') then return; end if;
  insert into signalements (parent_id, child_id, cible, lieu, raison) values (moi, enfant, cible_fiche, ou_ca, pourquoi);
  -- Trois familles différentes en un mois : il sort du village, le temps qu'un adulte regarde.
  if (select count(distinct s.parent_id) from signalements s where s.cible = cible_fiche and s.created_at > now() - interval '30 days') >= 3 then
    update fiches f set suspendu = true where f.fiche = cible_fiche;
  end if;
end;
$$;

-- Un doigt qui glisse, une dispute finie : le parent lève le signalement de son
-- enfant. Une suspension déjà posée, elle, reste : un adulte doit regarder.
create or replace function public.lever_signalement(enfant uuid, cible_fiche uuid)
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  perform exiger_mon_enfant(enfant);
  delete from signalements s where s.child_id = enfant and s.cible = cible_fiche;
end;
$$;

-- ───────────────────────────── qui appelle quoi ─────────────────────────────

do $$
declare
  f text;
begin
  foreach f in array array[
    'fiche_accord()', 'exiger_mon_enfant(uuid)', 'code_neuf()', 'dans_ses_heures(smallint, smallint)', 'nombre_d_amis(uuid)',
    'en_froid(uuid, uuid)', 'lever_signalement(uuid, uuid)', 'ile_ouverte_a(uuid, uuid)', 'village_ouvert_a(uuid)', 'peut_entrer(text)', 'ma_fiche(uuid)', 'changer_surnom(uuid)',
    'changer_code(uuid)', 'demander_ami(uuid, text)', 'mes_amis(uuid)', 'repondre_ami(uuid, text, boolean)',
    'retirer_ami(uuid, uuid)', 'ile_a_visiter(uuid)', 'meilleurs_semaine(uuid)', 'signaler(uuid, uuid, text, text)'
  ]
  loop
    execute 'revoke all on function public.' || f || ' from public, anon, authenticated';
  end loop;
  foreach f in array array[
    'peut_entrer(text)', 'ma_fiche(uuid)', 'changer_surnom(uuid)', 'changer_code(uuid)', 'demander_ami(uuid, text)',
    'mes_amis(uuid)', 'repondre_ami(uuid, text, boolean)', 'retirer_ami(uuid, uuid)', 'ile_a_visiter(uuid)',
    'meilleurs_semaine(uuid)', 'signaler(uuid, uuid, text, text)', 'lever_signalement(uuid, uuid)'
  ]
  loop
    execute 'grant execute on function public.' || f || ' to authenticated';
  end loop;
end
$$;
