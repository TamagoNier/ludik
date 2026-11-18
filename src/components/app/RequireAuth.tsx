import { Navigate, useLocation } from 'react-router';
import type { ReactNode } from 'react';
import { useAuth } from '../../state/authContext';

/** Garde de route : /app exige un compte connecté, sinon écran d'auth. */
export default function RequireAuth({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  const location = useLocation();
  if (status === 'loading') return null;
  if (status === 'anon') {
    // AuthScreen sends the user back here after sign-in (e.g. after a QR scan).
    return <Navigate to="/app/connexion" replace state={{ from: location.pathname }} />;
  }
  return children;
}
