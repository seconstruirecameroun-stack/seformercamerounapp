/** La pièce des K-Points : un K sur un disque d'or. */
export function PieceK({ taille = 24 }: { taille?: number }) {
  return (
    <svg aria-hidden="true" width={taille} height={taille} viewBox="0 0 24 24" className="shrink-0">
      <circle cx="12" cy="12" r="11" fill="#ebbd57" stroke="#8a5f06" strokeWidth="2" />
      <path d="M9 7v10M15.5 7l-6 5.5M11.5 10.8L15.7 17" fill="none" stroke="#5c3f04" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Ce que l'enfant a gagné en travaillant (les étoiles d'avant : le même compte). */
export default function KPoints({ nombre }: { nombre: number }) {
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-gold/35 px-3 py-2 text-kid-sm font-black tabular-nums">
      <PieceK />
      {nombre}
      <span className="sr-only"> K-Points</span>
    </span>
  );
}
