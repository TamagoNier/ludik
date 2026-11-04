/** Les trois listes personnelles du MVP (F06), stockées par identifiant de jeu. */
export type ListKey = 'envie' | 'joue' | 'collection';

export type GameLists = Record<ListKey, string[]>;

export const LIST_KEYS: ListKey[] = ['envie', 'joue', 'collection'];

export const LIST_LABELS: Record<ListKey, string> = {
  envie: 'Envie de jouer',
  joue: 'Déjà joué',
  collection: 'Collection',
};

/** Libellé court pour les boutons de la fiche jeu. */
export const LIST_SHORT_LABELS: Record<ListKey, string> = {
  envie: 'Envie',
  joue: 'Joué',
  collection: 'Collection',
};

export const LIST_TITLES: Record<ListKey, string> = {
  envie: 'Ce que tu attends de jouer',
  joue: 'Les parties déjà passées',
  collection: 'Ce qui dort sur ton étagère',
};

export function containsGame(list: string[] | undefined, gameId: string): boolean {
  return Boolean(list?.includes(gameId));
}
