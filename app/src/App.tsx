import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { SessionProvider, useSession } from './lib/auth';
import { Loading } from './components/ui';
import LoginPage from './pages/Login';
import ProfilePicker from './pages/ProfilePicker';
import Landing from './pages/Landing';
import Confidentialite from './pages/Confidentialite';
import ParentSpace from './pages/parent/ParentSpace';
import FicheEnfant from './pages/parent/FicheEnfant';
import PinGate from './components/PinGate';
import ChildSpace from './pages/child/ChildSpace';
import ChildHome from './pages/child/ChildHome';
import Compo from './pages/child/Compo';
import EspaceIle from './pages/child/EspaceIle';
import MaCase from './pages/child/MaCase';
import Matiere from './pages/child/Matiere';
import Composition from './pages/child/Composition';
import Personnage from './pages/child/Personnage';
import MonIle from './pages/child/MonIle';
import Archipel from './pages/child/Archipel';
import Aventure from './pages/child/Aventure';
import Circuits from './pages/child/Circuits';
import NouvelleComposition from './pages/parent/NouvelleComposition';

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
  if (!ready) return <Loading label="Ouverture de la session…" />;
  return session ? <ProfilePicker /> : <Landing />;
}

function RequireParent({ children }: { children: React.ReactNode }) {
  const { session, ready } = useSession();
  if (!ready) return <Loading label="Ouverture de la session…" />;
  if (!session) return <Navigate to="/connexion" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <SessionProvider>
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
              <Suspense fallback={<Loading />}>
                <Banc />
              </Suspense>
            }
          />
        ) : null}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SessionProvider>
  );
}
