/** Client HTTP minimal vers l'API Ludik (NestJS). */

export type UserRole = 'member' | 'admin';

/** Subscription plan. POC: premium is simulated, no payment is taken. */
export type UserPlan = 'free' | 'premium';

export interface PublicUser {
  id: string;
  email: string;
  pseudo: string;
  role: UserRole;
  plan: UserPlan;
  premiumSince: string | null;
  createdAt: string;
}

export interface AuthPayload {
  user: PublicUser;
  accessToken: string;
  refreshToken: string;
}

export type AuthStatus = 'loading' | 'authed' | 'anon';

/** Short-lived access token: sessionStorage (gone when the tab closes). */
export const ACCESS_TOKEN_KEY = 'ludik:access';
/** Long-lived refresh token: localStorage (silent sign-in between visits). */
export const REFRESH_TOKEN_KEY = 'ludik:refresh';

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

/** Stores a fresh token pair after sign-in, sign-up or refresh. */
export function storeTokens(payload: AuthPayload): void {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, payload.accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, payload.refreshToken);
}

export function clearTokens(): void {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

/** Silent refresh; false when the refresh token is no longer valid. */
export async function tryRefresh(): Promise<boolean> {
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refreshToken) return false;
  try {
    storeTokens(await refresh(refreshToken));
    return true;
  } catch {
    clearTokens();
    return false;
  }
}

/** Authenticated request: retries once after a silent refresh on 401. */
async function authed<T>(path: string, init: RequestInit = {}): Promise<T> {
  const send = (): Promise<T> =>
    request<T>(path, {
      ...init,
      headers: {
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        Authorization: `Bearer ${sessionStorage.getItem(ACCESS_TOKEN_KEY) ?? ''}`,
        ...init.headers,
      },
    });
  try {
    return await send();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401 && (await tryRefresh())) {
      return send();
    }
    throw error;
  }
}

/* ----- Community: reviews, rules, reports -------------------------------- */

export interface PublicAuthor {
  id: string;
  pseudo: string;
}

export interface ApiReview {
  id: string;
  gameId: string;
  config: { players: number; level: string; duration: number };
  rating: number;
  comment: string;
  author: PublicAuthor;
  createdAt: string;
}

export type ApiRuleKind = 'simplifie' | 'coop' | 'reequilibre' | 'maison';

export interface ApiRulePost {
  id: string;
  gameId: string;
  kind: ApiRuleKind;
  title: string;
  body: string[];
  author: PublicAuthor;
  createdAt: string;
}

export type ReportTarget = 'review' | 'rule';

export interface ModerationItem {
  targetType: ReportTarget;
  targetId: string;
  gameId: string;
  post: ApiReview | ApiRulePost;
  reports: Array<{
    id: string;
    reason: string;
    reporter: PublicAuthor;
    createdAt: string;
  }>;
}

export function fetchReviews(gameId: string): Promise<ApiReview[]> {
  return request<ApiReview[]>(`/games/${encodeURIComponent(gameId)}/reviews`, {});
}

export interface ReviewInput {
  players: number;
  level: string;
  duration: number;
  rating: number;
  comment: string;
}

