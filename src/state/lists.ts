import { useCallback, useEffect, useState } from 'react';
import {
  ApiError,
  createList,
  deleteList,
  fetchLists,
  renameList,
  setGameInList,
  type ApiList,
} from '../lib/api';

export type GameList = ApiList;


export function containsGame(list: GameList | undefined, gameId: string): boolean {
  return Boolean(list?.gameIds.includes(gameId));
}

export interface ListsState {
  lists: GameList[] | null;
  error: string;
  toggleGame: (listId: string, gameId: string) => Promise<void>;
  addGame: (listId: string, gameId: string) => Promise<void>;
  create: (name: string) => Promise<GameList | null>;
  rename: (listId: string, name: string) => Promise<void>;
  remove: (listId: string) => Promise<void>;
}

function message(caught: unknown): string {
  return caught instanceof ApiError ? caught.message : 'Erreur inattendue.';
}

/** The signed-in account's lists, loaded from the API; "Favoris" comes first. */
export function useLists(): ListsState {
  const [lists, setLists] = useState<GameList[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetchLists()
      .then((rows) => {
        if (!cancelled) setLists(rows);
      })
      .catch((caught: unknown) => {
        if (!cancelled) setError(message(caught));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const replace = (updated: GameList): void => {
    setLists((prev) => prev?.map((list) => (list.id === updated.id ? updated : list)) ?? prev);
  };

  const setGame = useCallback(async (listId: string, gameId: string, present: boolean) => {
    try {
      replace(await setGameInList(listId, gameId, present));
      setError('');
    } catch (caught) {
      setError(message(caught));
    }
  }, []);

  const toggleGame = useCallback(
    async (listId: string, gameId: string) => {
      const list = lists?.find((candidate) => candidate.id === listId);
      await setGame(listId, gameId, !containsGame(list, gameId));
    },
    [lists, setGame],
  );

  const addGame = useCallback(
    (listId: string, gameId: string) => setGame(listId, gameId, true),
    [setGame],
  );

  const create = useCallback(async (name: string) => {
    try {
      const created = await createList(name);
      setLists((prev) => [...(prev ?? []), created]);
      setError('');
      return created;
    } catch (caught) {
      setError(message(caught));
      return null;
    }
  }, []);

  const rename = useCallback(async (listId: string, name: string) => {
    try {
      replace(await renameList(listId, name));
      setError('');
    } catch (caught) {
      setError(message(caught));
    }
  }, []);

  const remove = useCallback(async (listId: string) => {
    try {
      await deleteList(listId);
      setLists((prev) => prev?.filter((list) => list.id !== listId) ?? prev);
      setError('');
    } catch (caught) {
      setError(message(caught));
    }
  }, []);

  return { lists, error, toggleGame, addGame, create, rename, remove };
}
