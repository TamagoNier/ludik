import type { GameRules } from '../types/game';

/**
 * Résumés de règles d'amorçage, rédigés par l'équipe (D009 : résumés,
 * pas de reproduction des livrets). Les variantes sont fictives mais
 * créditées comme le seront les contributions réelles.
 */
export const RULES: Record<string, GameRules> = {
  'just-one': {
    officiel: [
      'But : trouver un maximum de mots mystère avec le moins d’indices possible. Une carte « cible » indique combien de points rapporte la manche.',
      'Déroulement : à chaque manche, un joueur devient devineur. Il tire une carte, choisit un numéro et lit à voix haute le mot correspondant. Les autres écrivent chacun un indice sur leur ardoise.',
      'On retourne les indices : ceux qui sont identiques, ou qui contiennent le mot mystère, sont retournés face cachée. Le devineur ne voit qu’un seul indice valide.',
      'Si le devineur trouve le mot, la cible est marquée ; sinon, elle est perdue. Cinq manches plus tard, le joueur au meilleur total gagne.',
    ],
    simplifie: {
      credit: '@ludik_team',
      steps: [
        'Un joueur tire une carte et choisit un mot sur le tableau.',
        'Les autres écrivent chacun un indice — un seul mot.',
        'On retourne les ardoises : les indices identiques ou invalides sont retirés.',
        'Le devineur essaie le mot avec ce qui reste.',
        'Cinq manches, on additionne les cibles. C’est déjà fini.',
      ],
    },
    variantes: [
      {
        kind: 'coop',
        title: 'Duo silencieux',
        summary:
          'À deux : chaque joueur écrit deux indices au lieu d’un, mais ils doivent être de sens opposé (chaud/froid, clair/sombre).',
        credit: '@clem_ludo',
      },
      {
        kind: 'maison',
        title: 'Le passe des timides',
        summary:
          'Une fois par manche, un joueur peut effacer son indice avant le dévoilement sans le réécrire.',
        credit: '@malou_games',
      },
    ],
  },

  codenames: {
    officiel: [
      'But : retrouver les agents secrets de son équipe cachés dans une grille de 25 mots, avant l’équipe adverse.',
      'Déroulement : le maître espion de chaque équipe donne un indice — un seul mot et un nombre — qui pointe plusieurs cartes de la grille.',
      'L’équipe touche des cartes jusqu’au nombre annoncé : chaque agent de son camp prolonge le tour, un mot neutre ou adverse l’arrête, l’assassin la perd immédiatement.',
      'Seuls les maître espions voient la carte-clé. La première équipe qui découvre tous ses agents gagne.',
    ],
    simplifie: {
      credit: '@ludik_team',
      steps: [
        'Le maître espion choisit un mot-indice et un chiffre.',
        'Son équipe touche autant de cartes que le chiffre.',
        'Bonnes cartes : on continue. Neutre ou adverse : le tour s’arrête.',
        'Jamais la carte noire — c’est la défaite immédiate.',
        'Première équipe à trouver tous ses agents : gagnante.',
      ],
    },
    variantes: [
      {
        kind: 'reequilibre',
        title: 'Grille 4×4',
        summary:
          'Pour jouer avec des enfants : 16 mots au lieu de 25, indices plus courts, tour limité à deux touches.',
        credit: '@ludotheque_tln',
      },
      {
        kind: 'maison',
        title: 'Espion muet',
        summary:
          'Le maître espion joue sans parler : il pointe un mot et montre le chiffre avec ses doigts.',
        credit: '@clem_ludo',
      },
    ],
  },

  azul: {
    officiel: [
      'But : composer le plus beau mur d’azulejos. Chaque tuile placée rapporte des points, les tuiles perdues en coûtent.',
      'Déroulement : à son tour, un joueur prend toutes les tuiles d’une même couleur dans une usine (ou au centre) et les pose sur une ligne de son motif. Les surplus partent au sol et coûtent des points.',
      'Quand une ligne de motif est complète, une tuile glisse dans le mur : elle marque selon ses voisines. Les lignes non complètes restent et pénalisent l’année suivante.',
      'La partie s’arrête à la fin d’une année où un mur est achevé. On compte les bonus de lignes, colonnes et couleurs ; le meilleur total gagne.',
    ],
    simplifie: {
      credit: '@ludik_team',
      steps: [
        'Prenez toutes les tuiles d’une couleur dans une usine.',
        'Posez-les sur une ligne de votre motif — ou au sol, mais ça coûte.',
        'Une ligne remplie à bloc envoie une tuile dans le mur.',
        'Le mur marque à la fin de l’année : rangées, colonnes, couleurs.',
      ],
    },
    variantes: [
      {
        kind: 'reequilibre',
        title: 'Cinquième usine à deux',
        summary: 'À deux joueurs, ajoutez une usine : moins de blocage, parties plus offensives.',
        credit: '@clem_ludo',
      },
    ],
  },
};
