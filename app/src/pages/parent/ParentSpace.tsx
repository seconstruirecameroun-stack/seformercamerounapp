import { useEffect } from 'react';
import Chargement from '../../components/Chargement';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useCompte } from '../../lib/compte';
import { useGuide } from '../../lib/guide';
import { ErrorNote, Loading } from '../../components/ui';
import Cadre, { type Onglet } from '../../components/parent/Cadre';
import type { ClassRow } from '../../types/db';
import Guide, { LECONS, LeconDuGuide } from './Guide';
import Cours from './Cours';
import ParcoursCours, { ECRANS_DE_COURS } from './ParcoursCours';
import Suivi from './Suivi';
import Amis from './Amis';
import Compte from './Compte';
import Prolonger from './Prolonger';

/**
 * L'espace parent : apprendre à s'en servir, ajouter des cours, suivre les
 * enfants, régler son compte.
 *
 * L'onglet vit dans l'adresse, pour que le bouton « retour » du téléphone
 * fasse ce qu'on attend de lui et qu'un lien puisse mener droit à un écran.
 */

export type EnfantDuParent = {
  id: string;
  first_name: string;
  avatar: string | null;
  class_id: string | null;
  school: string | null;
  classes: { code: string; subsystem: string } | null;
};

const ONGLETS: Onglet[] = ['guide', 'cours', 'enfants', 'compte'];
const RIEN_FAIT = LECONS.map(() => false);

export default function ParentSpace() {
  const [params] = useSearchParams();

  const classes = useQuery({
    queryKey: ['classes'],
    queryFn: async () => {
      const { data, error } = await supabase.from('classes').select('*').order('rank');
      if (error) throw error;
      return data as ClassRow[];
    },
  });

  const enfants = useQuery({
    queryKey: ['children'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('children')
        .select('id, first_name, avatar, class_id, school, classes(code, subsystem)')
        .order('created_at');
      if (error) throw error;
      return data as unknown as EnfantDuParent[];
    },
  });

  // Sous la clé « validation » : publier ou recevoir une leçon la rafraîchit.
  const aRelire = useQuery({
    queryKey: ['validation', 'nombre'],
    queryFn: async () => {
      const { count, error } = await supabase
        .from('lessons')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'pending');
      if (error) throw error;
      return count ?? 0;
    },
  });

  const compte = useCompte();
  const guide = useGuide();

  // Les leçons se cochent sur des gestes faits dans les autres onglets : on
  // relit à chaque changement d'écran, sans attendre un rechargement.
  const relireLeGuide = guide.refetch;
  const ecranDemande = params.toString();
  useEffect(() => {
    void relireLeGuide();
  }, [relireLeGuide, ecranDemande, enfants.data?.length, aRelire.data]);

  if (enfants.isLoading || guide.isLoading) return <Chargement />;
  if (enfants.error && !enfants.data) return <ErrorNote error={enfants.error} />;

  // Le guide est une aide : s'il ne se charge pas, l'espace s'ouvre quand même.
  const faites = guide.data ?? RIEN_FAIT;
  const liste = enfants.data ?? [];

  // On ouvre sur le guide tant que le premier cours n'est pas publié ; après,
  // sur les enfants, qui sont la raison de revenir.
  const demande = params.get('onglet') as Onglet | null;
  const debutant = guide.data ? faites.slice(0, 3).includes(false) : false;
  const onglet: Onglet = demande && ONGLETS.includes(demande) ? demande : debutant ? 'guide' : 'enfants';

  const numero = onglet === 'guide' ? Number(params.get('lecon')) : 0;
  const lecon = Number.isInteger(numero) && numero >= 1 && numero <= LECONS.length ? numero : 0;
  const payer = onglet === 'compte' && params.get('ecran') === 'payer';
  const formule = params.get('formule');

  // Sans enfant, il n'y a personne à qui destiner un cours : l'onglet le dit.
  const parcours =
    onglet === 'cours' && liste.length > 0 ? ECRANS_DE_COURS.find((e) => e === params.get('ecran')) : undefined;

  const desAmis = onglet === 'enfants' && params.get('ecran') === 'amis' ? (liste.find((e) => e.id === params.get('enfant')) ?? liste[0]) : undefined;

  const prochaine = faites.indexOf(false);
  const retour = lecon
    ? { vers: '/parent?onglet=guide', titre: `Leçon ${lecon} · ${LECONS[lecon - 1].titre}` }
    : payer
      ? { vers: '/parent?onglet=compte', titre: 'Votre compte' }
      : desAmis
        ? { vers: '/parent?onglet=enfants', titre: 'Vos enfants' }
        : undefined;

  return (
    <Cadre
      onglet={onglet}
      aRelire={aRelire.data ?? 0}
      guide={
        guide.data
          ? { faites, prochaine: prochaine < 0 ? null : `Leçon ${prochaine + 1} : ${LECONS[prochaine].titre.toLowerCase()}` }
          : null
      }
      retour={retour}
      ecran={[onglet, lecon, payer, parcours, desAmis?.id, params.get('lecon'), params.get('envoi')].join('-')}
      nu={Boolean(parcours)}
    >
      {lecon ? (
        <LeconDuGuide key={lecon} numero={lecon} faite={faites[lecon - 1]} premierEnfant={liste[0]?.id ?? null} />
      ) : onglet === 'guide' ? (
        <Guide faites={faites} />
      ) : parcours ? (
        <ParcoursCours ecran={parcours} enfants={liste} compte={compte.data} />
      ) : onglet === 'cours' ? (
        <Cours enfants={liste} compte={compte.data} />
      ) : desAmis ? (
        <Amis key={desAmis.id} enfant={desAmis} />
      ) : onglet === 'enfants' ? (
        <Suivi
          key={params.get('ajouter')}
          enfants={liste}
          classes={classes.data ?? []}
          ajouter={params.get('ajouter') === '1'}
        />
      ) : payer ? (
        compte.data ? (
          <Prolonger key={formule} compte={compte.data} formuleDemandee={formule} />
        ) : compte.error ? (
          <ErrorNote error={compte.error} />
        ) : (
          <Loading />
        )
      ) : (
        <Compte compte={compte.data} erreur={compte.error} enfants={liste} reglage={params.get('reglage')} />
      )}
    </Cadre>
  );
}
