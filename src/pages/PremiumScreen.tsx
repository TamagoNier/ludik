import { useState } from 'react';
import { Link } from 'react-router';
import { BarChart3, Check, EyeOff, Heart } from 'lucide-react';
import { ApiError, cancelPremium, startPremium } from '../lib/api';
import { useAuth } from '../state/authContext';

const PRICE = '2,99 €';

const PERKS = [
  { icon: EyeOff, title: 'Sans publicité', text: 'Plus aucune annonce dans les résultats.' },
  {
    icon: BarChart3,
    title: 'Statistiques de collection',
    text: 'Styles, nombre de joueurs couverts, durées : ta ludothèque en un coup d’œil.',
  },
  { icon: Heart, title: 'Soutenir Ludik', text: 'Les abonnés paient l’hébergement de l’appli.' },
];

/**
 * Ludik Premium (F13), simulated for the demo: the plan switches on the
 * account, no payment is requested or taken.
 */
export default function PremiumScreen() {
  const { user, updateUser } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const premium = user?.plan === 'premium';

  const handleSwitch = async (): Promise<void> => {
    setBusy(true);
    setError('');
    try {
      updateUser(premium ? await cancelPremium() : await startPremium());
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.');
    } finally {
      setBusy(false);
    }
  };

  const since = user?.premiumSince
    ? new Date(user.premiumSince).toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  return (
    <section className="biz-page">
      <p className="eyebrow">Ludik Premium</p>
      <h1 className="setup__title">
        {premium ? 'Tu es Premium' : `Ludik sans pub, ${PRICE} par mois`}
      </h1>
      <p className="setup__lead">
        {premium
          ? `Abonnement actif depuis le ${since}. Merci de soutenir Ludik !`
          : 'L’appli reste gratuite. Premium retire la pub et ajoute tes statistiques de collection.'}
      </p>

      <ul className="perks">
        {PERKS.map(({ icon: Icon, title, text }) => (
          <li className="perk" key={title}>
            <Icon size={20} aria-hidden="true" />
            <span className="perk__title">{title}</span>
            <span className="perk__text">{text}</span>
          </li>
        ))}
      </ul>

      {!premium && (
        <div className="price-card">
          <p className="price-card__price">
            {PRICE}
            <span className="price-card__period"> / mois</span>
          </p>
          <p className="price-card__note">Sans engagement, résiliable à tout moment.</p>
        </div>
      )}

      {error && (
        <p className="report__error" role="alert">
          {error}
        </p>
      )}

      <div className="biz-page__actions">
        {premium ? (
          <>
            <Link className="btn btn--braise" to="/app/stats">
              Voir mes statistiques
            </Link>
            <button
              className="btn btn--ghost"
              type="button"
              disabled={busy}
              onClick={() => void handleSwitch()}
            >
              Résilier
            </button>
          </>
        ) : (
          <button
            className="btn btn--braise"
            type="button"
            disabled={busy}
            onClick={() => void handleSwitch()}
          >
            <Check size={18} aria-hidden="true" />
            Activer Premium
          </button>
        )}
      </div>

      <p className="demo-note">
        Démo : aucun paiement n’est demandé ni prélevé. L’abonnement est simulé sur ton
        compte pour montrer le modèle économique.
      </p>
    </section>
  );
}
