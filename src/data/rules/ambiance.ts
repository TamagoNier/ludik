import type { GameRules } from '../../types/game';

/** Rule summaries for the ambiance games, written by the Ludik team (D009: summaries, never the rulebook). */
export const RULES_AMBIANCE: Record<string, GameRules> = {
  'just-one': {
    officiel: [
      'But : faire deviner un maximum de mots mystère sur 13 cartes. Le jeu est coopératif : tout le monde gagne ou perd ensemble.',
      'Déroulement : à chaque tour, un joueur devient devineur. Il pioche une carte sans la regarder, annonce un numéro de 1 à 5 et les autres découvrent le mot. Chacun écrit en secret un indice d’un seul mot sur son chevalet.',
      'Avant de montrer les indices au devineur, on compare : tous les indices identiques ou trop proches sont annulés. Le devineur ne voit que les indices uniques et propose une seule réponse.',
      'Bonne réponse : la carte est gagnée. Il passe : la carte est défaussée. Mauvaise réponse : la carte et la suivante de la pioche sont perdues. On compte les cartes gagnées à la fin.',
    ],
    simplifie: [
      'Un joueur devine, les autres voient le mot.',
      'Chacun écrit un indice d’un seul mot, en secret.',
      'On retire tous les indices en double.',
      'Le devineur répond avec ce qui reste.',
      '13 cartes : comptez combien vous en avez trouvé ensemble.',
    ],
  },
  'codenames': {
    officiel: [
      'But : deux équipes, rouge et bleue, cherchent leurs agents cachés parmi 25 mots disposés en grille. La première équipe qui contacte tous ses agents gagne.',
      'Chaque équipe a un maître-espion qui voit la carte-clé indiquant quels mots appartiennent à quelle équipe, lesquels sont neutres et lequel cache l’assassin.',
      'À son tour, le maître-espion donne un indice d’un seul mot et un nombre. Ses coéquipiers touchent les mots un par un : un agent de leur couleur leur permet de continuer, un mot neutre ou adverse arrête le tour.',
      'Toucher l’assassin fait perdre la partie immédiatement. L’équipe peut tenter un mot de plus que le nombre annoncé pour rattraper un indice précédent.',
    ],
    simplifie: [
      'Deux équipes, un maître-espion par équipe.',
      'Le maître-espion dit un mot et un nombre.',
      'L’équipe touche les mots qui correspondent.',
      'Mauvaise couleur : le tour s’arrête. L’assassin : partie perdue.',
      'Première équipe à trouver tous ses agents : gagné.',
    ],
  },
  'dixit': {
    officiel: [
      'But : être le premier à 30 points en faisant deviner ses cartes illustrées, mais pas à tout le monde.',
      'Le conteur choisit une carte de sa main et dit une phrase, un mot ou un son pour la décrire. Les autres joueurs choisissent dans leur main la carte qui colle le mieux à cette phrase et la donnent face cachée.',
      'Les cartes sont mélangées et révélées. Chacun vote en secret pour la carte qu’il pense être celle du conteur.',
      'Si tout le monde ou personne ne trouve, le conteur marque 0 et les autres 2. Sinon, le conteur et ceux qui ont trouvé marquent 3. Chaque joueur gagne aussi 1 point par vote reçu sur sa carte.',
    ],
    simplifie: [
      'Le conteur décrit une de ses cartes en une phrase.',
      'Les autres donnent une carte qui colle à la phrase.',
      'On mélange, on révèle, chacun vote.',
      'Trop facile ou trop dur : le conteur ne marque rien.',
      'Premier à 30 points : gagné.',
    ],
  },
  'times-up': {
    officiel: [
      'But : faire deviner un paquet de personnalités à son équipe, sur trois manches, avec les mêmes cartes.',
      'Manche 1 : on peut tout dire sauf le nom, en 30 secondes par joueur. Manche 2 : un seul mot par carte. Manche 3 : uniquement des mimes et des bruitages.',
      'On garde les cartes devinées et on passe la main à l’équipe suivante quand le sablier est fini. La manche s’arrête quand toutes les cartes ont été trouvées.',
      'Chaque carte trouvée vaut un point. L’équipe qui totalise le plus de points après les trois manches gagne.',
    ],
    simplifie: [
      'Équipes de deux ou plus, sablier de 30 secondes.',
      'Manche 1 : décris librement.',
      'Manche 2 : un seul mot.',
      'Manche 3 : mime uniquement.',
      'On additionne les cartes trouvées sur les trois manches.',
    ],
  },
  'dobble': {
    officiel: [
      'But : repérer le premier le symbole commun entre deux cartes. Deux cartes ont toujours exactement un symbole en commun.',
      'Le jeu propose plusieurs mini-jeux. Dans « La Tour Infernale », chacun a une carte face visible et la pioche est au centre.',
      'Dès qu’un joueur repère le symbole commun entre sa carte et celle du centre, il le nomme et prend la carte du centre.',
      'Quand la pioche est vide, le joueur qui a le plus de cartes gagne. Les autres mini-jeux changent seulement qui donne ou prend les cartes.',
    ],
    simplifie: [
      'Chacun prend une carte, la pioche est au milieu.',
      'Cherche le symbole commun entre ta carte et le centre.',
      'Le premier qui le nomme prend la carte.',
      'Pioche vide : celui qui a le plus de cartes gagne.',
    ],
  },
  'wavelength': {
    officiel: [
      'But : en équipe, placer l’aiguille d’un cadran au plus près d’une zone cachée, à partir d’un indice.',
      'Une carte donne un spectre, par exemple « froid – chaud » ou « sous-coté – surcoté ». Le médium voit la zone cible, cachée aux autres, et donne un indice qui se situe à cet endroit du spectre.',
      'Son équipe discute et tourne l’aiguille. L’équipe adverse parie ensuite si la cible est à gauche ou à droite de l’aiguille.',
      'On révèle : 2 à 4 points selon la précision pour l’équipe, 1 point pour l’adversaire s’il a bien parié. Première équipe à 10 points.',
    ],
    simplifie: [
      'Une carte donne deux extrêmes : chaud/froid, nul/génial…',
      'Le médium voit la cible et donne un indice.',
      'Son équipe place l’aiguille.',
      'L’autre équipe parie : à gauche ou à droite ?',
      'Points selon la précision, premier à 10.',
    ],
  },
  'concept': {
    officiel: [
      'But : faire deviner un mot ou une expression uniquement avec des icônes posées sur un grand plateau.',
      'Deux joueurs choisissent ensemble une carte à faire deviner. Ils posent des pions sur les icônes du plateau : un pion d’interrogation pour le concept principal, des cubes pour préciser.',
      'Les autres proposent des réponses à voix haute. Les poseurs n’ont pas le droit de parler, seulement d’ajouter ou de déplacer des pions.',
      'Le premier qui trouve marque des points, les poseurs aussi. Le jeu se joue souvent sans compter, juste pour le plaisir.',
    ],
    simplifie: [
      'Deux joueurs choisissent un mot à faire deviner.',
      'Ils posent des pions sur les icônes, sans parler.',
      'Les autres proposent des réponses.',
      'Le premier qui trouve marque, les poseurs aussi.',
    ],
  },
  'secret-hitler': {
    officiel: [
      'But : les libéraux veulent voter cinq lois libérales ou éliminer Hitler. Les fascistes veulent voter six lois fascistes, ou élire Hitler chancelier après la troisième loi fasciste.',
      'Les rôles sont secrets. Les fascistes se connaissent, et Hitler ne les connaît pas dans les grandes parties.',
      'À chaque tour, le président propose un chancelier et tout le monde vote. Si le gouvernement est élu, le président pioche trois lois, en défausse une et passe les deux autres au chancelier, qui en promulgue une.',
      'Certaines lois fascistes donnent des pouvoirs au président : enquêter sur un joueur, voir les prochaines lois, exécuter quelqu’un. Trois votes ratés de suite font passer la loi du dessus de la pioche.',
    ],
    simplifie: [
      'Rôles secrets : libéraux contre fascistes, et Hitler.',
      'Le président propose un chancelier, tout le monde vote.',
      'Le président garde 2 lois sur 3, le chancelier en vote 1.',
      'Les lois fascistes donnent des pouvoirs au président.',
      '5 lois libérales ou Hitler éliminé : les libéraux gagnent.',
    ],
  },
  'loup-garou': {
    officiel: [
      'But : les villageois doivent éliminer tous les loups-garous. Les loups doivent dévorer les villageois jusqu’à être à égalité avec eux.',
      'Un meneur distribue les rôles en secret et anime la partie. La nuit, tout le monde ferme les yeux ; les loups se réveillent et désignent une victime, puis les rôles spéciaux agissent : voyante, sorcière, etc.',
      'Le jour, le village découvre la victime de la nuit, débat et vote pour éliminer un suspect, qui révèle son rôle.',
      'Les éliminés ne parlent plus. On alterne nuits et jours jusqu’à la victoire d’un camp.',
    ],
    simplifie: [
      'Un meneur distribue les rôles en secret.',
      'La nuit, les loups choisissent une victime.',
      'Le jour, tout le village débat et vote.',
      'Un éliminé montre sa carte et se tait.',
      'On continue jusqu’à ce qu’un camp gagne.',
    ],
  },
  'decrypto': {
    officiel: [
      'But : transmettre des codes secrets à son équipe sans que l’équipe adverse les intercepte.',
      'Chaque équipe a quatre mots secrets numérotés de 1 à 4. À chaque manche, un encrypteur tire un code de trois chiffres, par exemple 3-1-4, et donne trois indices qui renvoient aux mots correspondants.',
      'Son équipe doit retrouver le code. L’équipe adverse essaie aussi, en s’appuyant sur les indices des manches précédentes.',
      'Deux interceptions réussies font gagner. Deux erreurs de communication dans sa propre équipe font perdre.',
    ],
    simplifie: [
      'Chaque équipe a 4 mots secrets numérotés.',
      'L’encrypteur tire un code de 3 chiffres et donne 3 indices.',
      'Son équipe devine le code, l’autre équipe tente l’interception.',
      '2 interceptions : victoire. 2 erreurs dans ton équipe : défaite.',
    ],
  },
  'exploding-kittens': {
    officiel: [
      'But : être le dernier joueur à ne pas avoir pioché un chaton explosif.',
      'À son tour, on peut jouer autant de cartes qu’on veut : passer son tour, attaquer le suivant, voir les cartes du dessus, mélanger la pioche, voler une carte… puis on termine en piochant une carte.',
      'Piocher un chaton explosif élimine le joueur, sauf s’il joue une carte Désamorçage : il replace alors le chaton où il veut dans la pioche, en secret.',
      'La carte « Non » annule n’importe quelle action. Le dernier joueur en jeu gagne.',
    ],
    simplifie: [
      'Joue des cartes si tu veux, puis pioche.',
      'Un chaton explosif t’élimine.',
      'Un Désamorçage te sauve : replace le chaton où tu veux.',
      'Dernier survivant : gagné.',
    ],
  },
  'skull': {
    officiel: [
      'But : réussir deux défis, ou être le dernier joueur à qui il reste des disques.',
      'Chaque joueur a trois roses et un crâne. Chacun pose un disque face cachée devant lui, puis à tour de rôle on ajoute un disque ou on lance un défi en annonçant combien de roses on va retourner.',
      'Les enchères montent jusqu’à ce que tout le monde passe. Le parieur doit retourner d’abord tous ses propres disques, puis ceux des autres, au choix.',
      'S’il retourne autant de roses qu’annoncé, il gagne le défi. S’il tombe sur un crâne, il perd un disque au hasard.',
    ],
    simplifie: [
      'Chacun pose un disque face cachée : rose ou crâne.',
      'On ajoute des disques ou on annonce un nombre de roses.',
      'Le meilleur parieur retourne ses disques puis ceux des autres.',
      'Un crâne : il perd un disque. Deux défis gagnés : victoire.',
    ],
  },
  'blanc-manger-coco': {
    officiel: [
      'But : faire rire le juge de la manche avec la meilleure réponse à une phrase à trous.',
      'Chaque joueur a une main de cartes réponses. Le juge lit une carte question qui contient un ou plusieurs trous.',
      'Les autres choisissent en secret la ou les réponses qui complètent la phrase de la façon la plus drôle, et les donnent face cachée.',
      'Le juge lit toutes les combinaisons et choisit sa préférée, qui marque un point. Le rôle de juge tourne. Contenu réservé aux adultes.',
    ],
    simplifie: [
      'Le juge lit une phrase à trous.',
      'Chacun propose sa réponse la plus drôle, face cachée.',
      'Le juge choisit sa préférée.',
      'La réponse choisie marque un point, le juge change.',
    ],
  },
  'taboo': {
    officiel: [
      'But : faire deviner un maximum de mots à son équipe avant la fin du sablier.',
      'Chaque carte donne un mot à faire deviner et cinq mots interdits, les plus évidents. Le joueur actif doit décrire le mot sans les prononcer, ni le mot lui-même ni ses dérivés.',
      'Un adversaire surveille la carte et fait retentir le buzzer en cas de mot interdit. La carte va alors à l’équipe adverse.',
      'Chaque mot trouvé rapporte un point. On alterne les équipes ; la première à atteindre le score fixé gagne.',
    ],
    simplifie: [
      'Décris le mot sans dire les 5 mots interdits.',
      'Ton équipe devine avant la fin du sablier.',
      'Mot interdit : buzzer, la carte va à l’adversaire.',
      'Un point par mot trouvé.',
    ],
  },
  'pictionary': {
    officiel: [
      'But : atteindre la dernière case du plateau en faisant deviner des mots par le dessin.',
      'L’équipe active pioche une carte dont la catégorie dépend de la case où elle se trouve. Un dessinateur dessine le mot sans lettres ni chiffres, sans parler, pendant que le sablier s’écoule.',
      'Sur les cases « tous joueurs », toutes les équipes dessinent en même temps le même mot ; la première à trouver prend la main.',
      'Une réponse trouvée permet de lancer le dé et d’avancer, puis de rejouer. Sinon, la main passe à l’équipe suivante.',
    ],
    simplifie: [
      'Un joueur dessine, son équipe devine.',
      'Pas de lettres, pas de chiffres, pas de paroles.',
      'Trouvé avant le sablier : on lance le dé et on rejoue.',
      'Premier arrivé au bout du plateau : gagné.',
    ],
  },
  'perudo': {
    officiel: [
      'But : être le dernier joueur à avoir encore des dés.',
      'Chacun secoue ses cinq dés sous son gobelet et regarde discrètement son résultat. À tour de rôle, on fait une enchère sur l’ensemble des dés de la table : par exemple « sept 4 ».',
      'Le joueur suivant doit surenchérir, en quantité ou en valeur, ou crier « Dudo » s’il pense que l’enchère est fausse. Les 1, appelés Paco, sont des jokers.',
      'On révèle tous les dés. Celui qui avait tort perd un dé. Un joueur peut aussi annoncer « Calza » s’il pense que l’enchère est exacte : s’il a raison, il récupère un dé.',
    ],
    simplifie: [
      'Chacun cache ses 5 dés sous son gobelet.',
      'Annonce combien de dés d’une valeur il y a sur la table.',
      'Le suivant monte l’enchère ou crie « Dudo ».',
      'On révèle : celui qui a tort perd un dé.',
      'Les 1 sont des jokers. Dernier avec des dés : gagné.',
    ],
  },
  'jungle-speed': {
    officiel: [
      'But : se débarrasser de toutes ses cartes.',
      'Toutes les cartes sont distribuées. À tour de rôle, chacun retourne la carte du dessus de sa pile devant lui.',
      'Quand deux joueurs ont des symboles identiques visibles, ils se battent pour attraper le totem au centre. Le gagnant donne ses cartes retournées au perdant.',
      'Des cartes spéciales changent la règle : tout le monde attrape le totem, on compare les couleurs au lieu des formes, ou tout le monde retourne en même temps. Attraper le totem par erreur coûte des cartes.',
    ],
    simplifie: [
      'Chacun retourne à son tour la carte du dessus de sa pile.',
      'Deux symboles identiques : attrapez le totem !',
      'Le plus rapide donne ses cartes au perdant.',
      'Erreur : tu prends toutes les cartes du centre.',
      'Plus de cartes : gagné.',
    ],
  },
  'bang': {
    officiel: [
      'But : chaque rôle a son objectif. Le shérif et ses adjoints veulent éliminer les hors-la-loi et le renégat. Les hors-la-loi veulent abattre le shérif. Le renégat veut être le dernier en vie.',
      'Seul le shérif est connu. Chaque joueur a un personnage avec un pouvoir et des points de vie.',
      'À son tour, on pioche deux cartes, puis on joue des cartes : Bang! pour tirer sur un joueur à portée, bière pour se soigner, armes pour tirer plus loin, Raté! pour esquiver.',
      'On ne peut jouer qu’un Bang! par tour, sauf avec certaines armes. La partie s’arrête dès qu’un camp a atteint son objectif.',
    ],
    simplifie: [
      'Rôles secrets, sauf le shérif.',
      'Pioche 2 cartes, joue-en autant que tu veux.',
      'Un seul Bang! par tour, sur un joueur à portée.',
      'Raté! esquive, bière soigne.',
      'Chaque camp a son objectif : élimine les bons joueurs.',
    ],
  },
  'avalon': {
    officiel: [
      'But : les loyaux serviteurs d’Arthur doivent réussir trois quêtes. Les serviteurs de Mordred doivent en faire échouer trois.',
      'Les rôles sont secrets. Les méchants se connaissent. Merlin, côté loyal, connaît les méchants mais doit rester discret.',
      'Le chef propose une équipe pour la quête et tout le monde vote. Si l’équipe est acceptée, ses membres jouent en secret une carte Réussite ou Échec ; un seul Échec suffit à faire échouer la plupart des quêtes.',
      'Si les loyaux réussissent trois quêtes, l’Assassin a une dernière chance : s’il désigne Merlin, les méchants gagnent quand même.',
    ],
    simplifie: [
      'Rôles secrets : loyaux contre serviteurs de Mordred.',
      'Le chef propose une équipe, tout le monde vote.',
      'L’équipe joue Réussite ou Échec en secret.',
      '3 quêtes réussies ou ratées décident de la partie.',
      'À la fin, l’Assassin peut tout renverser en trouvant Merlin.',
    ],
  },
  'telestrations': {
    officiel: [
      'But : rire de la déformation des mots en passant d’un dessin à une devinette, d’un carnet à l’autre.',
      'Chacun pioche un mot secret, l’écrit sur la première page de son carnet puis le dessine sur la page suivante en un temps limité.',
      'On passe son carnet à son voisin, qui regarde seulement le dernier dessin et écrit ce qu’il pense que c’est. Le suivant dessine ce mot, et ainsi de suite.',
      'Quand les carnets reviennent à leur propriétaire, on dévoile toutes les étapes. On peut jouer sans points ou voter pour les meilleures trouvailles.',
    ],
    simplifie: [
      'Écris ton mot secret puis dessine-le.',
      'Passe ton carnet : le voisin devine le dessin.',
      'Le suivant dessine ce qu’il lit.',
      'Au retour, on dévoile toutes les étapes en riant.',
    ],
  },
  'saboteur': {
    officiel: [
      'But : les chercheurs d’or veulent creuser une galerie jusqu’au trésor. Les saboteurs, cachés parmi eux, veulent les en empêcher.',
      'Chacun reçoit un rôle secret. À son tour, on joue une carte : une carte chemin pour prolonger la galerie, une carte action pour casser ou réparer l’outil d’un joueur, ou une carte plan pour regarder en secret une des trois cartes d’arrivée.',
      'Un joueur dont un outil est cassé ne peut plus poser de chemin.',
      'Si la galerie atteint le trésor, les chercheurs se partagent l’or ; sinon, les saboteurs l’emportent. Trois manches, le plus riche gagne.',
    ],
    simplifie: [
      'Rôle secret : chercheur ou saboteur.',
      'Pose un chemin, casse un outil ou regarde une carte d’arrivée.',
      'Outil cassé : impossible de creuser.',
      'Trésor atteint : les chercheurs gagnent la manche.',
    ],
  },
  'insider': {
    officiel: [
      'But : trouver le mot secret en moins de cinq minutes, puis démasquer l’initié qui le connaissait depuis le début.',
      'Un maître du jeu et un initié secret connaissent le mot. Les autres posent des questions au maître, qui ne répond que par oui, non ou je ne sais pas.',
      'L’initié aide discrètement le groupe à trouver le mot sans se faire repérer.',
      'Si le mot est trouvé à temps, on débat et on vote pour désigner l’initié. Les joueurs gagnent s’ils le trouvent ; sinon, c’est l’initié qui gagne.',
    ],
    simplifie: [
      'Le maître du jeu et un initié secret connaissent le mot.',
      'Les autres posent des questions fermées, 5 minutes.',
      'Le mot trouvé, tout le monde vote pour démasquer l’initié.',
      'Initié trouvé : le groupe gagne.',
    ],
  },
  'taco-chat': {
    officiel: [
      'But : se débarrasser de toutes ses cartes.',
      'À tour de rôle, chacun pose une carte face visible au centre en disant le mot suivant de la suite « taco, chat, bouc, cheese, pizza ».',
      'Si la carte posée correspond au mot prononcé, tout le monde tape sur la pile. Le dernier à taper ramasse toute la pile.',
      'Des cartes spéciales imposent un geste à faire avant de taper. Un joueur qui tape par erreur ramasse aussi la pile.',
    ],
    simplifie: [
      'Pose une carte en disant le mot suivant de la suite.',
      'Carte et mot identiques : tout le monde tape !',
      'Le dernier à taper ramasse la pile.',
      'Plus de cartes : gagné.',
    ],
  },
  'top-ten': {
    officiel: [
      'But : en équipe, classer correctement les réponses de chacun sans connaître leurs numéros. Le jeu est coopératif.',
      'Le chef de manche lit un thème, par exemple « la pire chose à dire à un premier rendez-vous », sur une échelle de 1 à 10. Chaque autre joueur reçoit un numéro secret.',
      'Chacun répond au thème en essayant que sa réponse corresponde à son numéro : 1 pour la plus faible, 10 pour la plus forte.',
      'Le chef doit ensuite appeler les joueurs du plus petit numéro au plus grand. Chaque erreur coûte des licornes ; on joue cinq manches.',
    ],
    simplifie: [
      'Le chef lit un thème avec une échelle de 1 à 10.',
      'Chacun reçoit un numéro secret et répond en fonction.',
      'Le chef classe les réponses dans l’ordre.',
      'Erreur : vous perdez une vie. Gagnez ensemble.',
    ],
  },
  'hues-and-cues': {
    officiel: [
      'But : marquer le plus de points en faisant deviner une couleur précise parmi 480 cases.',
      'Le donneur d’indice tire une carte et choisit une des quatre couleurs. Il donne un indice d’un mot ; chaque joueur pose un pion sur la case qu’il pense être la bonne.',
      'Il donne ensuite un indice de deux mots maximum et chacun place un second pion.',
      'On révèle la couleur : les joueurs marquent selon la distance de leurs pions à la cible, et le donneur marque pour chaque pion proche. Chacun donne deux indices par partie.',
    ],
    simplifie: [
      'Le donneur choisit une couleur sur sa carte.',
      'Indice d’un mot : chacun place un pion.',
      'Indice de deux mots : chacun place un second pion.',
      'Points selon la distance à la bonne case.',
    ],
  },
  'cortex-challenge': {
    officiel: [
      'But : être le premier à remporter quatre pièces de cerveau en gagnant des défis rapides.',
      'À chaque tour, on retourne une carte défi que tout le monde résout en même temps : labyrinthe, mémoire, logique, coordination, reconnaissance de formes…',
      'Le premier qui pose la main sur la carte et donne la bonne réponse la remporte. Une mauvaise réponse l’exclut du défi.',
      'Deux cartes d’une même catégorie, ou une carte toucher réussie, donnent une pièce de cerveau. Quatre pièces font gagner.',
    ],
    simplifie: [
      'On retourne une carte défi.',
      'Tout le monde résout en même temps.',
      'Le premier qui a la bonne réponse prend la carte.',
      'Gagne des pièces de cerveau : quatre pour gagner.',
    ],
  },
};
