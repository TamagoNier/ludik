import {
  createContext,
  useContext,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { DEFAULT_GROUP_CONFIG, type GroupConfig } from '../types/group';
import type { GameReview } from '../types/game';
import { PREFERENCE_TAG_OPTIONS, type PreferenceTag } from '../types/game';
import { GAMES } from '../data/games';
import { LIST_KEYS, type GameLists, type ListKey } from '../types/lists';

/** Tags d'intérêt choisis à l'onboarding (F03) : le vocabulaire des filtres. */
export type { PreferenceTag } from '../types/game';

export interface Preferences {
  tags: PreferenceTag[];
  favorites: string[];
  done: boolean;
}

/** Vocabulaire fermé : un tag stocké ne peut venir que des filtres. */
const KNOWN_TAGS = new Set<PreferenceTag>(
  PREFERENCE_TAG_OPTIONS.map((option) => option.value),
);const KNOWN_GAME_IDS = new Set(GAMES.map((game) => game.id));

const DEFAULT_PREFERENCES: Preferences = { tags: [], favorites: [], done: false };

function sanitizePreferences(value: Partial<Preferences> | undefined): Preferences {
  if (typeof value !== 'object' || value === null) return DEFAULT_PREFERENCES;
  return {
    tags: Array.isArray(value.tags)
      ? value.tags.filter((tag): tag is PreferenceTag =>
          KNOWN_TAGS.has(tag as PreferenceTag),
        )
      : [],
    favorites: Array.isArray(value.favorites)
      ? value.favorites.filter((id) => KNOWN_GAME_IDS.has(id))
      : [],
    done: value.done === true,
  };
}

/** Clé versionnée : changer la forme de l'état invalide l'ancien stockage. */
const STORAGE_KEY = 'ludik:app-state:v1';

interface StoredState {
  config: GroupConfig;
  /** Avis soumis depuis la fiche, en attente de modération (F04/F07). */
  pendingReviews: Record<string, GameReview[]>;
  /** Avis validés en modération, affichés comme publics (F07). */
  approvedReviews: Record<string, GameReview[]>;
  /** Listes personnelles, par identifiant de jeu (F06). */
  lists: GameLists;
  /** Préférences choisies à l'onboarding (F03). */
  preferences: Preferences;
}

interface AppState extends StoredState {
  setConfig: Dispatch<SetStateAction<GroupConfig>>;
  addPendingReview: (gameId: string, review: GameReview) => void;
  /** Ajoute ou retire un jeu d'une liste ; un jeu peut être dans plusieurs. */
  toggleList: (list: ListKey, gameId: string) => void;
  /** Encapsule l'onboarding : preferences sont validées puis marquées done. */
  savePreferences: (preferences: Preferences) => void;
  /** Sort un avis de la file : validé (diffusé) ou rejeté (retiré). */
  moderatePendingReview: (gameId: string, index: number, publish: boolean) => void;
}

const EMPTY_PENDING: Record<string, GameReview[]> = {};
const EMPTY_APPROVED: Record<string, GameReview[]> = {};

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
    return {
      config: DEFAULT_GROUP_CONFIG,
      pendingReviews: EMPTY_PENDING,
      approvedReviews: EMPTY_APPROVED,
      lists: EMPTY_LISTS,
      preferences: DEFAULT_PREFERENCES,
    };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        config: DEFAULT_GROUP_CONFIG,
        pendingReviews: EMPTY_PENDING,
        approvedReviews: EMPTY_APPROVED,
        lists: EMPTY_LISTS,
        preferences: DEFAULT_PREFERENCES,
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    const pendingReviews =
      parsed.pendingReviews && typeof parsed.pendingReviews === 'object'
        ? (parsed.pendingReviews as Record<string, GameReview[]>)
        : EMPTY_PENDING;
    const approvedReviews =
      parsed.approvedReviews && typeof parsed.approvedReviews === 'object'
        ? (parsed.approvedReviews as Record<string, GameReview[]>)
        : EMPTY_APPROVED;
    return {
      config: isGroupConfig(parsed.config) ? parsed.config : DEFAULT_GROUP_CONFIG,
      pendingReviews,
      approvedReviews,
      lists: sanitizeLists(parsed.lists),
      preferences: sanitizePreferences(parsed.preferences),
    };
  } catch {
    // Stockage corrompu (champ tronqué, navigateur privé) : on repart à neuf.
    return {
      config: DEFAULT_GROUP_CONFIG,
      pendingReviews: EMPTY_PENDING,
      approvedReviews: EMPTY_APPROVED,
      lists: EMPTY_LISTS,
      preferences: DEFAULT_PREFERENCES,
    };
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
  const [rawState, setRawState] = useState<StoredState>(loadStored);

  // Garde-fou : un état hérité d'un HMR ou d'une ancienne clé peut manquer une
  // tranche — on comble par les vides au rendu, jamais hors du provider.
  const state = useMemo(
    () => ({
      config: rawState.config ?? DEFAULT_GROUP_CONFIG,
      pendingReviews: rawState.pendingReviews ?? EMPTY_PENDING,
      approvedReviews: rawState.approvedReviews ?? EMPTY_APPROVED,
      lists: rawState.lists ?? EMPTY_LISTS,
      preferences: rawState.preferences ?? DEFAULT_PREFERENCES,
    }),
    [rawState],
  );

  const setConfig: AppState['setConfig'] = (action) => {
    setRawState((prev) => {
      const nextConfig = typeof action === 'function' ? action(prev.config) : action;
      const next = { ...prev, config: nextConfig };
      persist(next);
      return next;
    });
  };

  const addPendingReview: AppState['addPendingReview'] = (gameId, review) => {
    setRawState((prev) => {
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
    setRawState((prev) => {
      const current = prev.lists[list];
      const nextList = current.includes(gameId)
        ? current.filter((id) => id !== gameId)
        : [...current, gameId];
      const next = { ...prev, lists: { ...prev.lists, [list]: nextList } };
      persist(next);
      return next;
    });
  };

  const savePreferences: AppState['savePreferences'] = (preferences) => {
    setRawState((prev) => {
      const next = { ...prev, preferences: sanitizePreferences(preferences) };
      persist(next);
      return next;
    });
  };

  const moderatePendingReview: AppState['moderatePendingReview'] = (
    gameId,
    index,
    publish,
  ) => {
    setRawState((prev) => {
      const queue = prev.pendingReviews[gameId] ?? [];
      const review = queue[index];
      if (!review) return prev;
      const nextQueue = queue.filter((_, position) => position !== index);
      const next = publish
        ? {
            ...prev,
            pendingReviews: { ...prev.pendingReviews, [gameId]: nextQueue },
            approvedReviews: {
              ...prev.approvedReviews,
              [gameId]: [review, ...(prev.approvedReviews[gameId] ?? [])],
            },
          }
        : {
            ...prev,
            pendingReviews: { ...prev.pendingReviews, [gameId]: nextQueue },
          };
      persist(next);
      return next;
    });
  };

  return (
    <AppStateContext.Provider
      value={{
        config: state.config,
        pendingReviews: state.pendingReviews,
        approvedReviews: state.approvedReviews,
        lists: state.lists,
        preferences: state.preferences,
        setConfig,
        addPendingReview,
        toggleList,
        savePreferences,
        moderatePendingReview,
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
