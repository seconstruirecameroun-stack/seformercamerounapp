/**
 * Les icônes de l'app, dessinées à partir de Niba.
 *
 * L'icône posée sur l'écran d'accueil du téléphone est le premier rappel,
 * celui qui agit sans notification : un enfant qui voit le lionceau entre
 * deux applications y pense. Elle mérite donc le même personnage que l'app,
 * et non un logo de plus.
 *
 * Le dessin lui-même est dans logo.mjs.
 *
 * Usage :  node scripts/preparer-icones.mjs
 */

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { icone, nibaDetoure } from './logo.mjs';

const ici = dirname(fileURLToPath(import.meta.url));
const cible = join(ici, '..', 'public');

for (const [nom, taille, marge] of [
  ['icone-192', 192, 0],
  ['icone-512', 512, 0],
  ['icone-maskable', 512, 0.1],
]) {
  const info = await sharp(Buffer.from(icone({ marge })), { density: 600 })
    .resize(taille, taille)
    .png()
    .toFile(join(cible, nom + '.png'));
  console.log(`${nom}.png`.padEnd(22) + `${(info.size / 1024).toFixed(1)} ko`);
}

// L'onglet n'arrondit rien de lui-même : les coins sont dans le dessin.
writeFileSync(join(cible, 'niba.svg'), icone({ marge: -0.1, rayon: 27 }) + '\n');
console.log('niba.svg'.padEnd(22) + "pour l'onglet");
writeFileSync(join(cible, 'logo-niba.svg'), nibaDetoure + '\n');
console.log('logo-niba.svg'.padEnd(22) + "pour l'enseigne du site");
