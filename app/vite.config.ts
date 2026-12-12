import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Netlify donne le commit ; pas de types Node pour une seule variable.
declare const process: { env: Record<string, string | undefined> };

export default defineConfig({
  // La version de la mémoire des pages (voir lib/memoire.ts).
  define: { __VERSION__: JSON.stringify(process.env.COMMIT_REF ?? String(Date.now())) },
  build: {
    rollupOptions: {
      output: {
        // Ce qui ne change pas d'une mise en ligne à l'autre reste en mémoire
        // du téléphone : seules nos pages se retéléchargent.
        manualChunks: (id) =>
          /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|@remix-run|@tanstack)[\\/]/.test(id)
            ? 'socle'
            : /node_modules[\\/]@supabase[\\/]/.test(id)
              ? 'base'
              : undefined,
      },
    },
  },
  plugins: [react(), tailwindcss()],
  // Les règles des questions sont celles du serveur, lues dans supabase/functions.
  server: { port: 5173, fs: { allow: ['..'] } },
});