export function postReview(gameId: string, input: ReviewInput): Promise<ApiReview> {
  return authed<ApiReview>(`/games/${encodeURIComponent(gameId)}/reviews`, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function fetchRulePosts(gameId: string): Promise<ApiRulePost[]> {
  return request<ApiRulePost[]>(`/games/${encodeURIComponent(gameId)}/rules`, {});
}

export interface RulePostInput {
  kind: ApiRuleKind;
  title: string;
  body: string[];
}

export function postRule(gameId: string, input: RulePostInput): Promise<ApiRulePost> {
  return authed<ApiRulePost>(`/games/${encodeURIComponent(gameId)}/rules`, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function reportPost(
  targetType: ReportTarget,
  targetId: string,
  reason: string,
): Promise<{ ok: true }> {
  return authed<{ ok: true }>('/reports', {
    method: 'POST',
    body: JSON.stringify({ targetType, targetId, reason }),
  });
}

export function fetchModerationQueue(): Promise<ModerationItem[]> {
  return authed<ModerationItem[]>('/admin/moderation');
}

export type ModerationAction = 'dismiss' | 'delete' | 'ban';

export function moderate(
  targetType: ReportTarget,
  targetId: string,
  action: ModerationAction,
): Promise<{ ok: true }> {
  return authed<{ ok: true }>(`/admin/moderation/${targetType}/${targetId}/${action}`, {
    method: 'POST',
  });
}

/* ----- Personal lists ----------------------------------------------------- */

export interface ApiList {
  id: string;
  name: string;
  isDefault: boolean;
  gameIds: string[];
}

export function fetchLists(): Promise<ApiList[]> {
  return authed<ApiList[]>('/lists');
}

export function createList(name: string): Promise<ApiList> {
  return authed<ApiList>('/lists', { method: 'POST', body: JSON.stringify({ name }) });
}

export function renameList(id: string, name: string): Promise<ApiList> {
  return authed<ApiList>(`/lists/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ name }),
  });
}

export function deleteList(id: string): Promise<{ ok: true }> {
  return authed<{ ok: true }>(`/lists/${id}`, { method: 'DELETE' });
}

export function setGameInList(
  listId: string,
  gameId: string,
  present: boolean,
): Promise<ApiList> {
  return authed<ApiList>(`/lists/${listId}/games/${encodeURIComponent(gameId)}`, {
    method: present ? 'PUT' : 'DELETE',
  });
}

/* ----- Events (home page) --------------------------------------------------- */

export interface ApiEvent {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  location: string;
}

/** Upcoming events, public. */
export function fetchEvents(): Promise<ApiEvent[]> {
  return request<ApiEvent[]>('/events', {});
}

export function fetchAllEvents(): Promise<ApiEvent[]> {
  return authed<ApiEvent[]>('/admin/events');
}

export interface EventInput {
  title: string;
  description: string;
  startsAt: string;
  location: string;
}

export function createEvent(input: EventInput): Promise<ApiEvent> {
  return authed<ApiEvent>('/admin/events', { method: 'POST', body: JSON.stringify(input) });
}

export function deleteEvent(id: string): Promise<{ ok: true }> {
  return authed<{ ok: true }>(`/admin/events/${id}`, { method: 'DELETE' });
}

/** « samedi 5 décembre · 19 h 00 » */
export function formatEventDate(iso: string): string {
  const date = new Date(iso);
  const day = date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  const time = date
    .toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    .replace(':', ' h ');
  return `${day} · ${time}`;
}

/* ----- Business model demo: metrics, premium, revenue summary ------------- */

export type MetricType =
  | 'qr_scan'
  | 'shop_click'
  | 'ad_view'
  | 'ad_click'
  | 'sponsor_view'
  | 'sponsor_click'
  | 'premium_start'
  | 'premium_cancel';

export interface MetricInput {
  type: Exclude<MetricType, 'premium_start' | 'premium_cancel'>;
  gameId?: string;
  shopId?: string;
  adId?: string;
}

/** Fire and forget: a lost measurement must never break the screen. */
export function track(metric: MetricInput): void {
  void request<null>('/metrics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(metric),
  }).catch(() => undefined);
}

/** Simulated subscription: switches the plan, no payment. */
export function startPremium(): Promise<PublicUser> {
  return authed<PublicUser>('/me/premium', { method: 'POST' });
}

export function cancelPremium(): Promise<PublicUser> {
  return authed<PublicUser>('/me/premium', { method: 'DELETE' });
}

export interface ClickStats {
  id: string;
  views: number;
  clicks: number;
}

export interface MetricsSummary {
  days: number;
  totals: Record<MetricType, number>;
  premiumSubscribers: number;
  /** views = QR scans, clicks = clicks from game pages. */
  shops: ClickStats[];
  sponsored: ClickStats[];
  ads: ClickStats[];
}

export function fetchMetricsSummary(days = 30): Promise<MetricsSummary> {
  return authed<MetricsSummary>(`/admin/metrics/summary?days=${days}`);
}
