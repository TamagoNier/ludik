import { Dices } from 'lucide-react';
import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <span className="brand brand--footer">
            <span className="brand__mark" aria-hidden="true">
              <Dices size={20} strokeWidth={2.2} />
            </span>
            <span className="brand__word">
              Ludik<span className="brand__dot">.</span>
            </span>
          </span>
          <p>Trouver le bon jeu pour son groupe, et les règles qui vont avec.</p>
        </div>

        <nav className="footer__links" aria-label="Liens de pied de page">
          <a href="#parcours">Comment ça marche</a>
          <a href="#actu">Actu de la bêta</a>
          <a href="#evenements">Événements</a>
          <Link to="/app">Ouvrir l’application</Link>
        </nav>

        <address className="footer__contact">
          <span>Équipe Chisinau</span>
          <span>Toulon, France</span>
          <a href="mailto:bonjour@ludik.app">bonjour@ludik.app</a>
        </address>
      </div>

      <div className="footer__legal">
        <span>© 2026 Ludik — Projet étudiant PP2</span>
        <span>Fait à Toulon · Données hébergées en Europe</span>
      </div>
    </footer>
  );
}
