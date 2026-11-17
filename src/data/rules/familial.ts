import type { GameRules } from '../../types/game';

/** Rule summaries for the familial games, written by the Ludik team (D009: summaries, never the rulebook). */
export const RULES_FAMILIAL: Record<string, GameRules> = {
  'sushi-go': {
    officiel: [
      'But : marquer le plus de points en composant le meilleur repas de sushis en trois manches.',
      'Chaque joueur reçoit une main de cartes. Tout le monde choisit une carte en même temps, la pose devant soi, puis passe le reste de sa main à son voisin.',
      'Chaque plat marque à sa façon : les sashimis par trois, les tempuras par deux, les makis à la majorité, le wasabi triple le nigiri suivant. Les puddings sont comptés à la fin de la partie.',
    ],
    simplifie: [
      'Choisis une carte et passe le reste à ton voisin.',
      'Tout le monde révèle en même temps.',
      'Chaque plat marque différemment.',
      'Trois manches.',
      'Les puddings comptent à la fin.',
    ],
  },
  'camel-up': {
    officiel: [
      'But : avoir le plus d’argent en pariant sur les chameaux d’une course folle.',
      'À son tour, on fait une action : prendre un ticket de pari sur le chameau en tête de l’étape, poser sa tuile désert, lancer un dé de la pyramide pour faire avancer un chameau, ou parier sur le gagnant ou le perdant final.',
      'Les chameaux s’empilent : celui du dessus est en tête, et ceux qui sont dessous transportent ceux du dessus. Les bons paris rapportent, les mauvais coûtent.',
    ],
    simplifie: [
      'Parie, pose une tuile ou lance un dé.',
      'Les chameaux s’empilent et se transportent.',
      'Les bons paris de l’étape rapportent.',
      'Pariez aussi sur le gagnant final.',
      'Le plus riche gagne.',
    ],
  },
  'draftosaurus': {
    officiel: [
      'But : avoir le zoo de dinosaures qui rapporte le plus de points.',
      'Chacun pioche des dinosaures en bois dans un sac. Tout le monde en garde un, le pose dans un enclos de son parc, puis passe le reste au voisin.',
      'Le joueur qui lance le dé impose une contrainte aux autres : poser dans la forêt, sur la plaine, dans un enclos vide… Chaque enclos marque selon ses propres règles. Deux manches.',
    ],
    simplifie: [
      'Garde un dinosaure, passe les autres.',
      'Pose-le dans un enclos de ton parc.',
      'Le dé impose une contrainte aux autres.',
      'Chaque enclos a sa propre façon de marquer.',
      'Deux manches, puis on compte.',
    ],
  },
  'point-salad': {
    officiel: [
      'But : avoir le plus de points avec ses cartes d’objectifs et ses légumes.',
      'Chaque carte a un objectif d’un côté et un légume de l’autre. À son tour, on prend soit une carte objectif, soit deux légumes au marché. On peut retourner une carte objectif en légume une fois par tour.',
      'Les objectifs comptent les légumes : par paires, par majorités, par types manquants, etc. La partie s’arrête quand il n’y a plus de cartes.',
    ],
    simplifie: [
      'Prends une carte objectif ou deux légumes.',
      'Chaque objectif compte certains légumes.',
      'Tu peux retourner un objectif en légume.',
      'Plus de cartes : on compte.',
    ],
  },
  'zooloretto': {
    officiel: [
      'But : avoir le zoo qui attire le plus de visiteurs.',
      'À son tour, on pioche une tuile et on la place sur un camion, ou on prend un camion pour la manche. Quand tout le monde a pris un camion, la manche s’arrête.',
      'On place ses animaux dans des enclos d’une seule espèce. Un enclos plein ou presque rapporte beaucoup ; les animaux en trop vont dans la grange et coûtent des points.',
    ],
    simplifie: [
      'Pioche une tuile et pose-la sur un camion.',
      'Ou prends un camion et passe la manche.',
      'Range tes animaux par espèce.',
      'Les enclos pleins rapportent beaucoup.',
      'La grange en fin de partie coûte des points.',
    ],
  },
  'colt-express': {
    officiel: [
      'But : être le bandit le plus riche à la fin du voyage en train.',
      'Chaque manche se joue en deux phases. D’abord, on programme ses actions en posant une carte à tour de rôle : se déplacer, changer d’étage, voler, frapper, tirer, déplacer le marshal. Certaines cartes sont posées face cachée.',
      'Ensuite, on résout toutes les actions dans l’ordre. Les cartes balle reçues encombrent le paquet. Le pistolero le plus actif reçoit un bonus.',
    ],
    simplifie: [
      'Programmez vos actions en posant une carte à tour de rôle.',
      'Puis on exécute toutes les actions dans l’ordre.',
      'Volez des bourses, des bijoux, la mallette.',
      'Les balles reçues encombrent ta main.',
      'Le plus riche à la fin gagne.',
    ],
  },
  'takenoko': {
    officiel: [
      'But : réaliser des objectifs de parcelles, de jardinier et de panda dans le jardin impérial.',
      'À son tour, on lance le dé météo puis on fait deux actions différentes : poser une parcelle, prendre un aménagement d’irrigation, déplacer le jardinier qui fait pousser le bambou, déplacer le panda qui le mange, ou piocher un objectif.',
      'Le panda et le jardinier se déplacent en ligne droite. La fin est déclenchée par un certain nombre d’objectifs réalisés.',
    ],
    simplifie: [
      'Lance le dé météo.',
      'Fais deux actions différentes.',
      'Le jardinier fait pousser le bambou, le panda le mange.',
      'Réalise tes objectifs.',
      'L’empereur arrive : dernier tour.',
    ],
  },
  'isle-of-cats': {
    officiel: [
      'But : sauver le plus de chats et marquer des points en les plaçant sur son bateau.',
      'Chaque manche, on drafte des cartes qu’il faut payer en poissons pour les garder. Ensuite, on utilise des bottes pour attirer des chats, qu’on place sur son bateau comme des pièces de puzzle.',
      'Les familles de chats de même couleur, les rats couverts, les pièces remplies et les objectifs de leçons rapportent des points.',
    ],
    simplifie: [
      'Choisis des cartes et paie-les en poissons.',
      'Sauve des chats grâce aux cartes de bottes.',
      'Place-les sur ton bateau comme un puzzle.',
      'Couvre les rats et remplis les pièces.',
      'Cinq manches puis on compte.',
    ],
  },
  'cascadia': {
    officiel: [
      'But : créer le plus bel écosystème en combinant habitats et animaux.',
      'À son tour, on prend une paire tuile habitat + jeton animal au marché. On pose la tuile pour agrandir son paysage, puis l’animal sur une tuile qui l’accepte.',
      'Chaque animal marque selon une carte objectif commune : les ours par paires, les saumons en courant, etc. Les plus grandes zones de chaque habitat rapportent aussi.',
    ],
    simplifie: [
      'Prends une tuile et un animal au marché.',
      'Pose la tuile pour agrandir ton paysage.',
      'Place l’animal sur une tuile compatible.',
      'Chaque animal suit sa carte objectif.',
      'Les grandes zones d’habitat rapportent des bonus.',
    ],
  },
  'alhambra': {
    officiel: [
      'But : bâtir l’Alhambra la plus prestigieuse en employant les bons artisans.',
      'À son tour, on prend de l’argent, on achète une tuile bâtiment avec la monnaie demandée, ou on réorganise son palais. Payer le montant exact permet de rejouer.',
      'Il y a trois décomptes : on marque pour la majorité de chaque type de bâtiment et pour sa plus longue muraille.',
    ],
    simplifie: [
      'Prends de l’argent ou achète un bâtiment.',
      'Chaque bâtiment demande sa monnaie.',
      'Montant exact : tu rejoues.',
      'Ajoute les bâtiments à ton palais.',
      'Trois décomptes : majorités et murailles.',
    ],
  },
  'six-qui-prend': {
    officiel: [
      'But : ramasser le moins de têtes de bœuf possible.',
      'Quatre rangées démarrent avec une carte. Chacun choisit en secret une carte de sa main, puis on les révèle et on les place de la plus petite à la plus grande.',
      'Chaque carte se place au bout de la rangée dont la dernière carte est la plus proche en dessous. La sixième carte d’une rangée fait ramasser les cinq premières. Une carte trop petite oblige à ramasser une rangée au choix.',
    ],
    simplifie: [
      'Chacun choisit une carte en secret.',
      'On les pose de la plus petite à la plus grande.',
      'Chaque carte va sur la rangée la plus proche en dessous.',
      'La 6e carte d’une rangée ramasse les 5 autres.',
      'Le moins de têtes de bœuf gagne.',
    ],
  },
  'skyjo': {
    officiel: [
      'But : avoir le moins de points à la fin de la partie.',
      'Chacun a 12 cartes face cachée en grille et en retourne deux. À son tour, on pioche une carte et on l’échange avec une de sa grille, ou on la défausse et on retourne une carte.',
      'Trois cartes identiques dans une colonne sont défaussées. Quand un joueur a tout retourné, les autres jouent un dernier tour. Celui qui a fini doit avoir le plus petit score, sinon ses points doublent. On joue jusqu’à ce que quelqu’un dépasse 100.',
    ],
    simplifie: [
      '12 cartes face cachée, retournes-en 2.',
      'Pioche et échange, ou défausse et retourne.',
      '3 cartes identiques en colonne : on les retire.',
      'Toutes retournées : dernier tour pour les autres.',
      'Le plus petit score gagne.',
    ],
  },
  'qwirkle': {
    officiel: [
      'But : marquer le plus de points en formant des lignes de tuiles.',
      'Il y a six formes et six couleurs. Une ligne ne contient que des tuiles d’une même forme ou d’une même couleur, sans doublon.',
      'À son tour, on pose une ou plusieurs tuiles sur une même ligne, ou on échange des tuiles. Chaque ligne formée ou prolongée rapporte autant de points que de tuiles. Une ligne de six est un Qwirkle et rapporte 6 points de plus.',
    ],
    simplifie: [
      'Pose des tuiles sur une même ligne.',
      'Une ligne : même forme ou même couleur, sans doublon.',
      'Chaque tuile de la ligne vaut un point.',
      'Six tuiles : Qwirkle, 6 points bonus.',
      'Plus de tuiles : on compte.',
    ],
  },
  'labyrinth': {
    officiel: [
      'But : trouver tous ses trésors puis revenir à sa case de départ.',
      'À son tour, on fait coulisser une rangée ou une colonne en y glissant la tuile en trop, ce qui modifie les couloirs. On ne peut pas annuler le coup du joueur précédent.',
      'Ensuite, on déplace son pion aussi loin qu’on veut dans les couloirs ouverts. Atteindre le trésor indiqué par sa carte permet de passer au suivant.',
    ],
    simplifie: [
      'Fais coulisser une rangée avec la tuile en trop.',
      'Déplace ton pion dans les couloirs ouverts.',
      'Atteins le trésor de ta carte.',
      'Passe au trésor suivant.',
      'Tous trouvés : retourne à ton départ.',
    ],
  },
  'cluedo': {
    officiel: [
      'But : découvrir qui a commis le meurtre, avec quelle arme et dans quelle pièce.',
      'Trois cartes sont cachées dans l’enveloppe : un suspect, une arme et une pièce. Le reste est distribué. À son tour, on lance les dés pour se déplacer ; dans une pièce, on peut émettre une hypothèse.',
      'Le joueur suivant qui peut la réfuter montre une carte en secret. On note tout sur sa fiche. Quand on est sûr, on accuse : en cas d’erreur, on est éliminé.',
    ],
    simplifie: [
      'Lance les dés et entre dans une pièce.',
      'Propose un suspect, une arme, cette pièce.',
      'Un joueur te montre en secret une carte qui contredit.',
      'Coche tes indices sur ta fiche.',
      'Sûr de toi ? Accuse. Erreur : éliminé.',
    ],
  },
  'king-of-tokyo': {
    officiel: [
      'But : être le premier à 20 points de victoire, ou le dernier monstre en vie.',
      'À son tour, on lance six dés et on peut relancer deux fois. Les chiffres rapportent des points par série de trois, les griffes blessent, les cœurs soignent et les éclairs donnent de l’énergie.',
      'Le monstre dans Tokyo frappe tous les autres, et les autres le frappent. Il peut fuir quand il est blessé. L’énergie achète des cartes pouvoir.',
    ],
    simplifie: [
      'Lance 6 dés, relance-en 2 fois.',
      'Trois chiffres identiques : des points.',
      'Griffes : tu blesses. Cœurs : tu te soignes.',
      'Le monstre dans Tokyo tape tout le monde.',
      '20 points ou dernier debout : gagné.',
    ],
  },
  'bohnanza': {
    officiel: [
      'But : avoir le plus de thalers en plantant et en récoltant des haricots.',
      'On ne doit jamais changer l’ordre de ses cartes en main. À son tour, on plante obligatoirement la première carte de sa main dans un de ses champs, puis on peut planter la deuxième.',
      'Ensuite, on retourne deux cartes et on négocie librement avec tout le monde. Un champ ne contient qu’une sorte de haricot ; le récolter rapporte des thalers selon le nombre de haricots.',
    ],
    simplifie: [
      'Ne change jamais l’ordre de ta main.',
      'Plante ta première carte, éventuellement la deuxième.',
      'Retourne 2 cartes et négocie avec tout le monde.',
      'Un champ = une sorte de haricot.',
      'Récolte pour gagner des thalers.',
    ],
  },
  'heat': {
    officiel: [
      'But : franchir la ligne d’arrivée en premier après le nombre de tours prévu.',
      'Chaque tour, on choisit sa vitesse avec le levier de vitesse, puis on joue autant de cartes que son rapport. On avance de la valeur totale.',
      'Dans un virage, dépasser la vitesse limite oblige à payer des cartes Chaleur. Sans chaleur disponible, on part en tête-à-queue. L’aspiration derrière une voiture permet d’avancer encore.',
    ],
    simplifie: [
      'Choisis ton rapport de vitesse.',
      'Joue autant de cartes que ton rapport.',
      'Trop vite dans un virage : paie de la chaleur.',
      'Plus de chaleur : tête-à-queue.',
      'Profite de l’aspiration derrière les autres.',
    ],
  },
  'quacks': {
    officiel: [
      'But : avoir le plus de points en préparant des potions sans faire exploser sa marmite.',
      'Chaque manche, tout le monde tire en même temps des ingrédients de son sac et les pose dans sa marmite. Les pétards blancs sont dangereux : au-delà de 7 points de pétards, la marmite explose.',
      'On s’arrête quand on veut. On gagne ensuite de l’argent ou des points ; une explosion oblige à choisir l’un des deux. L’argent achète de nouveaux ingrédients pour son sac. Neuf manches.',
    ],
    simplifie: [
      'Pioche des ingrédients dans ton sac.',
      'Pose-les dans ta marmite : plus loin, plus de valeur.',
      'Trop de pétards blancs : explosion.',
      'Arrête-toi quand tu veux.',
      'Achète de nouveaux ingrédients après chaque manche.',
    ],
  },
  'harmonies': {
    officiel: [
      'But : marquer le plus de points en créant des paysages et en y accueillant des animaux.',
      'À son tour, on prend un groupe de trois jetons au centre et on les place sur son plateau : eau, montagne, champs, arbres, bâtiments. Certains s’empilent.',
      'On peut prendre des cartes animal dont les cubes se placent sur un motif de paysage précis. Les paysages et les animaux placés rapportent des points.',
    ],
    simplifie: [
      'Prends 3 jetons au centre.',
      'Pose-les pour créer des paysages.',
      'Prends une carte animal.',
      'Place un animal quand son motif est sur ton plateau.',
      'Paysages et animaux rapportent des points.',
    ],
  },
  'sea-salt-paper': {
    officiel: [
      'But : atteindre un nombre de points qui dépend du nombre de joueurs.',
      'À son tour, on pioche deux cartes et on en garde une, ou on prend la carte du dessus d’une défausse. On peut poser des paires de cartes pour déclencher leurs effets.',
      'Avec 7 points en main, on peut finir la manche : « Stop » pour compter tout de suite, ou « Dernière chance » pour laisser un tour aux autres en pariant qu’on aura le meilleur score.',
    ],
    simplifie: [
      'Pioche 2 cartes et garde-en une.',
      'Pose des paires pour déclencher leurs effets.',
      '7 points en main : tu peux finir la manche.',
      '« Stop » ou « Dernière chance ».',
      'Premier au score cible : gagné.',
    ],
  },
  'pickomino': {
    officiel: [
      'But : avoir le plus de vers sur ses tuiles brochettes à la fin.',
      'À son tour, on lance huit dés. On met de côté tous les dés d’une même valeur, puis on relance le reste. On ne peut pas reprendre une valeur déjà mise de côté.',
      'On s’arrête quand on veut si on a au moins un ver : on prend une brochette du centre dont la valeur est inférieure ou égale, ou celle du dessus de la pile d’un joueur si la valeur est exacte. Un échec coûte sa dernière brochette.',
    ],
    simplifie: [
      'Lance 8 dés.',
      'Mets de côté tous les dés d’une valeur.',
      'Jamais deux fois la même valeur.',
      'Arrête-toi avec au moins un ver.',
      'Prends une brochette : son total de vers compte.',
    ],
  },
  'rummikub': {
    officiel: [
      'But : être le premier à poser toutes ses tuiles.',
      'Les tuiles vont de 1 à 13 en quatre couleurs, avec deux jokers. Pour sa première pose, il faut au moins 30 points en combinaisons.',
      'On pose des suites d’une même couleur ou des séries d’un même nombre en couleurs différentes. On peut réorganiser toutes les combinaisons de la table, tant qu’elles restent valides. Si on ne pose rien, on pioche.',
    ],
    simplifie: [
      'Pose des suites (même couleur) ou des séries (même nombre).',
      'Première pose : au moins 30 points.',
      'Réorganise la table si tout reste valide.',
      'Si tu ne poses rien, pioche une tuile.',
      'Première main vide : gagné.',
    ],
  },
  'machi-koro': {
    officiel: [
      'But : construire les quatre monuments de sa ville avant les autres.',
      'À son tour, on lance un dé (deux quand on a la gare). Chaque bâtiment qui porte ce numéro rapporte des pièces : les bleus à tout le monde, les verts seulement au joueur actif, les rouges en volant le joueur actif.',
      'Ensuite, on achète un bâtiment ou un monument. Les monuments donnent des avantages : deux dés, rejouer sur un double, relancer.',
    ],
    simplifie: [
      'Lance le dé.',
      'Les bâtiments du chiffre rapportent des pièces.',
      'Achète un bâtiment ou un monument.',
      'Les monuments donnent des pouvoirs.',
      '4 monuments : gagné.',
    ],
  },
  'lucky-numbers': {
    officiel: [
      'But : être le premier à remplir sa grille de 4 × 4.',
      'Chaque ligne et chaque colonne doit être en ordre croissant, de haut en bas et de gauche à droite. On commence avec quatre trèfles sur la diagonale.',
      'À son tour, on prend un trèfle face cachée ou face visible et on le place dans sa grille, éventuellement en remplaçant un autre, ou on le défausse face visible.',
    ],
    simplifie: [
      'Ta grille commence avec 4 trèfles sur la diagonale.',
      'Prends un trèfle caché ou visible.',
      'Place-le en respectant l’ordre croissant.',
      'Ou remplace un trèfle, ou défausse.',
      'Grille remplie : gagné.',
    ],
  },
  'flip-7': {
    officiel: [
      'But : être le premier à atteindre 200 points en accumulant des cartes numérotées de 0 à 12.',
      'À son tour, on choisit de prendre une carte de plus ou de s’arrêter. Si la carte reçue a le même numéro qu’une carte déjà devant soi, on perd tous ses points de la manche.',
      'Avec sept numéros différents, on gagne un bonus de 15 points et la manche s’arrête. Des cartes actions et bonus pimentent : geler un joueur, forcer à piocher trois cartes, seconde chance, multiplicateur.',
    ],
    simplifie: [
      'Prends une carte ou arrête-toi.',
      'Un doublon : tu perds toute ta manche.',
      'Sept numéros différents : bonus de 15 points.',
      'Les cartes actions piègent ou aident.',
      'Premier à 200 points : gagné.',
    ],
  },
};
