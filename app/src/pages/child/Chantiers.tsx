import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Chargement from '../../components/Chargement';
import PanneauQuestion from '../../components/PanneauQuestion';
import { useEnfantEtFrere, useLeconsDeLAventure } from '../../components/aventure/donnees';
import { usePersonnage } from '../../components/avatar/personnage';
import ScenePont, { couleurDe } from '../../components/ile/ScenePont';
import type { Reponse } from '../../components/items/ItemPlayer';
import { ErrorNote } from '../../components/ui';
import { useSession } from '../../lib/auth';
import { melanger } from '../../lib/aventure';
import { CLES_DE_PAROLE, PAROLES, PLANCHES, marquer, parEnfant, pontEnCours, texteDuManque, type Planche } from '../../lib/chantier';
import { useChantierEnDirect } from '../../lib/chantierEnDirect';
import { leconsDuCircuit } from '../../lib/circuits';
import { tirerQuestions } from '../../lib/composition';
import { confier, direSiRefus } from '../../lib/ecritures';
import { journalEcrit } from '../../lib/journal';
import { requetePont } from '../../lib/pont';
import { preparerTentative } from '../../lib/progress';
import { rangDeLaClasse } from '../../lib/saisie';
import { jouerSon } from '../../lib/sons';
import { supabase } from '../../lib/supabase';
import type { ItemRow } from '../../types/db';

/**
 * Les Grands Chantiers : le pont du village.
 *
 * La règle est dans lib/chantier.ts, le direct dans lib/chantierEnDirect.ts.
 * Ici on pose les questions, une par une, aussi longtemps que l'enfant veut :
 * pas de cœur, pas de chronomètre, et il s'arrête quand il veut.
 */
const A_TIRER = 20;

