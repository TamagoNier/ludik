import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import ChipGroup from '../components/app/ChipGroup';
import { formatDuration, DEFAULT_GROUP_CONFIG, groupConfigLabel, type GroupConfig } from '../types/group';
import {
  AGE_FILTER_OPTIONS,
  STYLE_FILTER_OPTIONS,
  formatRating,
  playersLabel,
  relevanceScore,
} from '../types/game';
import { GAMES } from '../data/games';

interface LocationState {
  config: GroupConfig;
}

/** Écran 2 — « Pour vous » : jeux classés pour la configuration du groupe. */
export default function ResultsScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  const config = (location.state as LocationState | null)?.config ?? DEFAULT_GROUP_CONFIG;
  const [styleFilter, setStyleFilter] = useState('tous');
  const [ageFilter, setAgeFilter] = useState('tous');

  const visibleGames = GAMES.filter(
    (game) => styleFilter === 'tous' || game.style === styleFilter,
  )
    .filter((game) => ageFilter === 'tous' || game.minAge <= Number(ageFilter))
    .sort(
      (a, b) =>
        relevanceScore(b, config) - relevanceScore(a, config) || b.rating - a.rating,
    );

  const handleOpenGame = (gameId: string): void => {
    navigate(`/app/regles/${gameId}`, { state: { config } });
  };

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
          {visibleGames.map((game) => (
            <li key={game.id}>
              <button
                className="game-card"
                type="button"
                onClick={() => handleOpenGame(game.id)}
              >
                <span
                  className={`game-card__cover game-card__cover--${game.tone}`}
                  aria-hidden="true"
                >
                  {game.initials}
                </span>
                <span className="game-card__body">
                  <span className="game-card__top">
                    <span className="game-card__title">{game.title}</span>
                    <span className="game-card__score">{formatRating(game.rating)}</span>
                  </span>
                  <span className="game-card__blurb">{game.blurb}</span>
                  <span className="badge">{game.socialProof}</span>
                  <span className="game-card__meta">
                    {formatDuration(game.duration)} · {playersLabel(game)} ·{' '}
                    {game.minAge} ans +
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Link className="btn btn--ghost" to="/app">
        Modifier le groupe
      </Link>
    </section>
  );
}
