import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppRoute } from './types';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastStack } from './components/ToastStack';
import { StardustCanvas } from './components/StardustCanvas';
import { AIReadinessModal } from './components/AIReadinessModal';
import { SharedProgressView } from './components/SharedProgressView';
import { PageTransition } from './components/Motion';
import { readSharedSnapshot, SharedSnapshot } from './utils/shareLink';
import { getMissionByRoute, MissionCatalogItem } from './data/readinessData';
import { LandingPage } from './pages/LandingPage';
import { LoginPortalPage } from './pages/LoginPortalPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExercisesHubPage } from './pages/ExercisesHubPage';
import { MatchingExercisePage } from './pages/MatchingExercisePage';
import { QuizExercisePage } from './pages/QuizExercisePage';
import { StoryExercisePage } from './pages/StoryExercisePage';
import { GamesHubPage } from './pages/GamesHubPage';
import { EscapeRoomPage } from './pages/EscapeRoomPage';
import { JumanjiGamePage } from './pages/JumanjiGamePage';
import { RolePlayGamePage } from './pages/RolePlayGamePage';
import { ChatbotPage } from './pages/ChatbotPage';
import { TeacherHubPage } from './pages/TeacherHubPage';

function AppShell() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [pendingMission, setPendingMission] = useState<MissionCatalogItem | null>(null);
  const [sharedSnapshot, setSharedSnapshot] = useState<SharedSnapshot | null>(() =>
    readSharedSnapshot()
  );

  const navigate = (next: AppRoute) => {
    setSharedSnapshot(null);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const dismissShared = () => {
    setSharedSnapshot(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('share');
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
    setRoute('home');
  };

  const requestMissionWithAI = (targetRoute: AppRoute) => {
    const mission = getMissionByRoute(targetRoute);
    if (mission) setPendingMission(mission);
    else navigate(targetRoute);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <StardustCanvas />
      <Navbar route={route} onNavigate={navigate} />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {sharedSnapshot ? (
            <PageTransition routeKey="shared">
              <SharedProgressView snapshot={sharedSnapshot} onEnterApp={dismissShared} />
            </PageTransition>
          ) : (
            <PageTransition routeKey={route}>
              {route === 'home' && <LandingPage onNavigate={navigate} />}
              {route === 'login' && <LoginPortalPage onNavigate={navigate} />}
              {route === 'dashboard' && (
                <DashboardPage onNavigate={navigate} onRequestMission={requestMissionWithAI} />
              )}
              {route === 'exercises' && <ExercisesHubPage onNavigate={navigate} />}
              {route === 'matching' && <MatchingExercisePage onNavigate={navigate} />}
              {route === 'quiz' && <QuizExercisePage onNavigate={navigate} />}
              {route === 'story' && <StoryExercisePage onNavigate={navigate} />}
              {route === 'games' && <GamesHubPage onNavigate={navigate} />}
              {route === 'escape' && <EscapeRoomPage onNavigate={navigate} />}
              {route === 'jumanji' && <JumanjiGamePage onNavigate={navigate} />}
              {route === 'roleplay' && <RolePlayGamePage onNavigate={navigate} />}
              {route === 'chatbot' && <ChatbotPage onNavigate={navigate} />}
              {route === 'teacher' && <TeacherHubPage />}
            </PageTransition>
          )}
        </AnimatePresence>
      </main>
      <Footer onNavigate={navigate} />
      <ToastStack />
      <AIReadinessModal
        mission={pendingMission}
        onClose={() => setPendingMission(null)}
        onLaunch={() => {
          const target = pendingMission?.route;
          setPendingMission(null);
          if (target) navigate(target);
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <AppShell />
    </ProgressProvider>
  );
}
