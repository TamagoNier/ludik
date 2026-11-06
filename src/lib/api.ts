/** Client HTTP minimal vers l'API Ludik (NestJS). */

export type UserRole = 'member' | 'admin';

export interface PublicUser {
  id: string;
  email: string;
  pseudo: string;
  role: UserRole;
  createdAt: string;
}

export interface AuthPayload {
  user: PublicUser;
  accessToken: string;
  refreshToken: string;
}

export type AuthStatus = 'loading' | 'authed' | 'anon';

const BASE_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

/** Erreur réseau/HTTP avec statut et message lisible renvoyé par l'API. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(path: string, init: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, init);
  } catch {
    throw new ApiError(0, 'Serveur injoignable. Réessaie plus tard.');
  }
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      typeof body === 'object' && body !== null && 'message' in body
        ? Array.isArray((body as { message: unknown }).message)
          ? String(
              (body as { message: unknown[] }).message[0] ?? 'Erreur inattendue.',
            )
          : String((body as { message: unknown }).message)
        : 'Erreur inattendue.';
    throw new ApiError(response.status, message);
  }
  return body as T;
}

export interface Credentials {
  email: string;
  password: string;
}

export interface RegisterInput extends Credentials {
  pseudo: string;
}

export function register(input: RegisterInput): Promise<AuthPayload> {
  return request<AuthPayload>('/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
}

export function login(input: Credentials): Promise<AuthPayload> {
  return request<AuthPayload>('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
}

export function refresh(refreshToken: string): Promise<AuthPayload> {
  return request<AuthPayload>('/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
}

export function getMe(accessToken: string): Promise<PublicUser> {
  return request<PublicUser>('/auth/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}
