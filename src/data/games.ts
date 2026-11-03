import type { BoardGame } from '../types/game';
import { GAMES_AMBIANCE } from './catalog/ambiance';
import { GAMES_STRATEGIE } from './catalog/strategie';
import { GAMES_COOPERATIF } from './catalog/cooperatif';
import { GAMES_FAMILIAL } from './catalog/familial';

/**
 * Base d'amorçage de la maquette cliquable (jalon de novembre) : ~45 fiches
 * rédigées par l'équipe, réparties par style. Les ids BGG ont été vérifiés
 * via Wikidata (P2339) ; l'import BGG complètera les manquants et apportera
 * les données chiffrées exactes (joueurs, durée, note).
 */
export const GAMES: BoardGame[] = [
  ...GAMES_AMBIANCE,
  ...GAMES_STRATEGIE,
  ...GAMES_COOPERATIF,
  ...GAMES_FAMILIAL,
];
