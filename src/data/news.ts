/** News of the Toulon beta shown on the home page, written by the team. */
export interface NewsItem {
  date: string;
  title: string;
  text: string;
}

export const BETA_NEWS: NewsItem[] = [
  {
    date: 'Décembre 2026',
    title: 'La bêta ouvre à Toulon',
    text: 'Les premiers comptes sont ouverts aux joueurs toulonnais. Crée ton compte, décris ton groupe et dis-nous ce qui marche autour de ta table.',
  },
  {
    date: 'Novembre 2026',
    title: 'Plus de 100 jeux au catalogue',
    text: 'Ambiance, stratégie, coopératif, familial : chaque jeu a son résumé de règles, une version simplifiée et des variantes partagées par la communauté.',
  },
  {
    date: 'En cours',
    title: 'Ludothèques et associations bienvenues',
    text: 'On cherche des lieux pour tester Ludik en vraie soirée jeux : ludothèques, bars à jeux, associations étudiantes du Var. Écris-nous pour organiser une session.',
  },
];
