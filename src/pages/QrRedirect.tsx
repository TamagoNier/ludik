import { Navigate, useParams } from 'react-router';
import { useTrackOnce } from '../lib/useTrackOnce';
import { shopById } from '../data/shops';
import { GAMES } from '../data/games';

/**
 * Target of the QR codes stuck on boxes in partner shops: /qr/:shopId/:gameId.
 * Records the scan, then opens the game page (sign-in first if needed).
 */
export default function QrRedirect() {
  const { shopId = '', gameId = '' } = useParams<{ shopId: string; gameId: string }>();
  const valid = Boolean(shopById(shopId)) && GAMES.some((game) => game.id === gameId);
  useTrackOnce(valid ? { type: 'qr_scan', shopId, gameId } : null);
  return <Navigate to={valid ? `/app/jeu/${gameId}` : '/'} replace />;
}
