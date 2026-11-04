import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import ChipGroup from '../components/app/ChipGroup';
import { useAppState } from '../state/appState';
import {
  DURATION_CHIP_OPTIONS,
  LEVEL_CHIP_OPTIONS,
  PLAYER_CHIP_OPTIONS,
  groupConfigLabel,
  type GroupConfig,
} from '../types/group';

/** Écran 1 — « Qui est là ? » : trois réglages, une seule action Braise. */
export default function SetupScreen() {
  const navigate = useNavigate();
  const { config: storedConfig, setConfig, preferences } = useAppState();
  // L'écran édite en local ; le store n'est mis à jour qu'à l'action principale.
  const [config, setLocalConfig] = useState<GroupConfig>(storedConfig);

  const handleFindGame = (): void => {
    setConfig(config); // persisté au store : les écrans suivants survivent au refresh
    navigate('/app/resultats', { state: { config } });
  };

  return (
    <section className="setup">
      <p className="eyebrow">Étape 1 / 3</p>
      <h1 className="setup__title">Qui est là ?</h1>
      <p className="setup__lead">
        Trois réglages, dix secondes. On s’occupe de trouver le jeu.
      </p>

      <div className="setup__form">
        <ChipGroup
          id="players"
          label="Joueurs"
          options={PLAYER_CHIP_OPTIONS}
          value={config.players}
          onChange={(players) => setLocalConfig((prev) => ({ ...prev, players }))}
        />
        <ChipGroup
          id="level"
          label="Niveau"
          options={LEVEL_CHIP_OPTIONS}
          value={config.level}
          onChange={(level) => setLocalConfig((prev) => ({ ...prev, level }))}
        />
        <ChipGroup
          id="duration"
          label="Temps"
          options={DURATION_CHIP_OPTIONS}
          value={config.duration}
          onChange={(duration) => setLocalConfig((prev) => ({ ...prev, duration }))}
        />
      </div>

      <div className="setup__actions">
        <button
          className="btn btn--braise setup__submit"
          type="button"
          onClick={handleFindGame}
        >
          Trouver un jeu
          <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
        </button>
        <p className="setup__recap">Configuration : {groupConfigLabel(config)}</p>
        {!preferences.done ? (
          <Link className="setup__back" to="/app/onboarding">
            Personnaliser tes goûts (2 min)
          </Link>
        ) : (
          <p className="setup__recap">
            Goûts enregistrés : {preferences.tags.length} tag
            {preferences.tags.length > 1 ? 's' : ''} · {preferences.favorites.length}{' '}
            favori{preferences.favorites.length > 1 ? 's' : ''} (
            <Link to="/app/onboarding">modifier</Link>)
          </p>
        )}
        <Link className="setup__back" to="/">
          Retour à la présentation
        </Link>
      </div>
    </section>
  );
}
