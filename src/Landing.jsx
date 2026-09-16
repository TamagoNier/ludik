import { useState } from 'react';

import Navigation from './components/landing/Navigation';
import HeroSection from './components/landing/HeroSection';
import ValueGrid from './components/landing/ValueGrid';
import WaitlistSection from './components/landing/WaitlistSection';
import Footer from './components/landing/Footer';
import './styles/landing.css';

export default function LudikLandingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    profileType: 'joueur',
    gameStyles: [],
    annualBudget: '< 100€',
    playFrequency: 'mensuel',
  });

  const handleCheckboxChange = (style) => {
    setFormData((prev) => {
      const exists = prev.gameStyles.includes(style);
      return {
        ...prev,
        gameStyles: exists
          ? prev.gameStyles.filter((s) => s !== style)
          : [...prev.gameStyles, style],
      };
    });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="landing-page">
      <Navigation />
      <HeroSection />
      <ValueGrid />
      <WaitlistSection
        submitted={submitted}
        formData={formData}
        handleSubmit={handleSubmit}
        handleCheckboxChange={handleCheckboxChange}
        handleInputChange={handleInputChange}
        setFormData={setFormData}
      />
      <Footer />
    </div>
  );
}
