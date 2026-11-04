import { Link, useLocation, useNavigate, useParams } from 'react-router';
import {
  formatRating,
  playersLabel,
  reviewMatches,
  MECHANIC_FILTER_OPTIONS,
  MOOD_FILTER_OPTIONS,
} from '../types/game';
import { formatDuration, groupConfigLabel, type GroupConfig } from '../types/group';
import { GAMES } from '../data/games';
import { REVIEWS } from '../data/reviews';

interface LocationState {
  config: GroupConfig;
}

const MECHANIC_LABELS = new Map(
  MECHANIC_FILTER_OPTIONS.map((option) => [option.value, option.label]),
);

const MOOD_LABELS = new Map(
  MOOD_FILTER_OPTIONS.map((option) => [option.value, option.label]),
);

/**
 * Fiche jeu (Must F02/F04/F05) : infos, tags, avis par configuration.
 * L'action Braise mène aux règles — jamais deux boutons Braise par écran.
 */
export default function GameScreen() {
  const { gameId } = useParams<{ gameId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const config = (location.state as LocationState | null)?.config;
  const game = GAMES.find((candidate) => candidate.id === gameId);
  const reviews = game ? (REVIEWS[game.id] ?? []) : [];
  // Les avis qui correspondent au groupe passent devant, puis par note.
  const orderedReviews = config
    ? [
        ...reviews.filter((review) => reviewMatches(review, config)),
        ...reviews.filter((review) => !reviewMatches(review, config)),
      ]
    : reviews;

  if (!game) {
    return (
      <section className="game">
        <p className="eyebrow">Fiche jeu</p>
        <h1 className="setup__title">Jeu introuvable</h1>
        <p className="rules__config">Ce jeu n’est pas encore dans la base d’amorçage.</p>
        <Link className="btn btn--ghost" to="/app">
          Recommencer
        </Link>
      </section>
    );
  }

  return (
    <section className="game">
      <p className="eyebrow">Fiche jeu</p>

      <header className="game__header">
        <span
          className={`game-card__cover game-card__cover--${game.tone}`}
          aria-hidden="true"
        >
          {game.initials}
        </span>
        <div className="game__headline">
          <h1 className="setup__title">{game.title}</h1>
          <p className="game__meta">
            {formatDuration(game.duration)} · {playersLabel(game)} · {game.minAge} ans +{' '}
            · Note {formatRating(game.rating)} / 10
          </p>
        </div>
      </header>

      {config && (
        <p className="game__config">Avis filtrés pour : {groupConfigLabel(config)}</p>
      )}
      <p className="game__blurb">{game.blurb}</p>
      <span className="badge">{game.socialProof}</span>

      <div className="game__section">
        <h2 className="game__section-title">Tags</h2>
        <ul className="game__tags" aria-label="Tags du jeu">
          {game.mechanics.map((mechanic) => (
            <li className="game__tag" key={mechanic}>
              {MECHANIC_LABELS.get(mechanic) ?? mechanic}
            </li>
          ))}
          {game.moods.map((mood) => (
            <li className="game__tag" key={mood}>
              {MOOD_LABELS.get(mood) ?? mood}
            </li>
          ))}
        </ul>
      </div>

      <div className="game__section">
        <h2 className="game__section-title">Avis par configuration</h2>
        {orderedReviews.length === 0 ? (
          <div className="rules__stub">
            <p>
              Pas encore d’avis pour ce jeu : la base s’étoffe à la bêta, les groupes
              similaires au vôtre noteront leurs parties.
            </p>
          </div>
        ) : (
          <ul className="game__reviews">
            {orderedReviews.map((review) => (
              <li
                className="game__review"
                key={`${review.author}-${review.config.players}-${review.config.level}`}
              >
                <div className="game__review-top">
                  <span className="game__review-config">
                    {groupConfigLabel(review.config)}
                  </span>
                  {config && reviewMatches(review, config) && (
                    <span className="game__review-match">Votre groupe</span>
                  )}
                  <span className="game-card__score">
                    {formatRating(review.rating)} / 10
                  </span>
                </div>
                <p className="game__review-comment">{review.comment}</p>
                <p className="game__review-author">par {review.author}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="game__action">
        <button
          className="btn btn--braise"
          type="button"
          onClick={() => navigate(`/app/regles/${game.id}`, { state: { config } })}
        >
          Voir les règles
        </button>
        <Link className="setup__back" to="/app/resultats" state={{ config }}>
          Revenir aux résultats
        </Link>
      </div>
    </section>
  );

}
