import { Navigate, Outlet, Route, Routes } from "react-router";
import { AppShell } from "@/components/AppShell";
import { GameInvite } from "@/components/GameInvite";
import { NotificationsBridge } from "@/components/NotificationsBridge";
import { useAuth } from "@/context/AuthContext";
import { OnlineGameProvider } from "@/context/OnlineGameContext";
import { Club } from "@/screens/Club";
import { Friends } from "@/screens/Friends";
import { Goal } from "@/screens/Goal";
import { Home } from "@/screens/Home";
import { Onboarding } from "@/screens/Onboarding";
import { Play } from "@/screens/Play";
import { Train } from "@/screens/Train";
import { EditProfile } from "@/screens/profile/EditProfile";
import { Profile } from "@/screens/profile/Profile";
import { Subscription } from "@/screens/profile/Subscription";
import { Login } from "@/screens/auth/Login";
import { RecoverPassword } from "@/screens/auth/RecoverPassword";
import { Register } from "@/screens/auth/Register";
import { Welcome } from "@/screens/auth/Welcome";
import { AiGame } from "@/screens/game/AiGame";
import { AiSetup } from "@/screens/game/AiSetup";
import { Online } from "@/screens/game/Online";
import { CorrespondenceGame } from "@/screens/correspondence/CorrespondenceGame";
import { CorrespondenceList } from "@/screens/correspondence/CorrespondenceList";
import { NewCorrespondence } from "@/screens/correspondence/NewCorrespondence";
import { DailyPuzzle } from "@/screens/puzzles/DailyPuzzle";
import { Mistakes } from "@/screens/puzzles/Mistakes";
import { PuzzleTraining } from "@/screens/puzzles/PuzzleTraining";
import { ArenaPage } from "@/screens/arena/ArenaPage";
import { Arenas } from "@/screens/arena/Arenas";
import { GameReview } from "@/screens/review/GameReview";
import { History } from "@/screens/review/History";
import { LeaguePage } from "@/screens/league/LeaguePage";
import { LegendPage } from "@/screens/legends/LegendPage";
import { Legends } from "@/screens/legends/Legends";
import { TournamentPage } from "@/screens/tournament/TournamentPage";
import { Phases } from "@/screens/phases/Phases";
import { TeamPage } from "@/screens/teams/TeamPage";
import { Teams } from "@/screens/teams/Teams";
import { Lesson } from "@/screens/trail/Lesson";
import { Trail } from "@/screens/trail/Trail";

function SignedOutOnly() {
  const { user } = useAuth();
  return user ? <Navigate to="/" replace /> : <Outlet />;
}

function SignedInOnly() {
  const { user, sessionExpired } = useAuth();
  if (user) return <Outlet />;
  return <Navigate to={sessionExpired ? "/entrar" : "/bem-vindo"} replace />;
}

function OnboardedOnly() {
  const { user } = useAuth();
  if (!user?.onboarding_completed) return <Navigate to="/primeiros-passos" replace />;
  // Acima das telas: a partida online continua enquanto se navega pelo app.
  return (
    <OnlineGameProvider key={user.id}>
      <Outlet />
      <GameInvite />
      <NotificationsBridge />
    </OnlineGameProvider>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<SignedOutOnly />}>
        <Route path="/bem-vindo" element={<Welcome />} />
        <Route path="/entrar" element={<Login />} />
        <Route path="/cadastro" element={<Register />} />
        <Route path="/recuperar-senha" element={<RecoverPassword />} />
      </Route>
      <Route element={<SignedInOnly />}>
        <Route path="/primeiros-passos" element={<Onboarding />} />
        <Route element={<OnboardedOnly />}>
          <Route element={<AppShell />}>
            <Route index element={<Home />} />
            <Route path="/treinar" element={<Train />} />
            <Route path="/jogar" element={<Play />} />
            <Route path="/clube" element={<Club />} />
            <Route path="/perfil" element={<Profile />} />
          </Route>
          <Route path="/meta" element={<Goal />} />
          <Route path="/clube/equipes" element={<Teams />} />
          <Route path="/clube/equipes/:id" element={<TeamPage />} />
          <Route path="/clube/liga" element={<LeaguePage />} />
          <Route path="/clube/arenas" element={<Arenas />} />
          <Route path="/clube/arenas/:id" element={<ArenaPage />} />
          <Route path="/clube/torneio" element={<TournamentPage />} />
          <Route path="/clube/amigos" element={<Friends />} />
          <Route path="/perfil/partidas" element={<History />} />
          <Route path="/partidas/:id" element={<GameReview />} />
          <Route path="/perfil/editar" element={<EditProfile />} />
          <Route path="/assinatura" element={<Subscription />} />
          <Route path="/treinar/trilha" element={<Trail />} />
          <Route path="/treinar/trilha/:unit/:lesson" element={<Lesson />} />
          <Route path="/treinar/lendas" element={<Legends />} />
          <Route path="/treinar/lendas/:id" element={<LegendPage />} />
          <Route path="/treinar/fases/:phase?" element={<Phases />} />
          <Route path="/treinar/fases/:phase/:unit/:lesson" element={<Lesson />} />
          <Route path="/treinar/lendas/:unit/:lesson" element={<Lesson />} />
          <Route path="/treinar/erros" element={<Mistakes />} />
          <Route path="/problemas/hoje" element={<DailyPuzzle />} />
          <Route path="/problemas/treino" element={<PuzzleTraining />} />
          <Route path="/jogar/online" element={<Online />} />
          <Route path="/jogar/correspondencia" element={<CorrespondenceList />} />
          <Route path="/jogar/correspondencia/nova" element={<NewCorrespondence />} />
          <Route path="/jogar/correspondencia/:id" element={<CorrespondenceGame />} />
          <Route path="/jogar/ia" element={<AiSetup />} />
          <Route path="/jogar/ia/partida" element={<AiGame />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
