import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from './supabase';
import { CLE_LECTURE, ecrireQuestions, lireEnvoi } from './lecture';
import { importerCours } from './import';
import type { FichierRefuse } from './import';

export type Bilan = {
  lecons: Array<{ titre: string; notions: number; questions: number }>;
  avertissements: string[];
};

/**
 * Envoyer des pages, les faire lire, puis écrire les questions.
 *
 * Le même enchaînement sert au formulaire des cours et à l'accueil d'un
 * nouveau parent ; `avancement` dit à chaque instant où il en est.
 */
export function useEnvoi(fini?: (bilan: Bilan) => void) {
  const qc = useQueryClient();
  const [avancement, setAvancement] = useState<string | null>(null);
  const [refuses, setRefuses] = useState<FichierRefuse[]>([]);
  const [bilan, setBilan] = useState<Bilan | null>(null);

  const envoi = useMutation({
    mutationKey: CLE_LECTURE,
    mutationFn: async ({ childId, fichiers }: { childId: string; fichiers: File[] }): Promise<Bilan> => {
      setBilan(null);
      setRefuses([]);
      const { data: auth } = await supabase.auth.getUser();
      const parentId = auth.user?.id;
      if (!parentId) throw new Error('Session expirée, reconnectez-vous.');

      // « Failed to fetch » ne dit rien au parent : la même phrase sort d'un
      // réseau coupé, d'un envoi trop lourd ou d'une fonction tombée. On dit
      // au moins QUELLE étape a lâché — c'est ce qui manquait au premier
      // essai depuis un téléphone.
      const etape = async <T,>(quoi: string, f: () => Promise<T>): Promise<T> => {
        try {
          return await f();
        } catch (e) {
          const m = e instanceof Error ? e.message : String(e);
          throw new Error(
            /fetch|network|réseau/i.test(m)
              ? `${quoi} : la connexion a été coupée. Réessayez, les pages déjà envoyées ne sont pas perdues.`
              : /non-2xx|edge function/i.test(m)
                ? `${quoi} : cela n’a pas abouti. Réessayez dans quelques minutes.`
                : `${quoi} : ${m}`,
          );
        }
      };

      const depot = await etape('Envoi des pages', () =>
        importerCours({
          parentId,
          childId,
          subjectId: null,
          taughtOn: null,
          kind: 'cours',
          fichiers,
          onProgress: (fait, total, phase) =>
            setAvancement(
              phase === 'reduction'
                ? `Préparation de la page ${fait} sur ${total}…`
                : `Envoi de la page ${fait} sur ${total}…`,
            ),
        }),
      );
      setRefuses(depot.refuses);

      setAvancement('Lecture du cahier…');
      const lecture = await etape('Lecture du cahier', () => lireEnvoi(depot.batchId));

      const avertissements = [...lecture.avertissements];
      const lecons: Bilan['lecons'] = [];

      // Une leçon à la fois : un appel court aboutit, et une panne au milieu
      // ne perd que la leçon en cours.
      for (let i = 0; i < lecture.lecons.length; i++) {
        const L = lecture.lecons[i];
        setAvancement(
          `Questions de « ${L.titre} » (${i + 1} sur ${lecture.lecons.length})…`,
        );
        try {
          const res = await ecrireQuestions(L.id);
          avertissements.push(...res.avertissements);
          lecons.push({ titre: L.titre, notions: res.notions, questions: res.questions });
        } catch (_) {
          avertissements.push(
            `« ${L.titre} » : les questions n’ont pas pu être écrites. Relancez-les depuis la leçon, dans « À valider ».`,
          );
          lecons.push({ titre: L.titre, notions: L.notions, questions: 0 });
        }
      }

      return { lecons, avertissements };
    },
    onSuccess: (res) => {
      setAvancement(null);
      setBilan(res);
      fini?.(res);
      qc.invalidateQueries({ queryKey: ['documents'] });
      qc.invalidateQueries({ queryKey: ['validation'] });
      qc.invalidateQueries({ queryKey: ['subjects'] });
      qc.invalidateQueries({ queryKey: ['compte'] });
      qc.invalidateQueries({ queryKey: ['guide'] });
    },
    onError: () => {
      setAvancement(null);
      // Les pages déposées restent : elles se relancent depuis les documents.
      // Et la lecture a pu aboutir sans que la réponse nous revienne.
      qc.invalidateQueries({ queryKey: ['validation'] });
      qc.invalidateQueries({ queryKey: ['documents'] });
      qc.invalidateQueries({ queryKey: ['compte'] });
    },
  });

  return { envoi, avancement, refuses, bilan };
}
