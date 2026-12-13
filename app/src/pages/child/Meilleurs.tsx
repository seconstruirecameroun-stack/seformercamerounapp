import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Chargement from '../../components/Chargement';
import { PorteFermee, Retour } from '../../components/amis/Commandes';
import { EnPied, Tete } from '../../components/amis/Portrait';
import { requeteMeilleurs, type Place } from '../../lib/amis';
import { apparenceValide, classeEtEquipe, equipeDe, equipementValide, surnomDe } from '../../lib/village';

/**
 * Les meilleurs de la semaine, parmi les enfants du village.
 *
 * On ne montre que le podium, l'enfant et ses voisins : personne n'apprend
 * qu'il est dernier. Les équipes de classe comptent ensemble, et tout repart
 * à zéro le lundi.
 */
const MARCHES = [
  { place: 2, marche: 'h-[74px] bg-line', corps: 'h-24' },
  { place: 1, marche: 'h-[104px] bg-gold', corps: 'h-28' },
  { place: 3, marche: 'h-[54px] bg-sand', corps: 'h-24' },
];
const nombre = (n: number) => n.toLocaleString('fr-FR');
const nomDe = (p: Place) => (p.moi ? 'Toi' : surnomDe(p.surnom));

export default function Meilleurs() {
  const { childId } = useParams<{ childId: string }>();
  const lu = useQuery(requeteMeilleurs(childId ?? ''));

  if (lu.isLoading) return <Chargement label="On compte les bonnes réponses…" />;
  if (!lu.data)
    return (
      <PorteFermee
        titre="On ne voit pas le classement"
        texte={lu.error ? 'Vérifie ta connexion, puis reviens.' : 'Il s’ouvre avec le grand village. Demande à ton parent.'}
        vers={`/enfant/${childId}/amis`}
        bouton="Voir mes amis"
      />
    );

  const places = lu.data.places ?? [];
  const podium = places.filter((p) => p.place <= 3 && p.points > 0);
  const autour = places.filter((p) => p.place > 3 || p.points === 0);
  const equipes = lu.data.equipes ?? [];
  const max = Math.max(1, ...equipes.map((x) => x.points));

  return (
    <main className="enfant ciel min-h-dvh">
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 pt-4 pb-10 sm:px-6">
        <header className="flex items-center gap-3">
          <Retour vers={`/enfant/${childId}/village`} nom="Retour au village" />
          <div className="min-w-0">
            <h1 className="text-kid-lg leading-tight font-bold sm:text-kid-xl">Les meilleurs</h1>
            <p className="text-kid-sm text-ink-2">De la semaine, au grand village</p>
          </div>
        </header>

        {podium.length === 0 ? (
          <p className="rounded-[var(--radius-card)] bg-sky p-5 text-kid leading-snug font-bold">La semaine commence. Une bonne réponse, et tu montes sur le podium !</p>
        ) : (
          <ol className="flex items-end justify-center gap-2 rounded-[var(--radius-card)] bg-sky px-3 pt-4" aria-label="Le podium">
            {MARCHES.map(({ place, marche, corps }) => {
              const p = podium.find((x) => x.place === place);
              return (
                <li key={place} value={place} className="grid min-w-0 max-w-40 flex-1 justify-items-center gap-1 text-center">
                  {p ? (
                    <>
                      <EnPied apparence={apparenceValide(p.apparence)} equipement={equipementValide(p.equipement)} className={corps} />
                      <span className={'rounded-full text-kid-xs leading-tight font-bold ' + (p.moi ? 'bg-ink px-3 py-1 text-white-warm' : '')}>{nomDe(p)}</span>
                      <span className="text-kid-xs leading-tight tabular-nums">{nombre(p.points)}</span>
                    </>
                  ) : (
                    <span className="text-kid-xs leading-tight text-ink-2">Place libre</span>
                  )}
                  <span className={`grid w-full place-items-center rounded-t-2xl text-kid-xl font-bold ${marche}`}>{place}</span>
                </li>
              );
            })}
          </ol>
        )}

        {autour.length > 0 ? (
          <ol className="grid gap-2" aria-label="Autour de toi">
            {autour.map((p) => (
              <li
                key={p.place}
                value={p.place}
                className={'flex min-h-[64px] items-center gap-3 rounded-[var(--radius-tile)] px-3 py-1.5 ' + (p.moi ? 'border-2 border-ink bg-sand' : 'border border-line bg-white-warm')}
              >
                <span className="min-w-7 text-center text-kid font-bold tabular-nums">{p.points > 0 ? p.place : '–'}</span>
                <Tete apparence={apparenceValide(p.apparence)} equipement={equipementValide(p.equipement)} taille="size-12" fond={p.moi ? 'bg-white-warm' : 'bg-sand'} />
                <span className="min-w-0 flex-1">
                  <span className="block text-kid leading-tight font-bold">{nomDe(p)}</span>
                  <span className="block text-kid-xs leading-tight text-ink-2">{classeEtEquipe(p.rang, p.classe)}</span>
                </span>
                <span className="text-kid font-bold tabular-nums">{nombre(p.points)}</span>
              </li>
            ))}
          </ol>
        ) : null}

        {equipes.length > 0 ? (
          <section className="grid gap-3 rounded-[var(--radius-card)] border border-line bg-white-warm p-4">
            <h2 className="text-kid-lg font-bold">Les équipes</h2>
            {equipes.map((q) => (
              <div key={q.rang}>
                <p className="flex justify-between gap-3 text-kid-sm font-bold">
                  <span>{equipeDe(q.rang) ?? 'Les autres'}</span>
                  <span className="tabular-nums">{nombre(q.points)}</span>
                </p>
                <div className="mt-1 h-4 overflow-hidden rounded-full bg-paper">
                  <div className="h-full rounded-full bg-leaf" style={{ width: `${Math.max(4, (q.points / max) * 100)}%` }} />
                </div>
              </div>
            ))}
          </section>
        ) : null}

        <p className="text-kid-xs leading-snug text-ink-2">On compte les bonnes réponses, chacun avec les questions de sa classe. On repart à zéro lundi.</p>
      </div>
    </main>
  );
}
