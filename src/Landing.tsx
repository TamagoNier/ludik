import Navigation from './components/landing/Navigation';
import HeroSection from './components/landing/HeroSection';
import HowItWorks from './components/landing/HowItWorks';
import ValueGrid from './components/landing/ValueGrid';
import NewsSection from './components/landing/NewsSection';
import EventsSection from './components/landing/EventsSection';
import JoinSection from './components/landing/JoinSection';
import Footer from './components/landing/Footer';
import './styles/landing.css';

/** Home page: what Ludik is, the beta news, upcoming events, and a way into /app. */
export default function Landing() {
  return (
    <div className="landing-page">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Navigation />
      <main id="contenu">
        <HeroSection />
        <HowItWorks />
        <ValueGrid />
        <NewsSection />
        <EventsSection />
        <JoinSection />
      </main>
      <Footer />
    </div>
  );
}
