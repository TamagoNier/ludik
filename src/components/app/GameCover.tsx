import { useState } from 'react';
import type { BoardGame } from '../../types/game';
import { BOX_PHOTOS } from '../../data/covers';

interface GameCoverProps {
  game: BoardGame;
  size?: 'card' | 'large';
}

/**
 * Box cover of a game: a real photo when one is listed, otherwise the
 * generated cover (npm run covers). Falls back to the initials tile if the
 * image cannot load.
 */
export default function GameCover({ game, size = 'card' }: GameCoverProps) {
  const [failed, setFailed] = useState(false);
  const className = `game-card__cover game-card__cover--${game.tone}${
    size === 'large' ? ' game-card__cover--large' : ''
  }`;
  if (failed) {
    return (
      <span className={className} aria-hidden="true">
        {game.initials}
      </span>
    );
  }
  const src = `/games/${BOX_PHOTOS[game.id] ?? `${game.id}.svg`}`;
  return (
    <img
      className={`${className} game-card__cover--img`}
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
