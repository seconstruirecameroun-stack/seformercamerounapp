import { completer } from './journal';
import { avecReprise, confier, oublierEcritures, toutEcrire } from './ecritures';

let erreurs = 0;
const voir = (nom: string, ok: boolean) => {
  if (!ok) erreurs += 1;
  console.log((ok ? 'ok    ' : 'ECHEC ') + nom);
};
const l = (id: number, min: number) => ({ id, created_at: `2026-12-13T10:${String(min).padStart(2, '0')}:00.123456+00:00` });
const t = (min: number) => `2026-12-13T10:${String(min).padStart(2, '0')}:00.000Z`;
const ids = (x: { id: number }[] | null) => x?.map((r) => r.id).join() ?? 'null';

const connues = [l(1, 1), l(2, 5), l(3, 9), l(4, 10)];
voir('rien de neuf : la même liste', completer(connues, t(8), [l(3, 9), l(4, 10)]) === connues);
voir('une réponse de plus', ids(completer(connues, t(8), [l(3, 9), l(4, 10), l(5, 11)])) === '1,2,3,4,5');
voir('une ligne arrivée en retard prend sa place', ids(completer(connues, t(8), [l(3, 9), l(9, 9), l(4, 10)])) === '1,2,3,9,4');
voir('une ligne effacée : tout relire', completer(connues, t(8), [l(4, 10)]) === null);
voir('une effacée et une neuve : tout relire', completer(connues, t(8), [l(4, 10), l(5, 11)]) === null);

const main = async () => {
  const trace: string[] = [];
  // Vidée à vide, la file restait bloquée : plus aucune réponse ne partait.
  await toutEcrire();
  await toutEcrire();
  await confier(async () => void trace.push('0'));
  voir('après une file vide, une réponse s’écrit', trace.join() === '0');
  trace.length = 0;
  let casse = true;
  const a = confier(async () => {
    await new Promise((z) => setTimeout(z, 5));
    trace.push('a');
  });
  const b = confier(async () => void trace.push('b'));
  await Promise.all([a, b]);
  voir('dans l’ordre', trace.join() === 'a,b');
  let refus = 0;
  await confier(async () => {
    if (casse) throw new Error('réseau');
    trace.push('c');
  }).catch(() => refus++);
  voir('un échec se dit', refus === 1);
  await toutEcrire().catch(() => refus++);
  voir('et reste en tête de file', refus === 2 && !trace.includes('c'));
  casse = false;
  await confier(async () => void trace.push('d'));
  voir('repris avant la suivante, une seule fois', trace.join() === 'a,b,c,d');
  const passees: number[] = [];
  await Promise.all(Array.from({ length: 20 }, (_, i) => Promise.resolve().then(() => confier(async () => void passees.push(i)))));
  voir('vingt à la suite, toutes écrites une fois', passees.join() === Array.from({ length: 20 }, (_, i) => i).join());
  let n = 0;
  await avecReprise(async () => ({ error: ++n < 2 ? { code: '' } : null }), 2);
  voir('une coupure se retente', n === 2);
  n = 0;
  await avecReprise(async () => ({ error: (n++, { code: '42501' }) }), 3);
  voir('un refus ne se retente pas', n === 1);
  oublierEcritures();
  console.log(erreurs ? `${erreurs} échec(s)` : 'Tout passe.');
  if (erreurs) throw new Error('verif');
};
void main();
