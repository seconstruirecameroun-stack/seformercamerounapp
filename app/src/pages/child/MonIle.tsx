import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { toutLire } from '../../lib/toutLire';
import { chargerTableauDeBord } from '../../lib/dashboard';
import { jourUTC, usePersonnage } from '../../components/avatar/personnage';
import { ErrorNote, Loading } from '../../components/ui';
import Ile from '../../components/ile/Ile';
import { LeconAFinir } from '../../components/ile/DialoguesIle';
import MesVideos from '../../components/ile/MesVideos';
import { videosDe } from '../../lib/videosDePause';
import {
  CARTE,
  ILE_ARRIVEE,
  ORDRE_DES_ZONES,
  POUVOIRS,
  ZONES,
  MINUTES_DE_TRAVAIL_PAR_TICKET,
  PLAFOND_DU_JOUR,
  cristauxDe,
  gainDeSeance,
  ileGardeeValide,
  joursSansTravail,
  leconsAFinir,
  leconsPourLeRang,
  minutesParJour,
  nomAuRang,
  pouvoirDeLaMatiere,
  rangsDe,
  secondesRestantes,
  sommeilDe,
  valideesParPouvoir,
  zoneOuverte,
  type Cases,
  type IleGardee,
  type Pouvoir,
} from '../../lib/ile';

/**
 * L'île de l'enfant, branchée sur son vrai travail.
 *
 * D'OÙ VIENT CHAQUE CHOSE :
 *   - les pouvoirs : ses leçons validées, rangées par matière, lues dans le
 *     même tableau de bord que sa page d'accueil ;
 *   - le ticket : les minutes où il a vraiment répondu aujourd'hui (ses
 *     réponses horodatées, sans les longues pauses), moins le temps déjà
 *     joué aujourd'hui ;
 *   - les cristaux : 10 par tranche de 15 minutes de séance depuis
 *     l'arrivée de l'île, moins ce que l'île porte — rien n'est stocké qui
 *     pourrait se gonfler ;
 *   - le personnage : sa peau, ses objets et son énergie, ceux de sa page
 *     personnage ;
 *   - le sommeil : les jours depuis sa dernière réponse.
 *
 * Seuls l'île bâtie, le guide vu et le temps joué du jour se gardent sur
 * l'appareil, comme les réglages du personnage. S'ils se perdent, l'île
 * revient à son départ et rend les cristaux dépensés ; aucun pouvoir ne se
 * perd, puisqu'il vient des leçons.
 */

const cle = (childId: string) => 'ile-' + childId;

function lireGardee(childId: string, jour: string): IleGardee {
  let g: IleGardee | null = null;
  try {
    g = ileGardeeValide(JSON.parse(localStorage.getItem(cle(childId)) ?? 'null'));
  } catch {
    // navigation privée : une île neuve
  }
  const neuve: IleGardee = { cases: CARTE, guideVu: false, jour, secondesJouees: 0, rangsVus: null };
  if (!g) return neuve;
  // Un nouveau jour remet le compteur de jeu à zéro ; l'île, elle, reste.
  return g.jour === jour ? g : { ...g, jour, secondesJouees: 0 };
}

function ecrireGardee(childId: string, g: IleGardee) {
  try {
    localStorage.setItem(cle(childId), JSON.stringify(g));
  } catch {
    // rien : l'île vaut pour cette visite
  }
}

