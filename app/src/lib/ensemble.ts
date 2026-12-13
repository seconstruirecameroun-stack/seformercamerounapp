import { useEffect, useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEnfantEtFrere } from '../components/aventure/donnees';
import { jourUTC, usePersonnage } from '../components/avatar/personnage';
import { ilotsDeLArchipel, lanternesDesTerres } from './archipel';
import { reglerFiche, requeteAmis, requeteFiches, requeteSignalements, type Fiche } from './amis';
import { chargerTableauDeBord } from './dashboard';
import { joursSansTravail, partDeNovembre, sommeilDe, valideesParPouvoir, type Decoration } from './ile';
import { lireIleEnBase } from './ileEnBase';
import type { Habit } from './salle';
import { aUneVitrine, objetsPortes, type Vitrine } from './village';

/**
 * Tout ce qu'il faut pour être ensemble : ma fiche, mes amis, mes frères, et
 * ce que je montre de moi. Les pages Mes amis, En visite, Le grand village et
 * Mon île partent du même endroit.
 *
 * Ma vitrine (mon île et mes habits, rien d'autre) se range en base quand elle
 * a changé, pour qu'un ami puisse visiter même quand je ne suis pas là.
 */
export function useEnsemble(childId: string | undefined, ilePresente?: { cases: string[]; decorations?: Decoration[] }) {
  const qc = useQueryClient();
  const jour = jourUTC();
  const fiches = useQuery({ ...requeteFiches(childId ?? ''), enabled: Boolean(childId), refetchInterval: 60_000 });
  const maFiche = fiches.data?.find((f) => f.child_id === childId) ?? null;
  const liens = useQuery({ ...requeteAmis(childId ?? ''), enabled: Boolean(maFiche) });
  const signales = useQuery({ ...requeteSignalements, enabled: Boolean(maFiche) });
  const { enfant, fratrie } = useEnfantEtFrere(childId);
  const { calcul, reglages } = usePersonnage(childId);
  const bord = useQuery({ queryKey: ['tableau', childId], enabled: Boolean(childId), queryFn: () => chargerTableauDeBord(childId!) });
  const ileEnBase = useQuery({
    queryKey: ['ile-montree', childId],
    enabled: Boolean(maFiche) && !ilePresente,
    queryFn: () => lireIleEnBase(childId!),
  });

  const ile = ilePresente ?? ileEnBase.data ?? null;
  const vitrine = useMemo((): Vitrine | null => {
    if (!ile || !calcul || !bord.data) return null;
    const lecons = bord.data.lecons;
    const ilots = ilotsDeLArchipel(lecons, jour);
    return {
      apparence: reglages.apparence,
      equipement: objetsPortes(calcul.porte),
      cases: ile.cases,
      decorations: (ile.decorations ?? []).map((d) => ({ x: d.x, y: d.y, cle: d.cle, emoji: '' })),
      validees: valideesParPouvoir(lecons),
      lanternes: partDeNovembre(ilots.reduce((t, i) => t + i.allumees, 0), lanternesDesTerres(ilots)),
      lecons: lecons.filter((l) => l.validee).length,
    };
  }, [ile, calcul, bord.data, reglages.apparence, jour]);

  const texte = vitrine ? JSON.stringify(vitrine) : null;
  const fiche = maFiche?.fiche;
  const dejaMontree = aUneVitrine(maFiche?.vitrine);
  useEffect(() => {
    if (!texte || !childId || !fiche) return;
    const cle = 'vitrine-' + fiche;
    try {
      if (dejaMontree && localStorage.getItem(cle) === texte) return;
    } catch {
      // navigation privée : on la range à chaque fois
    }
    const t = setTimeout(() => {
      reglerFiche(childId, { vitrine: JSON.parse(texte) }).then(
        () => {
          try {
            localStorage.setItem(cle, texte);
          } catch {
            // rien
          }
          qc.setQueryData<Fiche[]>(requeteFiches(childId).queryKey, (l) => l?.map((f) => (f.fiche === fiche ? { ...f, vitrine: JSON.parse(texte) } : f)));
        },
        () => {
          // Sans réseau, la vitrine d'hier reste : elle se rangera à la prochaine visite.
        },
      );
    }, 1500);
    return () => clearTimeout(t);
  }, [texte, childId, fiche, dejaMontree, qc]);

  const rang = enfant.data?.classes?.rank ?? null;
  const habit = useMemo(
    (): Habit | null =>
      maFiche && calcul ? { surnom: maFiche.surnom, rang, apparence: reglages.apparence, equipement: calcul.porte } : null,
    [maFiche, calcul, rang, reglages.apparence],
  );

  const freres = useMemo(
    () => (fratrie.data ?? []).map((f) => ({ ...f, fiche: fiches.data?.find((x) => x.child_id === f.id) ?? null })),
    [fratrie.data, fiches.data],
  );
  const cachees = useMemo(
    () => new Set((signales.data ?? []).filter((s) => s.child_id === childId).map((s) => s.cible)),
    [signales.data, childId],
  );
  /** Un ami que l'enfant a signalé ne lui est plus montré nulle part. */
  const amis = useMemo(() => (liens.data ?? []).filter((l) => l.etat === 'ami' && l.fiche && !cachees.has(l.fiche)), [liens.data, cachees]);
  /** Le vrai prénom des miens, par fiche. Les autres restent un surnom. */
  const prenoms = useMemo(() => {
    const m = new Map<string, string>();
    for (const f of freres) if (f.fiche) m.set(f.fiche.fiche, f.first_name);
    for (const a of amis) if (a.prenom) m.set(a.fiche!, a.prenom);
    return m;
  }, [freres, amis]);

  return {
    fiches,
    maFiche,
    liens,
    amis,
    freres,
    prenoms,
    cachees,
    habit,
    lecons: bord.data?.lecons ?? [],
    /** Comme sur son île : sans travail depuis des jours, on ne sort plus. Une séance réveille tout. */
    endormie: calcul ? sommeilDe(joursSansTravail(calcul.bilan.dernierJour, jour)) === 'endormie' : false,
  };
}
