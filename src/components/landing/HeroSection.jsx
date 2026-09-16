import { ChevronRight, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="landing-hero">
      <div className="landing-badge">
        <Sparkles className="w-4 h-4" />
        <span>Le Letterboxd des jeux de société débarque</span>
      </div>

      <h1>
        Moins de temps à chercher, <br />
        <span className="landing-hero__accent">plus de temps à jouer.</span>
      </h1>

      <p>
        Trouvez le jeu idéal pour votre soirée, découvrez des avis ciblés et accédez à des
        <strong> règles personnalisées</strong> adaptées à votre groupe.
      </p>

      <div className="landing-hero__actions">
        <a href="#waitlist" className="landing-primary-button">
          Obtenir un accès anticipé
          <ChevronRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
