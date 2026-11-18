import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import ChipGroup from '../components/app/ChipGroup';
import { formatDuration, groupConfigLabel, type GroupConfig } from '../types/group';
import { useAppState } from '../state/appState';
import {
  AGE_FILTER_OPTIONS,
  MECHANIC_FILTER_OPTIONS,
  MOOD_FILTER_OPTIONS,
  STYLE_FILTER_OPTIONS,
  formatRating,
  playersLabel,
  relevanceScore,
  type GameMechanic,
  type GameMood,
  type GameStyle,
} from '../types/game';
import { GAMES } from '../data/games';
import { SPONSORED_GAME_IDS } from '../data/sponsored';
import GameCover from '../components/app/GameCover';
import { track } from '../lib/api';
import { useTrackOnce } from '../lib/useTrackOnce';
import AdSlot from '../components/app/AdSlot';
import { useIsPremium } from '../state/authContext';
import type { BoardGame } from '../types/game';

interface LocationState {
  config: GroupConfig;
}

/** The ad slot (free plan) comes after this many organic results. */
const AD_POSITION = 4;

/**
 * Picks at most one sponsored game among the visible results, and only if the
 * group can actually play it: right player count and within the time
 * available. Paid placement never pushes a game that does not suit the group.
 */
function pickSponsored(visible: BoardGame[], config: GroupConfig): BoardGame | null {
  const fitsGroup = (game: BoardGame): boolean =>
    config.players >= game.minPlayers &&
    (game.maxPlayers >= 7 || config.players <= game.maxPlayers) &&
    game.duration <= config.duration;
  return (
    visible.find((game) => SPONSORED_GAME_IDS.includes(game.id) && fitsGroup(game)) ?? null
  );
}

/** Écran 2 — « Pour vous » : jeux classés pour la configuration du groupe. */
export default function ResultsScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  // Le store est la source ; le state de navigation garde les deep-links (D010).
  const store = useAppState();
  const premium = useIsPremium();
  const config =
    (location.state as LocationState | null)?.config ?? store.config;
  const [styleFilter, setStyleFilter] = useState<GameStyle | 'tous'>('tous');
  const [ageFilter, setAgeFilter] = useState(0);
  const [mechanicFilter, setMechanicFilter] = useState<GameMechanic | 'tous'>('tous');
  const [moodFilter, setMoodFilter] = useState<GameMood | 'tous'>('tous');

  const visibleGames = GAMES.filter(
    (game) => styleFilter === 'tous' || game.style === styleFilter,
  )
    // 0 signifie « tout âge » : un jeu 8 ans + convient à un enfant de 8 ans.
    .filter((game) => ageFilter === 0 || game.minAge <= ageFilter)
    .filter(
      (game) =>
        mechanicFilter === 'tous' || game.mechanics.includes(mechanicFilter),
    )
    .filter((game) => moodFilter === 'tous' || game.moods.includes(moodFilter))
    .sort(
      (a, b) =>
        relevanceScore(b, config) - relevanceScore(a, config) || b.rating - a.rating,
    );

  const sponsored = pickSponsored(visibleGames, config);
  const organicGames = sponsored
    ? visibleGames.filter((game) => game.id !== sponsored.id)
    : visibleGames;
  useTrackOnce(sponsored ? { type: 'sponsor_view', gameId: sponsored.id } : null);

  const handleOpenGame = (gameId: string): void => {
    navigate(`/app/jeu/${gameId}`, { state: { config } });
  };

  const renderCard = (game: BoardGame, isSponsored = false) => (
    <li key={game.id}>
      <button
        className={`game-card${isSponsored ? ' game-card--sponsored' : ''}`}
        type="button"
        onClick={() => {
          if (isSponsored) track({ type: 'sponsor_click', gameId: game.id });
          handleOpenGame(game.id);
        }}
      >
        <GameCover game={game} />
        <span className="game-card__body">
          <span className="game-card__top">
            <span className="game-card__title">{game.title}</span>
            <span className="game-card__score">{formatRating(game.rating)}</span>
          </span>
          {isSponsored && <span className="paid-label">Sponsorisé</span>}
          <span className="game-card__blurb">{game.blurb}</span>
          <span className="badge">{game.socialProof}</span>
          <span className="game-card__meta">
            {formatDuration(game.duration)} · {playersLabel(game)} · {game.minAge} ans +
          </span>
        </span>
      </button>
    </li>
  );

  return (
    <section className="results results--wide">
      <p className="eyebrow">Étape 2 / 3</p>
      <h1 className="setup__title">Pour vous</h1>

      <div className="results__recap" aria-label="Configuration du groupe">
        <span className="results__recap-label">Configuration</span>
        <p className="results__recap-value">{groupConfigLabel(config)}</p>
      </div>

      <div className="results__filters">
        <ChipGroup
          id="style"
          label="Style de jeu"
          options={STYLE_FILTER_OPTIONS}
          value={styleFilter}
          onChange={setStyleFilter}
        />
        <ChipGroup
          id="mood"
          label="Ambiance"
          options={[{ value: 'tous' as const, label: 'Toutes' }, ...MOOD_FILTER_OPTIONS]}
          value={moodFilter}
          onChange={setMoodFilter}
        />
        <ChipGroup
          id="mechanic"
          label="Mécanique"
          options={[{ value: 'tous' as const, label: 'Toutes' }, ...MECHANIC_FILTER_OPTIONS]}
          value={mechanicFilter}
          onChange={setMechanicFilter}
        />
        <ChipGroup
          id="age"
          label="Âge"
          options={AGE_FILTER_OPTIONS}
          value={ageFilter}
          onChange={setAgeFilter}
        />
      </div>

      {visibleGames.length === 0 ? (
        <div className="results__empty">
          <p>Aucun jeu pour ce filtre.</p>
          <p>
            Ôtez le filtre ou ajustez le groupe : la base s’étoffe à la bêta, avec les
            fiches de la communauté.
          </p>
        </div>
      ) : (
        <ul className="results__grid">
          {sponsored && renderCard(sponsored, true)}
          {organicGames.slice(0, AD_POSITION).map((game) => renderCard(game))}
          {!premium && organicGames.length > AD_POSITION && (
            <li>
              <AdSlot />
            </li>
          )}
          {organicGames.slice(AD_POSITION).map((game) => renderCard(game))}
        </ul>
      )}

      <Link className="btn btn--ghost" to="/app">
        Modifier le groupe
      </Link>
    </section>
  );
}
