import CompositionsDuMois from './CompositionsDuMois';
import { cleDeMoisDe, moisVoisin, premierDuMois, type CompositionRow } from '../../lib/composition';

/**
 * Les compositions du mois sur le banc d'essai : des épreuves inventées, sur
 * deux mois, pour juger la carte du mois et le bulletin. Rien n'est lu ni
 * écrit en base ; les boutons « ▶ » mènent à une épreuve qui n'existe pas.
 */

const ceMois = cleDeMoisDe(new Date());
const avant = moisVoisin(ceMois, -1);
const seize = Array.from({ length: 16 }, (_, i) => 'q' + i);
const vingtSix = Array.from({ length: 26 }, (_, i) => 'q' + i);

function epreuve(id: string, matiere: string, mois: string, questions: string[], justes: number | null,
  commencee = false): CompositionRow {
  const quand = premierDuMois(mois) + 'T09:00:00Z';
  return {
    id, parent_id: 'p', child_id: 'banc', titre: matiere, lessons: ['l'], questions,
    commencee_le: justes !== null || commencee ? quand : null,
    finie_le: justes !== null ? quand : null, justes, created_at: '2026-11-30T20:00:00Z',
    mois: premierDuMois(mois), matiere,
  };
}

const COPIES: CompositionRow[] = [
  epreuve('a', 'Français', ceMois, vingtSix, 24),
  epreuve('b', 'Mathématiques', ceMois, seize, null, true),
  epreuve('c', 'Sciences', ceMois, seize, null),
  epreuve('d', 'Anglais', ceMois, seize, 15),
  epreuve('e', 'Français', avant, seize, 14),
  epreuve('f', 'Mathématiques', avant, vingtSix, 27),
  epreuve('g', 'Histoire-Géographie', avant, seize, 11),
];

export default function CompositionsDEssai() {
  return (
    <section className="mt-3 grid gap-3">
      <CompositionsDuMois childId="banc" compositions={COPIES} />
    </section>
  );
}
