import { Dices } from 'lucide-react';
import { Link, Outlet } from 'react-router';
import '../../styles/app.css';

/** Coquille de l'application : header compact + écran courant. */
export default function AppLayout() {
  return (
    <div className="app">
      <header className="app__header">
        <Link className="app__brand" to="/app" aria-label="Ludik — accueil de l’application">
          <span className="app__brand-mark" aria-hidden="true">
            <Dices size={18} strokeWidth={2.2} />
          </span>
          Ludik<span className="app__brand-dot">.</span>
        </Link>
        <Link className="app__exit" to="/">
          Présentation
        </Link>
      </header>
      <Outlet />
    </div>
  );
}
