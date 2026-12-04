/**
 * L'image de la notion, posée à côté de la question, donnait souvent la
 * réponse : le moustique à côté de « Quelle maladie… ? », la terre rouge à
 * côté de « Quelle terre… ? ». L'enfant regardait le dessin au lieu de
 * réfléchir, et la manche sans faute ne prouvait plus rien.
 *
 * On ne la montre donc pendant la question que si la question en parle
 * (« the tool in the picture », « sur l'image »). Sinon elle n'apparaît
 * qu'une fois la réponse donnée, avec la correction, pour aider à retenir.
 */
const PARLE_DE_L_IMAGE =
  /\b(picture|pictures|image|images|dessin|dessins|photo|photos|illustration|drawing|figure)\b/i;

export function questionParleDeLImage(payload: unknown): boolean {
  if (!payload || typeof payload !== 'object') return false;
  const p = payload as Record<string, unknown>;
  const texte = [p.question, p.statement, p.consigne, p.text]
    .filter((t): t is string => typeof t === 'string')
    .join(' ');
  return PARLE_DE_L_IMAGE.test(texte);
}

export function montrerImageDeLaNotion(payload: unknown, repondu: boolean): boolean {
  return repondu || questionParleDeLImage(payload);
}
