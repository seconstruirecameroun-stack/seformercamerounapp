/** La version construite : le commit sur Netlify, l'heure ailleurs (voir vite.config.ts). */
declare const __VERSION__: string;

interface Window {
  /** Vrai quand le service worker a fini de ranger une version neuve. */
  __versionPrete?: boolean;
}
