/** Une phrase toute faite, au-dessus de celui qui la dit. */
export function Bulle({ texte }: { texte: string }) {
  return (
    <p className="ile-monte whitespace-nowrap rounded-full border-2 border-ink bg-white-warm px-3.5 py-0.5 text-kid font-bold text-ink">{texte}</p>
  );
}

/** Des vaguelettes, en motif qui se répète. */
export const VAGUES = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 120"><g fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"><path d="M20 30q7-7 14 0t14 0"/><path d="M118 62q6-6 12 0t12 0"/><path d="M52 98q6-6 12 0"/></g></svg>',
)}")`;
