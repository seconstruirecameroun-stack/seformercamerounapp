import { lazy, Suspense, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SessionProvider, useSession } from './lib/auth';
import Chargement from './components/Chargement';
import ReponseEnAttente from './components/ReponseEnAttente';
import PageManquante from './components/PageManquante';
import { avancerLecon } from './lib/avance';
import { avancerLeReste, avancerPage, PAGES } from './lib/pages';
import ProfilePicker from './pages/ProfilePicker';
import Landing from './pages/Landing';
import PinGate from './components/PinGate';

// Chaque page dans son paquet : voir lib/pages.ts.
const {
  login: LoginPage,
  confidentialite: Confidentialite,
  parent: ParentSpace,
  bienvenue: Bienvenue,
  fiche: FicheEnfant,
  lecon: ChildSpace,
  ecole: ChildHome,
  compo: Compo,
  espaceIle: EspaceIle,
  maCase: MaCase,
  matiere: Matiere,
  composition: Composition,
  personnage: Personnage,
  ile: MonIle,
  archipel: Archipel,
  chantiers: Chantiers,
  mesAmis: MesAmis,
  visite: Visite,
  village: Village,
  meilleurs: Meilleurs,
  circuits: Circuits,
  aventure: Aventure,
  nouvelleCompo: NouvelleComposition,
} = PAGES;

/**
 * Le banc d'essai ne vit que sur le serveur de développement.
 *
 * Il montre les prénoms des enfants et s'ouvre sans connexion. À la
 * construction du site, la condition est fausse : la page et ses composants
 * d'essai n'entrent pas dans ce qui est publié, et /banc ramène à l'accueil.
 */
const Banc = import.meta.env.DEV ? lazy(() => import('./pages/Banc')) : null;

/**
 * La racine a deux visages.
 *
 * Un parent déjà connecté veut ses enfants, tout de suite ; un visiteur veut
 * comprendre ce que fait l'app. Rediriger ce dernier vers un formulaire de
 * connexion, comme avant, lui demandait de s'engager avant d'avoir rien vu.
 */
function Accueil() {
  const { session, ready } = useSession();
  if (!ready) return <Chargement label="Ouverture de la session…" />;
  return session ? <ProfilePicker /> : <Landing />;
}

function RequireParent({ children }: { children: React.ReactNode }) {
  const { session, ready } = useSession();
  if (!ready) return <Chargement label="Ouverture de la session…" />;
  if (!session) return <Navigate to="/connexion" replace />;
  return <>{children}</>;
}

/**
 * Prendre de l'avance, sans rien montrer.
 *
 * Le doigt posé sur un lien précède la navigation d'un dixième de seconde :
 * la page et la leçon visées commencent déjà à venir.
 */
