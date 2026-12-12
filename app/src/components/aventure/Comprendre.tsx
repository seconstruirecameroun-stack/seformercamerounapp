import { useEffect, useRef, useState } from 'react';
import Chargement from '../Chargement';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { recordAttempt } from '../../lib/progress';
import { jouerSon } from '../../lib/sons';
import { questionDeLaMarche, type NotionARefaire } from '../../lib/aventure';
import ItemPlayer, { type Reponse } from '../items/ItemPlayer';
import { ErrorNote } from '../ui';
import type { ItemRow } from '../../types/db';

/**
 * Avant de repartir à l'aventure : comprendre les notions ratées.
 *
 * La liste des notions, puis, pour chacune, la notion expliquée simplement et
 * ses questions, de la plus facile à la plus difficile. La règle (monter,
 * redescendre, comprise) est dans lib/aventure.ts ; ici on la joue.
 */

type Detail = {
  id: string;
  statement: string;
  explications: Array<{ register: string; body: string }>;
  items: ItemRow[];
};

type Props = {
  childId: string;
  parentId: string;
  rang: number | null;
  notions: NotionARefaire[];
  lecons: Map<string, { titre: string; matiere: string }>;
  /** Relit les réponses : la marche se déduit d'elles. */
  relire: () => Promise<unknown>;
};

/** L'explication simple d'abord ; l'autre sert quand l'enfant se trompe. */
const ORDRE = ['simple', 'visuel', 'analogie', 'histoire', 'pas_a_pas'];

