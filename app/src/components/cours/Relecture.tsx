import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { ecrireQuestions, estTombe, peutEtreEnCours } from '../../lib/lecture';
import { suivreLecon, useSuivi } from '../../lib/suivi';
import { bonneReponse, CORRIGEABLES, enonce, seuleDeSonEtape } from '../../lib/questions';
import type { ItemRow } from '../../types/db';
import Icone from '../parent/Icone';
import { LIEN_PRINCIPAL, LIEN_SECOND, SousTitre, Titre } from '../parent/Cadre';
import { ErrorNote, Loading } from '../ui';
import Cahier from './Cahier';
import { Annonce, BoutonRond, Entete, Page, Pied } from './Ecran';
import Essai from './Essai';
import Question, { CHAMP } from './Question';

type Notion = { id: string; kind: string; statement: string; sort_order: number; status: string; items: ItemRow[] };
type Lecon = {
  id: string;
  title: string;
  summary: string | null;
  chapter: string | null;
  taught_on: string | null;
  created_at: string;
  class_id: string | null;
  subject_id: string | null;
  status: string;
  document_id: string | null;
  classes: { rank: number } | null;
  documents: { batch_id: string | null; child_id: string | null; children: { first_name: string } | null } | null;
  notions: Notion[];
};

const gardes = (n: Notion) => n.items.filter((i) => i.status !== 'rejected').sort((a, b) => a.level - b.level);
const sans = (n: Notion) => gardes(n).length === 0;

function etatDe(l: Lecon) {
  return suivreLecon(
    {
      id: l.id,
      title: l.title,
      created_at: l.created_at,
      subjects: null,
      documents: null,
      notions: l.notions.map((n) => ({ status: n.status, items: [{ count: n.items.length }] })),
    },
    Date.now(),
    { enCours: peutEtreEnCours, tombe: estTombe },
  ).etat;
}

type Actions = {
  onRetour: () => void;
  onPlusTard: () => void;
  onAutre?: () => void;
  onSuivante?: (leconId: string) => void;
  onJouer: (childId: string, leconId: string) => void;
  /** L'écran qui l'accueille montre lui-même la fin. */
  onPublie?: () => void;
};

/**
 * Relire une leçon, puis la publier.
 *
 * Deux temps sur un téléphone, le texte puis les questions ; côte à côte avec
 * le cahier sur un ordinateur. Chaque temps se passe : on publie dès le
 * premier si l'on fait confiance, ou l'on remet à plus tard sans rien perdre.
 */
export default function Relecture(props: Actions & { leconId: string }) {
  const lecon = useQuery({
    queryKey: ['validation', 'lecon', props.leconId],
    staleTime: 0,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('lessons')
        .select(
          'id, title, summary, chapter, taught_on, created_at, class_id, subject_id, status, document_id, ' +
            'classes(rank), documents(batch_id, child_id, children(first_name)), ' +
            'notions(id, kind, statement, sort_order, status, items(*))',
        )
        .eq('id', props.leconId)
        .maybeSingle();
      if (error) throw error;
      const l = data as unknown as Lecon | null;
      l?.notions.sort((a, b) => a.sort_order - b.sort_order);
      return l;
    },
    refetchInterval: (q) => (q.state.data && etatDe(q.state.data) === 'ecriture' ? 5_000 : false),
  });
  if (lecon.isLoading) return <Loading label="J’ouvre la leçon…" />;
  if (!lecon.data)
    return (
      <Page>
        <Entete pas={1} onRetour={props.onRetour} />
        <ErrorNote
          error={lecon.error ? 'La connexion a été coupée. La leçon est gardée.' : 'Cette leçon n’existe plus.'}
        />
        <button type="button" onClick={() => void lecon.refetch()} className={LIEN_SECOND}>
          Réessayer
        </button>
      </Page>
    );
  return <Feuille key={lecon.data.id} {...props} lecon={lecon.data} />;
}

