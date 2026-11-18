import { Dices } from 'lucide-react';
import { Link, Outlet } from 'react-router';
import { useAuth } from '../../state/authContext';
import { AppStateProvider } from '../../state/appState';
import '../../styles/app.css';
import '../../styles/business.css';

/** Coquille de l'application : header compact + écran courant, sous le store persistant. */
export default function AppLayout() {
  const { user, logout } = useAuth();
  return (
    <AppStateProvider>
      <div className="app">
      <header className="app__header">
        <Link className="app__brand" to="/app" aria-label="Ludik — accueil de l’application">
          <span className="app__brand-mark" aria-hidden="true">
            <Dices size={18} strokeWidth={2.2} />
          </span>
          Ludik<span className="app__brand-dot">.</span>
        </Link>
        <nav className="app__nav" aria-label="Navigation de l’application">
          <Link className="app__exit" to="/app/listes">
            Mes listes
          </Link>
          <Link className="app__exit" to={user?.plan === 'premium' ? '/app/stats' : '/app/premium'}>
            {user?.plan === 'premium' ? 'Mes stats' : 'Premium'}
          </Link>
          {user?.role === 'admin' && (
            <>
              <Link className="app__exit" to="/app/moderation">
                Modération
              </Link>
              <Link className="app__exit" to="/app/evenements">
                Événements
              </Link>
              <Link className="app__exit" to="/app/revenus">
                Revenus
              </Link>
            </>
          )}
          <Link className="app__exit" to="/">
            Accueil
          </Link>
          {user && (
            <button type="button" className="app__exit" onClick={logout}>
              <span className="auth__pseudo">{user.pseudo}</span>
              {user.plan === 'premium' && <span className="plan-badge">Premium</span>} · Quitter
            </button>
          )}
        </nav>
      </header>
        <Outlet />
      </div>
    </AppStateProvider>
  );
}
