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
  const defaultGame = ALPHABETICAL_GAMES.find((game) => game.id === gameId);

  const [selectedGameId, setSelectedGameId] = useState(defaultGame?.id ?? '');
  const [kind, setKind] = useState<PublishedRuleKind>('simplifie');
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [credit, setCredit] = useState('');
  const [published, setPublished] = useState<PublishedRule | null>(null);

  const selectedGame = ALPHABETICAL_GAMES.find((game) => game.id === selectedGameId);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!selectedGame) return;
    const lines = text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    setPublished({
      kind,
      title: title.trim(),
      text: kind === 'simplifie' ? lines : [text.trim()],
      credit:
        credit.startsWith('@') ? `@${credit.slice(1).trim()}` : `@${credit.trim()}`,
    });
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
        <form className="publish__form" onSubmit={handleSubmit}>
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

          <div className="field">
            <label className="field__label" htmlFor="publish-credit">
              Pseudo communautaire
            </label>
            <input
              id="publish-credit"
              className="publish__input"
              type="text"
              value={credit}
              onChange={(event) => setCredit(event.target.value)}
              placeholder="clem_ludo"
              maxLength={24}
              required
            />
          </div>

          <div className="setup__actions">
            <button className="btn btn--braise setup__submit" type="submit">
              Publier la règle
            </button>
            <p className="setup__recap">
              Soumise à la modération, puis affichée dans l’onglet du jeu.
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
        Reçue par la modération : contrôle des tags et du ton, puis entrée dans
        l’onglet du jeu. Tu pourras soumettre une autre règle ensuite.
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
