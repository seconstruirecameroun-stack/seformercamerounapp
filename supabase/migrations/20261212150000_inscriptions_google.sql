-- Les nouveaux comptes passent par Google.
--
-- L'inscription par e-mail ne vérifie pas l'adresse. Quelqu'un pouvait donc
-- créer un compte au nom d'un autre parent, et la connexion Google de ce
-- parent l'aurait fait entrer dans ce compte-là, mot de passe de l'autre
-- compris. Google, lui, a déjà vérifié l'adresse.
--
-- Supabase appelle cette fonction avant de créer un compte, jamais quand un
-- compte existant se connecte : les parents déjà inscrits gardent leur mot
-- de passe. Tout ce qui n'est pas Google est refusé, y compris un
-- fournisseur ajouté plus tard : il faudra l'autoriser ici exprès.
--
-- À brancher dans Authentication > Hooks > Before User Created.
-- À retirer le jour où « Confirm email » est activé.

create or replace function public.inscription_par_google(event jsonb)
returns jsonb
language plpgsql
set search_path = ''
as $$
begin
  if event->'user'->'app_metadata'->>'provider' = 'google' then
    return '{}'::jsonb;
  end if;
  return jsonb_build_object('error', jsonb_build_object(
    'http_code', 403,
    'message', 'Pour créer un compte, utilisez « Continuer avec Google ».'
  ));
end;
$$;

grant usage on schema public to supabase_auth_admin;
grant execute on function public.inscription_par_google(jsonb) to supabase_auth_admin;
revoke execute on function public.inscription_par_google(jsonb) from public, anon, authenticated;
