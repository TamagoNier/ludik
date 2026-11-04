import { Link } from 'react-router';
import { useAppState } from '../state/appState';
import { GAMES } from '../data/games';
import { formatDuration } from '../types/group';
import { formatRating, playersLabel } from '../types/game';
import { LIST_KEYS, LIST_LABELS, type ListKey } from '../types/lists';

const EMPTY_TEXTS: Record<ListKey, string> = {
  envie: 'Aucun jeu marqué « envie de jouer » pour l’instant.',
  joue: 'Aucune partie enregistrée : marque un jeu « déjà joué » après la soirée.',
  collection: 'Ta collection est vide pour l’instant.',
};

/** Écran « Mes listes » (F06) — envie de jouer, déjà joué, collection. */
export default function ListsScreen() {
  const { lists, toggleList, config } = useAppState();
  // Ids de listes d'abord, base ensuite : une liste sans fiche reste visible.
  const byId = new Map(GAMES.map((game) => [game.id, game]));

  return (
    <section className="listes">
      <p className="eyebrow">Mes listes</p>
      <h1 className="setup__title">Tes jeux</h1>
      <p className="setup__lead">
        Ce que tu prépares, ce que tu as joué, ce qui est dans ta collection.
        Chaque vue reste à jour depuis la fiche d’un jeu.
      </p>

      {LIST_KEYS.map((list) => {
        const games = (lists[list] ?? [])
          .map((id) => byId.get(id))
          .filter((game) => game !== undefined);
        return (
          <div className="listes__group" key={list}>
            <h2 className="game__section-title">{LIST_LABELS[list]}</h2>
            {games.length === 0 ? (
              <div className="results__empty">
                <p>{EMPTY_TEXTS[list]}</p>
                <Link className="listes__cta" to="/app/resultats" state={{ config }}>
                  Aller aux résultats
                </Link>
              </div>
            ) : (
              <ul className="results__grid">
                {games.map((game) => (
                  <li key={game.id}>
                    <article className="game-card">
                      <Link
                        className="game-card__main"
                        to={`/app/jeu/${game.id}`}
                        state={{ config }}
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
                            <span className="game-card__score">
                              {formatRating(game.rating)}
                            </span>
                          </span>
                          <span className="game-card__meta">
                            {formatDuration(game.duration)} · {playersLabel(game)}
                          </span>
                        </span>
                      </Link>
                      <button
                        className="listes__remove"
                        type="button"
                        aria-label={`Retirer ${game.title} de la liste ${LIST_LABELS[list]}`}
                        onClick={() => toggleList(list, game.id)}
                      >
                        <span aria-hidden="true">×</span>
                      </button>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}

      <Link className="btn btn--ghost" to="/app">
        Vers l’écran de recherche
      </Link>
    </section>
  );
}
