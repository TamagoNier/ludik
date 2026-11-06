import { Navigate } from 'react-router';
import type { ReactNode } from 'react';
import { useAuth } from '../../state/authContext';

/** Garde de route admin : la modération est réservée aux comptes « admin ». */
export default function RequireAdmin({ children }: { children: ReactNode }) {
  const { status, user } = useAuth();
  if (status === 'loading') return null;
  if (status === 'anon') {
    return <Navigate to="/app/connexion" replace />;
  }
  if (user?.role !== 'admin') {
    return <Navigate to="/app" replace />;
  }
  return children;
}
