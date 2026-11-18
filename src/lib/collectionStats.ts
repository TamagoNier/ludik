import type { BoardGame, GameMechanic, GameMood, GameStyle } from '../types/game';
import {
  MECHANIC_FILTER_OPTIONS,
  MOOD_FILTER_OPTIONS,
  STYLE_FILTER_OPTIONS,
} from '../types/game';
import type { ApiList } from './api';

export interface Bar {
  label: string;
  value: number;
}

export interface CollectionStats {
  /** Distinct games across every list. */
  gameCount: number;
  perList: Bar[];
  styles: Bar[];
  /** For 2 to 7+ players: how many games can be played. */
  players: Bar[];
  durations: Bar[];
  averageDuration: number;
  averageRating: number;
  topMechanics: Bar[];
  topMoods: Bar[];
}

function labelMap<T extends string>(options: Array<{ value: T | 'tous'; label: string }>) {
  return new Map(options.map((option) => [option.value, option.label]));
}

const STYLE_LABELS = labelMap<GameStyle>(STYLE_FILTER_OPTIONS);
const MECHANIC_LABELS = labelMap<GameMechanic>(MECHANIC_FILTER_OPTIONS);
const MOOD_LABELS = labelMap<GameMood>(MOOD_FILTER_OPTIONS);

function countBy<T extends string>(values: T[], labels: Map<T | 'tous', string>): Bar[] {
  const counts = new Map<T, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()]
    .map(([value, count]) => ({ label: labels.get(value) ?? value, value: count }))
    .sort((a, b) => b.value - a.value);
}

function average(values: number[]): number {
  return values.length === 0 ? 0 : values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** Premium "collection statistics", computed from the account's lists. */
export function collectionStats(lists: ApiList[], catalog: BoardGame[]): CollectionStats {
  const byId = new Map(catalog.map((game) => [game.id, game]));
  const ids = new Set(lists.flatMap((list) => list.gameIds));
  const games = [...ids].flatMap((id) => {
    const game = byId.get(id);
    return game ? [game] : [];
  });

  return {
    gameCount: games.length,
    perList: lists.map((list) => ({ label: list.name, value: list.gameIds.length })),
    styles: countBy(games.map((game) => game.style), STYLE_LABELS),
    players: [2, 3, 4, 5, 6, 7].map((count) => ({
      label: count === 7 ? '7+' : String(count),
      value: games.filter(
        (game) =>
          count >= game.minPlayers && (game.maxPlayers >= 7 || count <= game.maxPlayers),
      ).length,
    })),
    durations: [
      { label: '30 min ou moins', value: games.filter((game) => game.duration <= 30).length },
      {
        label: '31 à 60 min',
        value: games.filter((game) => game.duration > 30 && game.duration <= 60).length,
      },
      { label: 'Plus d’une heure', value: games.filter((game) => game.duration > 60).length },
    ],
    averageDuration: Math.round(average(games.map((game) => game.duration))),
    averageRating: average(games.map((game) => game.rating)),
    topMechanics: countBy(games.flatMap((game) => game.mechanics), MECHANIC_LABELS).slice(0, 3),
    topMoods: countBy(games.flatMap((game) => game.moods), MOOD_LABELS).slice(0, 3),
  };
}
