import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router';
import { Pencil, Trash2 } from 'lucide-react';
import { useAppState } from '../state/appState';
import { GAMES } from '../data/games';
import { formatDuration } from '../types/group';
import { formatRating, playersLabel } from '../types/game';
import { useLists, type GameList } from '../state/lists';
import GameCover from '../components/app/GameCover';

const BY_ID = new Map(GAMES.map((game) => [game.id, game]));

/**
 * "Mes listes": every account starts with a single "Favoris" list and can
 * create its own lists, then fill them from a game page.
 */
export default function ListsScreen() {
  const { config } = useAppState();
  const { lists, error, toggleGame, create, rename, remove } = useLists();
  const [newName, setNewName] = useState('');

  const handleCreate = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    if (await create(name)) setNewName('');
  };

  return (
    <section className="listes">
      <p className="eyebrow">Mes listes</p>
      <h1 className="setup__title">Tes jeux</h1>
      <p className="setup__lead">
        Tes favoris, et autant de listes que tu veux : soirée du vendredi, à
        acheter, à tester en ludothèque… Ajoute des jeux depuis leur fiche.
      </p>

      {error && (
        <p className="report__error" role="alert">
          {error}
        </p>
      )}

      {lists === null && !error && <p className="setup__lead">Chargement de tes listes…</p>}

      {lists?.map((list) => (
        <ListGroup
          key={list.id}
          list={list}
          config={config}
          onRemoveGame={(gameId) => void toggleGame(list.id, gameId)}
          onRename={(name) => void rename(list.id, name)}
          onDelete={() => void remove(list.id)}
        />
      ))}

      {lists !== null && (
        <form className="listes__create" onSubmit={(event) => void handleCreate(event)}>
          <div className="field">
            <label className="field__label" htmlFor="new-list-name">
              Nouvelle liste
            </label>
            <div className="listes__create-row">
              <input
                id="new-list-name"
                className="publish__input"
                type="text"
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
                placeholder="Ex. Soirées du vendredi"
                maxLength={40}
                required
              />
              <button className="btn btn--ghost" type="submit">
                Créer
              </button>
            </div>
          </div>
        </form>
      )}

      <Link className="btn btn--ghost" to="/app">
        Vers l’écran de recherche
      </Link>
    </section>
  );
}

interface ListGroupProps {
  list: GameList;
  config: ReturnType<typeof useAppState>['config'];
  onRemoveGame: (gameId: string) => void;
  onRename: (name: string) => void;
  onDelete: () => void;
}

function ListGroup({ list, config, onRemoveGame, onRename, onDelete }: ListGroupProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(list.name);
  const games = list.gameIds
    .map((id) => BY_ID.get(id))
    .filter((game) => game !== undefined);

  const handleRename = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (name.trim()) onRename(name.trim());
    setEditing(false);
  };

  const handleDelete = (): void => {
    if (window.confirm(`Supprimer la liste « ${list.name} » ? Les jeux ne sont pas supprimés.`)) {
      onDelete();
    }
  };

  return (
    <div className="listes__group">
      <div className="listes__head">
        {editing ? (
          <form className="listes__rename" onSubmit={handleRename}>
            <label className="sr-only" htmlFor={`rename-${list.id}`}>
              Nouveau nom de la liste
            </label>
            <input
              id={`rename-${list.id}`}
              className="publish__input"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={40}
              autoFocus
              required
            />
            <button className="btn btn--ghost" type="submit">
              OK
            </button>
          </form>
        ) : (
          <h2 className="game__section-title">
            {list.name} <span className="listes__count">· {games.length}</span>
          </h2>
        )}
        {!list.isDefault && !editing && (
          <div className="listes__tools">
            <button
              className="listes__tool"
              type="button"
              aria-label={`Renommer la liste ${list.name}`}
              onClick={() => setEditing(true)}
            >
              <Pencil size={16} aria-hidden="true" />
            </button>
            <button
              className="listes__tool"
              type="button"
              aria-label={`Supprimer la liste ${list.name}`}
              onClick={handleDelete}
            >
              <Trash2 size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      {games.length === 0 ? (
        <div className="results__empty">
          <p>
            {list.isDefault
              ? 'Aucun favori pour l’instant : ajoute-les depuis la fiche d’un jeu.'
              : 'Liste vide : ajoute des jeux depuis leur fiche.'}
          </p>
          <Link className="listes__cta" to="/app/resultats" state={{ config }}>
            Aller aux résultats
          </Link>
        </div>
      ) : (
        <ul className="results__grid">
          {games.map((game) => (
            <li key={game.id}>
              <article className="game-card">
                <Link className="game-card__main" to={`/app/jeu/${game.id}`} state={{ config }}>
                  <GameCover game={game} />
                  <span className="game-card__body">
                    <span className="game-card__top">
                      <span className="game-card__title">{game.title}</span>
                      <span className="game-card__score">{formatRating(game.rating)}</span>
                    </span>
                    <span className="game-card__meta">
                      {formatDuration(game.duration)} · {playersLabel(game)}
                    </span>
                  </span>
                </Link>
                <button
                  className="listes__remove"
                  type="button"
                  aria-label={`Retirer ${game.title} de la liste ${list.name}`}
                  onClick={() => onRemoveGame(game.id)}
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
}
