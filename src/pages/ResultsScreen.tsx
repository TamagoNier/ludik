import { Link, useLocation } from 'react-router';
import { DEFAULT_GROUP_CONFIG, groupConfigLabel, type GroupConfig } from '../types/group';

interface LocationState {
  config: GroupConfig;
}

/** Écran 2 — « Pour vous » : amorce avec le rappel de la configuration du groupe. */
export default function ResultsScreen() {
  const location = useLocation();
  const config = (location.state as LocationState | null)?.config ?? DEFAULT_GROUP_CONFIG;

  return (
    <section className="results">
      <p className="eyebrow">Étape 2 / 3</p>
      <h1 className="setup__title">Pour vous</h1>

      <div className="results__recap" aria-label="Configuration du groupe">
        <span className="results__recap-label">Configuration</span>
        <p className="results__recap-value">{groupConfigLabel(config)}</p>
      </div>

      <div className="results__stub">
        <p>
          Le classement des jeux pour ce groupe arrive ici : cartes classées par
          pertinence, preuve sociale contextuelle (« Top à 6 débutants »), filtres
          secondaires discrets.
        </p>
        <p className="results__note">Étape 2 en construction.</p>
      </div>

      <Link className="btn btn--ghost" to="/app">
        Modifier le groupe
      </Link>
    </section>
  );
}
