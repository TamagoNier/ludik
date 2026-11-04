import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { DEFAULT_GROUP_CONFIG, type GroupConfig } from '../types/group';
import type { GameReview } from '../types/game';
import { LIST_KEYS, type GameLists, type ListKey } from '../types/lists';

/** Clé versionnée : changer la forme de l'état invalide l'ancien stockage. */
const STORAGE_KEY = 'ludik:app-state:v1';

interface StoredState {
  config: GroupConfig;
  /** Avis soumis depuis la fiche, en attente de modération (F04/F07). */
  pendingReviews: Record<string, GameReview[]>;
  /** Listes personnelles, par identifiant de jeu (F06). */
  lists: GameLists;
}

interface AppState extends StoredState {
  setConfig: Dispatch<SetStateAction<GroupConfig>>;
  addPendingReview: (gameId: string, review: GameReview) => void;
  /** Ajoute ou retire un jeu d'une liste ; un jeu peut être dans plusieurs. */
  toggleList: (list: ListKey, gameId: string) => void;
}

const EMPTY_PENDING: Record<string, GameReview[]> = {};

const EMPTY_LISTS: GameLists = { envie: [], joue: [], collection: [] };

/** Les listes sont des tableaux d'identifiants : on ferme l'interface à du vrai contenu. */
function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function sanitizeLists(value: Partial<GameLists> | undefined): GameLists {
  if (typeof value !== 'object' || value === null) return EMPTY_LISTS;
  const lists = { ...EMPTY_LISTS };
  for (const key of LIST_KEYS) {
    const list = value[key];
    if (isStringArray(list)) lists[key] = list;
  }
  return lists;
}

function isGroupConfig(value: unknown): value is GroupConfig {
  if (typeof value !== 'object' || value === null) return false;
  const config = value as Record<string, unknown>;
  return (
    typeof config.players === 'number' &&
    typeof config.level === 'string' &&
    typeof config.duration === 'number'
  );
}

function loadStored(): StoredState {
  if (typeof localStorage === 'undefined') {
    return { config: DEFAULT_GROUP_CONFIG, pendingReviews: EMPTY_PENDING, lists: EMPTY_LISTS };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { config: DEFAULT_GROUP_CONFIG, pendingReviews: EMPTY_PENDING, lists: EMPTY_LISTS };
    }
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    const pendingReviews =
      parsed.pendingReviews && typeof parsed.pendingReviews === 'object'
        ? (parsed.pendingReviews as Record<string, GameReview[]>)
        : EMPTY_PENDING;
    return {
      config: isGroupConfig(parsed.config) ? parsed.config : DEFAULT_GROUP_CONFIG,
      pendingReviews,
      lists: sanitizeLists(parsed.lists),
    };
  } catch {
    // Stockage corrompu (champ tronqué, navigateur privé) : on repart à neuf.
    return { config: DEFAULT_GROUP_CONFIG, pendingReviews: EMPTY_PENDING, lists: EMPTY_LISTS };
  }
}

function persist(state: StoredState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Quota ou mode privé : la session reste utilisable sans persistance.
  }
}

const AppStateContext = createContext<AppState | undefined>(undefined);

/**
 * État applicatif du POC, persistant localement (D012) : la configuration du
 * groupe et les avis soumis survivent au refresh, sans aucune dépendance.
 * Le périmètre est volontairement minimal — l'API NestJS remplacera le
 * stockage, pas les écrans.
 */
export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoredState>(loadStored);

  const setConfig: AppState['setConfig'] = (action) => {
    setState((prev) => {
      const nextConfig = typeof action === 'function' ? action(prev.config) : action;
      const next = { ...prev, config: nextConfig };
      persist(next);
      return next;
    });
  };

  const addPendingReview: AppState['addPendingReview'] = (gameId, review) => {
    setState((prev) => {
      const next = {
        ...prev,
        pendingReviews: {
          ...prev.pendingReviews,
          [gameId]: [...(prev.pendingReviews[gameId] ?? []), review],
        },
      };
      persist(next);
      return next;
    });
  };

  const toggleList: AppState['toggleList'] = (list, gameId) => {
    setState((prev) => {
      const current = prev.lists[list];
      const nextList = current.includes(gameId)
        ? current.filter((id) => id !== gameId)
        : [...current, gameId];
      const next = { ...prev, lists: { ...prev.lists, [list]: nextList } };
      persist(next);
      return next;
    });
  };

  return (
    <AppStateContext.Provider
      value={{
        config: state.config,
        pendingReviews: state.pendingReviews,
        lists: state.lists,
        setConfig,
        addPendingReview,
        toggleList,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

/** Accès au store de l'app ; le provider couvre tout le parcours sous /app. */
// oxlint-disable-next-line react/only-export-components -- hook lié au provider, fichier unique voulu (POC)
export function useAppState(): AppState {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState hors AppStateProvider — vérifier le montage du layout.');
  }
  return context;
}
