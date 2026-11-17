import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

export default function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">Bêta à Toulon · décembre 2026</p>

          <h1 className="hero__title">
            Le bon jeu pour votre groupe,
            <br />
            <span className="hero__accent">et les règles qui vont avec.</span>
          </h1>

          <p className="hero__lead">
            Décrivez qui est là — nombre de joueurs, niveau, temps disponible — et Ludik
            vous propose les jeux qui marchent vraiment pour ce groupe, avec les avis de
            joueurs dans la même configuration, les règles résumées et les variantes de
            la communauté.
          </p>

          <div className="hero__actions">
            <Link className="btn btn--braise" to="/app">
              Trouver un jeu
              <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
            </Link>
            <a className="btn btn--ghost" href="#parcours">
              Voir comment ça marche
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="mock" aria-hidden="true">
            <div className="mock__top">
              <span className="mock__step">Étape 1 / 3</span>
              <span className="mock__timer">10 s</span>
            </div>

            <h2 className="mock__title">Qui est là ?</h2>

            <div className="mock__row">
              <span className="mock__label">Joueurs</span>
              <div className="mock__chips">
                <span className="chip chip--on">6 joueurs</span>
                <span className="chip">7 et +</span>
              </div>
            </div>

            <div className="mock__row">
              <span className="mock__label">Niveau</span>
              <div className="mock__chips">
                <span className="chip chip--on">Débutants</span>
                <span className="chip">Experts</span>
              </div>
            </div>

            <div className="mock__row">
              <span className="mock__label">Temps</span>
              <div className="mock__chips">
                <span className="chip chip--on">45 min</span>
                <span className="chip">2 h et +</span>
              </div>
            </div>

            <div className="mock__result">
              <span className="mock__cover">J1</span>
              <span className="mock__result-text">
                <strong>Just One</strong>
                <span>Top à 6 débutants · 45 min</span>
              </span>
              <span className="mock__score">8,2</span>
            </div>

            <span className="mock__cta">Trouver un jeu</span>
          </div>

          <p className="hero__caption">
            <span className="hero__dot" aria-hidden="true" />
            3 écrans, moins de deux minutes.
          </p>
        </div>
      </div>
    </section>
  );
}
