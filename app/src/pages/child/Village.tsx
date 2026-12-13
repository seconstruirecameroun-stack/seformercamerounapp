import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Chargement from '../../components/Chargement';
import { BoutonSignaler, Phrases, Plaque, PorteFermee, Retour, Signaler } from '../../components/amis/Commandes';
import { EnPied, Tete } from '../../components/amis/Portrait';
import SceneVillage, { type Promeneur } from '../../components/ile/SceneVillage';
import Tiroir from '../../components/ile/Tiroir';
import { requeteMeilleurs } from '../../lib/amis';
import { useEnsemble } from '../../lib/ensemble';
import { useSalle } from '../../lib/salle';
import { COTE, PHRASES, arriveeDe, classeEtEquipe, dansLesHeures, equipeDe, surnomDe } from '../../lib/village';

/**
 * Le grand village : tous les enfants dont le parent a dit oui.
 *
 * Chacun y porte un surnom ; seuls les amis et les frères se montrent leur
 * prénom. On ne s'y parle qu'avec quatre phrases toutes faites.
 */
export default function Village() {
  const { childId } = useParams<{ childId: string }>();
  const e = useEnsemble(childId);
  const { maFiche, habit } = e;

  // L'heure tourne pendant qu'on joue : le village ferme tout seul.
  const [, battre] = useState(0);
  useEffect(() => {
    const t = setInterval(() => battre((n) => n + 1), 30_000);
    return () => clearInterval(t);
  }, []);
  const heures = Boolean(maFiche && dansLesHeures(maFiche));
  const entre = Boolean(maFiche?.village && !maFiche.suspendu && heures && !e.endormie);

  const moi = useMemo(() => (maFiche && habit ? { fiche: maFiche.fiche, habit } : null), [maFiche, habit]);
  const depart = useMemo(() => arriveeDe(maFiche?.fiche ?? ''), [maFiche?.fiche]);
  const salle = useSalle(entre && moi ? 'village:1' : null, moi, { depart, cote: COTE, cachees: e.cachees });
  const meilleurs = useQuery({ ...requeteMeilleurs(childId ?? ''), enabled: entre });
  const [signale, setSignale] = useState(false);
  const [vu, setVu] = useState<Promeneur | null>(null);

  const amis = `/enfant/${childId}/amis`;
  if (e.fiches.isLoading || (entre && !habit)) return <Chargement label="On marche vers le village…" />;
  if (maFiche && e.endormie)
    return <PorteFermee titre="Ton île dort" texte="Une séance de travail la réveille. Après, tu iras au village." vers={`/enfant/${childId}`} bouton="Aller à mes leçons" />;
  if (!maFiche || !entre || !habit) {
    const pourquoi = !maFiche
      ? 'Vérifie ta connexion, puis reviens.'
      : !maFiche.village
        ? 'Demande à ton parent de l’ouvrir.'
        : maFiche.suspendu
          ? 'Parles-en à ton parent.'
          : `Il ouvre de ${maFiche.heure_debut} h à ${maFiche.heure_fin} h.`;
    return <PorteFermee titre="Le village est fermé" texte={pourquoi} vers={amis} bouton="Voir mes amis" />;
  }

  const gens: Array<Promeneur & { rang: number | null }> = salle.autres.map((a) => {
    const prenom = e.prenoms.get(a.fiche);
    return {
      cle: a.fiche,
      nom: prenom ?? surnomDe(a.habit.surnom),
      ami: Boolean(prenom),
      apparence: a.habit.apparence,
      equipement: a.habit.equipement,
      ici: a.ici,
      phrase: a.phrase ? PHRASES[a.phrase] : null,
      rang: a.habit.rang,
    };
  });
  const tete = meilleurs.data?.equipes?.[0];
  const classeDeVu = vu ? classeEtEquipe(gens.find((g) => g.cle === vu.cle)?.rang ?? null) : '';
  const estMonFrere = (cle: string) => e.freres.some((f) => f.fiche?.fiche === cle);
  const quiEstLa =
    salle.etat === 'ouvre' ? 'On regarde qui est là…' : salle.etat === 'fermee' ? 'La connexion est coupée' : salle.nombre === 1 ? 'Tu es le premier !' : `${salle.nombre} enfants ici`;

  return (
    <main className="enfant fixed inset-0 flex flex-col overflow-hidden bg-[#8fd3ea] font-kid text-ink landscape:flex-row">
      <div className="relative min-h-0 flex-1">
        <SceneVillage
          moi={{ cle: maFiche.fiche, apparence: habit.apparence, equipement: habit.equipement, phrase: salle.maPhrase ? PHRASES[salle.maPhrase] : null }}
          autres={gens}
          onBouge={salle.bouger}
          onToucher={setVu}
          marges={{ haut: 84, bas: 0 }}
          className="h-full"
        />
        <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center gap-2.5 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] *:pointer-events-auto">
          <Retour vers={amis} nom="Quitter le village" />
          <div className="flex min-w-0 flex-1 justify-center">
            <Plaque titre="Le grand village" sous={quiEstLa} />
          </div>
          <BoutonSignaler onClick={() => setSignale(true)} />
        </header>
      </div>

      <section className="grid shrink-0 content-center gap-3 bg-mint p-4 pb-[max(1rem,env(safe-area-inset-bottom))] landscape:w-72 landscape:overflow-y-auto">
        <Phrases onDire={salle.parler} className="grid-cols-4 landscape:grid-cols-2" />
        <Link to={`/enfant/${childId}/village/meilleurs`} className="tuile flex min-h-[60px] items-center gap-3 rounded-[20px] bg-sand px-4 py-2">
          <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
            <path d="M7 4h10v5a5 5 0 0 1-10 0zM12 14v4M8 20h8M7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4" />
          </svg>
          <span className="min-w-0 flex-1">
            <span className="block text-kid leading-tight font-bold">Les meilleurs</span>
            <span className="block text-kid-xs leading-tight">{tete && equipeDe(tete.rang) ? `${equipeDe(tete.rang)} mènent` : 'De la semaine'}</span>
          </span>
          <span aria-hidden="true" className="text-kid font-bold">→</span>
        </Link>
        <p className="text-kid-xs leading-snug">
          Ici, tu t’appelles <b>{surnomDe(maFiche.surnom)}</b>. Ton vrai nom reste caché.
        </p>
      </section>

      {vu ? (
        <Tiroir titre={vu.nom} onFermer={() => setVu(null)}>
          <div className="flex items-center gap-4">
            <EnPied apparence={vu.apparence} equipement={vu.equipement} className="h-28 shrink-0" />
            <div className="grid gap-1">
              {classeDeVu ? <p className="text-kid leading-snug font-bold">{classeDeVu}</p> : null}
              <p className="text-kid-sm leading-snug">{estMonFrere(vu.cle) ? 'C’est ta famille.' : vu.ami ? 'C’est ton ami.' : 'C’est son surnom du village.'}</p>
            </div>
          </div>
          {estMonFrere(vu.cle) ? null : (
            <button
              type="button"
              onClick={() => {
                setVu(null);
                setSignale(true);
              }}
              className="mt-4 min-h-[54px] w-full rounded-full border-2 border-ink px-5 text-kid-sm font-bold"
            >
              Signaler un problème
            </button>
          )}
        </Tiroir>
      ) : null}
      {signale ? (
        <Signaler
          childId={childId!}
          lieu="village"
          gens={salle.croises
            .filter((g) => !estMonFrere(g.fiche))
            .map((g) => ({
              fiche: g.fiche,
              nom: e.prenoms.get(g.fiche) ?? surnomDe(g.habit.surnom),
              portrait: <Tete apparence={g.habit.apparence} equipement={g.habit.equipement} fond="bg-white-warm" />,
            }))}
          onFermer={() => setSignale(false)}
        />
      ) : null}
    </main>
  );
}
