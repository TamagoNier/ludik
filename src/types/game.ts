import type { GroupConfig, Level } from './group';

export type GameStyle = 'ambiance' | 'strategie' | 'cooperatif' | 'familial';

/** Fiche jeu de la base d'amorçage (les champs BGG arriveront avec l'import). */
export interface BoardGame {
  id: string;
  title: string;
  /** Initiales affichées sur le visuel de substitution. */
  initials: string;
  tone: 'encre' | 'braise' | 'violet' | 'prune';
  style: GameStyle;
  level: Level;
  minPlayers: number;
  /** 7 signifie « 7 et + ». */
  maxPlayers: number;
  /** Durée moyenne d'une partie, en minutes. */
  duration: number;
  minAge: number;
  /** Note communautaire sur 10. */
  rating: number;
  /** Une ligne de justification, rédigée par l'équipe. */
  blurb: string;
  /** Preuve sociale contextuelle, rédigée par l'équipe. */
  socialProof: string;
}

export type RuleVariantKind = 'coop' | 'reequilibre' | 'maison';

export interface RuleVariant {
  kind: RuleVariantKind;
  title: string;
  summary: string;
  /** Pseudo communautaire de l'auteur, affiché en Violet. */
  credit: string;
}

export interface GameRules {
  /** Résumé officiel rédigé par l'équipe — jamais la copie du livret (D009). */
  officiel: string[];
  /** Version courte pour débutants, créditée à son auteur. */
  simplifie: { credit: string; steps: string[] };
  /** Variantes de la communauté, créditées. */
  variantes: RuleVariant[];
}

export const RULE_VARIANT_KIND_LABELS: Record<RuleVariantKind, string> = {
  coop: 'Coop',
  reequilibre: 'Rééquilibrée',
  maison: 'Maison',
};

/** Score de pertinence d'un jeu pour la configuration du groupe (Étape 1). */
export function relevanceScore(game: BoardGame, config: GroupConfig): number {
  let score = 0;
  const fitsPlayers =
    config.players >= game.minPlayers &&
    (game.maxPlayers >= 7 || config.players <= game.maxPlayers);
  if (fitsPlayers) score += 3;
  if (game.duration <= config.duration) score += 2;
  if (game.level === config.level) score += 3;
  else if (game.level === 'mixtes') score += 1;
  return score;
}

export function formatRating(rating: number): string {
  return rating.toFixed(1).replace('.', ',');
}

/** Libellé de jauge de joueurs, ex. « 2 à 4 joueurs » ou « 3 à 7+ joueurs ». */
export function playersLabel(game: BoardGame): string {
  const max = game.maxPlayers >= 7 ? '7+' : `${game.maxPlayers}`;
  return `${game.minPlayers} à ${max} joueurs`;
}

export const STYLE_FILTER_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'tous', label: 'Tous les styles' },
  { value: 'ambiance', label: 'Ambiance' },
  { value: 'strategie', label: 'Stratégie' },
  { value: 'cooperatif', label: 'Coopératif' },
  { value: 'familial', label: 'Familial' },
];

export const AGE_FILTER_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'tous', label: 'Tout âge' },
  { value: '8', label: '8 +' },
  { value: '10', label: '10 +' },
];