export default function Comprendre({ childId, parentId, rang, notions, lecons, relire }: Props) {
  const ids = notions.map((n) => n.notion);
  const details = useQuery({
    queryKey: ['aventure-notions', ...ids],
    enabled: ids.length > 0,
    queryFn: async (): Promise<Map<string, Detail>> => {
      const { data, error } = await supabase
        .from('notions')
        .select('id, statement, explanations(register, body, status), items(*)')
        .in('id', ids);
      if (error) throw error;
      type Brut = {
        id: string;
        statement: string;
        explanations: Array<{ register: string; body: string; status: string }> | null;
        items: ItemRow[] | null;
      };
      return new Map(
        ((data ?? []) as unknown as Brut[]).map((n) => [
          n.id,
          {
            id: n.id,
            statement: n.statement,
            explications: (n.explanations ?? [])
              .filter((e) => e.status === 'approved')
              .sort((a, b) => ORDRE.indexOf(a.register) - ORDRE.indexOf(b.register)),
            items: (n.items ?? []).filter((i) => i.status === 'approved'),
          },
        ]),
      );
    },
  });

  const [ouverte, setOuverte] = useState<string | null>(null);
  const [question, setQuestion] = useState<ItemRow | null>(null);
  /** La marche de la question posée, figée le temps de la corriger. */
  const [marcheVue, setMarcheVue] = useState(1);
  const [corrige, setCorrige] = useState<Reponse | null>(null);
  const [fautes, setFautes] = useState(0);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<unknown>(null);
  const haut = useRef<HTMLElement>(null);
  // Une notion ouverte, ou la liste retrouvée : on la remet sous les yeux.
  useEffect(() => {
    haut.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [ouverte]);

  if (details.error) return <ErrorNote error={details.error} />;
  if (!details.data) return <Chargement dansLaPage label="On prépare tes notions…" />;

  const n = notions.find((x) => x.notion === ouverte) ?? null;
  const d = n ? details.data.get(n.notion) : undefined;

  function poser(notion: NotionARefaire, derniere: string | null) {
    const detail = details.data?.get(notion.notion);
    if (!detail || notion.comprise) return setQuestion(null);
    setMarcheVue(notion.marche + 1);
    setQuestion(questionDeLaMarche(detail.items, notion.marches[notion.marche], derniere, Math.random));
  }

  function ouvrir(notion: NotionARefaire) {
    setOuverte(notion.notion);
    setCorrige(null);
    setFautes(0);
    setErreur(null);
    poser(notion, null);
  }

  async function repondu(r: Reponse) {
    if (!question || corrige) return;
    setCorrige(r);
    jouerSon(r.correct ? 'juste' : 'faux');
    if (!r.correct) setFautes((f) => f + 1);
    setEnvoi(true);
    try {
      await recordAttempt({ parentId, childId, item: question, answer: r.donnee, correct: r.correct });
      await relire();
    } catch (e) {
      setErreur(e);
    } finally {
      setEnvoi(false);
    }
  }

  function suivante() {
    if (!n) return;
    const derniere = question?.id ?? null;
    setCorrige(null);
    poser(n, derniere);
  }

  // ── Une notion ouverte : la lire, puis monter ses marches. ────────────────
  if (n && d) {
    const lecon = lecons.get(n.lecon);
    const autrement = d.explications[1] ?? null;
    return (
      <section ref={haut} className="scroll-mt-3 space-y-3">
        <button
          type="button"
          onClick={() => setOuverte(null)}
          className="min-h-[48px] rounded-full border-2 border-line bg-white-warm px-4 text-kid-sm font-black"
        >
          ← Mes notions
        </button>

        <div className="rounded-[var(--radius-card)] border-2 border-ink bg-[linear-gradient(135deg,var(--color-mint),var(--color-sky))] p-4">
          {lecon ? (
            <p className="text-kid-xs font-black tracking-wide text-ink-2">
              📘 {lecon.matiere} · « {lecon.titre} »
            </p>
          ) : null}
          <p className="mt-1 text-kid-lg font-black leading-snug">{d.statement}</p>
          {d.explications[0] ? <p className="mt-2 text-kid font-bold leading-snug">💡 {d.explications[0].body}</p> : null}
        </div>

        <Marches notion={n} />

        {question && !(n.comprise && !corrige) ? (
          <div className="rounded-[var(--radius-card)] border-2 border-ink bg-white-warm p-4 shadow-[var(--shadow-card)]">
            <p className="mb-2 text-kid-xs font-black tracking-wide text-clay-dark">
              MARCHE {marcheVue} SUR {n.marches.length} · {marcheVue === 1 ? 'la plus facile' : marcheVue === n.marches.length ? 'la plus difficile' : 'un peu plus difficile'}
            </p>
            <ItemPlayer key={question.id} item={question} rang={rang} verrouille={corrige !== null} onRepondre={(r) => void repondu(r)} />
            {corrige ? (
              <div className="mt-3 space-y-3">
                <p
                  className={
                    'rounded-2xl px-3 py-2 text-kid-sm font-bold leading-snug ' +
                    (corrige.correct ? 'bg-leaf/15' : 'bg-clay/10')
                  }
                >
                  {corrige.correct ? '✅ Juste ! ' : '❌ Pas tout à fait. '}
                  {question.explain}
                </p>
                {!corrige.correct && autrement ? (
                  <p className="rounded-2xl border-2 border-gold bg-gold/15 px-3 py-2 text-kid-sm font-bold leading-snug">
                    🔁 Autrement dit : {autrement.body}
                  </p>
                ) : null}
                <button
                  type="button"
                  disabled={envoi}
                  onClick={n.comprise ? () => setOuverte(null) : suivante}
                  className={
                    'min-h-[56px] w-full rounded-full px-4 text-kid font-black text-white-warm disabled:opacity-60 ' +
                    (n.comprise ? 'bg-leaf' : 'bg-ink')
                  }
                >
                  {envoi
                    ? '…'
                    : n.comprise
                      ? '🎉 Notion comprise ! Retour à mes notions'
                      : corrige.correct
                        ? 'Marche suivante ▶'
                        : 'Une autre question ▶'}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {!question && !n.comprise ? (
          <p className="text-center text-kid-sm font-bold text-ink-2">Pas de question à cette marche.</p>
        ) : null}
        {fautes >= 2 && !corrige && !n.comprise ? (
          <p className="text-center text-kid-xs font-bold text-ink-2">Relis bien la notion en haut avant de répondre.</p>
        ) : null}
        {erreur ? <ErrorNote error={erreur} /> : null}
      </section>
    );
  }

  // ── La liste des notions à comprendre. ────────────────────────────────────
  return (
    <section ref={haut} className="scroll-mt-3 rounded-[var(--radius-card)] border-2 border-ink bg-white-warm p-4">
      <h2 className="text-kid-lg leading-tight font-bold">Avant de repartir, comprends ces notions</h2>
      <p className="mt-1 text-kid-sm font-bold leading-snug text-ink-2">
        Tu t’es trompé à une barrière. Pour chaque notion : lis-la, puis réponds à ses questions, de la plus facile à la plus difficile.
        Une faute te fait redescendre d’une marche.
      </p>
      <ul className="mt-3 space-y-2">
        {notions.map((x) => {
          const l = lecons.get(x.lecon);
          const detail = details.data!.get(x.notion);
          return (
            <li key={x.notion}>
              <button
                type="button"
                disabled={x.comprise || !detail}
                onClick={() => ouvrir(x)}
                className={
                  'block w-full rounded-2xl border-2 px-3 py-3 text-left ' +
                  (x.comprise ? 'border-leaf bg-leaf/10' : 'border-ink bg-gold/20')
                }
              >
                {l ? (
                  <span className="block text-kid-xs font-bold text-ink-2">
                    {x.comprise ? '✅' : '🧩'} {l.matiere} · {l.titre}
                  </span>
                ) : null}
                <span className="mt-1 line-clamp-3 block text-kid-sm font-black leading-snug">{detail?.statement ?? '…'}</span>
                <span className="mt-2 flex items-end justify-between gap-2">
                  <Marches notion={x} petit />
                  <span className={'text-kid font-bold ' + (x.comprise ? 'text-leaf' : 'rounded-full bg-clay px-5 py-3 text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]')}>
                    {x.comprise ? 'Comprise !' : 'Comprendre'}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Les marches de la notion, en escalier : celles montées en vert, celle à monter en jaune. */
function Marches({ notion, petit }: { notion: NotionARefaire; petit?: boolean }) {
  return (
    <span
      className={'flex items-end gap-1 ' + (petit ? '' : 'justify-center')}
      aria-label={`${notion.marche} marche${notion.marche > 1 ? 's' : ''} sur ${notion.marches.length}`}
    >
      {notion.marches.map((m, i) => (
        <span
          key={m}
          className={
            'grid place-items-center rounded-md border-2 font-black leading-none ' +
            (i < notion.marche
              ? 'border-leaf bg-leaf text-white-warm'
              : i === notion.marche
                ? 'border-ink bg-gold text-ink'
                : 'border-line bg-white-warm text-ink-2') +
            (petit ? ' w-8 text-kid-xs' : ' w-11 text-kid-sm')
          }
          style={{ height: (petit ? 24 : 28) + i * (petit ? 6 : 10) }}
        >
          {i < notion.marche ? '✓' : m}
        </span>
      ))}
    </span>
  );
}
