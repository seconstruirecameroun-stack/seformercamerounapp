import { useEffect, useState } from 'react';
import { jouerSon } from '../../lib/sons';
import { equipement, niveauDe, objetsDe, type Bilan } from '../../lib/avatar';
import {
  MINUTES_DE_TRAVAIL_PAR_TICKET,
  PLAFOND_DU_JOUR,
  POUVOIRS,
  casesDeDepart,
  gainDeSeance,
  manquePourRangSuivant,
  rangsDe,
  sommeilDe,
  type Pouvoir,
} from '../../lib/ile';
import { APPARENCE_DEFAUT, type Apparence } from '../avatar/apparence';
import Ile, { BarreDesPouvoirs } from './Ile';

/**
 * L'île au banc d'essai. Rien n'est lu ni écrit en base : les leçons
 * validées, les séances et les jours sans travail se jouent avec les
 * boutons du dessous, pour voir chaque moment que l'enfant vivra.
 *
 * Le bouton « Mes leçons de… » du dialogue n'ouvre pas de vraie leçon ici :
 * il montre ce que l'app ferait, et propose de simuler la leçon validée,
 * pour voir le retour sur l'île et sa fête.
 */

const JOUR = new Date().toISOString().slice(0, 10);
const BASE: Bilan = {
  etapesFranchies: 0, leconsTerminees: 0, leconsValidees: 0, images: 0, etoiles: 0, joursJoues: 0,
  serieJours: 0, serieManches: 0, or: 0, argent: 0, bronze: 0, matieresCompletes: 0,
  dernierJour: JOUR, joursRecents: 1,
};

const PROFILS: Array<{ nom: string; bilan: Bilan; apparence: Partial<Apparence> }> = [
  { nom: 'Débutant', bilan: { ...BASE, etapesFranchies: 1, images: 2, joursJoues: 2 }, apparence: {} },
  { nom: 'Travailleur', bilan: {
    ...BASE, etapesFranchies: 30, leconsTerminees: 12, leconsValidees: 5, images: 60, joursJoues: 20,
    serieJours: 4, serieManches: 1, argent: 2, bronze: 1, joursRecents: 5,
  }, apparence: { haut: '#2f6db5' } },
  { nom: 'Légende', bilan: {
    ...BASE, etapesFranchies: 400, leconsTerminees: 90, leconsValidees: 60, images: 260, joursJoues: 120,
    serieJours: 30, serieManches: 4, or: 6, argent: 4, bronze: 2, matieresCompletes: 2, joursRecents: 7,
  }, apparence: { peau: '#c68642', cheveux: '#3b2314' } },
];

const VIDE: Record<Pouvoir, number> = { batisseur: 0, parole: 0, mainVerte: 0, explorateur: 0 };

