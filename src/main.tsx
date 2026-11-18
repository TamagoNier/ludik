import { StrictMode } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './index.css';
import Landing from './Landing';
import AppLayout from './components/app/AppLayout';
import SetupScreen from './pages/SetupScreen';
import ResultsScreen from './pages/ResultsScreen';
import RulesScreen from './pages/RulesScreen';
import PublishScreen from './pages/PublishScreen';
import GameScreen from './pages/GameScreen';
import ListsScreen from './pages/ListsScreen';
import OnboardingScreen from './pages/OnboardingScreen';
import ModerationScreen from './pages/ModerationScreen';
import EventsAdminScreen from './pages/EventsAdminScreen';
import AuthScreen from './pages/AuthScreen';
import QrRedirect from './pages/QrRedirect';
import PremiumScreen from './pages/PremiumScreen';
import StatsScreen from './pages/StatsScreen';
import RevenueScreen from './pages/RevenueScreen';
import RequireAuth from './components/app/RequireAuth';
import RequireAdmin from './components/app/RequireAdmin';
import { AuthProvider } from './state/auth';

const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/app/connexion', element: <AuthScreen /> },
  { path: '/qr/:shopId/:gameId', element: <QrRedirect /> },
  {
    path: '/app',
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <SetupScreen /> },
      { path: 'resultats', element: <ResultsScreen /> },
      { path: 'jeu/:gameId', element: <GameScreen /> },
      { path: 'listes', element: <ListsScreen /> },
      { path: 'onboarding', element: <OnboardingScreen /> },
      { path: 'premium', element: <PremiumScreen /> },
      { path: 'stats', element: <StatsScreen /> },
      {
        path: 'moderation',
        element: (
          <RequireAdmin>
            <ModerationScreen />
          </RequireAdmin>
        ),
      },
      {
        path: 'evenements',
        element: (
          <RequireAdmin>
            <EventsAdminScreen />
          </RequireAdmin>
        ),
      },
      {
        path: 'revenus',
        element: (
          <RequireAdmin>
            <RevenueScreen />
          </RequireAdmin>
        ),
      },
      { path: 'regles/:gameId', element: <RulesScreen /> },
      { path: 'publier/:gameId?', element: <PublishScreen /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);

const root = document.getElementById('root');
if (!root) {
  throw new Error('Élément #root introuvable dans index.html');
}

createRoot(root).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);

