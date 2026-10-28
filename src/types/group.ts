import type { ChipOption } from '../components/app/ChipGroup';

/** Configuration du groupe présente au moment de la recherche (Écran 1). */
export interface GroupConfig {
  /** 7 signifie « 7 et + ». */
  players: number;
  level: Level;
  /** Durée maximale souhaitée, en minutes. 120 signifie « 2 h et + ». */
  duration: 15 | 30 | 45 | 60 | 120;
}

export type Level = 'debutants' | 'mixtes' | 'experts';

export const DEFAULT_GROUP_CONFIG: GroupConfig = {
  players: 4,
  level: 'mixtes',
  duration: 45,
};

export const PLAYER_CHIP_OPTIONS: Array<ChipOption<number>> = [2, 3, 4, 5, 6, 7].map(
  (players) => ({
    value: players,
    label: players >= 7 ? '7 et +' : `${players}`,
  }),
);

export const LEVEL_CHIP_OPTIONS: Array<ChipOption<Level>> = [
  { value: 'debutants', label: 'Débutants' },
  { value: 'mixtes', label: 'Mixtes' },
  { value: 'experts', label: 'Experts' },
];

export const DURATION_CHIP_OPTIONS: Array<ChipOption<GroupConfig['duration']>> = [
  { value: 15, label: '15 min' },
  { value: 30, label: '30 min' },
  { value: 45, label: '45 min' },
  { value: 60, label: '1 h' },
  { value: 120, label: '2 h et +' },
];

export function formatDuration(value: GroupConfig['duration']): string {
  if (value === 60) return '1 h';
  if (value === 120) return '2 h et +';
  return `${value} min`;
}

/** Rappel lisible de la configuration, ex. « 4 joueurs · Mixtes · 45 min ». */
export function groupConfigLabel(config: GroupConfig): string {
  const players =
    config.players >= 7
      ? '7+ joueurs'
      : `${config.players} joueur${config.players > 1 ? 's' : ''}`;
  const level =
    LEVEL_CHIP_OPTIONS.find((option) => option.value === config.level)?.label ??
    config.level;
  return `${players} · ${level} · ${formatDuration(config.duration)}`;
}
