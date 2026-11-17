import { useState } from 'react';
import { useNavigate } from 'react-router';
import { GAMES } from '../data/games';
import { useAppState, type PreferenceTag } from '../state/appState';
import { useLists } from '../state/lists';
import { PREFERENCE_TAG_OPTIONS, formatRating } from '../types/game';
import GameCover from '../components/app/GameCover';

const MAX_TAGS = 3;
const MAX_FAVORITES = 3;

const TAG_OPTIONS: Array<{ value: PreferenceTag; label: string }> = PREFERENCE_TAG_OPTIONS;

interface PreferenceChip {
  value: PreferenceTag;
  label: string;
}

/** Onboarding (F03) : 3 tags d'intérêt puis 3 jeux favoris, sans email. */
export default function OnboardingScreen() {
  const navigate = useNavigate();
  const { savePreferences } = useAppState();
  const { lists, addGame } = useLists();
  const [step, setStep] = useState<'tags' | 'favoris'>('tags');
  const [tags, setTags] = useState<PreferenceChip[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleTag = (option: PreferenceChip): void => {
    setTags((prev) =>
      prev.some((tag) => tag.value === option.value)
        ? prev.filter((tag) => tag.value !== option.value)
        : prev.length < MAX_TAGS
          ? [...prev, option]
          : prev,
    );
  };

  const toggleFavorite = (gameId: string): void => {
    setFavorites((prev) =>
      prev.includes(gameId)
        ? prev.filter((id) => id !== gameId)
        : prev.length < MAX_FAVORITES
          ? [...prev, gameId]
          : prev,
    );
  };

  const handleFinish = async (): Promise<void> => {
    savePreferences({
      tags: tags.map((tag) => tag.value),
      favorites: [...favorites],
      done: true,
    });
    // The picked games also land in the account's "Favoris" list.
    const favoris = lists?.find((list) => list.isDefault);
    if (favoris) {
      for (const gameId of favorites) await addGame(favoris.id, gameId);
    }
    navigate('/app');
  };

  if (step === 'tags') {
    return (
      <section className="onboarding">
        <p className="eyebrow">Bienvenue · 1 / 2</p>
        <h1 className="setup__title">Tes goûts</h1>
        <p className="setup__lead">
          Jusqu’à {MAX_TAGS} ambiance de jeux que tu cherches le plus. On les utilisera
          pour classer les fiches et les avis.
        </p>
        <div className="chips onboarding__tags" role="group" aria-label="Tags d’intérêt">
          {TAG_OPTIONS.map((option) => {
            const selected = tags.some((tag) => tag.value === option.value);
            return (
              <button
                className={`choice${selected ? ' choice--on' : ''}`}
                type="button"
                key={option.value}
                aria-pressed={selected}
                onClick={() => toggleTag(option)}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <div className="setup__actions">
          <button
            className="btn btn--braise setup__submit"
            type="button"
            disabled={tags.length === 0}
            onClick={() => setStep('favoris')}
          >
            {tags.length === 0 ? 'Choisis au moins un tag' : 'Continuer'}
          </button>
          <button
            className="setup__back"
            type="button"
            onClick={() => void handleFinish()}
          >
            Passer l’onboarding
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="onboarding">
      <p className="eyebrow">Bienvenue · 2 / 2</p>
      <h1 className="setup__title">Tes jeux de référence</h1>
      <p className="setup__lead">
        Jusqu’à {MAX_FAVORITES} jeux que tu connais bien — on s’en servira pour te proposer
        du proche. Sans compte, sans email : tout reste sur ton appareil.
      </p>
      <div className="onboarding__progress" aria-live="polite">
        {favorites.length} / {MAX_FAVORITES}
      </div>
      <ul className="results__grid onboarding__games" aria-label="Choisis tes jeux favoris">
        {GAMES.map((game) => {
          const selected = favorites.includes(game.id);
          return (
            <li key={game.id}>
              <button
                className={`game-card${selected ? ' game-card--on' : ''}`}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleFavorite(game.id)}
              >
                <GameCover game={game} />
                <span className="game-card__body">
                  <span className="game-card__top">
                    <span className="game-card__title">{game.title}</span>
                    <span className="game-card__score">{formatRating(game.rating)}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="setup__actions">
        <button
          className="btn btn--braise setup__submit"
          type="button"
          disabled={favorites.length === 0}
          onClick={() => void handleFinish()}
        >
          {favorites.length === 0 ? 'Choisis au moins un jeu' : 'Terminer'}
        </button>
        <button className="setup__back" type="button" onClick={() => setStep('tags')}>
          Revenir aux tags
        </button>
      </div>
    </section>
  );
}

