import { Dices } from 'lucide-react';
import { Link } from 'react-router';

export default function Navigation() {
  return (
    <header className="site-header">
      <div className="nav">
        <a className="brand" href="#top" aria-label="Ludik — retour en haut">
          <span className="brand__mark" aria-hidden="true">
            <Dices size={22} strokeWidth={2.2} />
          </span>
          <span className="brand__word">
            Ludik<span className="brand__dot">.</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Sommaire">
          <a href="#parcours">Comment ça marche</a>
          <a href="#actu">Actu</a>
          <a href="#evenements">Événements</a>
        </nav>

        <Link className="btn btn--ghost btn--small" to="/app">
          Ouvrir l’app
        </Link>
      </div>
    </header>
  );
}
