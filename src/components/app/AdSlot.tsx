import { useState } from 'react';
import { Link } from 'react-router';
import { ADS } from '../../data/ads';
import { track } from '../../lib/api';
import { useTrackOnce } from '../../lib/useTrackOnce';

/**
 * Advertising slot (free plan only). One demo ad per visit, labelled
 * "Publicité"; views and clicks are measured, nothing leaves the app.
 */
export default function AdSlot() {
  const [ad] = useState(() => ADS[Math.floor(Math.random() * ADS.length)]);
  const [clicked, setClicked] = useState(false);
  useTrackOnce({ type: 'ad_view', adId: ad.id });

  return (
    <aside className="ad" aria-label="Publicité">
      <div className="ad__top">
        <span className="paid-label">Publicité</span>
        <Link className="ad__remove" to="/app/premium">
          Retirer la pub
        </Link>
      </div>
      <p className="ad__title">{ad.title}</p>
      <p className="ad__text">{ad.text}</p>
      <p className="ad__advertiser">{ad.advertiser}</p>
      {clicked ? (
        <p className="demo-note" role="status">
          Démo : vous seriez redirigé vers l’annonceur. Le clic est compté.
        </p>
      ) : (
        <button
          className="btn btn--ghost btn--small"
          type="button"
          onClick={() => {
            track({ type: 'ad_click', adId: ad.id });
            setClicked(true);
          }}
        >
          {ad.cta}
        </button>
      )}
    </aside>
  );
}
