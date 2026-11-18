import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  ACCESS_TOKEN_KEY as AT_KEY,
  ApiError,
  clearTokens,
  getMe,
  login as apiLogin,
  register as apiRegister,
  storeTokens,
  tryRefresh,
  type AuthStatus,
  type Credentials,
  type PublicUser,
  type RegisterInput,
} from '../lib/api';
import { AuthContext } from './authContext';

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
    clearTokens();
    setUser(null);
    setStatus('anon');
  }, []);

  const updateUser = useCallback((next: PublicUser) => setUser(next), []);

  const value = useMemo(
    () => ({ user, status, login, register, logout, updateUser }),
    [user, status, login, register, logout, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
