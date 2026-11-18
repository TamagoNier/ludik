import { useState } from 'react';
import { Store } from 'lucide-react';
import { track } from '../../lib/api';
import { shopsWithGame, type Shop } from '../../data/shops';

/**
 * "Où l'acheter à Toulon": partner shops that stock the game (F14).
 * POC: a click is measured and explained, no link leaves the app.
 */
export default function WhereToBuy({ gameId }: { gameId: string }) {
  const shops = shopsWithGame(gameId);
  const [picked, setPicked] = useState<Shop | null>(null);
  if (shops.length === 0) return null;

  const handlePick = (shop: Shop): void => {
    track({ type: 'shop_click', shopId: shop.id, gameId });
    setPicked(shop);
  };

  return (
    <div className="game__section">
      <h2 className="game__section-title">Où l’acheter à Toulon</h2>
      <ul className="shops">
        {shops.map((shop) => (
          <li key={shop.id}>
            <button className="shop" type="button" onClick={() => handlePick(shop)}>
              <Store size={18} aria-hidden="true" />
              <span className="shop__name">{shop.name}</span>
              <span className="shop__meta">{shop.city} · en rayon</span>
            </button>
          </li>
        ))}
      </ul>
      {picked && (
        <p className="demo-note" role="status">
          Démo : vous seriez redirigé vers {picked.name}. Le clic est compté pour la
          commission partenaire.
        </p>
      )}
    </div>
  );
}
