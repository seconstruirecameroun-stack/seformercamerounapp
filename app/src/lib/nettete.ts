/**
 * Une photo trop floue ou trop sombre pour être lue se voit tout de suite.
 *
 * On le dit avant l'envoi, tant que le cahier est encore ouvert. Le seuil est
 * bas exprès : une fausse alerte agace, et le parent peut toujours garder sa
 * photo.
 */
export type Defaut = 'floue' | 'sombre' | null;

const COTE = 800;
const SEUIL_FLOU = 25;
const SEUIL_SOMBRE = 45;

/** `gris` : un octet par point. La netteté est la variance du laplacien. */
export function defautDe(gris: Uint8ClampedArray | Uint8Array, w: number, h: number): Defaut {
  let somme = 0;
  let carres = 0;
  let lumiere = 0;
  let n = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const l = gris[i - 1] + gris[i + 1] + gris[i - w] + gris[i + w] - 4 * gris[i];
      somme += l;
      carres += l * l;
      lumiere += gris[i];
      n++;
    }
  }
  if (n === 0) return null;
  if (lumiere / n < SEUIL_SOMBRE) return 'sombre';
  return carres / n - (somme / n) ** 2 < SEUIL_FLOU ? 'floue' : null;
}

export async function regarder(fichier: File): Promise<Defaut> {
  if (!fichier.type.startsWith('image/')) return null;
  try {
    const source = await createImageBitmap(fichier);
    const echelle = Math.min(1, COTE / Math.max(source.width, source.height));
    const w = Math.round(source.width * echelle);
    const h = Math.round(source.height * echelle);
    const toile = document.createElement('canvas');
    toile.width = w;
    toile.height = h;
    const ctx = toile.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(source, 0, 0, w, h);
    source.close();
    const { data } = ctx.getImageData(0, 0, w, h);
    const gris = new Uint8Array(w * h);
    for (let i = 0; i < gris.length; i++) {
      gris[i] = (data[i * 4] * 299 + data[i * 4 + 1] * 587 + data[i * 4 + 2] * 114) / 1000;
    }
    return defautDe(gris, w, h);
  } catch {
    // Illisible par le navigateur : ce n'est pas à ce contrôle de la refuser.
    return null;
  }
}
