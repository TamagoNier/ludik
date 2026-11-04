import type { GameReview } from '../types/game';

/**
 * Avis d'amorçage (F04) : notes ancrées sur une configuration de groupe,
 * rédigés par l'équipe et crédités comme le seront les contributions
 * réelles. Un avis sur une configuration inexistante disqualifie les
 * filtres — les durées restent donc dans le vocabulaire de l'Écran 1.
 */
export const REVIEWS: Record<string, GameReview[]> = {
  'just-one': [
    {
      config: { players: 6, level: 'debutants', duration: 30 },
      rating: 9,
      comment:
        'Mixte avec deux grands-parents : tout le monde a compris en 30 secondes et on n’a pas tapisé la table d’indices pour rien.',
      author: '@clem_ludo',
    },
    {
      config: { players: 4, level: 'mixtes', duration: 30 },
      rating: 8,
      comment:
        'Parfait pour attendre les retardataires — mais on en refait toujours trois manches.',
      author: '@malou_games',
    },
  ],
  codenames: [
    {
      config: { players: 4, level: 'mixtes', duration: 30 },
      rating: 8.5,
      comment:
        'À deux contre deux, les indices font rire autant qu’ils font réfléchir. Redemmandé trois soirs de suite.',
      author: '@loup_du_83',
    },
    {
      config: { players: 6, level: 'mixtes', duration: 30 },
      rating: 7,
      comment:
        'Équipes tournantes : personne ne sort de la partie, mais attendez-vous à débattre du mot « fuseau ».',
      author: '@perrine.b',
    },
  ],
  dixit: [
    {
      config: { players: 5, level: 'debutants', duration: 45 },
      rating: 8,
      comment:
        'Avec des enfants de 9 ans : ils gagnent presque à chaque fois, et c’est très bien comme ça.',
      author: '@famille_randault',
    },
    {
      config: { players: 4, level: 'mixtes', duration: 45 },
      rating: 6.5,
      comment:
        'Calme et joli, mais il faut des joueurs qui aiment raconter — avec des timides, il reste sur table.',
      author: '@sacha13',
    },
  ],
  decrypto: [
    {
      config: { players: 4, level: 'mixtes', duration: 60 },
      rating: 8,
      comment:
        'Deux équipes de deux, du bluff tranquille et des débats de mots. On a perdu la trace du temps.',
      author: '@nour_ludo',
    },
  ],
  'secret-hitler': [
    {
      config: { players: 6, level: 'mixtes', duration: 60 },
      rating: 9,
      comment:
        'Personne n’a cru que j’étais fasciste. C’était vrai à la manche 1, plus du tout après.',
      author: '@loup_du_83',
    },
    {
      config: { players: 8, level: 'experts', duration: 60 },
      rating: 8,
      comment:
        'En grand groupe, les négociations durent — prévoyez une vraie soirée, pas une partie d’appoint.',
      author: '@thom_toulon',
    },
  ],
  wavelength: [
    {
      config: { players: 4, level: 'mixtes', duration: 45 },
      rating: 7.5,
      comment:
        'Discussions spontanées garanties : on en est sortis en se disputant « burrito chaud ou froid ».',
      author: '@perrine.b',
    },
  ],
  skull: [
    {
      config: { players: 4, level: 'debutants', duration: 30 },
      rating: 7,
      comment:
        'Règle apprise en une minute, bluff immédiat. Idéal entre deux parties plus lourdes.',
      author: '@sacha13',
    },
  ],
  azul: [
    {
      config: { players: 4, level: 'mixtes', duration: 45 },
      rating: 8,
      comment:
        'Simple à expliquer, vicieux au troisième tour : on croit jouer, en fait on s’empoisonne les couleurs.',
      author: '@nour_ludo',
    },
    {
      config: { players: 2, level: 'experts', duration: 45 },
      rating: 8.5,
      comment:
        'À deux, c’est un puzzle assez net pour nos soirées de semaine.',
      author: '@thom_toulon',
    },
  ],
  '7-wonders': [
    {
      config: { players: 6, level: 'mixtes', duration: 60 },
      rating: 8.5,
      comment:
        'Draft en simultané : jamais d’attente, et les experts comme les nouveaux gardent le sourire.',
      author: '@clem_ludo',
    },
  ],
  wingspan: [
    {
      config: { players: 4, level: 'experts', duration: 60 },
      rating: 8.5,
      comment:
        'Moteur de combo tranquille, sans agression : parfait après une journée de travail.',
      author: '@famille_randault',
    },
  ],
};
