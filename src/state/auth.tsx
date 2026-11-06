import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  ApiError,
  getMe,
  login as apiLogin,
  refresh as apiRefresh,
  register as apiRegister,
  type AuthPayload,
  type AuthStatus,
  type Credentials,
  type PublicUser,
  type RegisterInput,
} from '../lib/api';
import { AuthContext } from './authContext';

/** Access token court : sessionStorage (disparaît à la fermeture de l'onglet). */
const AT_KEY = 'ludik:access';
/** Refresh token long : localStorage (reconnexion automatique entre visites). */
const RT_KEY = 'ludik:refresh';

function storeTokens(payload: AuthPayload): void {
  sessionStorage.setItem(AT_KEY, payload.accessToken);
  localStorage.setItem(RT_KEY, payload.refreshToken);
}

/** Tente un refresh silencieux ; false si le refresh token n'est plus valide. */
async function tryRefresh(): Promise<boolean> {
  const refreshToken = localStorage.getItem(RT_KEY);
  if (!refreshToken) return false;
  try {
    const payload = await apiRefresh(refreshToken);
    storeTokens(payload);
    return true;
  } catch {
    localStorage.removeItem(RT_KEY);
    sessionStorage.removeItem(AT_KEY);
    return false;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');

  useEffect(() => {
    let cancelled = false;
    async function restore(): Promise<void> {
      const accessToken = sessionStorage.getItem(AT_KEY);
      if (accessToken) {
        try {
          const me = await getMe(accessToken);
          if (!cancelled) {
            setUser(me);
            setStatus('authed');
          }
          return;
        } catch (error) {
          // 401 : access expiré → tentatives avec refresh, sinon déconnexion.
          if (!(error instanceof ApiError) || error.status !== 401) return;
        }
      }
      if (await tryRefresh()) {
        const me = await getMe(sessionStorage.getItem(AT_KEY) ?? '');
        if (!cancelled) {
          setUser(me);
          setStatus('authed');
        }
        return;
      }
      if (!cancelled) setStatus('anon');
    }
    void restore();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (credentials: Credentials) => {
    const payload = await apiLogin(credentials);
    storeTokens(payload);
    setUser(payload.user);
    setStatus('authed');
    return payload.user;
  }, []);

  const register = useCallback(async (input: RegisterInput) => {
    const payload = await apiRegister(input);
    storeTokens(payload);
    setUser(payload.user);
    setStatus('authed');
    return payload.user;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(AT_KEY);
    localStorage.removeItem(RT_KEY);
    setUser(null);
    setStatus('anon');
  }, []);

  const value = useMemo(
    () => ({ user, status, login, register, logout }),
    [user, status, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
