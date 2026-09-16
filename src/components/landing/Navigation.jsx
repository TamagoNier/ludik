import { Dices } from 'lucide-react';

export default function Navigation() {
  return (
    <header className="landing-nav">
      <div className="landing-nav__inner">
        <div className="landing-brand">
          <div className="landing-brand__icon">
            <Dices className="w-6 h-6 text-white" />
          </div>
          <span className="landing-brand__text">
            Ludik<span className="landing-brand__dot">.</span>
          </span>
        </div>
        <a href="#waitlist" className="landing-cta">
          Rejoindre la bêta
        </a>
      </div>
    </header>
  );
}
