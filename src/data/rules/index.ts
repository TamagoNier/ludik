import type { GameRules } from '../../types/game';
import { RULES_AMBIANCE } from './ambiance';
import { RULES_STRATEGIE } from './strategie';
import { RULES_COOPERATIF } from './cooperatif';
import { RULES_FAMILIAL } from './familial';

/** Team-written rule summaries for every game of the local catalog. */
export const RULES: Record<string, GameRules> = {
  ...RULES_AMBIANCE,
  ...RULES_STRATEGIE,
  ...RULES_COOPERATIF,
  ...RULES_FAMILIAL,
};