function Avance() {
  const client = useQueryClient();
  const { session } = useSession();
  const { pathname } = useLocation();
  const connecte = Boolean(session);

  useEffect(() => avancerLeReste(connecte), [connecte]);

  useEffect(() => {
    const viser = (e: Event) => {
      const lien = (e.target as Element | null)?.closest?.('a[href^="/"]');
      const chemin = lien?.getAttribute('href')?.split(/[?#]/)[0];
      if (!chemin) return;
      avancerPage(chemin);
      const lecon = /^\/enfant\/([^/]+)\/lecon\/([^/]+)$/.exec(chemin);
      if (lecon && connecte) avancerLecon(client, lecon[1], lecon[2]);
    };
    document.addEventListener('pointerdown', viser, { passive: true });
    return () => document.removeEventListener('pointerdown', viser);
  }, [client, connecte]);

  // Une version neuve est prête (voir sw.js) : on la prend en changeant de
  // page, jamais au milieu d'une leçon ou d'une course.
  useEffect(() => {
    if (window.__versionPrete) window.location.reload();
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <SessionProvider>
      <Avance />
      <ReponseEnAttente />
      <PageManquante>
      <Suspense fallback={<Chargement />}>
      <Routes>
        <Route path="/connexion" element={<LoginPage />} />
        <Route path="/" element={<Accueil />} />
        {/* Publique : Google et un parent sans compte doivent pouvoir la lire. */}
        <Route path="/confidentialite" element={<Confidentialite />} />
        <Route
          path="/parent"
          element={
            <RequireParent>
              <PinGate>
                <ParentSpace />
              </PinGate>
            </RequireParent>
          }
        />
        {/* Les premiers pas. Sous /parent : le verrou reste ouvert pendant le parcours. */}
        <Route
          path="/parent/bienvenue"
          element={
            <RequireParent>
              <PinGate>
                <Bienvenue />
              </PinGate>
            </RequireParent>
          }
        />
        {/* Le rapport de travail vit derrière le code, comme l'import et la
            validation : il parle de l'enfant à son parent, pas à lui. */}
        <Route
          path="/parent/enfant/:childId"
          element={
            <RequireParent>
              <PinGate>
                <FicheEnfant />
              </PinGate>
            </RequireParent>
          }
        />
        <Route
          path="/enfant/:childId"
          element={
            <RequireParent>
              <ChildHome />
            </RequireParent>
          }
        />
        <Route
          path="/enfant/:childId/matiere/:subjectId"
          element={
            <RequireParent>
              <Matiere />
            </RequireParent>
          }
        />
        <Route
          path="/enfant/:childId/lecon/:lessonId"
          element={
            <RequireParent>
              <ChildSpace />
            </RequireParent>
          }
        />
        <Route
          path="/enfant/:childId/compo"
          element={
            <RequireParent>
              <Compo />
            </RequireParent>
          }
        />
        <Route
          path="/enfant/:childId/mon-ile"
          element={
            <RequireParent>
              <EspaceIle />
            </RequireParent>
          }
        />
        <Route
          path="/enfant/:childId/case"
          element={
            <RequireParent>
              <MaCase />
            </RequireParent>
          }
        />
        <Route
          path="/enfant/:childId/personnage"
          element={
            <RequireParent>
              <Personnage />
            </RequireParent>
          }
        />
        {/* L'île est à l'enfant, comme son personnage : il y entre sans code. */}
        <Route
          path="/enfant/:childId/ile"
          element={
            <RequireParent>
              <MonIle />
            </RequireParent>
          }
        />
        {/* La grande aventure : le jeu de plateforme où chaque barrière est une question. */}
        <Route
          path="/enfant/:childId/aventure"
          element={
            <RequireParent>
              <Circuits />
            </RequireParent>
          }
        />
        <Route
          path="/enfant/:childId/aventure/:circuit"
          element={
            <RequireParent>
              <Aventure />
            </RequireParent>
          }
        />
        {/* L'archipel de novembre : la carte des cours du mois, depuis l'île. */}
        <Route
          path="/enfant/:childId/archipel"
          element={
            <RequireParent>
              <Archipel />
            </RequireParent>
          }
        />
        {/* Les Grands Chantiers : on construit le pont du village à plusieurs. */}
        <Route
          path="/enfant/:childId/chantiers"
          element={
            <RequireParent>
              <Chantiers />
            </RequireParent>
          }
        />
        {/* Mes amis : les îles ouvertes, la visite, le grand village et son classement. */}
        {[
          { chemin: 'amis', Page: MesAmis },
          { chemin: 'amis/:fiche', Page: Visite },
          { chemin: 'village', Page: Village },
          { chemin: 'village/meilleurs', Page: Meilleurs },
        ].map(({ chemin, Page }) => (
          <Route
            key={chemin}
            path={`/enfant/:childId/${chemin}`}
            element={
              <RequireParent>
                <Page />
              </RequireParent>
            }
          />
        ))}
        {/* La salle de composition est du côté de l'enfant : il y entre seul,
            sans code, comme dans une leçon. */}
        <Route
          path="/enfant/:childId/composition/:compositionId"
          element={
            <RequireParent>
              <Composition />
            </RequireParent>
          }
        />
        {/* La préparer, en revanche, est l'affaire du parent : c'est lui qui
            annonce les leçons, et cela vit donc derrière le code. */}
        <Route
          path="/parent/enfant/:childId/composition"
          element={
            <RequireParent>
              <PinGate>
                <NouvelleComposition />
              </PinGate>
            </RequireParent>
          }
        />
        {Banc ? (
          <Route
            path="/banc"
            element={
              <Suspense fallback={<Chargement />}>
                <Banc />
              </Suspense>
            }
          />
        ) : null}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
      </PageManquante>
    </SessionProvider>
  );
}
