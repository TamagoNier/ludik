import { Link } from 'react-router';
import { Lock } from 'lucide-react';
import BarList from '../components/app/BarList';
import { GAMES } from '../data/games';
import { collectionStats } from '../lib/collectionStats';
import { useIsPremium } from '../state/authContext';
import { useLists } from '../state/lists';
import { formatRating } from '../types/game';

/** Premium collection statistics, computed from the account's lists. */
export default function StatsScreen() {
  const premium = useIsPremium();
  const { lists, error } = useLists();

  if (!premium) {
    return (
      <section className="biz-page">
        <p className="eyebrow">Statistiques</p>
        <h1 className="setup__title">Ta collection en chiffres</h1>
        <div className="locked">
          <Lock size={22} aria-hidden="true" />
          <p>
            Styles préférés, nombre de joueurs couverts, durées de partie : les
            statistiques de collection font partie de Ludik Premium.
          </p>
          <Link className="btn btn--braise" to="/app/premium">
            Découvrir Premium
          </Link>
        </div>
      </section>
    );
  }

  const stats = lists ? collectionStats(lists, GAMES) : null;

  return (
    <section className="biz-page">
      <p className="eyebrow">Statistiques · Premium</p>
      <h1 className="setup__title">Ta collection en chiffres</h1>
      {error && (
        <p className="report__error" role="alert">
          {error}
        </p>
      )}
      {!stats && !error && <p className="setup__lead">Chargement de tes listes…</p>}
      {stats && stats.gameCount === 0 && (
        <p className="setup__lead">
          Tes listes sont vides. Ajoute des jeux depuis leur fiche pour voir tes
          statistiques.
        </p>
      )}
      {stats && stats.gameCount > 0 && (
        <>
          <ul className="kpis">
            <li className="kpi">
              <span className="kpi__value">{stats.gameCount}</span>
              <span className="kpi__label">
                {stats.gameCount > 1 ? 'jeux' : 'jeu'} dans tes listes
              </span>
            </li>
            <li className="kpi">
              <span className="kpi__value">{stats.averageDuration} min</span>
              <span className="kpi__label">durée moyenne d’une partie</span>
            </li>
            <li className="kpi">
              <span className="kpi__value">{formatRating(stats.averageRating)}</span>
              <span className="kpi__label">note moyenne de tes jeux</span>
            </li>
          </ul>
          <div className="stat-grid">
            <BarList title="Par liste" bars={stats.perList} />
            <BarList title="Styles" bars={stats.styles} />
            <BarList title="Jouables à … joueurs" bars={stats.players} />
            <BarList title="Durée des parties" bars={stats.durations} />
            <BarList title="Mécaniques favorites" bars={stats.topMechanics} />
            <BarList title="Ambiances favorites" bars={stats.topMoods} />
          </div>
        </>
      )}
      <Link className="btn btn--ghost" to="/app/listes">
        Gérer mes listes
      </Link>
    </section>
  );
}
