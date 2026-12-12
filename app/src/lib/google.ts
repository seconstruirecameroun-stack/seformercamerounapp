import { supabase } from './supabase';

/**
 * La connexion Google, sans détour par l'adresse de Supabase.
 *
 * Le chemin ordinaire de Supabase fait revenir Google sur
 * « hhwq….supabase.co », et c'est ce nom-là que Google montre au parent : une
 * suite de lettres sans rapport avec KlassAmy. Ici Google revient directement
 * sur klassamy.com avec un jeton d'identité signé, que l'app remet à Supabase.
 *
 * Google n'accepte que les adresses déclarées dans sa console. Ailleurs (poste
 * de développement, netlify.app), on garde donc le chemin ordinaire.
 */

// Public par nature : il figure dans l'adresse de la page de Google.
const CLIENT = '410488451255-sbogp1t1ji9l75junbhi7qut6rr0hsvj.apps.googleusercontent.com';
const MAISON = 'https://klassamy.com';
const CLE = 'google-depart';

type Depart = { etat: string; nonce: string };

function hasard(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(24)), (o) =>
    o.toString(16).padStart(2, '0'),
  ).join('');
}

async function empreinte(texte: string): Promise<string> {
  const octets = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texte));
  return Array.from(new Uint8Array(octets), (o) => o.toString(16).padStart(2, '0')).join('');
}

/** L'adresse de départ. `etat` et `nonce` lient la réponse à cette demande-ci. */
export async function adresseGoogle({ etat, nonce }: Depart): Promise<string> {
  const demande = new URLSearchParams({
    client_id: CLIENT,
    redirect_uri: `${MAISON}/connexion`,
    response_type: 'id_token',
    scope: 'openid email profile',
    state: etat,
    // Google reçoit l'empreinte, Supabase l'original : il vérifie l'accord.
    nonce: await empreinte(nonce),
    // Un téléphone familial porte souvent plusieurs comptes : on laisse choisir.
    prompt: 'select_account',
    hl: 'fr',
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${demande}`;
}

/** Quitte l'app pour Google ; le parent revient sur /connexion. */
export async function entrerAvecGoogle() {
  if (window.location.origin !== MAISON) {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/connexion`,
        queryParams: { prompt: 'select_account' },
      },
    });
    if (error) throw error;
    return;
  }
  const depart = { etat: hasard(), nonce: hasard() };
  sessionStorage.setItem(CLE, JSON.stringify(depart));
  window.location.assign(await adresseGoogle(depart));
}

const ECHEC = 'La connexion avec Google n’a pas abouti. Réessayez dans un instant.';

/** Vrai quand la page s'ouvre avec la réponse de Google dans son adresse. */
export function retourDeGoogle(): boolean {
  return new URLSearchParams(window.location.hash.slice(1)).has('id_token');
}

/**
 * Remet le jeton à Supabase, qui ouvre la session.
 *
 * Le jeton quitte l'adresse avant tout le reste : il ne doit rester ni dans
 * l'historique, ni servir deux fois si la page est dessinée deux fois.
 */
export async function finirAvecGoogle(): Promise<void> {
  const reponse = new URLSearchParams(window.location.hash.slice(1));
  const jeton = reponse.get('id_token');
  if (!jeton) return;
  window.history.replaceState(window.history.state, '', window.location.pathname);

  let depart: Depart | null = null;
  try {
    depart = JSON.parse(sessionStorage.getItem(CLE) ?? 'null') as Depart | null;
    sessionStorage.removeItem(CLE);
  } catch {
    // Traité juste en dessous, comme une demande inconnue.
  }
  // Une réponse que cet appareil n'a pas demandée ne doit ouvrir aucun compte.
  if (!depart || depart.etat !== reponse.get('state')) throw new Error(ECHEC);

  const { error } = await supabase.auth.signInWithIdToken({
    provider: 'google',
    token: jeton,
    nonce: depart.nonce,
  });
  if (error) throw new Error(ECHEC);
}

/** Au retour de Google, un refus ou une panne arrive dans l'adresse. */
export function erreurDeRetour(): string | null {
  const { search, hash } = window.location;
  const code =
    new URLSearchParams(search).get('error') ??
    new URLSearchParams(hash.replace(/^#/, '')).get('error');
  if (!code) return null;
  return code === 'access_denied' ? 'La connexion avec Google a été annulée.' : ECHEC;
}