export default function Chantiers() {
  const { childId } = useParams<{ childId: string }>();
  const { session } = useSession();
  const parentId = session?.user.id ?? null;
  const qc = useQueryClient();
  const { reglages } = usePersonnage(childId);
  const { enfant, fratrie } = useEnfantEtFrere(childId);
  const lecons = useLeconsDeLAventure(enfant.data?.class_id);
  const siennes = useMemo(() => leconsDuCircuit(lecons.data ?? [], 'tour', new Date().toISOString()), [lecons.data]);
  const coursDe = useMemo(() => {
    const m = new Map<string, { titre: string; matiere: string; date: string | null }>();
    for (const l of siennes) for (const n of l.notions) for (const i of n.items) m.set(i.id, l);
    return m;
  }, [siennes]);

  // Les couleurs suivent l'ordre de l'équipe : il doit être le même chez les deux.
  const equipe = useMemo(() => [childId!, ...(fratrie.data ?? []).map((f) => f.id)].sort(), [childId, fratrie.data]);
  const requete = requetePont(equipe);
  // Le direct prévient d'une planche ; toutes les trente secondes on vérifie, au cas où il serait coupé.
  const pontLu = useQuery({ ...requete, enabled: Boolean(childId) && fratrie.isSuccess, refetchInterval: 30_000 });
  const direct = useChantierEnDirect(parentId, childId ?? null, reglages.apparence, () => {
    journalEcrit();
    void qc.invalidateQueries({ queryKey: ['pont'] });
  });

  const [questions, setQuestions] = useState<ItemRow[] | null>(null);
  const [qi, setQi] = useState(0);
  const [corrige, setCorrige] = useState<Reponse | null>(null);
  /** Sa planche était la dernière : le verdict ne change pas si son frère en pose une autre aussitôt. */
  const [derniere, setDerniere] = useState(false);
  const [prepare, setPrepare] = useState(false);
  const [erreur, setErreur] = useState<unknown>(null);

  const erreurDeLecture = enfant.error ?? fratrie.error ?? lecons.error ?? pontLu.error;
  if (!pontLu.data || !enfant.data || lecons.isLoading) {
    if (erreurDeLecture) return <main className="mx-auto max-w-md p-4"><ErrorNote error={erreurDeLecture} /></main>;
    return <Chargement label="On ouvre le chantier…" />;
  }

  const pont = pontEnCours(pontLu.data);
  const nb = pont.posees.length;
  const compte = `${nb} planche${nb > 1 ? 's' : ''} sur ${PLANCHES}`;
  const membres = [
    { id: childId!, nom: enfant.data.first_name, present: true, apparence: reglages.apparence },
    ...(fratrie.data ?? []).map((f) => ({
      id: f.id,
      nom: f.first_name,
      present: direct.presents.has(f.id),
      apparence: direct.presents.get(f.id)?.apparence,
    })),
  ];

  async function commencer() {
    if (prepare || !siennes.length) return;
    setPrepare(true);
    setErreur(null);
    try {
      const graine = (Date.now() ^ (Math.random() * 0x7fffffff)) >>> 0;
      const melangees = melanger(siennes, graine).map((l, i) => ({ ...l, notions: melanger(l.notions, graine + i + 1) }));
      const ids = tirerQuestions(melangees, A_TIRER);
      const { data, error } = await supabase.from('items').select('*').in('id', ids);
      if (error) throw error;
      const par = new Map((data as ItemRow[]).map((i) => [i.id, i]));
      const items = ids.map((id) => par.get(id)).filter((i): i is ItemRow => Boolean(i));
      setQuestions(items.length ? items : null);
      setQi(0);
      setCorrige(null);
    } catch (e) {
      setErreur(e);
    } finally {
      setPrepare(false);
    }
  }

  function repondu(r: Reponse) {
    const item = questions?.[qi];
    if (!item || corrige || !parentId || !childId) return;
    setCorrige(r);
    jouerSon(r.correct ? 'juste' : 'faux');
    const fini = r.correct && pont.manque === 1;
    setDerniere(fini);
    if (fini) jouerSon('coffre');
    const ecrite = confier(preparerTentative({ parentId, childId, item, answer: marquer(r.donnee), correct: r.correct }));
    if (r.correct) {
      // La planche se pose tout de suite ; la base la confirme derrière.
      void qc.cancelQueries({ queryKey: requete.queryKey });
      qc.setQueryData<Planche[]>(requete.queryKey, (p) => [...(p ?? []), { enfant: childId, a: new Date().toISOString() }]);
    }
    // Les autres ne sont prévenus qu'une fois la planche écrite : avant, ils ne la trouveraient pas.
    ecrite.then(() => {
      if (r.correct) direct.annoncerPlanche();
    }, direSiRefus(setErreur));
  }

  function quitter() {
    setQuestions(null);
    setCorrige(null);
  }

  function suite() {
    setCorrige(null);
    if (derniere) return quitter();
    if (qi + 1 < (questions?.length ?? 0)) return setQi(qi + 1);
    // Toutes les questions du tirage sont passées : on en reprend d'autres.
    quitter();
    void commencer();
  }

  const scene = (classes: string) => (
    <ScenePont equipe={equipe} membres={membres} planches={pont.posees} paroles={direct.paroles} className={classes} />
  );

  const item = questions?.[qi];
  if (item)
    return (
      <main className="enfant fixed inset-0 z-40 flex flex-col overflow-hidden overscroll-none bg-white-warm landscape:flex-row">
        <div className="relative h-[196px] shrink-0 sm:h-[34%] landscape:h-full landscape:flex-1">
          {scene('h-full')}
          <button
            type="button"
            onClick={quitter}
            aria-label="Revenir au chantier"
            className="absolute top-3 right-3 grid size-14 place-items-center rounded-full bg-white-warm shadow-[var(--shadow-tile)]"
          >
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <PanneauQuestion
          label="La question de ta planche"
          titre={`Le pont du village : ${compte}`}
          cours={coursDe.get(item.id)}
          item={item}
          rang={rangDeLaClasse(enfant.data.classes)}
          corrige={corrige}
          onRepondre={repondu}
          verdict={!corrige?.correct ? 'Pas tout à fait. Essaie une autre question !' : derniere ? 'Bravo, le pont est fini !' : 'Bravo, ta planche est posée !'}
          suite={!corrige?.correct ? 'Une autre question' : derniere ? 'Voir le pont' : 'Encore une planche'}
          onSuite={suite}
        />
        {erreur ? (
          <div className="absolute inset-x-4 top-20 z-10 mx-auto max-w-md">
            <ErrorNote error={erreur} />
          </div>
        ) : null}
      </main>
    );

  const aMontrer = erreur ?? erreurDeLecture;
  const ponts = pont.numero - 1 + (pont.fini ? 1 : 0);
  return (
    <main className="enfant ciel min-h-dvh">
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 pt-4 pb-10 sm:px-6">
        <header className="flex items-center gap-3">
          <Link to={`/enfant/${childId}/mon-ile`} aria-label="Retour à l’île" className="grid size-14 shrink-0 place-items-center rounded-full bg-white-warm shadow-[var(--shadow-tile)]">
            <Fleche />
          </Link>
          <div className="min-w-0">
            <h1 className="text-kid-lg leading-tight font-bold sm:text-kid-xl">Les Grands Chantiers</h1>
            <p className="text-kid-sm text-ink-2">On construit ensemble</p>
          </div>
        </header>
        {aMontrer ? <ErrorNote error={aMontrer} /> : null}

        <section className="overflow-hidden rounded-[var(--radius-card)] bg-mint shadow-[var(--shadow-card)]">
          {scene('h-[190px] sm:h-[300px]')}
          <div className="grid gap-3 p-4">
            <div>
              <h2 className="text-kid-xl leading-tight font-bold">Le pont du village</h2>
              <p className="text-kid-sm">{pont.fini ? 'Bravo à toute l’équipe !' : 'Une bonne réponse, une planche.'}</p>
            </div>
            <p className="text-kid font-bold" role="status">
              {pont.fini ? texteDuManque(pont) : compte}
            </p>
            {siennes.length === 0 ? (
              <p className="text-kid-sm font-bold text-ink-2">Pas encore de cours pour ta classe. Demande à ton parent.</p>
            ) : (
              <button
                type="button"
                onClick={() => void commencer()}
                disabled={prepare || !parentId}
                className="tuile min-h-[60px] rounded-full bg-clay px-5 text-kid font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)] disabled:opacity-60"
              >
                {prepare ? 'On apporte le bois…' : pont.fini ? 'Commencer un autre pont' : 'Poser ma planche'}
              </button>
            )}
          </div>
        </section>

        {membres.slice(1).some((m) => m.present) ? (
          <section aria-label="Parler à l’équipe" className="monte rounded-[var(--radius-card)] bg-lilac p-4">
            <h2 className="text-kid font-bold">Parler à l’équipe</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CLES_DE_PAROLE.map((cle) => (
                <button key={cle} type="button" onClick={() => direct.dire(cle)} className="tuile min-h-[56px] rounded-full bg-white-warm px-3 text-kid font-bold shadow-[var(--shadow-tile)]">
                  {PAROLES[cle]}
                </button>
              ))}
            </div>
          </section>
        ) : null}

        <section className="rounded-[var(--radius-card)] border border-line bg-white-warm p-4">
          <h2 className="text-kid-lg font-bold">L’équipe</h2>
          <ul className="mt-2 grid gap-1">
            {membres.map((m, i) => {
              const n = parEnfant(pont.posees, m.id);
              return (
                <li key={m.id} className="flex min-h-[56px] items-center gap-3">
                  <span className="size-8 shrink-0 rounded-lg border-2 border-ink/15" style={{ background: couleurDe(equipe, m.id) }} aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-kid leading-tight font-bold">{m.nom}</span>
                    <span className="block text-kid-sm text-ink-2">{n === 0 ? 'Pas encore de planche' : `${n} planche${n > 1 ? 's' : ''}`}</span>
                  </span>
                  {i === 0 ? (
                    <span className="text-kid-sm font-bold text-ink-2">Toi</span>
                  ) : m.present ? (
                    <span className="flex items-center gap-2 text-kid-sm font-bold text-leaf-dark">
                      <span className="size-3 rounded-full bg-leaf" aria-hidden="true" />
                      Au pont
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-kid-xs text-ink-2">
            Chacun répond aux questions de sa classe.
            {ponts > 0 ? ` Déjà ${ponts} pont${ponts > 1 ? 's' : ''} fini${ponts > 1 ? 's' : ''} !` : ''}
          </p>
        </section>
      </div>
    </main>
  );
}

function Fleche() {
  return (
    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}