function Feuille({
  lecon,
  onRetour,
  onPlusTard,
  onAutre,
  onSuivante,
  onJouer,
  onPublie,
}: Actions & { lecon: Lecon }) {
  const qc = useQueryClient();
  const [params, setParams] = useSearchParams();
  const vue = params.get('vue');
  const voir = (v: string | null, remplacer = false) =>
    setParams(
      (p) => {
        if (v) p.set('vue', v);
        else p.delete('vue');
        return p;
      },
      { replace: remplacer },
    );

  const prenom = lecon.documents?.children?.first_name ?? 'votre enfant';
  const [titre, setTitre] = useState(lecon.title);
  const [matiere, setMatiere] = useState(lecon.subject_id ?? '');
  const [jour, setJour] = useState(lecon.taught_on ?? '');
  const [chapitre, setChapitre] = useState(lecon.chapter ?? '');
  const [resume, setResume] = useState(lecon.summary ?? '');
  const [textes, setTextes] = useState<Record<string, string>>({});
  const [retirees, setRetirees] = useState<string[]>(() =>
    lecon.notions.filter((n) => n.status === 'rejected' && !sans(n)).map((n) => n.id),
  );
  const [corrige, setCorrige] = useState<string | null>(null);
  const [ouvertes, setOuvertes] = useState<string[]>(() => lecon.notions.slice(0, 1).map((n) => n.id));
  const [publiee, setPubliee] = useState(false);
  const [ecarter, setEcarter] = useState(false);

  const matieres = useQuery({
    queryKey: ['subjects', lecon.class_id],
    enabled: Boolean(lecon.class_id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('subjects')
        .select('id, label')
        .eq('class_id', lecon.class_id!)
        .order('label');
      if (error) throw error;
      return data as Array<{ id: string; label: string }>;
    },
  });

  const gardees = lecon.notions.filter((n) => !retirees.includes(n.id));
  const jouables = gardees.filter((n) => !sans(n));
  const vides = gardees.filter(sans);
  const questions = jouables.flatMap(gardes);
  const ecriture = vides.length > 0 && etatDe(lecon) === 'ecriture';
  const texte = (n: Notion) => textes[n.id] ?? n.statement;

  async function enregistrer() {
    const { error } = await supabase
      .from('lessons')
      .update({
        title: titre.trim() || lecon.title,
        subject_id: matiere || null,
        taught_on: jour || null,
        chapter: chapitre.trim() || null,
        summary: resume.trim() || null,
      })
      .eq('id', lecon.id);
    if (error) throw error;
    for (const n of lecon.notions) {
      const neuf = texte(n).trim() || n.statement;
      // Une notion retirée le reste si l'on revient plus tard ; une notion
      // écartée faute de questions retrouve sa chance.
      const statut = retirees.includes(n.id) ? 'rejected' : 'pending';
      if (neuf === n.statement && statut === n.status) continue;
      const r = await supabase.from('notions').update({ statement: neuf, status: statut }).eq('id', n.id);
      if (r.error) throw r.error;
    }
  }
  const rafraichir = () => qc.invalidateQueries({ queryKey: ['validation'] });

  /** Passer à la suite garde les corrections, sans faire attendre le réseau. */
  const garder = useMutation({ mutationFn: enregistrer, onSettled: rafraichir });

  const reecrire = useMutation({
    mutationFn: async () => {
      await enregistrer();
      await ecrireQuestions(lecon.id);
    },
    onSettled: rafraichir,
  });

  const publier = useMutation({
    mutationFn: async () => {
      await enregistrer();
      // Une notion sans questions serait impossible à gagner : elle ne part pas.
      const oui = jouables.map((n) => n.id);
      const non = lecon.notions.map((n) => n.id).filter((id) => !oui.includes(id));
      for (const table of ['items', 'explanations'] as const) {
        const { error } = await supabase
          .from(table)
          .update({ status: 'approved' })
          .in('notion_id', oui)
          // Une question retirée reste retirée.
          .neq('status', 'rejected');
        if (error) throw error;
        if (non.length === 0) continue;
        const r = await supabase.from(table).update({ status: 'rejected' }).in('notion_id', non);
        if (r.error) throw r.error;
      }
      for (const [ids, status] of [
        [oui, 'approved'],
        [non, 'rejected'],
      ] as const) {
        if (ids.length === 0) continue;
        const { error } = await supabase.from('notions').update({ status }).in('id', ids);
        if (error) throw error;
      }
      // La leçon en dernier : si le réseau lâche avant, elle reste à relire,
      // et un second appui finit le travail.
      const { error } = await supabase.from('lessons').update({ status: 'approved' }).eq('id', lecon.id);
      if (error) throw error;
      const pages = supabase.from('documents').update({ stage: 'publie' });
      if (lecon.documents?.batch_id) await pages.eq('batch_id', lecon.documents.batch_id);
      else if (lecon.document_id) await pages.eq('id', lecon.document_id);
    },
    onSuccess: () => {
      setPubliee(true);
      voir(null, true);
      for (const cle of ['validation', 'lessons', 'guide', 'documents', 'tableau', 'lesson-bundle'])
        void qc.invalidateQueries({ queryKey: [cle] });
      onPublie?.();
    },
  });

  const rejeter = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('lessons').update({ status: 'rejected' }).eq('id', lecon.id);
      if (error) throw error;
      await rafraichir();
    },
    onSuccess: onPlusTard,
  });

  const occupe = publier.isPending || rejeter.isPending;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [vue, publiee]);

  if (publiee)
    return onPublie ? null : (
      <Publiee
        titre={titre}
        prenom={prenom}
        questions={questions.length}
        saufId={lecon.id}
        onRetour={onRetour}
        onAutre={onAutre}
        onSuivante={onSuivante}
        onJouer={lecon.documents?.child_id ? () => onJouer(lecon.documents!.child_id!, lecon.id) : undefined}
      />
    );

  const ouverte = vue?.startsWith('question-') ? questions.find((i) => 'question-' + i.id === vue) : undefined;
  if (ouverte)
    return (
      <Page>
        <Question
          key={ouverte.id}
          item={ouverte}
          seule={seuleDeSonEtape(ouverte, questions)}
          onFermer={() => voir('questions', true)}
          onChange={rafraichir}
        />
      </Page>
    );

  const auxQuestions = vue !== null;
  const plusTard = () => {
    garder.mutate();
    onPlusTard();
  };
  const nombre = `${questions.length} question${questions.length > 1 ? 's' : ''}`;

  const boutonPublier = (
    <button
      type="button"
      onClick={() => publier.mutate()}
      disabled={occupe || questions.length === 0 || !titre.trim()}
      className={LIEN_PRINCIPAL}
    >
      <Icone nom="ok" />
      {publier.isPending
        ? 'Publication…'
        : vides.length > 0 && questions.length > 0
          ? `Publier avec ${nombre}`
          : `Publier pour ${prenom}`}
    </button>
  );
  const boutonEssai = (
    <button type="button" disabled={questions.length === 0} onClick={() => voir('essai')} className={LIEN_SECOND}>
      <Icone nom="jouer" trait={1} />
      Essayer comme {prenom}
    </button>
  );

  return (
    <Page large>
      {vue === 'essai' && questions.length > 0 ? (
        <Essai items={questions} rang={lecon.classes?.rank ?? null} onFermer={() => voir('questions', true)} />
      ) : null}
      <div className="mx-auto w-full max-w-lg lg:mx-0">
        <Entete pas={1} onRetour={auxQuestions ? () => voir(null, true) : onRetour} onPasser={plusTard} />
      </div>

      <div className="hidden items-center justify-between gap-5 lg:flex">
        <Titre>{titre || 'Sans titre'}</Titre>
        <div className="flex shrink-0 gap-3">
          {boutonEssai}
          {boutonPublier}
        </div>
      </div>
      {publier.error ? (
        <ErrorNote error="La publication n’est pas allée au bout. Rien n’est perdu : réessayez." />
      ) : null}
      {garder.error ? (
        <ErrorNote error="Vos corrections ne sont pas encore enregistrées. Elles repartiront à la publication." />
      ) : null}

      <div className="mx-auto grid w-full max-w-lg items-start gap-6 lg:max-w-none lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-8 lg:pb-10">
        <div className={'min-w-0 gap-5 lg:sticky lg:top-8 lg:grid ' + (auxQuestions ? 'hidden' : 'grid')}>
          <div className="grid gap-1.5 lg:hidden">
            <Titre>La leçon est-elle juste ?</Titre>
            <p className="text-[17px] text-ink-2">Comparez avec le cahier.</p>
          </div>
          <Cahier documentId={lecon.document_id} batchId={lecon.documents?.batch_id ?? null} />
        </div>

        <div className="grid min-w-0 gap-8">
          <section className={'min-w-0 gap-5 lg:grid ' + (auxQuestions ? 'hidden' : 'grid')}>
            <Champ nom="Titre">
              <input value={titre} onChange={(e) => setTitre(e.target.value)} className={CHAMP} />
            </Champ>
            <div className="grid grid-cols-2 gap-3">
              <Champ nom="Matière">
                <select value={matiere} onChange={(e) => setMatiere(e.target.value)} className={CHAMP}>
                  {matieres.data?.some((m) => m.id === matiere) ? null : <option value={matiere}>À choisir</option>}
                  {(matieres.data ?? []).map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </Champ>
              <Champ nom="Date du cours">
                <input type="date" value={jour} onChange={(e) => setJour(e.target.value)} className={CHAMP} />
              </Champ>
            </div>

            <div className="grid gap-2.5">
              <SousTitre>Ce que {prenom} doit retenir</SousTitre>
              {lecon.notions.map((n) => (
                <Phrase
                  key={n.id}
                  texte={texte(n)}
                  retiree={retirees.includes(n.id)}
                  ouverte={corrige === n.id}
                  onOuvrir={(o) => setCorrige(o ? n.id : null)}
                  onTexte={(t) => setTextes({ ...textes, [n.id]: t })}
                  onRetirer={(r) => setRetirees(r ? [...retirees, n.id] : retirees.filter((x) => x !== n.id))}
                />
              ))}
            </div>

            <details className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 text-base font-bold text-clay-dark [&::-webkit-details-marker]:hidden">
                <span className="transition-transform group-open:rotate-90">
                  <Icone nom="droite" taille={18} />
                </span>
                Chapitre et résumé
              </summary>
              <div className="grid gap-5 pt-2">
                <Champ nom="Chapitre">
                  <input value={chapitre} onChange={(e) => setChapitre(e.target.value)} className={CHAMP} />
                </Champ>
                <Champ nom="Résumé">
                  <textarea rows={4} value={resume} onChange={(e) => setResume(e.target.value)} className={CHAMP} />
                </Champ>
              </div>
            </details>

            {ecarter ? (
              <div className="grid gap-2.5 rounded-[20px] bg-sand p-4">
                <p className="text-[17px] font-semibold">Écarter toute la leçon ? {prenom} ne la verra pas.</p>
                <button type="button" disabled={occupe} onClick={() => rejeter.mutate()} className={LIEN_SECOND}>
                  {rejeter.isPending ? 'Un instant…' : 'Oui, l’écarter'}
                </button>
                <button type="button" onClick={() => setEcarter(false)} className="min-h-12 text-base font-bold">
                  Non, la garder
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setEcarter(true)}
                className="min-h-12 justify-self-start text-base font-bold text-ink-2"
              >
                Écarter cette leçon
              </button>
            )}
            {rejeter.error ? (
              <ErrorNote error="La leçon n’a pas été écartée. Vérifiez la connexion, puis réessayez." />
            ) : null}
          </section>

          <section className={'min-w-0 gap-4 lg:grid ' + (auxQuestions ? 'grid' : 'hidden')}>
            <div className="grid gap-1.5">
              <Titre>
                {vides.length > 0
                  ? `${nombre} sur ${questions.length + 5 * vides.length}`
                  : `Les ${nombre} de ${prenom}`}
              </Titre>
              <p className="text-[17px] text-ink-2">La bonne réponse est en vert. Touchez le crayon pour corriger.</p>
            </div>

            {vides.length > 0 ? (
              <div className="grid gap-3 rounded-[var(--radius-card)] bg-gold p-4">
                <div className="flex gap-3">
                  <Icone nom={ecriture ? 'horloge' : 'alerte'} />
                  <div className="min-w-0 text-base">
                    <strong className="block text-[17px]">
                      {ecriture ? 'D’autres questions s’écrivent' : 'Des questions manquent'}
                    </strong>
                    <ul className="mt-1 grid gap-1">
                      {vides.map((n) => (
                        <li key={n.id}>{texte(n)}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                {ecriture ? (
                  <p className="text-base">
                    Elles arrivent ici d’elles-mêmes. {questions.length > 0 ? 'Vous pouvez aussi publier sans elles.' : ''}
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={reecrire.isPending || occupe}
                    onClick={() => reecrire.mutate()}
                    className={LIEN_SECOND}
                  >
                    <Icone nom="refaire" />
                    {reecrire.isPending ? 'Écriture en cours…' : 'Réécrire ces questions'}
                  </button>
                )}
              </div>
            ) : null}
            {reecrire.error ? (
              <ErrorNote error="Les questions n’ont pas pu être écrites. Réessayez dans quelques minutes." />
            ) : null}

            {jouables.map((n) => {
              const liste = gardes(n);
              const ouvert = ouvertes.includes(n.id);
              return (
                <article key={n.id} className="rounded-[var(--radius-card)] bg-white-warm p-5">
                  <button
                    type="button"
                    aria-expanded={ouvert}
                    onClick={() => setOuvertes(ouvert ? ouvertes.filter((x) => x !== n.id) : [...ouvertes, n.id])}
                    className="flex min-h-12 w-full items-center gap-3 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <strong className="block text-[17px] leading-snug">{texte(n)}</strong>
                      <span className="text-base text-ink-2">
                        {liste.length} questions, de la plus facile à la plus dure
                      </span>
                    </span>
                    <span className={'transition-transform ' + (ouvert ? 'rotate-180' : '')}>
                      <Icone nom="bas" />
                    </span>
                  </button>
                  {ouvert ? (
                    <ul className="mt-3">
                      {liste.map((i) => (
                        <li key={i.id} className="flex items-center gap-3 border-t border-line py-3.5">
                          <div className="min-w-0 flex-1">
                            <p className="text-[17px] leading-snug font-semibold">{enonce(i)}</p>
                            <p className="mt-1.5 flex items-start gap-2 text-base font-semibold text-leaf-dark">
                              <Icone nom="ok" taille={20} />
                              {bonneReponse(i)}
                            </p>
                          </div>
                          {CORRIGEABLES.includes(i.kind) ? (
                            <BoutonRond
                              nom="crayon"
                              label={`Corriger : ${enonce(i)}`}
                              onClick={() => voir('question-' + i.id)}
                              className="bg-paper text-clay-dark"
                            />
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              );
            })}
          </section>
        </div>
      </div>

      <Pied className="lg:hidden">
        {auxQuestions ? (
          <>
            {boutonPublier}
            {boutonEssai}
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                garder.mutate();
                voir('questions');
              }}
              className={LIEN_PRINCIPAL}
            >
              Oui, voir les questions
            </button>
            {questions.length > 0 ? (
              <button
                type="button"
                disabled={occupe}
                onClick={() => publier.mutate()}
                className="min-h-12 text-base font-bold text-clay-dark"
              >
                {publier.isPending ? 'Publication…' : 'Passer les questions et publier'}
              </button>
            ) : null}
          </>
        )}
      </Pied>
    </Page>
  );
}

function Champ({ nom, children }: { nom: string; children: React.ReactNode }) {
  return (
    <label className="grid min-w-0 gap-2">
      <span className="text-base font-bold">{nom}</span>
      {children}
    </label>
  );
}

function Phrase({
  texte,
  retiree,
  ouverte,
  onOuvrir,
  onTexte,
  onRetirer,
}: {
  texte: string;
  retiree: boolean;
  ouverte: boolean;
  onOuvrir: (o: boolean) => void;
  onTexte: (t: string) => void;
  onRetirer: (r: boolean) => void;
}) {
  if (ouverte)
    return (
      <div className="grid gap-2.5 rounded-[20px] bg-white-warm p-4">
        <textarea
          autoFocus
          rows={3}
          aria-label="Corriger la phrase"
          value={texte}
          onChange={(e) => onTexte(e.target.value)}
          className={CHAMP}
        />
        <div className="flex flex-wrap justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              onRetirer(true);
              onOuvrir(false);
            }}
            className="min-h-12 px-2 text-base font-bold text-ink-2"
          >
            Retirer cette phrase
          </button>
          <button
            type="button"
            onClick={() => onOuvrir(false)}
            className="min-h-12 px-2 text-base font-bold text-clay-dark"
          >
            C’est bon
          </button>
        </div>
      </div>
    );
  return (
    <div className={'flex items-center gap-3 rounded-[20px] p-4 ' + (retiree ? 'bg-line/50' : 'bg-white-warm')}>
      <p className={'min-w-0 flex-1 text-[17px] leading-relaxed ' + (retiree ? 'text-ink-2 line-through' : '')}>{texte}</p>
      {retiree ? (
        <button
          type="button"
          onClick={() => onRetirer(false)}
          className="min-h-12 shrink-0 px-2 text-base font-bold text-clay-dark"
        >
          Remettre
        </button>
      ) : (
        <BoutonRond
          nom="crayon"
          label="Corriger cette phrase"
          onClick={() => onOuvrir(true)}
          className="bg-paper text-clay-dark"
        />
      )}
    </div>
  );
}

function Publiee({
  titre,
  prenom,
  questions,
  saufId,
  onRetour,
  onAutre,
  onSuivante,
  onJouer,
}: {
  titre: string;
  prenom: string;
  questions: number;
  saufId: string;
  onRetour: () => void;
  onAutre?: () => void;
  onSuivante?: (id: string) => void;
  onJouer?: () => void;
}) {
  const { cours } = useSuivi();
  const suivante = onSuivante
    ? cours.flatMap((c) => c.lecons).find((l) => l.id !== saufId && l.etat !== 'ecriture')
    : undefined;
  return (
    <Page>
      <Entete pas={2} onRetour={onRetour} />
      <div className="my-auto">
        <Annonce titre={`${prenom[0].toUpperCase()}${prenom.slice(1)} peut commencer`} humeur="fete">
          « {titre} » est dans ses cours, avec {questions} question{questions > 1 ? 's' : ''}.
        </Annonce>
      </div>
      <Pied>
        {suivante ? (
          <button type="button" onClick={() => onSuivante!(suivante.id)} className={LIEN_PRINCIPAL}>
            Relire la suivante : {suivante.titre}
          </button>
        ) : null}
        {onJouer ? (
          <button type="button" onClick={onJouer} className={suivante ? LIEN_SECOND : LIEN_PRINCIPAL}>
            <Icone nom="telephone" />
            Passer le téléphone à {prenom}
          </button>
        ) : null}
        {onAutre ? (
          <button type="button" onClick={onAutre} className={LIEN_SECOND}>
            <Icone nom="photo" />
            Ajouter un autre cours
          </button>
        ) : null}
      </Pied>
    </Page>
  );
}
