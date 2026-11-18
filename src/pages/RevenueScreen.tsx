import { useEffect, useState } from 'react';
import { Copy } from 'lucide-react';
import { ApiError, fetchMetricsSummary, type ClickStats, type MetricsSummary } from '../lib/api';
import { ADS } from '../data/ads';
import { GAMES } from '../data/games';
import { SHOPS } from '../data/shops';
import {
  ASSUMPTIONS,
  ASSUMPTION_ROWS,
  breakEvenSubscribers,
  euro,
  percent,
  premiumNetPerSubscriber,
} from '../data/revenueAssumptions';

const GAME_TITLES = new Map(GAMES.map((game) => [game.id, game.title]));
const SHOP_NAMES = new Map(SHOPS.map((shop) => [shop.id, shop.name]));
const AD_NAMES = new Map(ADS.map((ad) => [ad.id, ad.advertiser]));

function rate(clicks: number, views: number): string {
  return views === 0 ? '—' : percent(clicks / views);
}

interface StatsTableProps {
  title: string;
  rows: ClickStats[];
  names: Map<string, string>;
  viewLabel: string;
  clickLabel: string;
  /** Click-through rate only makes sense when clicks follow the views. */
  showRate?: boolean;
}

function StatsTable({
  title,
  rows,
  names,
  viewLabel,
  clickLabel,
  showRate = true,
}: StatsTableProps) {
  return (
    <div className="stat-block">
      <h2 className="game__section-title">{title}</h2>
      {rows.length === 0 ? (
        <p className="stat-block__empty">Aucune donnée sur la période.</p>
      ) : (
        <table className="rev-table">
          <thead>
            <tr>
              <th scope="col">Nom</th>
              <th scope="col">{viewLabel}</th>
              <th scope="col">{clickLabel}</th>
              {showRate && <th scope="col">Taux</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <th scope="row">{names.get(row.id) ?? row.id}</th>
                <td>{row.views}</td>
                <td>{row.clicks}</td>
                {showRate && <td>{rate(row.clicks, row.views)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/** Builds the URL to print as a QR code on a box in a partner shop. */
function QrBuilder() {
  const [shopId, setShopId] = useState(SHOPS[0].id);
  const shop = SHOPS.find((candidate) => candidate.id === shopId) ?? SHOPS[0];
  const [gameId, setGameId] = useState(shop.gameIds[0]);
  const [copied, setCopied] = useState(false);
  const validGameId = shop.gameIds.includes(gameId) ? gameId : shop.gameIds[0];
  const url = `${window.location.origin}/qr/${shop.id}/${validGameId}`;

  const handleCopy = (): void => {
    navigator.clipboard
      .writeText(url)
      .then(() => setCopied(true))
      .catch(() => setCopied(false));
  };

  return (
    <div className="stat-block">
      <h2 className="game__section-title">QR codes en boutique</h2>
      <div className="qr-builder">
        <div className="field">
          <label className="field__label" htmlFor="qr-shop">
            Boutique
          </label>
          <select
            id="qr-shop"
            className="publish__input"
            value={shop.id}
            onChange={(event) => {
              setShopId(event.target.value);
              setCopied(false);
            }}
          >
            {SHOPS.map((candidate) => (
              <option key={candidate.id} value={candidate.id}>
                {candidate.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="field__label" htmlFor="qr-game">
            Jeu en rayon
          </label>
          <select
            id="qr-game"
            className="publish__input"
            value={validGameId}
            onChange={(event) => {
              setGameId(event.target.value);
              setCopied(false);
            }}
          >
            {shop.gameIds.map((id) => (
              <option key={id} value={id}>
                {GAME_TITLES.get(id) ?? id}
              </option>
            ))}
          </select>
        </div>
      </div>
      <code className="qr-builder__url">{url}</code>
      <button className="btn btn--ghost btn--small" type="button" onClick={handleCopy}>
        <Copy size={16} aria-hidden="true" />
        {copied ? 'Lien copié' : 'Copier le lien'}
      </button>
      <p className="stat-block__empty">
        Colle ce lien dans n’importe quel générateur de QR code pour l’imprimer. Chaque
        scan est compté pour la boutique.
      </p>
    </div>
  );
}

/** Admin: business model dashboard (demo measurements + estimated revenue). */
export default function RevenueScreen() {
  const [summary, setSummary] = useState<MetricsSummary | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetchMetricsSummary(30)
      .then((data) => {
        if (!cancelled) setSummary(data);
      })
      .catch((caught: unknown) => {
        if (!cancelled) {
          setError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const netPerSubscriber = premiumNetPerSubscriber();
  const breakEven = breakEvenSubscribers();

  const revenue = summary
    ? {
        premium: summary.premiumSubscribers * netPerSubscriber,
        ads: (summary.totals.ad_view / 1000) * ASSUMPTIONS.adCpm,
        sponsored: summary.totals.sponsor_click * ASSUMPTIONS.sponsorCpc,
        shops:
          summary.totals.shop_click *
          ASSUMPTIONS.shopPurchaseRate *
          ASSUMPTIONS.averageBasket *
          ASSUMPTIONS.shopCommissionRate,
      }
    : null;
  const total = revenue
    ? revenue.premium + revenue.ads + revenue.sponsored + revenue.shops
    : 0;
  const progress = summary ? Math.min(1, summary.premiumSubscribers / breakEven) : 0;

  return (
    <section className="biz-page">
      <p className="eyebrow">Admin</p>
      <h1 className="setup__title">Revenus</h1>
      <p className="setup__lead">
        Les 30 derniers jours. Les mesures sont réelles (actions dans l’appli), les
        revenus sont estimés à partir des hypothèses en bas de page : aucun paiement
        n’est encaissé.
      </p>

      {error && (
        <p className="report__error" role="alert">
          {error}
        </p>
      )}
      {!summary && !error && <p className="setup__lead">Chargement…</p>}

      {summary && revenue && (
        <>
          <ul className="kpis">
            <li className="kpi">
              <span className="kpi__value">{summary.premiumSubscribers}</span>
              <span className="kpi__label">abonnés Premium</span>
            </li>
            <li className="kpi">
              <span className="kpi__value">{euro(total)}</span>
              <span className="kpi__label">revenu estimé sur 30 jours</span>
            </li>
            <li className="kpi">
              <span className="kpi__value">{summary.totals.qr_scan}</span>
              <span className="kpi__label">scans de QR code</span>
            </li>
            <li className="kpi">
              <span className="kpi__value">{euro(ASSUMPTIONS.monthlyCosts)}</span>
              <span className="kpi__label">coûts mensuels</span>
            </li>
          </ul>

          <div className="stat-block breakeven">
            <h2 className="game__section-title">Seuil de rentabilité (Premium seul)</h2>
            <p className="breakeven__text">
              {summary.premiumSubscribers} abonnés sur {breakEven} nécessaires. Un abonné
              rapporte {euro(netPerSubscriber)} net par mois après TVA et frais de
              paiement.
            </p>
            <div
              className="breakeven__track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={breakEven}
              aria-valuenow={summary.premiumSubscribers}
              aria-label="Abonnés Premium par rapport au seuil"
            >
              <span className="breakeven__fill" style={{ width: `${progress * 100}%` }} />
            </div>
          </div>

          <div className="stat-block">
            <h2 className="game__section-title">Revenus estimés par source</h2>
            <table className="rev-table">
              <tbody>
                <tr>
                  <th scope="row">Premium</th>
                  <td>
                    {summary.premiumSubscribers} × {euro(netPerSubscriber)}
                  </td>
                  <td>{euro(revenue.premium)}</td>
                </tr>
                <tr>
                  <th scope="row">Publicité</th>
                  <td>{summary.totals.ad_view} vues</td>
                  <td>{euro(revenue.ads)}</td>
                </tr>
                <tr>
                  <th scope="row">Jeux sponsorisés</th>
                  <td>{summary.totals.sponsor_click} clics</td>
                  <td>{euro(revenue.sponsored)}</td>
                </tr>
                <tr>
                  <th scope="row">Commission boutiques</th>
                  <td>{summary.totals.shop_click} clics</td>
                  <td>{euro(revenue.shops)}</td>
                </tr>
                <tr className="rev-table__total">
                  <th scope="row">Total</th>
                  <td />
                  <td>{euro(total)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="stat-grid">
            <StatsTable
              title="Boutiques partenaires"
              rows={summary.shops}
              names={SHOP_NAMES}
              viewLabel="Scans QR"
              clickLabel="Clics fiche"
              showRate={false}
            />
            <StatsTable
              title="Jeux sponsorisés"
              rows={summary.sponsored}
              names={GAME_TITLES}
              viewLabel="Vues"
              clickLabel="Clics"
            />
            <StatsTable
              title="Publicités"
              rows={summary.ads}
              names={AD_NAMES}
              viewLabel="Vues"
              clickLabel="Clics"
            />
          </div>
        </>
      )}

      <QrBuilder />

      <div className="stat-block">
        <h2 className="game__section-title">Hypothèses</h2>
        <table className="rev-table">
          <tbody>
            {ASSUMPTION_ROWS.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
