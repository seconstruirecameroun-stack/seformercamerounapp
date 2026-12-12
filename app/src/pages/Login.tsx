import { useEffect, useState } from 'react';
import Chargement from '../components/Chargement';
import type { FormEvent } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useSession } from '../lib/auth';
import { entrerAvecGoogle, erreurDeRetour, finirAvecGoogle, retourDeGoogle } from '../lib/google';
import { ErrorNote } from '../components/ui';
import Mascotte from '../components/jeu/Mascotte';
import Logo from '../components/Logo';

/**
 * L'entrée de l'espace parent.
 *
 * Elle était correcte et froide : un titre, deux champs, un bouton gris. Or
 * c'est le premier écran d'un parent qui arrive de la page d'accueil, et il
 * doit reconnaître la même maison — même fond, même lionceau, mêmes boutons
 * ronds.
 *
 * Le choix entre se connecter et créer un compte est un interrupteur visible,
 * et non un lien perdu sous le formulaire : la moitié des arrivants viennent
 * pour créer, et l'adresse qui les amène le dit déjà (`?mode=creation`).
 *
 * Un compte se crée avec Google seulement : l'inscription par e-mail ne
 * vérifiait pas l'adresse, et Supabase la refuse désormais. Les comptes
 * ouverts avant gardent leur mot de passe.
 */
export default function LoginPage() {
  const navigate = useNavigate();
  const { session } = useSession();
  const [parametres] = useSearchParams();
  const [mode, setMode] = useState<'in' | 'up'>(
    parametres.get('mode') === 'creation' ? 'up' : 'in',
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<unknown>(erreurDeRetour);
  const [busy, setBusy] = useState(false);
  const [retour, setRetour] = useState(retourDeGoogle);

  useEffect(() => {
    if (!retourDeGoogle()) return;
    finirAvecGoogle()
      .catch(setError)
      .finally(() => setRetour(false));
  }, []);

  async function parGoogle() {
    setError(null);
    try {
      await entrerAvecGoogle();
    } catch (err) {
      setError(err);
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;
      navigate('/', { replace: true });
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }

  function basculer(vers: 'in' | 'up') {
    setMode(vers);
    setError(null);
  }

  const champ =
    'w-full rounded-2xl border-2 border-line bg-white-warm px-4 py-3.5 text-kid ' +
    'outline-none transition focus:border-clay';

  // Le retour de Google se fait ici, session déjà ouverte.
  if (session) return <Navigate to="/" replace />;
  if (retour) return <Chargement label="Ouverture de votre espace…" />;

  return (
    <main className="enfant ciel flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-5xl px-4 py-4 sm:px-6">
        <Link to="/" className="inline-flex">
          <Logo taille={36} />
        </Link>
      </header>

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-5 px-4 pb-10 sm:px-6">
        <div className="text-center">
          <Mascotte humeur={mode === 'up' ? 'fete' : 'content'} taille={84} className="mx-auto" />
          <h1 className="mt-2 text-kid-xl font-black text-balance">
            {mode === 'in' ? 'Content de vous revoir' : 'Bienvenue'}
          </h1>
          <p className="mt-1 text-kid-sm text-ink-2">
            {mode === 'in'
              ? 'Entrez pour retrouver les leçons de vos enfants.'
              : 'Quelques secondes, et vous pourrez importer un premier cours. Il vous faut un compte Google.'}
          </p>
        </div>

        {/* L'interrupteur : deux moitiés, celle qui est active porte le fond. */}
        <div
          role="tablist"
          aria-label="Se connecter ou créer un compte"
          className="grid grid-cols-2 gap-1 rounded-full border-2 border-line bg-white-warm p-1"
        >
          {(
            [
              ['in', 'Se connecter'],
              ['up', 'Créer un compte'],
            ] as const
          ).map(([valeur, libelle]) => (
            <button
              key={valeur}
              type="button"
              role="tab"
              aria-selected={mode === valeur}
              onClick={() => basculer(valeur)}
              className={
                'rounded-full py-2.5 text-kid-sm font-bold transition ' +
                (mode === valeur ? 'bg-ink text-white-warm' : 'text-ink-2')
              }
            >
              {libelle}
            </button>
          ))}
        </div>

        <div className="grid gap-4 rounded-[var(--radius-card)] border border-line bg-white-warm/90 p-5 shadow-[var(--shadow-card)]">
          {error ? <ErrorNote error={error} /> : null}

          <button
            type="button"
            onClick={parGoogle}
            className="tuile flex items-center justify-center gap-3 rounded-full border-2 border-line bg-white py-3.5 text-kid font-bold text-ink"
          >
            <LogoGoogle />
            Continuer avec Google
          </button>

          {mode === 'in' ? (
            <>
              <div className="flex items-center gap-3 text-kid-xs font-bold text-muted">
                <span className="h-px flex-1 bg-line" />
                ou avec votre mot de passe
                <span className="h-px flex-1 bg-line" />
              </div>

              <form onSubmit={submit} className="grid gap-4">
                <label className="grid gap-1.5">
                  <span className="text-kid-sm font-bold">Adresse e-mail</span>
                  <input
                    type="email"
                    autoComplete="email"
                    required
                    className={champ}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                  />
                </label>

                <label className="grid gap-1.5">
                  <span className="text-kid-sm font-bold">Mot de passe</span>
                  <input
                    type="password"
                    autoComplete="current-password"
                    required
                    className={champ}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </label>

                <button
                  type="submit"
                  disabled={busy}
                  className="tuile rounded-full bg-clay py-4 text-kid font-black text-white-warm shadow-[0_3px_0_var(--color-clay-dark)] disabled:opacity-60"
                >
                  {busy ? 'Un instant…' : 'Se connecter'}
                </button>
              </form>
            </>
          ) : null}
        </div>

        <p className="text-center text-kid-xs text-muted text-balance">
          L’espace parent est protégé par un code à quatre chiffres. Les cahiers de vos enfants ne
          servent qu’à leurs révisions.{' '}
          <Link to="/confidentialite" className="font-bold text-ink-2 underline">
            Confidentialité
          </Link>
        </p>
      </div>
    </main>
  );
}

/** Le G de Google, dans ses quatre couleurs : sa charte interdit de le repeindre. */
function LogoGoogle() {
  return (
    <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
