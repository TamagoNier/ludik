import type { BoardGame } from '../types/game';
import { GAMES_AMBIANCE } from './catalog/ambiance';
import { GAMES_STRATEGIE } from './catalog/strategie';
import { GAMES_COOPERATIF } from './catalog/cooperatif';
import { GAMES_FAMILIAL } from './catalog/familial';

/**
 * Local game catalog: ~100 games written by the team, split by style.
 * Ludik no longer depends on an external games API; this file is the source.
 */
export const GAMES: BoardGame[] = [
  ...GAMES_AMBIANCE,
  ...GAMES_STRATEGIE,
  ...GAMES_COOPERATIF,
  ...GAMES_FAMILIAL,
];
