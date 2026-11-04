import type { GroupConfig, Level } from './group';
import type { ChipOption } from '../components/app/ChipGroup';

export type GameStyle = 'ambiance' | 'strategie' | 'cooperatif' | 'familial';

/** Mécaniques de jeu (vocabulaire de filtre tenu court, volontairement). */
export type GameMechanic =
  | 'draft'
  | 'bluff'
  | 'cooperation'
  | 'placement'
  | 'gestion'
  | 'des'
  | 'memoire'
  | 'expression';

/** Ambiances de soirée pour les filtres de l'écran 2. */
export type GameMood = 'soiree' | 'famille' | 'duo' | 'cosy' | 'reflexion' | 'tension';

/** Fiche jeu de la base d'amorçage (l'import BGG vérifiera et complètera les ids). */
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
  mechanics: GameMechanic[];
  moods: GameMood[];
  /**
   * Identifiant BoardGameGeek, vérifié via Wikidata (P2339) au 03/11/2026.
   * L'import BGG complètera les fiches sans id (ex. Blanc Manger Coco).
   */
  bggId?: number;
  /** Nom anglais utilisé par BGG, pour la vérification croisée de l'import. */
  bggName?: string;
}

/** Avis d'un joueur, ancré sur la configuration du groupe de la partie (F04). */
export interface GameReview {
  /** Configuration du groupe au moment de la partie. */
  config: GroupConfig;
  /** Note sur 10. */
  rating: number;
  /** Une phrase : un avis utile, pas un roman. */
  comment: string;
  /** Pseudonyme communautaire, affiché en Violet. */
  author: string;
}

/**
 * Un avis « correspond » au groupe quand joueurs et niveau coïncident :
 * c'est la preuve sociale contextuelle de la fiche (F04).
 */
export function reviewMatches(review: GameReview, config: GroupConfig): boolean {
  return (
    review.config.players === config.players && review.config.level === config.level
  );
}

export type RuleVariantKind = 'coop' | 'reequilibre' | 'maison';

/** Une règle personnalisée peut être une version courte ou une variante. */
export type PublishedRuleKind = 'simplifie' | RuleVariantKind;

/**
 * Règle soumise par la communauté (maquette : pas encore de back).
 * Affichée sous forme de récapitulatif local avant modération (F07).
 */
export interface PublishedRule {
  kind: PublishedRuleKind;
  title: string;
  /** Étapes numérotées (règle simplifiée) ou paragraphe (variante). */
  text: string[];
  /** Pseudonyme communautaire, affiché en Violet. */
  credit: string;
}

export const PUBLISHED_RULE_KIND_LABELS: Record<PublishedRuleKind, string> = {
  simplifie: 'Simplifiée',
  coop: 'Coop',
  reequilibre: 'Rééquilibrée',
  maison: 'Maison',
};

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

export const MECHANIC_FILTER_OPTIONS: Array<ChipOption<GameMechanic>> = [
  { value: 'draft', label: 'Draft' },
  { value: 'bluff', label: 'Bluff' },
  { value: 'cooperation', label: 'Coopération' },
  { value: 'placement', label: 'Placement' },
  { value: 'gestion', label: 'Gestion' },
  { value: 'des', label: 'Dés' },
  { value: 'memoire', label: 'Mémoire' },
  { value: 'expression', label: 'Expression' },
];

export const MOOD_FILTER_OPTIONS: Array<ChipOption<GameMood>> = [
  { value: 'soiree', label: 'Soirée' },
  { value: 'famille', label: 'Famille' },
  { value: 'duo', label: 'Duo' },
  { value: 'cosy', label: 'Cosy' },
  { value: 'reflexion', label: 'Réflexion' },
  { value: 'tension', label: 'Tension' },
];

export const STYLE_FILTER_OPTIONS: Array<ChipOption<GameStyle | 'tous'>> = [
  { value: 'tous', label: 'Tous les styles' },
  { value: 'ambiance', label: 'Ambiance' },
  { value: 'strategie', label: 'Stratégie' },
  { value: 'cooperatif', label: 'Coopératif' },
  { value: 'familial', label: 'Familial' },
];

/** 0 signifie « tout âge » : un jeu 8 ans + convient à un enfant de 8 ans (minAge <= filtre). */
export const AGE_FILTER_OPTIONS: Array<ChipOption<number>> = [
  { value: 0, label: 'Tout âge' },
  { value: 6, label: '6 +' },
  { value: 8, label: '8 +' },
  { value: 10, label: '10 +' },
  { value: 12, label: '12 +' },
];

/** Vocabulaire de l'onboarding (F03) : styles et ambiances, « tous » ôté. */
export const PREFERENCE_TAG_OPTIONS: Array<ChipOption<GameMood | GameStyle>> = [
  ...MOOD_FILTER_OPTIONS,
  ...STYLE_FILTER_OPTIONS.filter((option) => option.value !== 'tous'),
] as Array<ChipOption<GameMood | GameStyle>>;

export type PreferenceTag = GameStyle | GameMood;
