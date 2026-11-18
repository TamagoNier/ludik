/**
 * Partner shops in Toulon (business plan: QR codes on the boxes, commission on
 * sales). POC: stock lists are demo data and no link leaves the app.
 */
export interface Shop {
  id: string;
  name: string;
  city: string;
  /** Catalog game ids the shop has in stock (demo data). */
  gameIds: string[];
}

export const SHOPS: Shop[] = [
  {
    id: 'ataniere',
    name: 'L’Atanière',
    city: 'Toulon',
    gameIds: [
      'just-one', 'codenames', 'dixit', 'skull', 'the-crew', 'hanabi', 'sky-team',
      'cascadia', 'azul', 'wingspan', 'seven-wonders-duel', 'dune-imperium', 'heat',
      'harmonies', 'sea-salt-paper', 'so-clover', 'decrypto', 'everdell', 'root',
      'lost-ruins-of-arnak', 'spirit-island', 'brass-birmingham', 'ark-nova',
    ],
  },
  {
    id: 'jcl',
    name: 'La Boutique JCL',
    city: 'Toulon',
    gameIds: [
      'codenames', 'dixit', 'times-up', 'king-of-tokyo', 'catan', 'carcassonne',
      'ticket-to-ride', 'splendor', 'kingdomino', 'pandemic', 'unlock', 'exit',
      'sushi-go', 'love-letter', 'jaipur', 'patchwork', 'santorini', 'flip-7',
      'skyjo', 'quacks', 'seven-wonders', 'terraforming-mars',
    ],
  },
  {
    id: 'king-jouet',
    name: 'King Jouet',
    city: 'Toulon',
    gameIds: [
      'dobble', 'jungle-speed', 'taco-chat', 'skyjo', 'six-qui-prend',
      'cluedo', 'labyrinth', 'rummikub', 'qwirkle', 'pictionary', 'taboo',
      'exploding-kittens', 'catan', 'ticket-to-ride', 'carcassonne', 'dixit',
      'kingdomino', 'blanc-manger-coco', 'pickomino', 'lucky-numbers',
    ],
  },
];

export function shopById(id: string): Shop | undefined {
  return SHOPS.find((shop) => shop.id === id);
}

export function shopsWithGame(gameId: string): Shop[] {
  return SHOPS.filter((shop) => shop.gameIds.includes(gameId));
}
