import { useState } from 'react';
import type { FormEvent } from 'react';

import Navigation from './components/landing/Navigation';
import HeroSection from './components/landing/HeroSection';
import HowItWorks from './components/landing/HowItWorks';
import ValueGrid from './components/landing/ValueGrid';
import Comparison from './components/landing/Comparison';
import WaitlistSection, { type WaitlistFormData } from './components/landing/WaitlistSection';
import Footer from './components/landing/Footer';
import './styles/landing.css';

export default function Landing() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<WaitlistFormData>({
    email: '',
    profileType: 'joueur',
    gameStyles: [],
    annualBudget: '< 50€',
    playFrequency: 'mensuel',
  });

  const handleCheckboxChange = (style: string): void => {
    setFormData((prev) => {
      const exists = prev.gameStyles.includes(style);
      return {
        ...prev,
        gameStyles: exists
          ? prev.gameStyles.filter((item) => item !== style)
          : [...prev.gameStyles, style],
      };
    });
  };

  const handleInputChange = <K extends keyof WaitlistFormData>(
    field: K,
    value: WaitlistFormData[K],
  ): void => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSubmitted(true);
  };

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
        <Comparison />
        <WaitlistSection
          submitted={submitted}
          formData={formData}
          handleSubmit={handleSubmit}
          handleCheckboxChange={handleCheckboxChange}
          handleInputChange={handleInputChange}
          setFormData={setFormData}
        />
      </main>
      <Footer />
    </div>
  );
}
