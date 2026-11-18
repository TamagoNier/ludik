import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import ChipGroup from '../components/app/ChipGroup';
import {
  formatRating,
  playersLabel,
  reviewMatches,
  MECHANIC_FILTER_OPTIONS,
  MOOD_FILTER_OPTIONS,
} from '../types/game';
import {
  DURATION_CHIP_OPTIONS,
  LEVEL_CHIP_OPTIONS,
  PLAYER_CHIP_OPTIONS,
  formatDuration,
  groupConfigLabel,
  type GroupConfig,
} from '../types/group';
import { containsGame, useLists } from '../state/lists';
import { GAMES } from '../data/games';
import { useAppState } from '../state/appState';
import { useAuth } from '../state/authContext';
import ReportButton from '../components/app/ReportButton';
import { ApiError, fetchReviews, postReview, type ApiReview } from '../lib/api';
import type { GameReview } from '../types/game';
import type { GroupConfig as Config } from '../types/group';
import GameCover from '../components/app/GameCover';
import WhereToBuy from '../components/app/WhereToBuy';

function fromApi(review: ApiReview): GameReview {
  return {
    id: review.id,
    authorId: review.author.id,
    author: `@${review.author.pseudo}`,
    rating: review.rating,
    comment: review.comment,
    config: {
      players: review.config.players,
      level: review.config.level as Config['level'],
      duration: review.config.duration as Config['duration'],
    },
  };
}

/** Notes de 1 à 10, sans demi-point : court et sans erreur de saisie. */
const RATING_OPTIONS = Array.from({ length: 10 }, (_, index) => 10 - index);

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
  // Le store est la source ; le state de navigation garde les deep-links (D010).
  const store = useAppState();
  const { user } = useAuth();
  const config = (location.state as LocationState | null)?.config ?? store.config;
  const game = GAMES.find((candidate) => candidate.id === gameId);
  // Posts are published at once; moderation only sees reported ones.
  const [apiReviews, setApiReviews] = useState<GameReview[]>([]);
  const [loadError, setLoadError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  // Bumped after a post so the list reloads from the API.
  const [version, setVersion] = useState(0);
  const gameKey = game?.id;
  useEffect(() => {
    if (!gameKey) return;
    let cancelled = false;
    fetchReviews(gameKey)
      .then((rows) => {
        if (cancelled) return;
        setApiReviews(rows.map(fromApi));
        setLoadError('');
      })
      .catch((caught: unknown) => {
        if (cancelled) return;
        setLoadError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.');
      });
    return () => {
      cancelled = true;
    };
  }, [gameKey, version]);
  const reviews = apiReviews;
  // Les avis qui correspondent au groupe passent devant, puis par note.
  const orderedReviews = config
    ? [
        ...reviews.filter((review) => reviewMatches(review, config)),
        ...reviews.filter((review) => !reviewMatches(review, config)),
      ]
    : reviews;

  const [showForm, setShowForm] = useState(false);
  // Pré-rempli avec la configuration du groupe : l'avis est ancré sur la partie (F04).
  const [formPlayers, setFormPlayers] = useState(config.players);
  const [formLevel, setFormLevel] = useState(config.level);
  const [formDuration, setFormDuration] = useState(config.duration);
  const [formRating, setFormRating] = useState('8');
  const [formComment, setFormComment] = useState('');
  const lists = useLists();

  const handleSubmitReview = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (!game) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      await postReview(game.id, {
        players: formPlayers,
        level: formLevel,
        duration: formDuration,
        rating: Number(formRating),
        comment: formComment.trim(),
      });
      setShowForm(false);
      setFormComment('');
      setVersion((value) => value + 1);
    } catch (caught) {
      setSubmitError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.');
    } finally {
      setSubmitting(false);
    }
  };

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
        <GameCover game={game} size="large" />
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
        <h2 className="game__section-title">Tes listes</h2>
        <div className="chips game__chips" role="group" aria-label="Listes personnelles">
          {lists.lists?.map((list) => {
            const active = containsGame(list, game.id);
            return (
              <button
                className={`choice${active ? ' choice--on' : ''}`}
                type="button"
                key={list.id}
                aria-pressed={active}
                onClick={() => void lists.toggleGame(list.id, game.id)}
              >
                {list.name}
              </button>
            );
          })}
          <Link className="listes__cta game__lists-manage" to="/app/listes">
            Créer une liste
          </Link>
        </div>
        {lists.error && (
          <p className="report__error" role="alert">
            {lists.error}
          </p>
        )}
      </div>

      <WhereToBuy gameId={game.id} />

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
                key={review.id ?? `${review.author}-${review.config.players}-${review.config.level}`}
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
                <div className="game__review-bottom">
                  <p className="game__review-author">par {review.author}</p>
                  {review.id && review.authorId !== user?.id && (
                    <ReportButton targetType="review" targetId={review.id} />
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        {loadError && (
          <p className="report__error" role="alert">
            Avis indisponibles : {loadError}
          </p>
        )}
        {showForm ? (
          <form
            className="game__form"
            onSubmit={(event) => void handleSubmitReview(event)}
          >
            <ChipGroup
              id="review-players"
              label="Joueurs"
              options={PLAYER_CHIP_OPTIONS}
              value={formPlayers}
              onChange={setFormPlayers}
            />
            <ChipGroup
              id="review-level"
              label="Niveau"
              options={LEVEL_CHIP_OPTIONS}
              value={formLevel}
              onChange={setFormLevel}
            />
            <ChipGroup
              id="review-duration"
              label="Temps"
              options={DURATION_CHIP_OPTIONS}
              value={formDuration}
              onChange={setFormDuration}
            />
            <div className="field">
              <label className="field__label" htmlFor="review-rating">
                Ta note sur 10
              </label>
              <select
                id="review-rating"
                className="publish__input"
                value={formRating}
                onChange={(event) => setFormRating(event.target.value)}
                required
              >
                {RATING_OPTIONS.map((rating) => (
                  <option key={rating} value={rating}>
                    {rating} / 10
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="review-comment">
                Ton avis — une phrase utile
              </label>
              <textarea
                id="review-comment"
                className="publish__input publish__input--area"
                value={formComment}
                onChange={(event) => setFormComment(event.target.value)}
                rows={3}
                maxLength={280}
                placeholder="Ce qui a fonctionné (ou non) pour cette configuration précise."
                required
              />
            </div>
            <p className="publish__hint">
              Publié en tant que{' '}
              <span className="game__review-author">@{user?.pseudo}</span>
            </p>
            {submitError && (
              <p className="report__error" role="alert">
                {submitError}
              </p>
            )}
            <button className="btn btn--ghost" type="submit" disabled={submitting}>
              Publier l’avis
            </button>
          </form>
        ) : (
          <button
            className="btn btn--ghost"
            type="button"
            onClick={() => setShowForm(true)}
          >
            Donner ton avis
          </button>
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
