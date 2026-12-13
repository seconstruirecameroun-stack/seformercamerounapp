import { useSyncExternalStore } from 'react';
import { lirePanne, suivrePanne } from '../lib/ecritures';

/** Le réseau est tombé : la dernière réponse n'est pas perdue, elle attend. */
export default function ReponseEnAttente() {
  const enPanne = useSyncExternalStore(suivrePanne, lirePanne);
  if (!enPanne) return null;
  return (
    <p
      role="status"
      className="enfant fixed inset-x-3 top-3 z-[70] mx-auto max-w-sm rounded-full border-2 border-gold bg-white-warm px-4 py-2 text-center font-kid text-kid-xs font-bold text-ink shadow-[var(--shadow-card)]"
    >
      Pas de réseau : ta réponse attend. Garde l’app ouverte.
    </p>
  );
}
