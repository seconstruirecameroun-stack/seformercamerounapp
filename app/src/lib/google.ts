import { supabase } from './supabase';

/** Quitte l'app pour Google ; le parent revient sur /connexion, session ouverte. */
export async function entrerAvecGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/connexion`,
      // Un téléphone familial porte souvent plusieurs comptes : on laisse choisir.
      queryParams: { prompt: 'select_account' },
    },
  });
  if (error) throw error;
}

/** Au retour de Google, un refus ou une panne arrive dans l'adresse. */
export function erreurDeRetour(): string | null {
  const { search, hash } = window.location;
  const code =
    new URLSearchParams(search).get('error') ??
    new URLSearchParams(hash.replace(/^#/, '')).get('error');
  if (!code) return null;
  return code === 'access_denied'
    ? 'La connexion avec Google a été annulée.'
    : 'La connexion avec Google n’a pas abouti. Réessayez dans un instant.';
}
