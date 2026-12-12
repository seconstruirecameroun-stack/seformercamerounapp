import { useIsMutating, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { CLE_LECTURE, ecrireQuestions, lectureCoincee, lireEnvoi } from '../../lib/lecture';
import { Button, Card, ErrorNote, Loading, Pill, Vide } from '../ui';

const ETAPES: Record<string, string> = {
  importe: 'Importé',
  en_lecture: 'Lecture en cours',
  a_valider: 'À valider',
  publie: 'Publié',
  echec: 'Échec',
};

/**
 * Les documents importés, regroupés par envoi.
 *
 * Un envoi (batch_id) correspond à ce que le parent a photographié d'un coup.
 * C'est le candidat naturel pour « une leçon », mais rien n'est figé : le
 * découpage réel se décide à l'extraction, puis se corrige à la validation.
 */
function BoutonLecture({ batchId, stage, deposeLe }: { batchId: string; stage: string; deposeLe: string }) {
  const qc = useQueryClient();
  const occupe = useIsMutating({ mutationKey: CLE_LECTURE }) > 0;
  const lire = useMutation({
    mutationKey: CLE_LECTURE,
    mutationFn: async () => {
      const lecture = await lireEnvoi(batchId);

      // La relance enchaîne comme l'envoi : une lecture sans questions donne
      // une leçon que l'enfant peut lire mais pas jouer.
      const avertissements = [...lecture.avertissements];
      let questions = 0;
      for (const L of lecture.lecons) {
        try {
          const res = await ecrireQuestions(L.id);
          questions += res.questions;
          avertissements.push(...res.avertissements);
        } catch (_) {
          avertissements.push(
            `« ${L.titre} » : les questions n’ont pas pu être écrites. Relancez-les depuis la leçon, dans « À valider ».`,
          );
        }
      }
      return { notions: lecture.lecons.reduce((n, l) => n + l.notions, 0), questions, avertissements };
    },
    // Même après une erreur : la lecture a pu aboutir sans réponse.
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['documents'] });
      qc.invalidateQueries({ queryKey: ['validation'] });
      qc.invalidateQueries({ queryKey: ['compte'] });
    },
  });

  // La lecture suit son cours, ici ou sur un autre téléphone : rien à relancer.
  const coincee = stage === 'en_lecture' && !lire.isPending && lectureCoincee(batchId, deposeLe);
  if (stage === 'en_lecture' && !lire.isPending && !coincee && !lire.error) return null;

  return (
    <div className="mt-2">
      {coincee ? (
        <p className="mb-2 text-sm">La lecture s’est interrompue. Les pages sont gardées, vous pouvez la relancer.</p>
      ) : null}
      <Button
        variant="secondary"
        onClick={() => lire.mutate()}
        disabled={occupe || (stage === 'en_lecture' && !coincee)}
      >
        {lire.isPending ? 'Lecture en cours…' : stage === 'importe' ? 'Lire ce cours' : 'Relancer la lecture'}
      </Button>
      {lire.error ? (
        <div className="mt-2">
          <ErrorNote error={lire.error} />
        </div>
      ) : null}
      {lire.data ? (
        <p className="mt-2 text-sm text-leaf">
          {lire.data.notions} notions et {lire.data.questions} questions. À relire dans « À valider ».
        </p>
      ) : null}
      {lire.data?.avertissements && lire.data.avertissements.length > 0 ? (
        <ul className="mt-2 rounded-2xl bg-gold/20 px-4 py-3 text-sm">
          {lire.data.avertissements.map((a, i) => (
            <li key={i}>⚠ {a}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export default function Documents() {
  const docs = useQuery({
    queryKey: ['documents'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('documents')
        .select(
          'id, batch_id, page_no, original_name, kind, stage, stage_error, lang, created_at, ' +
            'children(first_name), subjects(label)',
        )
        .order('created_at', { ascending: false })
        .order('page_no');
      if (error) throw error;
      return data as unknown as Array<{
        id: string;
        batch_id: string | null;
        page_no: number;
        original_name: string | null;
        kind: string;
        stage: string;
        stage_error: string | null;
        lang: string | null;
        created_at: string;
        children: { first_name: string } | null;
        subjects: { label: string } | null;
      }>;
    },
  });

  const envois = new Map<string, NonNullable<typeof docs.data>>();
  for (const d of docs.data ?? []) {
    const cle = d.batch_id ?? d.id;
    if (!envois.has(cle)) envois.set(cle, []);
    envois.get(cle)!.push(d);
  }

  return (
    <Card
      titre="Documents importés"
      sous="Chaque envoi, et où il en est de sa lecture."
    >
      {docs.isLoading ? <Loading /> : null}
      {docs.error ? <ErrorNote error={docs.error} /> : null}

      {envois.size === 0 && !docs.isLoading ? (
        <Vide
          titre="Rien d’importé pour l’instant"
          texte="Les pages que vous photographiez apparaîtront ici, groupées par envoi, avec leur état d’avancement."
        />
      ) : null}

      <ul className="grid gap-3">
        {[...envois.values()].map((pages) => {
          const tete = pages[0];
          const enEchec = pages.find((p) => p.stage === 'echec');
          return (
            <li key={tete.batch_id ?? tete.id} className="rounded-2xl border border-line px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <strong>{tete.subjects?.label ?? 'Matière à définir'}</strong>
                  <small className="ml-2 text-muted">
                    {tete.children?.first_name ?? 'Enfant supprimé'} · {tete.kind} · {pages.length}{' '}
                    page{pages.length > 1 ? 's' : ''}
                    {tete.lang ? ' · ' + tete.lang.toUpperCase() : ''}
                  </small>
                </div>
                <Pill>{ETAPES[tete.stage] ?? tete.stage}</Pill>
              </div>
              <ol className="mt-2 grid gap-1 text-sm text-muted">
                {pages.map((p) => (
                  <li key={p.id}>
                    {p.page_no}. {p.original_name ?? 'sans nom'}
                  </li>
                ))}
              </ol>
              {enEchec?.stage_error ? (
                <p className="mt-2 text-sm font-semibold text-clay-dark">{enEchec.stage_error}</p>
              ) : null}
              {tete.batch_id && ['importe', 'echec', 'en_lecture'].includes(tete.stage) ? (
                <BoutonLecture batchId={tete.batch_id} stage={tete.stage} deposeLe={tete.created_at} />
              ) : null}
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-sm text-muted">
        La lecture appelle la fonction d’extraction : elle transcrit les pages, en tire un résumé
        et des notions, puis dépose le tout dans « À valider ». Rien n’atteint l’enfant avant
        votre relecture.
      </p>
    </Card>
  );
}
