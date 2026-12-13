import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Chargement from '../../components/Chargement';
import { BoutonSignaler, Phrases, Plaque, PorteFermee, Retour, Signaler } from '../../components/amis/Commandes';
import { Tete } from '../../components/amis/Portrait';
import Ile, { type Visiteur } from '../../components/ile/Ile';
import { requeteVisite } from '../../lib/amis';
import { useEnsemble } from '../../lib/ensemble';
import { DEPART, TAILLE, type Position } from '../../lib/ile';
import { useSalle } from '../../lib/salle';
import { PHRASES, deNom, vitrineValide } from '../../lib/village';

/**
 * En visite : l'île d'un frère ou d'un ami, telle qu'il l'a construite.
 *
 * On s'y promène, on parle avec quatre phrases, on ne touche à rien. Si l'ami
 * est là, on le voit marcher ; sinon, on regarde son travail.
 */

/** À côté de l'hôte, pas sur ses pieds. */
const ARRIVEE: Position = { x: DEPART.x + 1, y: DEPART.y };
const rien = () => {};

export default function Visite() {
  const { childId, fiche } = useParams<{ childId: string; fiche: string }>();
  const e = useEnsemble(childId);
  // Relu chaque minute : si le parent ferme la porte ou si l'heure passe, la visite s'arrête.
  const visite = useQuery({ ...requeteVisite(fiche ?? ''), enabled: Boolean(fiche), refetchInterval: 60_000 });
  // Le même objet tant que l'île n'a pas changé : le terrain ne se redessine pas.
  const ile = useMemo(() => (visite.data ? vitrineValide(visite.data.vitrine) : null), [visite.data]);
  const nom = visite.data?.prenom ?? '';
  const moi = useMemo(() => (e.maFiche && e.habit ? { fiche: e.maFiche.fiche, habit: e.habit } : null), [e.maFiche, e.habit]);
  const entre = Boolean(ile && !e.endormie && fiche && !e.cachees.has(fiche));
  const salle = useSalle(entre ? 'ile:' + fiche : null, moi, { depart: ARRIVEE, cote: TAILLE, cachees: e.cachees });
  const [signale, setSignale] = useState(false);

  const amis = `/enfant/${childId}/amis`;
  if (visite.isLoading || e.fiches.isLoading || (entre && !moi && !e.fiches.error)) return <Chargement label="On traverse la mer…" />;
  if (e.endormie)
    return <PorteFermee titre="Ton île dort" texte="Une séance de travail la réveille. Après, tu pourras visiter." vers={`/enfant/${childId}`} bouton="Aller à mes leçons" />;
  if (!ile || !entre || !moi)
    return <PorteFermee titre="Cette île est fermée" texte={visite.error ? 'Vérifie ta connexion, puis reviens.' : 'Elle ouvrira peut-être plus tard.'} vers={amis} bouton="Voir mes amis" />;

  // L'hôte, et ceux que je connais. Un visiteur que je ne connais pas ne se montre pas.
  const gens: Visiteur[] = salle.autres
    .filter((a) => a.fiche === fiche || e.prenoms.has(a.fiche))
    .map((a) => {
      const prenom = a.fiche === fiche ? nom : e.prenoms.get(a.fiche)!;
      return {
        cle: a.fiche,
        nom: prenom,
        apparence: a.habit.apparence,
        equipement: a.habit.equipement,
        energie: 100,
        pos: a.ici?.pos ?? DEPART,
        marche: a.ici?.marche ?? false,
        enDirect: true,
        bulle: a.phrase ? PHRASES[a.phrase] : null,
        parole: `${prenom} est là ! Dis-lui quelque chose.`,
      };
    });
  const la = gens.some((g) => g.cle === fiche);
  // L'hôte se signale même absent ; un autre visiteur, même s'il vient de partir.
  const aSignaler = [
    { fiche: fiche!, nom, habit: { apparence: ile.apparence, equipement: ile.equipement } },
    ...salle.croises.filter((c) => c.fiche !== fiche && e.prenoms.has(c.fiche)).map((c) => ({ fiche: c.fiche, nom: e.prenoms.get(c.fiche)!, habit: c.habit })),
  ].filter((g) => !e.freres.some((f) => f.fiche?.fiche === g.fiche));

  return (
    <main className="enfant fixed inset-0 flex flex-col overflow-hidden bg-[#8fd3ea] font-kid text-ink landscape:flex-row">
      <div className="relative min-h-0 flex-1">
        <Ile
          key={fiche}
          chez={nom}
          depart={ARRIVEE}
          cases={ile.cases}
          validees={ile.validees}
          lanternes={ile.lanternes}
          decorations={ile.decorations}
          cristaux={0}
          apparence={moi.habit.apparence}
          equipement={moi.habit.equipement}
          energie={100}
          sommeil="eveillee"
          peutJouer
          guideVu
          onGuideVu={rien}
          onChange={rien}
          onAllerAuCours={rien}
          visiteurs={gens}
          bulle={salle.maPhrase ? PHRASES[salle.maPhrase] : null}
          marges={{ haut: 88, bas: 8, droite: 0 }}
          onBouge={(pos, marche) => salle.bouger(pos, pos, marche)}
        />
        <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center gap-2.5 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] *:pointer-events-auto">
          <Retour vers={amis} nom="Rentrer" />
          <div className="flex min-w-0 flex-1 justify-center">
            <Plaque titre={`L’île ${deNom(nom)}`} sous={la ? `${nom} est là !` : 'Tu es en visite'} />
          </div>
          <BoutonSignaler onClick={() => setSignale(true)} />
        </header>
      </div>

      <section className="grid shrink-0 content-center gap-3 bg-mint p-4 pb-[max(1rem,env(safe-area-inset-bottom))] landscape:w-64 landscape:overflow-y-auto">
        <p className="text-kid leading-snug font-bold">
          {ile.lecons === 0 ? `Encourage ${nom} !` : `Déjà ${ile.lecons} leçon${ile.lecons > 1 ? 's' : ''} sur son île, bravo !`}
        </p>
        {la ? (
          <Phrases onDire={salle.parler} className="grid-cols-4 landscape:grid-cols-2" />
        ) : (
          <p className="text-kid-sm leading-snug">{salle.etat === 'ouvre' ? 'On regarde qui est là…' : `${nom} n’est pas là. Promène-toi !`}</p>
        )}
      </section>

      {signale ? (
        <Signaler
          childId={childId!}
          lieu="ile"
          gens={aSignaler.map((g) => ({ fiche: g.fiche, nom: g.nom, portrait: <Tete apparence={g.habit.apparence} equipement={g.habit.equipement} fond="bg-white-warm" /> }))}
          onFermer={() => setSignale(false)}
        />
      ) : null}
    </main>
  );
}
