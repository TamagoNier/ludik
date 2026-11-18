/**
 * Hypotheses behind the revenue dashboard (business plan, November 2026).
 * Every figure shown as "estimated" comes from here, so the team can argue
 * about one file. Amounts in euros.
 */
export const ASSUMPTIONS = {
  premiumPriceTtc: 2.99,
  vatRate: 0.2,
  /** Card payment fees, per monthly charge (Stripe-like: 1.5 % + 0.25 €). */
  paymentFeeRate: 0.015,
  paymentFeeFixed: 0.25,
  /** Hosting and maintenance at launch. */
  monthlyCosts: 100,
  /** Revenue per 1,000 ad views (small local audience). */
  adCpm: 2,
  /** Price paid by a publisher per click on a sponsored game. */
  sponsorCpc: 0.3,
  /** Share of shop clicks that end in a purchase. */
  shopPurchaseRate: 0.1,
  averageBasket: 35,
  shopCommissionRate: 0.05,
} as const;

export interface AssumptionRow {
  label: string;
  value: string;
}

const euro = (value: number): string =>
  value.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
const percent = (value: number): string =>
  `${(value * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %`;

export const ASSUMPTION_ROWS: AssumptionRow[] = [
  { label: 'Premium (TTC, par mois)', value: euro(ASSUMPTIONS.premiumPriceTtc) },
  { label: 'TVA', value: percent(ASSUMPTIONS.vatRate) },
  {
    label: 'Frais de paiement',
    value: `${percent(ASSUMPTIONS.paymentFeeRate)} + ${euro(ASSUMPTIONS.paymentFeeFixed)}`,
  },
  { label: 'Coûts mensuels', value: euro(ASSUMPTIONS.monthlyCosts) },
  { label: 'Pub : revenu pour 1 000 vues', value: euro(ASSUMPTIONS.adCpm) },
  { label: 'Sponsorisé : prix par clic', value: euro(ASSUMPTIONS.sponsorCpc) },
  { label: 'Boutiques : clics suivis d’un achat', value: percent(ASSUMPTIONS.shopPurchaseRate) },
  { label: 'Boutiques : panier moyen', value: euro(ASSUMPTIONS.averageBasket) },
  { label: 'Boutiques : commission', value: percent(ASSUMPTIONS.shopCommissionRate) },
];

/** Net revenue per premium subscriber and per month, after VAT and fees. */
export function premiumNetPerSubscriber(): number {
  const { premiumPriceTtc, vatRate, paymentFeeRate, paymentFeeFixed } = ASSUMPTIONS;
  return premiumPriceTtc / (1 + vatRate) - (premiumPriceTtc * paymentFeeRate + paymentFeeFixed);
}

/** Subscribers needed to cover the monthly costs on their own. */
export function breakEvenSubscribers(): number {
  return Math.ceil(ASSUMPTIONS.monthlyCosts / premiumNetPerSubscriber());
}

export { euro, percent };
