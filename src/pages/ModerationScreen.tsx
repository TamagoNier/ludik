import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useAppState } from '../state/appState';
import { GAMES } from '../data/games';
import { formatRating, PUBLISHED_RULE_KIND_LABELS } from '../types/game';
import { groupConfigLabel, type GroupConfig } from '../types/group';
import {
  ApiError,
  fetchModerationQueue,
  moderate,
  type ApiReview,
  type ApiRulePost,
  type ModerationAction,
  type ModerationItem,
} from '../lib/api';

const ACTION_DONE: Record<ModerationAction, string> = {
  dismiss: 'Signalement classé, le message reste en ligne.',
  delete: 'Message supprimé.',
  ban: 'Message supprimé et auteur banni.',
};

const GAME_TITLES = new Map(GAMES.map((game) => [game.id, game.title]));

function isReview(post: ApiReview | ApiRulePost): post is ApiReview {
  return 'comment' in post;
}

/**
 * Moderation queue: posts are published at once, only reported ones land
 * here. The admin keeps the post, deletes it, or deletes it and bans the author.
 */
export default function ModerationScreen() {
  const { config } = useAppState();
  const [items, setItems] = useState<ModerationItem[] | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState<string | null>(null);

  // Bumped after each decision so the queue reloads from the API.
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;
    fetchModerationQueue()
      .then((rows) => {
        if (!cancelled) setItems(rows);
      })
      .catch((caught: unknown) => {
        if (!cancelled) {
          setError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [version]);

  const act = async (item: ModerationItem, action: ModerationAction): Promise<void> => {
    if (
      action === 'ban' &&
      !window.confirm(
        `Bannir @${item.post.author.pseudo} ? Tous ses messages seront supprimés et le compte ne pourra plus se connecter.`,
      )
    ) {
      return;
    }
    setBusy(item.targetId);
    setNotice('');
    try {
      await moderate(item.targetType, item.targetId, action);
      setNotice(ACTION_DONE[action]);
      setVersion((value) => value + 1);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <section className="moderation">
      <p className="eyebrow">Modération</p>
      <h1 className="setup__title">Signalements</h1>
      <p className="setup__lead">
        {items === null
          ? 'Chargement de la file…'
          : items.length === 0
            ? 'Aucun signalement en attente. Les messages sont publiés directement ; seuls ceux signalés par un membre arrivent ici.'
            : `${items.length} message${items.length > 1 ? 's' : ''} signalé${items.length > 1 ? 's' : ''} à traiter.`}
      </p>
      {notice && (
        <p className="moderation__notice" role="status">
          {notice}
        </p>
      )}
      {error && (
        <p className="report__error" role="alert">
          {error}
        </p>
      )}

      {items && items.length > 0 && (
        <ul className="moderation__queue">
          {items.map((item) => {
            const { post } = item;
            const title = GAME_TITLES.get(item.gameId) ?? item.gameId;
            return (
              <li className="game__review moderation__item" key={item.targetId}>
                <div className="game__review-top">
                  <span className="game__review-config">
                    <Link
                      className="moderation__game"
                      to={`/app/${isReview(post) ? 'jeu' : 'regles'}/${item.gameId}`}
                      state={{ config }}
                    >
                      {title}
                    </Link>
                    {' · '}
                    {isReview(post) ? 'Avis' : `Règle ${PUBLISHED_RULE_KIND_LABELS[post.kind]}`}
                  </span>
                  {isReview(post) && (
                    <span className="game-card__score">{formatRating(post.rating)} / 10</span>
                  )}
                </div>
                {isReview(post) ? (
                  <>
                    <p className="moderation__context">
                      {groupConfigLabel({
                        players: post.config.players,
                        level: post.config.level as GroupConfig['level'],
                        duration: post.config.duration as GroupConfig['duration'],
                      })}
                    </p>
                    <p className="game__review-comment">{post.comment}</p>
                  </>
                ) : (
                  <>
                    <p className="game__review-comment">
                      <strong>{post.title}</strong>
                    </p>
                    {post.body.map((line, index) => (
                      <p className="game__review-comment" key={index}>
                        {line}
                      </p>
                    ))}
                  </>
                )}
                <p className="game__review-author">par @{post.author.pseudo}</p>

                <div className="moderation__reports">
                  <p className="moderation__reports-title">
                    {item.reports.length} signalement{item.reports.length > 1 ? 's' : ''}
                  </p>
                  <ul>
                    {item.reports.map((report) => (
                      <li key={report.id}>
                        <span className="game__review-author">@{report.reporter.pseudo}</span>
                        {' : '}
                        {report.reason}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="moderation__actions">
                  <button
                    className="btn btn--ghost"
                    type="button"
                    disabled={busy === item.targetId}
                    onClick={() => void act(item, 'dismiss')}
                  >
                    Garder
                  </button>
                  <button
                    className="btn btn--ghost"
                    type="button"
                    disabled={busy === item.targetId}
                    onClick={() => void act(item, 'delete')}
                  >
                    Supprimer
                  </button>
                  <button
                    className="btn btn--ghost moderation__ban"
                    type="button"
                    disabled={busy === item.targetId}
                    onClick={() => void act(item, 'ban')}
                  >
                    Supprimer et bannir @{post.author.pseudo}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
