/**
 * L'enseigne : Niba simplifié et le nom en deux couleurs.
 *
 * À ne pas confondre avec Mascotte, le personnage qui cligne des yeux et change
 * d'humeur. Ici rien ne bouge : c'est la même image que l'icône du téléphone.
 * Le dessin vient de scripts/logo.mjs.
 */
export default function Logo({ taille = 40, className = '' }: { taille?: number; className?: string }) {
  return (
    <span className={`flex min-w-0 items-center gap-2 ${className}`}>
      <img src="/logo-niba.svg" alt="" width={taille} height={taille} className="shrink-0" />
      {/* Sous 360 px, le nom rapetisse pour rester entier à côté du bouton. */}
      <strong className="truncate font-kid text-kid-sm font-bold min-[360px]:text-kid-lg">
        Klass<span className="text-clay-dark">Amy</span>
      </strong>
    </span>
  );
}
