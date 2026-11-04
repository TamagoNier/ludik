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

interface LocationState {
  config: GroupConfig;
}

/** Écran 2 — « Pour vous » : jeux classés pour la configuration du groupe. */
export default function ResultsScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  // Le store est la source ; le state de navigation garde les deep-links (D010).
  const store = useAppState();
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

  const handleOpenGame = (gameId: string): void => {
    navigate(`/app/jeu/${gameId}`, { state: { config } });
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
