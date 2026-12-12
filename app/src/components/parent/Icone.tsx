/** Les pictogrammes de l'espace parent : un seul trait, une seule épaisseur. */
const TRAITS = {
  guide: <><path d="M4 5.5c3-1.3 5.6-1 8 1 2.4-2 5-2.3 8-1V18c-3-1.2-5.6-.9-8 1-2.4-1.9-5-2.2-8-1z" /><path d="M12 6.5V19" /></>,
  cours: <><rect x="3.5" y="5" width="17" height="14" rx="3" /><path d="M10.2 9.2v5.6l4.8-2.8z" /></>,
  enfants: <><circle cx="9" cy="8.5" r="3.5" /><path d="M3 19c.6-3.4 2.8-5 6-5s5.4 1.6 6 5" /><path d="M15.5 5.5a3.2 3.2 0 0 1 0 6M17.5 14.5c2 .6 3.1 2.1 3.5 4.5" /></>,
  compte: <><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10.5h18M7 15h3.5" /></>,
  ok: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  droite: <path d="M9 5.5l6.5 6.5L9 18.5" />,
  gauche: <path d="M15 5.5L8.5 12l6.5 6.5" />,
  photo: <><path d="M4 8.5h3.5L9 6h6l1.5 2.5H20V19H4z" /><circle cx="12" cy="13.3" r="3.3" /></>,
  cloche: <><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" /><path d="M10 20.5h4" /></>,
  code: <><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></>,
  sortie: <path d="M14 5H6v14h8M10.5 12H20M16.5 8.5L20 12l-3.5 3.5" />,
  recu: <><path d="M6 4h12v16l-3-1.8-3 1.8-3-1.8L6 20z" /><path d="M9 9h6M9 13h4" /></>,
  feuille: <><path d="M7 3.5h7l4 4V20.5H7z" /><path d="M10 12h5M10 16h5" /></>,
  telephone: <><rect x="7" y="3" width="10" height="18" rx="2.5" /><path d="M11 18h2" /></>,
  jouer: <path d="M8 5.5v13l11-6.5z" fill="currentColor" />,
  croix: <path d="M6 6l12 12M18 6L6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  bas: <path d="M5.5 9l6.5 6.5L18.5 9" />,
  eclair: <path d="M13 3L6 13.5h5L10.5 21 18 10.5h-5z" />,
  image: <><rect x="4" y="5" width="16" height="14" rx="2.5" /><circle cx="9" cy="10" r="1.5" /><path d="M5 17.5l4.5-4 3 2.5 3-3.5 4 4" /></>,
  refaire: <><path d="M19 12a7 7 0 1 1-2.2-5.1" /><path d="M19.5 4v4.5H15" /></>,
  corbeille: <path d="M5 7h14M9.5 7V4.5h5V7M7 7l.8 12.5h8.4L17 7M10.5 10.5v5.5M13.5 10.5v5.5" />,
  crayon: <path d="M5 19l1-4L15.5 5.5l3 3L9 18zM13.5 7.5l3 3" />,
  horloge: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></>,
  alerte: <path d="M12 4.5L21 19.5H3zM12 10v4.5M12 17v.2" />,
  coupe: <path d="M4 4l16 16M8.5 13.5a5 5 0 0 1 5-1.2M5.5 10a9.5 9.5 0 0 1 3.5-2.2M12 7a9.5 9.5 0 0 1 6.5 3M12 18v.2" />,
} as const;

export type NomIcone = keyof typeof TRAITS;

export default function Icone({ nom, taille = 24, trait = 2 }: { nom: NomIcone; taille?: number; trait?: number }) {
  return (
    <svg
      width={taille}
      height={taille}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={trait}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {TRAITS[nom]}
    </svg>
  );
}
