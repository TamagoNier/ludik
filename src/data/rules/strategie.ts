import type { GameRules } from '../../types/game';

/** Rule summaries for the strategie games, written by the Ludik team (D009: summaries, never the rulebook). */
export const RULES_STRATEGIE: Record<string, GameRules> = {
  'azul': {
    officiel: [
      'But : marquer le plus de points en décorant le mur de son palais avec des carreaux de faïence.',
      'À son tour, on prend tous les carreaux d’une même couleur sur une fabrique (le reste part au centre) ou au centre de la table, et on les place sur une ligne de motif de son plateau. Une ligne ne contient qu’une couleur ; les carreaux en trop tombent au plancher et font perdre des points.',
      'Quand toutes les fabriques sont vides, chaque ligne complète envoie un carreau sur le mur, qui marque selon les carreaux voisins. La partie s’arrête quand quelqu’un complète une ligne horizontale du mur ; bonus pour lignes, colonnes et couleurs complètes.',
    ],
    simplifie: [
      'Prends tous les carreaux d’une couleur sur une fabrique.',
      'Le reste de la fabrique part au centre.',
      'Range-les sur une ligne de ton plateau, une couleur par ligne.',
      'Les carreaux en trop tombent et coûtent des points.',
      'Fin de manche : chaque ligne pleine pose un carreau sur ton mur et marque.',
    ],
  },
  'seven-wonders': {
    officiel: [
      'But : avoir la civilisation la plus prestigieuse au bout de trois âges, en points de victoire.',
      'À chaque tour, tout le monde choisit une carte de sa main et passe le reste à son voisin. On joue la carte en payant son coût en ressources ou en pièces, on la défausse contre 3 pièces, ou on l’utilise pour construire une étape de sa merveille. On peut acheter des ressources aux voisins.',
      'À la fin de chaque âge, on compare sa force militaire avec ses deux voisins. Après le troisième âge, on additionne points militaires, trésor, merveille, bâtiments civils, sciences, commerce et guildes.',
    ],
    simplifie: [
      'Choisis une carte, passe le reste au voisin.',
      'Construis-la, vends-la ou utilise-la pour ta merveille.',
      'Achète les ressources qui te manquent aux voisins.',
      'Fin d’âge : bataille contre tes voisins.',
      'Trois âges, puis on compte tous les points.',
    ],
  },
  'carcassonne': {
    officiel: [
      'But : marquer le plus de points en construisant un paysage de tuiles et en y plaçant ses partisans.',
      'À son tour, on pioche une tuile et on la pose à côté des tuiles déjà en jeu, en respectant les bords : route contre route, ville contre ville, pré contre pré. On peut ensuite placer un partisan sur un élément de cette tuile, s’il n’est pas déjà occupé.',
      'Une route, une ville ou une abbaye terminée rapporte immédiatement des points à son propriétaire, qui récupère son partisan. En fin de partie, les éléments incomplets et les prés marquent aussi.',
    ],
    simplifie: [
      'Pioche une tuile et pose-la en raccordant les bords.',
      'Tu peux poser un partisan sur un élément libre.',
      'Élément terminé : tu marques et tu récupères ton partisan.',
      'À la fin, les prés et les éléments inachevés comptent aussi.',
    ],
  },
  'splendor': {
    officiel: [
      'But : être le premier à 15 points de prestige en achetant des mines, des transports et des boutiques de pierres précieuses.',
      'À son tour, on fait une seule action : prendre trois jetons de couleurs différentes, prendre deux jetons d’une même couleur s’il en reste au moins quatre, réserver une carte en prenant un joker or, ou acheter une carte.',
      'Chaque carte achetée donne une réduction permanente d’une pierre. Les nobles viennent rendre visite automatiquement quand on a assez de bonus d’une combinaison. Quand quelqu’un atteint 15 points, on finit le tour.',
    ],
    simplifie: [
      'Prends 3 jetons différents ou 2 identiques.',
      'Ou réserve une carte, ou achète une carte.',
      'Chaque carte achetée te fait une réduction pour toujours.',
      'Les nobles viennent seuls quand tu as les bons bonus.',
      '15 points : on termine le tour et on compare.',
    ],
  },
  'catan': {
    officiel: [
      'But : être le premier à 10 points de victoire en développant ses colonies sur l’île de Catane.',
      'À son tour, on lance deux dés : chaque terrain portant ce numéro produit une ressource pour les colonies et villes adjacentes. On peut ensuite échanger avec les autres joueurs ou avec la banque, puis construire routes, colonies, villes ou cartes développement.',
      'Un 7 active le voleur : ceux qui ont plus de 7 cartes en défaussent la moitié, et le joueur actif bloque un terrain et vole une carte. Colonie : 1 point, ville : 2, plus la plus longue route et la plus grande armée.',
    ],
    simplifie: [
      'Lance les dés : les terrains du numéro produisent.',
      'Échange tes ressources avec les autres ou la banque.',
      'Construis routes, colonies, villes.',
      'Un 7 : le voleur bloque une case et vole une carte.',
      'Premier à 10 points : gagné.',
    ],
  },
  'ticket-to-ride': {
    officiel: [
      'But : marquer le plus de points en prenant des liaisons ferroviaires et en reliant les villes de ses cartes Destination.',
      'À son tour, on fait une action : piocher deux cartes Wagon, prendre une liaison en défaussant autant de cartes de sa couleur que de cases, ou piocher de nouvelles cartes Destination. Une locomotive face visible compte comme deux cartes.',
      'Les liaisons rapportent des points selon leur longueur. En fin de partie, chaque destination réussie rapporte ses points, chaque destination ratée les fait perdre. Bonus pour le plus long chemin.',
    ],
    simplifie: [
      'Pioche 2 cartes Wagon, ou prends une liaison, ou pioche des destinations.',
      'Une liaison se paie avec des cartes de sa couleur.',
      'Plus la liaison est longue, plus elle rapporte.',
      'Destinations réussies : bonus. Ratées : malus.',
      'Quelqu’un n’a plus que 2 wagons : dernier tour.',
    ],
  },
  'kingdomino': {
    officiel: [
      'But : construire le royaume de 5 × 5 cases qui rapporte le plus de points.',
      'On aligne des dominos par ordre de valeur. Chaque joueur place son roi sur le domino qu’il veut ; les dominos les plus intéressants obligent à jouer plus tard au tour suivant.',
      'On ajoute son domino à son royaume : au moins un côté doit toucher un terrain identique ou son château. Chaque zone d’un même terrain marque sa taille multipliée par le nombre de couronnes qu’elle contient.',
    ],
    simplifie: [
      'Choisis un domino avec ton roi.',
      'Un bon domino te fait jouer plus tard au tour suivant.',
      'Raccorde-le à un terrain identique ou à ton château.',
      'Royaume de 5 × 5 cases maximum.',
      'Points : taille de la zone × couronnes.',
    ],
  },
  'wingspan': {
    officiel: [
      'But : attirer les oiseaux les plus intéressants dans sa réserve naturelle, en quatre manches.',
      'À son tour, on fait une action : jouer un oiseau en payant sa nourriture et ses œufs, ou activer une des trois rangées de son plateau pour prendre de la nourriture, pondre des œufs ou piocher des cartes Oiseau. Plus une rangée a d’oiseaux, plus l’action est forte, et chaque oiseau de la rangée déclenche son pouvoir.',
      'Chaque manche a un objectif commun et on a moins d’actions à chaque manche. On marque les points des oiseaux, les bonus, les œufs, la nourriture stockée et les cartes glissées.',
    ],
    simplifie: [
      'Joue un oiseau ou active une rangée de ton plateau.',
      'Forêt : nourriture. Prairie : œufs. Zone humide : cartes.',
      'Les oiseaux de la rangée déclenchent leurs pouvoirs.',
      'Un objectif commun par manche, 4 manches.',
      'On compte oiseaux, œufs, bonus et objectifs.',
    ],
  },
  'terraforming-mars': {
    officiel: [
      'But : marquer le plus de points en participant à la terraformation de Mars : température, oxygène et océans.',
      'Chaque génération, on achète des cartes Projet puis on joue chacun son tour une ou deux actions : jouer une carte, utiliser un projet standard, poser des forêts ou des villes, réclamer un objectif ou financer une récompense.',
      'La production de chaque ressource est versée en fin de génération. La partie s’arrête quand les trois paramètres sont au maximum ; on compte le niveau de terraformation, les tuiles, les cartes et les récompenses.',
    ],
    simplifie: [
      'Achète des cartes Projet au début de chaque génération.',
      'Joue 1 ou 2 actions par tour, jusqu’à ce que tout le monde passe.',
      'Fais monter température, oxygène et océans.',
      'Ta production te paie à chaque génération.',
      'Mars terraformée : on compte les points.',
    ],
  },
  'seven-wonders-duel': {
    officiel: [
      'But : gagner par la science, par la puissance militaire ou aux points à la fin du troisième âge.',
      'Les cartes sont disposées en structure, certaines face cachée. À son tour, on prend une carte accessible et on la construit, on la défausse contre des pièces, ou on l’utilise pour construire une de ses merveilles.',
      'Les ressources manquantes s’achètent à la banque, plus cher si l’adversaire les produit. Six symboles scientifiques différents ou le pion conflit dans la capitale adverse donnent une victoire immédiate.',
    ],
    simplifie: [
      'Prends une carte accessible dans la structure.',
      'Construis-la, vends-la ou bâtis une merveille.',
      'Les ressources de l’adversaire te coûtent plus cher.',
      'Six sciences différentes ou capitale prise : victoire immédiate.',
      'Sinon, on compte les points après 3 âges.',
    ],
  },
  'coup': {
    officiel: [
      'But : être le dernier joueur à garder de l’influence, c’est-à-dire au moins une carte personnage face cachée.',
      'À son tour, on fait une action : prendre 1 pièce, 2 pièces, ou utiliser le pouvoir d’un personnage, qu’on l’ait vraiment ou non. Duc : 3 pièces, Assassin : faire perdre une carte pour 3 pièces, Capitaine : voler 2 pièces, Ambassadeur : échanger ses cartes. La Comtesse bloque l’Assassin.',
      'N’importe qui peut mettre en doute un personnage annoncé : le menteur, ou l’accusateur à tort, perd une carte. Avec 7 pièces, on peut lancer un coup d’État, inévitable ; à 10 pièces, c’est obligatoire.',
    ],
    simplifie: [
      'Prends des pièces ou annonce un personnage, même sans l’avoir.',
      'Les autres peuvent dire « je ne te crois pas ».',
      'Celui qui avait tort perd une carte.',
      '7 pièces : coup d’État, ta cible perd une carte.',
      'Dernier avec une carte : gagné.',
    ],
  },
  'love-letter': {
    officiel: [
      'But : faire parvenir sa lettre à la princesse en finissant la manche avec la carte la plus forte, ou en étant le dernier en lice.',
      'Chacun a une carte en main. À son tour, on pioche une carte et on en joue une des deux, dont l’effet s’applique : deviner la carte d’un joueur pour l’éliminer, regarder une main, comparer les mains, échanger, se protéger…',
      'Quand la pioche est vide, la plus forte carte gagne la manche et un jeton d’affection. On gagne avec un nombre de jetons qui dépend du nombre de joueurs.',
    ],
    simplifie: [
      'Tu as une carte, tu en pioches une deuxième.',
      'Joue l’une des deux et applique son effet.',
      'Certains effets éliminent un joueur pour la manche.',
      'Pioche vide : la plus forte carte gagne la manche.',
      'Assez de jetons d’affection : gagné.',
    ],
  },
  'ark-nova': {
    officiel: [
      'But : concevoir un zoo moderne et soutenir des projets de conservation, jusqu’à ce que ses deux compteurs, attrait et conservation, se croisent.',
      'On dispose de cinq cartes Action dont la puissance dépend de leur position : Cartes, Construction, Animaux, Association et Mécénat. Après une action, la carte utilisée revient en position la plus faible et les autres avancent.',
      'On construit des enclos, on y installe des animaux qui augmentent l’attrait, et on soutient des projets qui font monter la conservation. La fin est déclenchée quand les deux compteurs se croisent ; la plus grande avance gagne.',
    ],
    simplifie: [
      'Choisis une de tes 5 actions : plus elle est à droite, plus elle est forte.',
      'L’action utilisée revient à gauche, les autres avancent.',
      'Construis des enclos et accueille des animaux.',
      'Soutiens des projets de conservation.',
      'Les deux compteurs se croisent : la partie se termine.',
    ],
  },
  'agricola': {
    officiel: [
      'But : avoir la ferme la plus prospère et la plus variée en 14 tours.',
      'À chaque tour, les joueurs placent chacun leur tour un membre de leur famille sur une case Action libre : prendre du bois, labourer un champ, semer, construire des clôtures, acquérir des animaux, agrandir la maison, avoir un enfant…',
      'À certains tours, c’est la récolte : il faut nourrir chaque membre de la famille, sinon on prend des cartes Mendicité. On marque selon les champs, pâturages, céréales, légumes, animaux, pièces et famille ; les catégories vides coûtent des points.',
    ],
    simplifie: [
      'Pose un membre de ta famille sur une action libre.',
      'Récupère des ressources, cultive, élève, construis.',
      'Lors des récoltes, nourris toute ta famille.',
      'Une case déjà prise n’est plus disponible.',
      'À la fin, chaque partie de ta ferme vide coûte des points.',
    ],
  },
  'puerto-rico': {
    officiel: [
      'But : marquer le plus de points en développant sa colonie : bâtiments et marchandises expédiées en Europe.',
      'À tour de rôle, chaque joueur choisit un rôle : colon, maire, bâtisseur, producteur, marchand, capitaine ou chercheur d’or. Tous les joueurs effectuent l’action du rôle, mais celui qui l’a choisi profite d’un privilège.',
      'On produit des marchandises dans des plantations occupées par des colons, puis on les vend ou on les expédie contre des points. La partie s’arrête quand les colons ou les points sont épuisés, ou qu’une ville est pleine.',
    ],
    simplifie: [
      'Choisis un rôle : tout le monde l’utilise, toi avec un bonus.',
      'Installe des colons dans tes plantations et bâtiments.',
      'Produis puis vends ou expédie tes marchandises.',
      'Les expéditions et les bâtiments donnent des points.',
    ],
  },
  'dominion': {
    officiel: [
      'But : avoir le plus de points de victoire dans son paquet quand la partie s’arrête.',
      'Chacun commence avec un petit paquet de 10 cartes. À son tour, on pioche 5 cartes, on joue une carte Action, puis on utilise ses trésors pour acheter une carte dans la réserve, qui va dans sa défausse.',
      'Quand la pioche est vide, on mélange sa défausse pour reformer son paquet. Les cartes Victoire rapportent des points mais encombrent la main. La partie s’arrête quand les Provinces ou trois piles sont épuisées.',
    ],
    simplifie: [
      'Pioche 5 cartes.',
      'Joue une action, puis achète une carte avec tes trésors.',
      'La carte achetée va dans ta défausse.',
      'Pioche vide : mélange ta défausse.',
      'Les Provinces rapportent des points, mais encombrent ta main.',
    ],
  },
  'everdell': {
    officiel: [
      'But : avoir la cité de la forêt la plus riche en points au bout des quatre saisons.',
      'À son tour, on fait une action : poser un ouvrier sur un lieu pour récolter des ressources, jouer une carte Construction ou Créature dans sa cité, ou préparer la saison suivante pour récupérer ses ouvriers et en gagner de nouveaux.',
      'Une créature peut s’installer gratuitement si on a la construction qui lui correspond. La cité est limitée à 15 cartes. On compte les cartes, les jetons, les événements et les cartes prospérité.',
    ],
    simplifie: [
      'Pose un ouvrier, joue une carte ou change de saison.',
      'Les ouvriers ramènent bois, résine, galets et baies.',
      'Une construction peut accueillir une créature gratuitement.',
      '15 cartes maximum dans ta cité.',
      'Après l’automne, on compte les points.',
    ],
  },
  'scythe': {
    officiel: [
      'But : avoir le plus d’argent à la fin de la partie, en fonction de sa popularité, de son territoire, de ses ressources et de ses étoiles.',
      'À son tour, on choisit un emplacement de son plateau, différent du précédent, et on fait l’action du haut puis celle du bas : se déplacer, produire, échanger ou renforcer sa popularité, puis améliorer, déployer un mécha, construire ou recruter.',
      'Les combats se règlent par une enchère secrète de puissance plus des cartes. Chaque objectif atteint donne une étoile. La partie s’arrête dès qu’un joueur pose sa sixième étoile.',
    ],
    simplifie: [
      'Choisis une section de ton plateau, différente du tour précédent.',
      'Fais l’action du haut, puis celle du bas.',
      'Combats par enchère secrète de puissance.',
      'Chaque objectif atteint te donne une étoile.',
      'Sixième étoile : fin de partie, on compte l’argent.',
    ],
  },
  'brass-birmingham': {
    officiel: [
      'But : marquer le plus de points en développant industries et réseau de transport, d’abord à l’ère des canaux puis à l’ère du rail.',
      'À son tour, on joue deux cartes pour faire deux actions : construire une industrie, construire un lien, développer, vendre, emprunter ou explorer. Le charbon, le fer et la bière doivent être acheminés ou achetés au marché.',
      'Les industries vendues ou utilisées sont retournées et rapportent des revenus et des points. L’ordre du tour dépend de l’argent dépensé. On marque les liens et les industries retournées à la fin de chaque ère.',
    ],
    simplifie: [
      'Joue 2 cartes pour faire 2 actions par tour.',
      'Construis des industries et des canaux, puis des rails.',
      'Charbon et fer doivent être reliés ou achetés.',
      'Vends du coton, des poteries ou des produits avec de la bière.',
      'Fin de chaque ère : les liens et industries rapportent des points.',
    ],
  },
  'dune-imperium': {
    officiel: [
      'But : être le premier à 10 points de victoire, ou en avoir le plus quand la partie s’arrête.',
      'À son tour, on joue une carte pour envoyer un agent sur un emplacement du plateau, qui donne des ressources, de l’influence auprès des factions ou des troupes. Quand on n’a plus d’agents, on révèle les cartes restantes pour gagner de la persuasion et de la force.',
      'La persuasion achète de nouvelles cartes pour son paquet. Chaque manche se termine par un combat pour une récompense ; les troupes engagées comptent. L’influence auprès des factions donne aussi des points.',
    ],
    simplifie: [
      'Joue une carte pour envoyer un agent sur le plateau.',
      'Plus d’agents : révèle tes cartes restantes.',
      'Achète des cartes avec la persuasion.',
      'Combat en fin de manche pour une récompense.',
      'Premier à 10 points : gagné.',
    ],
  },
  'root': {
    officiel: [
      'But : être le premier à 30 points. Chaque faction joue avec ses propres règles.',
      'La Marquise de Chat construit et produit, la Dynastie de la Canopée suit un Décret qu’elle ne peut pas rompre, l’Alliance de la Forêt sème la révolte avec des sympathisants, et le Vagabond voyage seul, commerce et combat.',
      'Les combats se règlent avec deux dés : le défenseur prend le plus faible. Une carte Dominance permet de gagner autrement. Il faut surveiller le joueur en tête et coopérer contre lui au besoin.',
    ],
    simplifie: [
      'Chaque faction a ses propres règles : lis bien ta fiche.',
      'Contrôle des clairières pour construire et marquer.',
      'Les combats se règlent avec deux dés.',
      'Freinez ensemble le joueur en tête.',
      'Premier à 30 points : gagné.',
    ],
  },
  'viticulture': {
    officiel: [
      'But : être le premier à 20 points de victoire en faisant prospérer son domaine viticole.',
      'Chaque année a quatre saisons. Au printemps, on choisit l’ordre de réveil. En été et en hiver, on place ses ouvriers pour planter des vignes, construire, récolter, faire du vin, accueillir des visiteurs ou honorer des commandes.',
      'Le vin vieillit en cave d’année en année. Les commandes de vin rapportent des points et des revenus. Quand quelqu’un atteint 20 points, on termine l’année.',
    ],
    simplifie: [
      'Choisis ton heure de réveil au printemps.',
      'Place tes ouvriers en été puis en hiver.',
      'Plante, récolte, fais du vin.',
      'Honore des commandes de vin pour marquer.',
      '20 points : on termine l’année.',
    ],
  },
  'power-grid': {
    officiel: [
      'But : alimenter le plus de villes à la fin de la partie.',
      'Chaque tour suit le même ordre : enchères pour acheter des centrales, achat de matières premières (charbon, pétrole, déchets, uranium), extension de son réseau de villes, puis bureaucratie.',
      'Lors de la bureaucratie, on brûle ses matières premières pour alimenter des villes et on touche un revenu. Le joueur en tête joue en dernier pour les achats. La partie s’arrête quand un réseau atteint la taille fixée.',
    ],
    simplifie: [
      'Achète des centrales aux enchères.',
      'Achète du combustible : plus il est rare, plus il coûte cher.',
      'Étends ton réseau de villes.',
      'Alimente tes villes pour toucher un revenu.',
      'Le joueur en tête joue en dernier.',
    ],
  },
  'castles-of-burgundy': {
    officiel: [
      'But : avoir le plus de points après cinq phases en développant son duché.',
      'À son tour, on lance deux dés et on fait deux actions, une par dé : prendre une tuile du dépôt correspondant au dé, la placer sur la case du même chiffre de son domaine, vendre des marchandises, ou prendre des ouvriers qui modifient la valeur des dés.',
      'Chaque type de tuile a un effet : bâtiments, mines, animaux, navires, savoirs. Compléter une région rapporte des points, plus si elle est grande et complétée tôt.',
    ],
    simplifie: [
      'Lance tes 2 dés.',
      'Chaque dé permet une action.',
      'Prends une tuile et pose-la sur une case du même chiffre.',
      'Les ouvriers changent la valeur des dés.',
      'Région complète : des points, plus tôt c’est mieux.',
    ],
  },
  'lost-ruins-of-arnak': {
    officiel: [
      'But : avoir le plus de points après cinq manches d’exploration.',
      'À son tour, on fait une action principale : jouer une carte pour envoyer un archéologue sur un site, découvrir un nouveau site, affronter un gardien, acheter une carte, jouer un effet ou avancer sur la piste de recherche.',
      'Les cartes servent à se déplacer et à acheter, et rejoignent son paquet. La piste de recherche, les gardiens vaincus, les idoles et les cartes donnent des points.',
    ],
    simplifie: [
      'Joue une carte pour envoyer un archéologue sur un site.',
      'Découvre de nouveaux sites, affronte les gardiens.',
      'Achète des objets et des artefacts pour ton paquet.',
      'Progresse sur la piste de recherche.',
      'Cinq manches, puis on compte.',
    ],
  },
  'concordia': {
    officiel: [
      'But : avoir le plus de points, calculés par les dieux romains de ses cartes.',
      'À son tour, on joue une carte de sa main : déplacer ses colons, construire des maisons dans les villes pour produire des marchandises, commercer, acheter une nouvelle carte, ou reprendre toutes ses cartes avec le Tribun.',
      'Chaque carte achetée est liée à un dieu qui compte certains éléments en fin de partie : maisons, provinces, marchandises, colons. La partie s’arrête quand une personne a construit sa quinzième maison ou que les cartes sont épuisées.',
    ],
    simplifie: [
      'Joue une carte de ta main.',
      'Déplace tes colons et construis des maisons.',
      'Produis et vends des marchandises.',
      'Le Tribun reprend toutes tes cartes jouées.',
      'Chaque dieu de tes cartes compte des points à la fin.',
    ],
  },
  'small-world': {
    officiel: [
      'But : avoir le plus de pièces de victoire à la fin du dernier tour.',
      'On choisit une combinaison peuple + pouvoir parmi celles proposées. À son tour, on conquiert des régions en y plaçant des pions : 2 pions plus un par défenseur ou montagne.',
      'En fin de tour, chaque région occupée rapporte une pièce. Quand son peuple s’essouffle, on le met en déclin pour en choisir un nouveau au tour suivant ; le peuple en déclin continue de rapporter un peu.',
    ],
    simplifie: [
      'Choisis un peuple et son pouvoir.',
      'Conquiers des régions avec tes pions.',
      'Chaque région occupée rapporte une pièce.',
      'Peuple épuisé : mets-le en déclin et prends-en un autre.',
      'Le plus riche gagne.',
    ],
  },
  'jaipur': {
    officiel: [
      'But : remporter deux manches en devenant le marchand le plus riche du Maharadja.',
      'À son tour, on prend des cartes au marché ou on vend des marchandises. On peut prendre une carte, toutes les chameaux, ou échanger plusieurs cartes. Vendre se fait par lot d’une même marchandise ; plus le lot est gros, plus le bonus est grand.',
      'Les jetons de marchandises perdent de la valeur au fil des ventes. La manche s’arrête quand trois piles de jetons sont vides ou que la pioche est épuisée.',
    ],
    simplifie: [
      'Prends des cartes au marché, ou vends.',
      'Vends par lots d’une même marchandise.',
      'Les gros lots donnent des bonus.',
      'Les premiers à vendre touchent le plus.',
      'Deux manches gagnées : victoire.',
    ],
  },
  'santorini': {
    officiel: [
      'But : être le premier à faire monter un de ses bâtisseurs au troisième niveau d’un bâtiment.',
      'À son tour, on déplace un de ses deux bâtisseurs d’une case dans n’importe quelle direction : il peut monter d’un seul niveau à la fois, ou descendre de plusieurs.',
      'Puis ce bâtisseur construit un étage sur une case voisine. Un dôme bloque définitivement une case. Les cartes Divinité donnent à chaque joueur un pouvoir spécial.',
    ],
    simplifie: [
      'Déplace un de tes bâtisseurs d’une case.',
      'Tu peux monter d’un seul niveau à la fois.',
      'Puis construis un étage à côté de lui.',
      'Un dôme bloque la case pour toujours.',
      'Premier sur un troisième niveau : gagné.',
    ],
  },
  'hive': {
    officiel: [
      'But : encercler complètement la reine abeille adverse.',
      'Il n’y a pas de plateau : les pièces forment la ruche. À son tour, on pose une nouvelle pièce en contact avec ses propres pièces seulement, ou on déplace une pièce déjà posée.',
      'Chaque insecte se déplace à sa façon : la fourmi va loin, la sauterelle saute, l’araignée fait trois pas, le scarabée grimpe. La ruche ne doit jamais être coupée en deux. La reine doit être posée avant le quatrième tour.',
    ],
    simplifie: [
      'Pose une pièce ou déplace une pièce déjà posée.',
      'Chaque insecte se déplace à sa façon.',
      'La ruche ne doit jamais être coupée en deux.',
      'Pose ta reine dans tes 4 premiers tours.',
      'Encercle la reine adverse pour gagner.',
    ],
  },
  'patchwork': {
    officiel: [
      'But : avoir le plus de boutons à la fin, en couvrant au mieux son plateau de couverture.',
      'À son tour, on achète une des trois pièces de tissu suivant le pion neutre, en boutons, et on la coud sur son plateau. On avance sur la piste du temps du coût en temps de la pièce. Le joueur le plus en arrière sur la piste joue.',
      'On peut aussi avancer juste devant l’adversaire pour gagner des boutons. Passer les boutons de la piste rapporte les revenus de ses pièces. Chaque case vide coûte deux boutons à la fin.',
    ],
    simplifie: [
      'Achète une des 3 prochaines pièces avec des boutons.',
      'Couds-la sur ta couverture.',
      'Avance sur la piste du temps selon son coût.',
      'Le joueur le plus en retard joue.',
      'Cases vides à la fin : −2 boutons chacune.',
    ],
  },
  'mr-jack': {
    officiel: [
      'But : l’enquêteur doit identifier Jack parmi huit personnages avant le huitième tour. Jack doit s’enfuir ou survivre jusqu’au bout.',
      'Chaque tour, on joue quatre personnages en alternance ; chacun a un pouvoir qui déplace les lampadaires, les plaques d’égout ou les autres personnages.',
      'À la fin du tour, Jack annonce s’il est vu, c’est-à-dire éclairé ou à côté d’un autre personnage. L’enquêteur innocente ainsi des suspects. Il peut accuser un personnage en le rejoignant.',
    ],
    simplifie: [
      'Un joueur est Jack, caché parmi 8 personnages.',
      'On joue 4 personnages par tour, en alternance.',
      'Fin de tour : Jack dit s’il est visible ou non.',
      'L’enquêteur élimine des suspects et accuse le bon.',
      '8 tours pour l’attraper.',
    ],
  },
};
