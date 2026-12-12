import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { autreQuestion } from '../../lib/lecture';
import { CORRIGEABLES, enonce, faute, nettoyer, type Question as Q } from '../../lib/questions';
import type { ItemRow, Json } from '../../types/db';
import Icone from '../parent/Icone';
import { LIEN_PRINCIPAL, LIEN_SECOND } from '../parent/Cadre';
import { ErrorNote } from '../ui';
import { BoutonRond, Pied } from './Ecran';

export const CHAMP =
  'min-h-[52px] w-full rounded-2xl border-2 border-line bg-white-warm px-4 py-3 text-[17px] text-ink outline-none ' +
  'transition focus:border-clay-dark';

const Nom = ({ children }: { children: React.ReactNode }) => <span className="text-base font-bold">{children}</span>;

/** Corriger une question, la changer ou la retirer. */
export default function Question({ item, seule, onFermer, onChange }: {
  item: ItemRow;
  /** La dernière de son étape : la retirer bloquerait l'enfant. */
  seule: boolean;
  onFermer: () => void;
  onChange: () => Promise<unknown>;
}) {
  const [q, setQ] = useState<Q>({ kind: item.kind, payload: item.payload, answer: item.answer, explain: item.explain });
  const p = q.payload as Record<string, unknown>;
  const a = q.answer as Record<string, unknown>;
  const poser = (cle: string, v: unknown) => setQ({ ...q, payload: { ...p, [cle]: v } as Json });
  const repondre = (cle: string, v: unknown) => setQ({ ...q, answer: { ...a, [cle]: v } as Json });

  const ecrire = useMutation({
    mutationFn: async (champs: Partial<ItemRow>) => {
      const { error } = await supabase.from('items').update(champs).eq('id', item.id);
      if (error) throw error;
      await onChange();
    },
    onSuccess: onFermer,
  });
  const autre = useMutation({ mutationFn: () => autreQuestion(item.id), onSuccess: setQ });
  const propre = nettoyer(q);
  const mauvaise = CORRIGEABLES.includes(q.kind) ? faute(propre, item.level) : null;
  const occupe = ecrire.isPending || autre.isPending;

  const liste = (cle: string, titre: string) => (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-base font-bold">{titre}</legend>
      {((p[cle] as string[]) ?? []).map((t, i) => (
        <input
          key={i}
          aria-label={`${titre} ${i + 1}`}
          value={t}
          onChange={(e) => poser(cle, (p[cle] as string[]).map((x, k) => (k === i ? e.target.value : x)))}
          className={CHAMP}
        />
      ))}
    </fieldset>
  );

  const texte = q.kind === 'vrai_faux' ? 'statement' : q.kind === 'texte_a_trous' ? 'text' : 'question';
  return (
    <>
      <div className="flex items-center gap-3">
        <BoutonRond nom="croix" label="Fermer sans enregistrer" onClick={onFermer} />
        <h1 className="font-kid text-[1.375rem] font-semibold">Corriger la question</h1>
      </div>

      {CORRIGEABLES.includes(q.kind) ? (
        <fieldset disabled={occupe} className="grid gap-5">
          <label className="grid gap-2">
            <Nom>{q.kind === 'vrai_faux' ? 'L’affirmation' : q.kind === 'texte_a_trous' ? 'La phrase à compléter' : 'La question'}</Nom>
            <textarea
              rows={3}
              // Le parent voit [1] : les accolades du trou n'ont aucun sens pour lui.
              value={String(p[texte] ?? '').replace(/\{\{(\d)\}\}/g, '[$1]')}
              onChange={(e) =>
                poser(texte, q.kind === 'texte_a_trous' ? e.target.value.replace(/\[(\d)\]/g, '{{$1}}') : e.target.value)
              }
              className={CHAMP}
            />
            {q.kind === 'texte_a_trous' ? (
              <span className="text-base text-ink-2">Gardez [1] : c’est le trou que l’enfant remplit.</span>
            ) : null}
          </label>

          {q.kind === 'qcm' ? (
            <fieldset className="grid gap-2.5">
              <legend className="mb-2 text-base font-bold">Les réponses, la bonne cochée</legend>
              {((p.options as string[]) ?? []).map((o, i) => {
                const bonne = a.index === i;
                return (
                  <div key={i} className="flex items-center gap-2.5">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={bonne}
                      aria-label={`La réponse ${i + 1} est la bonne`}
                      onClick={() => repondre('index', i)}
                      className={
                        'grid size-12 shrink-0 place-items-center rounded-full border-[3px] ' +
                        (bonne ? 'border-leaf bg-leaf text-white-warm' : 'border-line bg-white-warm')
                      }
                    >
                      {bonne ? <Icone nom="ok" /> : null}
                    </button>
                    <input
                      aria-label={`Réponse ${i + 1}`}
                      value={o}
                      onChange={(e) => poser('options', (p.options as string[]).map((x, k) => (k === i ? e.target.value : x)))}
                      className={CHAMP + (bonne ? ' border-leaf' : '')}
                    />
                  </div>
                );
              })}
            </fieldset>
          ) : q.kind === 'vrai_faux' ? (
            <div role="radiogroup" aria-label="La bonne réponse" className="grid grid-cols-2 gap-2.5">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  role="radio"
                  aria-checked={a.value === v}
                  onClick={() => repondre('value', v)}
                  className={
                    'tuile min-h-[54px] rounded-full border-2 font-kid text-lg font-semibold ' +
                    (a.value === v ? 'border-ink bg-ink text-white-warm' : 'border-line bg-white-warm')
                  }
                >
                  {v ? 'C’est vrai' : 'C’est faux'}
                </button>
              ))}
            </div>
          ) : q.kind === 'texte_a_trous' ? (
            ((a.values as string[]) ?? []).map((v, i) => (
              <label key={i} className="grid gap-2">
                <Nom>Le mot du trou {(a.values as string[]).length > 1 ? i + 1 : ''}</Nom>
                <input
                  value={v}
                  onChange={(e) => repondre('values', (a.values as string[]).map((x, k) => (k === i ? e.target.value : x)))}
                  className={CHAMP}
                />
              </label>
            ))
          ) : q.kind === 'association' ? (
            <div className="grid grid-cols-2 gap-3">
              {liste('gauche', 'À gauche')}
              {liste('droite', 'En face')}
            </div>
          ) : (
            liste('tokens', 'Les étiquettes, dans le bon ordre')
          )}

          <label className="grid gap-2">
            <Nom>L’explication, montrée après la réponse</Nom>
            <textarea rows={2} value={q.explain ?? ''} onChange={(e) => setQ({ ...q, explain: e.target.value })} className={CHAMP} />
          </label>
        </fieldset>
      ) : (
        <p className="text-[17px]">{enonce(q)}</p>
      )}

      {mauvaise ? <ErrorNote error={`À corriger avant d’enregistrer : ${mauvaise}.`} /> : null}
      {ecrire.error ? <ErrorNote error="La correction n’est pas partie. Vérifiez la connexion, puis réessayez." /> : null}
      {autre.error ? <ErrorNote error="Pas de nouvelle question pour l’instant. Réessayez dans quelques minutes." /> : null}

      <div className="grid gap-2.5">
        <button type="button" disabled={occupe} onClick={() => autre.mutate()} className={LIEN_SECOND}>
          <Icone nom="refaire" />
          {autre.isPending ? 'Je cherche une question…' : 'Proposer une autre question'}
        </button>
        {seule ? (
          <p className="text-center text-base text-ink-2">
            C’est la seule question de son étape : changez-la plutôt que de la retirer.
          </p>
        ) : (
          <button type="button" disabled={occupe} onClick={() => ecrire.mutate({ status: 'rejected' })} className={LIEN_SECOND}>
            <Icone nom="corbeille" />
            Retirer cette question
          </button>
        )}
      </div>

      <Pied>
        <button type="button" disabled={occupe || mauvaise !== null} onClick={() => ecrire.mutate(propre)} className={LIEN_PRINCIPAL}>
          <Icone nom="ok" />
          {ecrire.isPending ? 'Un instant…' : 'Enregistrer'}
        </button>
      </Pied>
    </>
  );
}