export default function IleDEssai() {
  const [validees, setValidees] = useState<Record<Pouvoir, number>>(VIDE);
  const [cases, setCases] = useState(casesDeDepart);
  const [cristaux, setCristaux] = useState(0);
  const [secondes, setSecondes] = useState(0);
  const [gagneesAujourdhui, setGagnees] = useState(0);
  const [joursSans, setJoursSans] = useState(0);
  const [rapide, setRapide] = useState(false);
  const [profil, setProfil] = useState(1);
  const [guideVu, setGuideVu] = useState(false);
  const [ailleurs, setAilleurs] = useState<{ quoi: 'cours'; pouvoir: Pouvoir } | { quoi: 'personnage' } | null>(null);

  const rangs = rangsDe(validees);
  const sommeil = sommeilDe(joursSans);
  const peutJouer = secondes > 0 && sommeil !== 'endormie' && !ailleurs;
  const p = PROFILS[profil];
  const porte = equipement(objetsDe(p.bilan, JOUR));
  const energie = Math.max(0, 100 - 20 * joursSans);
  const niveau = niveauDe(p.bilan).actuel;

  // Le ticket se consume pendant qu'on joue, et seulement là.
  useEffect(() => {
    if (!peutJouer) return;
    const t = setInterval(() => setSecondes((s) => Math.max(0, s - (rapide ? 20 : 1))), 1000);
    return () => clearInterval(t);
  }, [peutJouer, rapide]);

  function seance() {
    const g = gainDeSeance(MINUTES_DE_TRAVAIL_PAR_TICKET, gagneesAujourdhui);
    setSecondes((s) => s + g.minutesDeJeu * 60);
    setGagnees((m) => m + g.minutesDeJeu);
    setCristaux((c) => c + g.cristaux);
    setJoursSans(0);
    jouerSon('serie');
  }

  const min = Math.floor(secondes / 60);
  const sec = String(secondes % 60).padStart(2, '0');

  return (
    <section className="mt-3 grid gap-3 font-kid">
      <div className="flex items-center justify-between gap-2 rounded-[var(--radius-tile)] border border-line bg-white-warm px-3 py-2">
        <p className="text-kid-sm font-black tabular-nums">💎 {cristaux}</p>
        <p className="text-kid-sm font-black tabular-nums" style={{ color: secondes > 60 ? 'var(--color-leaf)' : 'var(--color-clay-dark)' }}>
          🎟️ {min}:{sec}
        </p>
        <p className="text-kid-xs font-bold text-ink-2">
          {sommeil === 'eveillee' ? '☀️ Île éveillée' : sommeil === 'somnolente' ? '🌙 Île somnolente' : '💤 Île endormie'}
        </p>
      </div>

      <div className="relative h-[620px] overflow-hidden rounded-[var(--radius-card)]">
        <Ile
          cases={cases}
          validees={validees}
          cristaux={cristaux}
          apparence={{ ...APPARENCE_DEFAUT, ...p.apparence }}
          equipement={porte}
          energie={energie}
          niveau={`Niveau ${niveau.rang} · ${niveau.nom}`}
          sommeil={sommeil}
          peutJouer={peutJouer}
          guideVu={guideVu}
          onGuideVu={() => setGuideVu(true)}
          onChange={(c, n) => {
            setCases(c);
            setCristaux(n);
          }}
          onAllerAuCours={(pouvoir) => setAilleurs({ quoi: 'cours', pouvoir })}
          onPagePersonnage={() => setAilleurs({ quoi: 'personnage' })}
        />
        {ailleurs ? (
          <div className="absolute inset-0 z-30 grid place-items-center rounded-[var(--radius-card)] bg-ink/50 p-4">
            <div className="max-w-xs rounded-[var(--radius-card)] bg-white-warm p-4 text-center shadow-[var(--shadow-card)]">
              <p className="text-kid-xs font-black text-ink-2">Banc d’essai</p>
              <p className="text-kid-sm font-bold">
                {ailleurs.quoi === 'cours'
                  ? `Dans l’app, la page des leçons de ${POUVOIRS.find((x) => x.cle === ailleurs.pouvoir)!.matieres.split(',')[0]} s’ouvre ici.`
                  : 'Dans l’app, la page personnage s’ouvre ici.'}
              </p>
              <div className="mt-3 grid gap-2">
                {ailleurs.quoi === 'cours' ? (
                  <button
                    type="button"
                    onClick={() => {
                      const pv = ailleurs.pouvoir;
                      setAilleurs(null);
                      setValidees((v) => ({ ...v, [pv]: v[pv] + 1 }));
                      seance();
                    }}
                    className="min-h-[54px] rounded-full bg-clay px-4 text-kid-sm font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
                  >
                    Simuler : leçon validée, retour à l’île
                  </button>
                ) : null}
                <button type="button" onClick={() => setAilleurs(null)} className="min-h-[54px] rounded-full border-2 border-line bg-white-warm text-kid-sm font-black">
                  Revenir à l’île
                </button>
              </div>
            </div>
          </div>
        ) : null}
        {!peutJouer && !ailleurs ? (
          <div className="absolute inset-0 grid place-items-center rounded-[var(--radius-card)] bg-ink/35 p-5">
            <div className="max-w-xs rounded-[var(--radius-card)] bg-white-warm p-4 text-center shadow-[var(--shadow-card)]">
              <p className="text-kid font-black">
                {sommeil === 'endormie' ? 'Ton île dort.' : gagneesAujourdhui >= PLAFOND_DU_JOUR ? 'Bravo pour aujourd’hui !' : 'Ton personnage se repose.'}
              </p>
              <p className="mt-1 text-kid-sm font-bold text-ink-2">
                {sommeil === 'endormie'
                  ? 'Rien n’est perdu : une séance de travail la réveille.'
                  : gagneesAujourdhui >= PLAFOND_DU_JOUR
                    ? 'Tu as joué tout ton temps du jour. Ton île t’attend demain.'
                    : `Fais ${MINUTES_DE_TRAVAIL_PAR_TICKET} minutes de leçon pour gagner 10 minutes d’île.`}
              </p>
            </div>
          </div>
        ) : null}
      </div>

      <BarreDesPouvoirs rangs={rangs} />

      <div className="grid gap-2 rounded-[var(--radius-card)] border-2 border-dashed border-line bg-paper p-3">
        <p className="text-kid-xs font-black">Banc : ce que l’enfant fait ailleurs dans l’app</p>
        <button
          type="button"
          onClick={seance}
          disabled={gagneesAujourdhui >= PLAFOND_DU_JOUR && sommeil !== 'endormie'}
          className="min-h-[54px] rounded-full bg-clay px-4 text-kid-sm font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)] disabled:opacity-50"
        >
          Finir une séance de {MINUTES_DE_TRAVAIL_PAR_TICKET} min (+10 min, +10 💎)
        </button>
        <p className="text-kid-xs font-bold text-ink-2">
          Temps d’île gagné aujourd’hui : {gagneesAujourdhui} / {PLAFOND_DU_JOUR} min (plafond fixé par le parent)
        </p>
        <div className="grid grid-cols-2 gap-2">
          {POUVOIRS.map((pv) => {
            const manque = manquePourRangSuivant(validees[pv.cle]);
            return (
              <button
                key={pv.cle}
                type="button"
                onClick={() => setValidees((v) => ({ ...v, [pv.cle]: v[pv.cle] + 1 }))}
                className="min-h-[54px] rounded-[var(--radius-tile)] border-2 border-line bg-white-warm px-2 text-left text-kid-xs font-bold leading-tight"
              >
                + 1 leçon validée en {pv.matieres.split(',')[0]}
                <span className="block text-ink-2">
                  {validees[pv.cle]} validée(s){manque ? ` · rang suivant dans ${manque}` : ' · Maître'}
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-kid-xs font-bold">Personnage :</span>
          {PROFILS.map((x, i) => (
            <button
              key={x.nom}
              type="button"
              onClick={() => setProfil(i)}
              className={'rounded-full border-2 px-3 py-1 text-kid-xs font-black ' + (i === profil ? 'border-ink bg-ink text-white-warm' : 'border-line bg-white-warm')}
            >
              {x.nom}
            </button>
          ))}
        </div>
        <label className="flex items-center justify-between gap-2 text-kid-xs font-bold">
          Jours sans travail : {joursSans} (énergie {energie} %)
          <input type="range" min={0} max={6} value={joursSans} onChange={(e) => setJoursSans(Number(e.target.value))} className="w-32" />
        </label>
        <label className="flex items-center gap-2 text-kid-xs font-bold">
          <input type="checkbox" checked={rapide} onChange={(e) => setRapide(e.target.checked)} className="size-5" />
          Le temps passe 20 fois plus vite
        </label>
        <button type="button" onClick={() => setGuideVu(false)} className="min-h-[54px] rounded-full border-2 border-line bg-white-warm text-kid-xs font-black">
          Revoir le guide de la première visite
        </button>
        <button
          type="button"
          onClick={() => {
            setValidees(VIDE);
            setCases(casesDeDepart());
            setCristaux(0);
            setSecondes(0);
            setGagnees(0);
            setJoursSans(0);
            setGuideVu(false);
          }}
          className="min-h-[54px] rounded-full border-2 border-line bg-white-warm text-kid-xs font-black"
        >
          Tout recommencer
        </button>
      </div>
    </section>
  );
}
