import { Navigate } from 'react-router';
import type { ReactNode } from 'react';
import { useAuth } from '../../state/authContext';

/** Garde de route : /app exige un compte connecté, sinon écran d'auth. */
export default function RequireAuth({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  if (status === 'loading') return null;
  if (status === 'anon') {
    return <Navigate to="/app/connexion" replace />;
  }
  return children;
}
