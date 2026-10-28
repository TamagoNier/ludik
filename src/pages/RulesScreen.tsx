import { Link, useLocation, useParams } from 'react-router';
import { DEFAULT_GROUP_CONFIG, groupConfigLabel, type GroupConfig } from '../types/group';
import { GAMES } from '../data/games';

interface LocationState {
  config: GroupConfig;
}

/** Écran 3 — « Les règles » : amorce avec les trois onglets prévus au parcours. */
export default function RulesScreen() {
  const { gameId } = useParams<{ gameId: string }>();
  const location = useLocation();
  const config = (location.state as LocationState | null)?.config ?? DEFAULT_GROUP_CONFIG;
  const game = GAMES.find((candidate) => candidate.id === gameId);

  if (!game) {
    return (
      <section className="rules">
        <p className="eyebrow">Étape 3 / 3</p>
        <h1 className="setup__title">Jeu introuvable</h1>
        <p className="rules__config">
          Ce jeu n’est pas encore dans la base d’amorçage.
        </p>
        <Link className="btn btn--ghost" to="/app">
          Recommencer
        </Link>
      </section>
    );
  }

  return (
    <section className="rules">
      <p className="eyebrow">Étape 3 / 3</p>
      <h1 className="setup__title">{game.title}</h1>
      <p className="rules__config">{groupConfigLabel(config)}</p>

      <div className="rules__tabs">
        <span className="chip chip--on">Simplifiées</span>
        <span className="chip">Officielles</span>
        <span className="chip">Variantes</span>
      </div>

      <div className="rules__stub">
        <p>
          La lecture des règles arrive ici : résumé officiel rédigé par l’équipe, version
          simplifiée pour débutants, variantes de la communauté créditées à leurs auteurs
          <span className="rules__credit"> (par @pseudo)</span>. Lisible pendant la
          partie, sans navigation profonde.
        </p>
        <p className="rules__note">Étape 3 en construction.</p>
      </div>

      <Link className="btn btn--ghost" to="/app/resultats" state={{ config }}>
        Revenir aux résultats
      </Link>
    </section>
  );
}
