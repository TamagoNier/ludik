import { createContext, useContext } from 'react';
import type { AuthStatus, Credentials, PublicUser, RegisterInput } from '../lib/api';

/** Valeur fournie par <AuthProvider> : compte courant + actions d'auth. */
export interface AuthContextValue {
  user: PublicUser | null;
  status: AuthStatus;
  login: (credentials: Credentials) => Promise<PublicUser>;
  register: (input: RegisterInput) => Promise<PublicUser>;
  logout: () => void;
  /** Replaces the current account, e.g. after a plan change. */
  updateUser: (user: PublicUser) => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans <AuthProvider>.');
  }
  return context;
}

/** True when the signed-in account has the (simulated) premium plan. */
export function useIsPremium(): boolean {
  return useAuth().user?.plan === 'premium';
}
