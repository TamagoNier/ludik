import { Link } from 'react-router';
import { useAppState } from '../state/appState';
import { GAMES } from '../data/games';
import { formatRating, type GameReview } from '../types/game';
import { groupConfigLabel } from '../types/group';

/**
 * Écran « Modération » (F07) — file locale des avis soumis depuis les fiches.
 * Le POC ferme la boucle : valider publie dans la fiche, rejeter retire.
 * Les signalements et la validation des tags viendront avec l'API (D011).
 */
export default function ModerationScreen() {
  const { pendingReviews, moderatePendingReview, config } = useAppState();
  const byId = new Map(GAMES.map((game) => [game.id, game]));

  const entries: Array<{ gameId: string; index: number; review: GameReview }> =
    Object.entries(pendingReviews).flatMap(([gameId, reviews]) =>
      reviews.map((review, index) => ({ gameId, index, review })),
    );

  const approveAll = (): void => {
    const queue = [...entries];
    while (queue.length > 0) {
      const entry = queue[0];
      moderatePendingReview(entry.gameId, entry.index, true);
      // Le retrait décale les indices du même jeu : le filtre porte sur le
      // couple (jeu, position) — jamais sur l'index seul, qui se recoupe
      // entre jeux.
      const remaining = queue
        .filter(
          (candidate) =>
            !(
              candidate.gameId === entry.gameId &&
              candidate.index === entry.index
            ),
        )
        .map((candidate) =>
          candidate.gameId === entry.gameId
            ? { ...candidate, index: candidate.index - 1 }
            : candidate,
        );
      queue.splice(0, queue.length, ...remaining);
    }
  };

  return (
    <section className="moderation">
      <p className="eyebrow">Modération</p>
      <h1 className="setup__title">File de traitement</h1>
      <p className="setup__lead">
        {entries.length === 0
          ? 'La file est vide. Les avis envoyés depuis une fiche arrivent ici.'
          : `${entries.length} avis en attente de décision.`}
      </p>

      {entries.length === 0 ? (
        <div className="results__empty">
          <p>
            Pour alimenter la file : donne un avis sur une fiche jeu, puis reviens
            le traiter ici.
          </p>
          <Link className="listes__cta" to="/app/resultats" state={{ config }}>
            Aller aux résultats
          </Link>
        </div>
      ) : (
        <ul className="moderation__queue">
          {entries.map((entry) => {
            const game = byId.get(entry.gameId);
            return (
              <li
                className="game__review moderation__item"
                key={`${entry.gameId}-${entry.index}`}
              >
                <div className="game__review-top">
                  <span className="game__review-config">
                    {game ? (
                      <Link
                        className="moderation__game"
                        to={`/app/jeu/${entry.gameId}`}
                        state={{ config }}
                      >
                        {game.title}
                      </Link>
                    ) : (
                      entry.gameId
                    )}
                  </span>
                  <span className="game-card__score">
                    {formatRating(entry.review.rating)} / 10
                  </span>
                </div>
                <p className="moderation__context">
                  {groupConfigLabel(entry.review.config)}
                </p>
                <p className="game__review-comment">{entry.review.comment}</p>
                <p className="game__review-author">par {entry.review.author}</p>
                <div className="moderation__actions">
                  <button
                    className="btn btn--ghost"
                    type="button"
                    onClick={() =>
                      moderatePendingReview(entry.gameId, entry.index, true)
                    }
                  >
                    Valider
                  </button>
                  <button
                    className="btn btn--ghost"
                    type="button"
                    onClick={() =>
                      moderatePendingReview(entry.gameId, entry.index, false)
                    }
                  >
                    Rejeter
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {entries.length > 0 && (
        <button className="btn btn--ghost" type="button" onClick={approveAll}>
          Tout valider
        </button>
      )}
    </section>
  );
}
