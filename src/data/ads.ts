/**
 * Demo ads for the advertising slot. Advertisers are made up: the POC shows
 * where an ad sits and how it is measured, not a real campaign.
 */
export interface Ad {
  id: string;
  advertiser: string;
  title: string;
  text: string;
  cta: string;
}

export const ADS: Ad[] = [
  {
    id: 'cafe-des-pions',
    advertiser: 'Le Café des Pions (fictif)',
    title: 'Ta soirée jeux, on s’occupe des boissons',
    text: '300 jeux en libre accès et une table réservée pour ton groupe.',
    cta: 'Réserver une table',
  },
  {
    id: 'sleeves-and-co',
    advertiser: 'Sleeves & Co (fictif)',
    title: 'Protège tes cartes préférées',
    text: 'Pochettes et boîtes de rangement pour toutes les tailles de cartes.',
    cta: 'Voir la gamme',
  },
  {
    id: 'festival-du-de',
    advertiser: 'Festival du Dé (fictif)',
    title: 'Deux jours de jeux au bord de la mer',
    text: 'Auteurs, prototypes et tournois. Entrée libre.',
    cta: 'Découvrir le programme',
  },
];
