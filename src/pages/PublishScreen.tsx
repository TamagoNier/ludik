import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams } from 'react-router';
import ChipGroup from '../components/app/ChipGroup';
import {
  PUBLISHED_RULE_KIND_LABELS,
  type PublishedRule,
  type PublishedRuleKind,
} from '../types/game';
import { GAMES } from '../data/games';
import { useAuth } from '../state/authContext';
import { ApiError, postRule } from '../lib/api';

const KIND_CHIP_OPTIONS: Array<{ value: PublishedRuleKind; label: string }> = [
  { value: 'simplifie', label: 'Simplifiée' },
  { value: 'coop', label: 'Coop' },
  { value: 'reequilibre', label: 'Rééquilibrée' },
  { value: 'maison', label: 'Maison' },
];

const ALPHABETICAL_GAMES = [...GAMES].sort((a, b) => a.title.localeCompare(b.title, 'fr'));

/**
 * Écran « Publier une règle » (F05) — éditeur simple : type, titre, texte,
 * crédit. Maquette : la soumission reste locale, la modération (F07) la traitera.
 */
export default function PublishScreen() {
  const { gameId } = useParams<{ gameId?: string }>();
  const { user } = useAuth();
  const defaultGame = ALPHABETICAL_GAMES.find((game) => game.id === gameId);

  const [selectedGameId, setSelectedGameId] = useState(defaultGame?.id ?? '');
  const [kind, setKind] = useState<PublishedRuleKind>('simplifie');
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [published, setPublished] = useState<PublishedRule | null>(null);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  const selectedGame = ALPHABETICAL_GAMES.find((game) => game.id === selectedGameId);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (!selectedGame) return;
    const lines = text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const body = kind === 'simplifie' ? lines : [text.trim()];
    setSending(true);
    setError('');
    try {
      await postRule(selectedGame.id, { kind, title: title.trim(), body });
      setPublished({
        kind,
        title: title.trim(),
        text: body,
        credit: `@${user?.pseudo ?? ''}`,
      });
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="publish">
      <p className="eyebrow">Communauté</p>
      <h1 className="setup__title">Publier une règle</h1>
      <p className="setup__lead">
        Une version courte ou une variante du jeu que tu connais. Ton pseudo reste
        attaché, tu crédites comme tout le monde.
      </p>

      {published && selectedGame ? (
        <PublishedPreview
          rule={published}
          gameTitle={selectedGame.title}
          onReset={() => {
            setPublished(null);
            setTitle('');
            setText('');
          }}
        />
      ) : (
        <form className="publish__form" onSubmit={(event) => void handleSubmit(event)}>
          <div className="field">
            <label className="field__label" htmlFor="publish-game">
              Jeu
            </label>
            <select
              id="publish-game"
              className="publish__input"
              value={selectedGameId}
              onChange={(event) => setSelectedGameId(event.target.value)}
              required
            >
              <option value="" disabled>
                Choisis un jeu
              </option>
              {ALPHABETICAL_GAMES.map((game) => (
                <option key={game.id} value={game.id}>
                  {game.title}
                </option>
              ))}
            </select>
          </div>

          <ChipGroup
            id="publish-kind"
            label="Type de règle"
            options={KIND_CHIP_OPTIONS}
            value={kind}
            onChange={setKind}
          />

          <div className="field">
            <label className="field__label" htmlFor="publish-title">
              Titre
            </label>
            <input
              id="publish-title"
              className="publish__input"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ex. Variante à deux, Monte rapide…"
              maxLength={60}
              required
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="publish-text">
              {kind === 'simplifie' ? 'Étapes — une par ligne' : 'Résumé'}
            </label>
            {kind === 'simplifie' && (
              <span className="publish__hint" id="publish-text-hint">
                Une ligne = une étape numérotée à l’affichage.
              </span>
            )}
            <textarea
              id="publish-text"
              className="publish__input publish__input--area"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={kind === 'simplifie' ? 5 : 3}
              aria-describedby={kind === 'simplifie' ? 'publish-text-hint' : undefined}
              placeholder={
                kind === 'simplifie'
                  ? 'Tirez une carte et posez-la devant vous.\nOn passe une main au joueur suivant…'
                  : 'Ce qui change : tout le monde joue en équipe, on compte les points ensemble…'
              }
              required
            />
          </div>

          <p className="publish__hint">
            Publiée en tant que{' '}
            <span className="game__review-author">@{user?.pseudo}</span>
          </p>

          <div className="setup__actions">
            {error && (
              <p className="report__error" role="alert">
                {error}
              </p>
            )}
            <button className="btn btn--braise setup__submit" type="submit" disabled={sending}>
              Publier la règle
            </button>
            <p className="setup__recap">
              Publiée tout de suite dans l’onglet du jeu. Chacun peut la signaler à
              la modération.
            </p>
            {selectedGame && (
              <Link className="setup__back" to={`/app/regles/${selectedGame.id}`}>
                Revenir aux règles de {selectedGame.title}
              </Link>
            )}
          </div>
        </form>
      )}
    </section>
  );
}

function PublishedPreview({
  rule,
  gameTitle,
  onReset,
}: {
  rule: PublishedRule;
  gameTitle: string;
  onReset: () => void;
}) {
  return (
    <article className="publish__panel">
      <p className="publish__badge">{PUBLISHED_RULE_KIND_LABELS[rule.kind]}</p>
      <h2 className="publish__panel-title">{rule.title}</h2>
      <p className="rules__credit">
        par {rule.credit} · {gameTitle}
      </p>
      {rule.kind === 'simplifie' ? (
        <ol className="rules__steps">
          {rule.text.map((block, index) => (
            <li key={index}>{block}</li>
          ))}
        </ol>
      ) : (
        <p className="publish__summary">{rule.text[0]}</p>
      )}
      <p className="rules__disclaimer">
        Publiée dans l’onglet du jeu. Si quelqu’un la signale, la modération la
        relira.
      </p>
      <div className="rules__action">
        <button className="btn btn--ghost" type="button" onClick={onReset}>
          Publier une autre règle
        </button>
        <Link className="setup__back" to="/app">
          Revenir à l’accueil
        </Link>
      </div>
    </article>
  );
}