export default function MonIle() {
  const { childId } = useParams<{ childId: string }>();
  const navigate = useNavigate();
  const jour = jourUTC();
  const { calcul, reglages, erreur } = usePersonnage(childId);
  const bord = useQuery({
    queryKey: ['tableau', childId],
    enabled: Boolean(childId),
    queryFn: () => chargerTableauDeBord(childId!),
  });
  const travail = useQuery({
    queryKey: ['seances-ile', childId, jour],
    enabled: Boolean(childId),
    // Les réponses depuis l'arrivée de l'île, lues en entier, page après page.
    queryFn: async () =>
      minutesParJour(
        (
          await toutLire<{ created_at: string }>((de, a) =>
            supabase
              .from('attempts')
              .select('created_at')
              .eq('child_id', childId!)
              .gte('created_at', ILE_ARRIVEE + 'T00:00:00Z')
              .order('created_at')
              .order('id')
              .range(de, a),
          )
        ).map((r) => r.created_at),
      ),
  });

  const enfant = useQuery({
    queryKey: ['enfant-prenom', childId],
    enabled: Boolean(childId),
    queryFn: async () => {
      const { data, error } = await supabase.from('children').select('first_name').eq('id', childId!).single();
      if (error) throw error;
      return data as { first_name: string };
    },
  });

  const [garde, setGardeBrut] = useState<IleGardee>(() => lireGardee(childId ?? '', jour));
  const setGarde = (f: (g: IleGardee) => IleGardee) =>
    setGardeBrut((g) => {
      const n = f(g);
      if (childId) ecrireGardee(childId, n);
      return n;
    });

  const lecons = bord.data?.lecons ?? [];
  const validees = useMemo(() => valideesParPouvoir(lecons), [lecons]);
  const cases: Cases = useMemo(() => garde.cases.map((l) => l.split('')), [garde.cases]);
  const minutes = travail.data?.get(jour) ?? 0;
  const restantes = secondesRestantes(minutes, garde.secondesJouees);
  const gagneesAujourdhui = gainDeSeance(minutes, 0).minutesDeJeu;
  const sansTravail = calcul ? joursSansTravail(calcul.bilan.dernierJour, jour) : 0;
  const sommeil = sommeilDe(sansTravail);
  const peutJouer = restantes > 0 && sommeil !== 'endormie';

  // Le ticket se consume pendant qu'on joue, et seulement là.
  useEffect(() => {
    if (!peutJouer) return;
    const t = setInterval(() => setGarde((g) => ({ ...g, secondesJouees: g.secondesJouees + 1 })), 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [peutJouer]);

  if (erreur || bord.error || travail.error) return <main className="mx-auto max-w-md p-4"><ErrorNote error={erreur ?? bord.error ?? travail.error} /></main>;
  if (!calcul || !bord.data || travail.isLoading) return <Loading label="On prépare ton île…" />;

  // Une leçon à valider qui donne ce pouvoir, et sa matière.
  const matiereDu = (p: Pouvoir) => {
    const aFaire = lecons.filter((l) => !l.validee && l.matiereId && l.matiere && pouvoirDeLaMatiere(l.matiere) === p);
    return aFaire[0]?.matiereId ?? null;
  };

  const ouvrirLecon = (id: string) => navigate(`/enfant/${childId}/lecon/${id}`);
  const leconsPour = (p: Pouvoir) => leconsAFinir(lecons, p);

  // La prochaine terre fermée pour laquelle une leçon attend : c'est la mission du moment.
  const rangs = rangsDe(validees);
  const mission = ORDRE_DES_ZONES.filter((z) => !zoneOuverte(z, rangs))
    .map((z) => ({ z, fiche: ZONES[z], lecons: leconsPour(ZONES[z].pouvoir!) }))
    .find((m) => m.lecons.length > 0);
  // Sans terre à ouvrir, les cours du mois restent à finir quand même.
  const aFinir = mission?.lecons[0] ?? leconsAFinir(lecons, null)[0] ?? null;

  const cristaux = cristauxDe([...(travail.data?.values() ?? [])], cases);
  const min = Math.floor(restantes / 60);
  const sec = String(restantes % 60).padStart(2, '0');
  const plafondAtteint = gagneesAujourdhui >= PLAFOND_DU_JOUR;

  return (
    <main className="mx-auto max-w-md p-4 pb-24 font-kid">
      <header className="flex items-center gap-2">
        <Link
          to={`/enfant/${childId}`}
          className="grid min-h-[54px] min-w-[54px] place-items-center rounded-full border-2 border-line bg-white-warm text-kid font-black"
          aria-label="Retour à mes leçons"
        >
          ←
        </Link>
        <h1 className="text-kid-xl font-black">Mon île</h1>
      </header>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-[var(--radius-tile)] border border-line bg-white-warm px-3 py-2">
        <p className="text-kid-sm font-black tabular-nums">💎 {cristaux}</p>
        <p className="text-kid-sm font-black tabular-nums" style={{ color: restantes > 60 ? 'var(--color-leaf)' : 'var(--color-clay-dark)' }}>
          🎟️ {min}:{sec}
        </p>
        <p className="text-kid-xs font-bold text-ink-2">
          {sommeil === 'eveillee' ? '☀️ Île éveillée' : sommeil === 'somnolente' ? '🌙 Île somnolente' : '💤 Île endormie'}
        </p>
      </div>

      <div className="relative mt-3">
        <Ile
          cases={cases}
          validees={validees}
          cristaux={cristaux}
          apparence={reglages.apparence}
          equipement={calcul.porte}
          energie={calcul.energie}
          niveau={`Niveau ${calcul.niveau.actuel.rang} · ${calcul.niveau.actuel.nom}`}
          sommeil={sommeil}
          peutJouer={peutJouer}
          guideVu={garde.guideVu}
          onGuideVu={() => setGarde((g) => ({ ...g, guideVu: true }))}
          rangsVus={garde.rangsVus}
          onRangsVus={(r) => setGarde((g) => ({ ...g, rangsVus: r }))}
          onChange={(c) => setGarde((g) => ({ ...g, cases: c.map((l) => l.join('')) }))}
          peutAllerAuCours={(p) => matiereDu(p) !== null}
          leconsPour={leconsPour}
          onOuvrirLecon={ouvrirLecon}
          onAllerAuCours={(p) => {
            const m = matiereDu(p);
            if (m) navigate(`/enfant/${childId}/matiere/${m}`);
          }}
          onPagePersonnage={() => navigate(`/enfant/${childId}/personnage`)}
        />
        {!peutJouer ? (
          <div className="absolute inset-0 z-30 grid place-items-center rounded-[var(--radius-card)] bg-ink/35 p-5 will-change-transform">
            <div className="max-w-xs rounded-[var(--radius-card)] bg-white-warm p-4 text-center shadow-[var(--shadow-card)]">
              <p className="text-kid font-black">
                {sommeil === 'endormie' ? 'Ton île dort.' : plafondAtteint ? 'Bravo pour aujourd’hui !' : 'Ton personnage se repose.'}
              </p>
              <p className="mt-1 text-kid-sm font-bold text-ink-2">
                {sommeil === 'endormie'
                  ? 'Rien n’est perdu : une séance de travail la réveille.'
                  : plafondAtteint
                    ? 'Tu as joué tout ton temps du jour. Ton île t’attend demain.'
                    : `Fais ${MINUTES_DE_TRAVAIL_PAR_TICKET} minutes de leçon pour gagner 10 minutes d’île.` +
                      (minutes > 0 && minutes % MINUTES_DE_TRAVAIL_PAR_TICKET > 0
                        ? ` Encore ${MINUTES_DE_TRAVAIL_PAR_TICKET - (minutes % MINUTES_DE_TRAVAIL_PAR_TICKET)} minutes !`
                        : '')}
              </p>
              {plafondAtteint && sommeil !== 'endormie' ? null : aFinir ? (
                <div className="text-left">
                  <LeconAFinir lecon={aFinir} />
                  <button
                    type="button"
                    onClick={() => ouvrirLecon(aFinir.id)}
                    className="mt-3 grid min-h-[54px] w-full place-items-center rounded-full bg-clay px-4 text-kid-sm font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
                  >
                    Ouvrir ma leçon ▶
                  </button>
                </div>
              ) : (
                <Link
                  to={`/enfant/${childId}`}
                  className="mt-3 grid min-h-[54px] place-items-center rounded-full bg-clay px-4 text-kid-sm font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
                >
                  Aller à mes leçons
                </Link>
              )}
            </div>
          </div>
        ) : null}
      </div>

      {aFinir ? (
        <section className="mt-3 rounded-[var(--radius-card)] border-2 border-ink bg-white-warm p-3">
          <p className="text-kid-xs font-black tracking-wide text-clay-dark">🎯 TA MISSION</p>
          {mission ? (
            <p className="text-kid-sm font-bold leading-snug">
              Pour ouvrir <b>{mission.fiche.nom.toLowerCase()}</b>, il te faut le pouvoir{' '}
              <b style={{ color: POUVOIRS.find((p) => p.cle === mission.fiche.pouvoir)!.couleur }}>
                {nomAuRang(mission.fiche.pouvoir!, mission.fiche.rang)}
              </b>
              . Encore{' '}
              {(() => {
                const n = leconsPourLeRang(validees[mission.fiche.pouvoir!], mission.fiche.rang);
                return n > 1 ? `${n} leçons` : 'une leçon';
              })()}{' '}
              à valider, sans aucune faute.
            </p>
          ) : (
            <p className="text-kid-sm font-bold leading-snug">Ton île est ouverte. Finis tes cours pour la garder forte :</p>
          )}
          <LeconAFinir lecon={aFinir} />
          <button
            type="button"
            onClick={() => ouvrirLecon(aFinir.id)}
            className="mt-3 grid min-h-[54px] w-full place-items-center rounded-full bg-clay px-4 text-kid-sm font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
          >
            Ouvrir « {aFinir.title} » ▶
          </button>
        </section>
      ) : null}

      <MesVideos videos={videosDe(enfant.data?.first_name)} peutRegarder={peutJouer} min={min} sec={sec} />
    </main>
  );
}
