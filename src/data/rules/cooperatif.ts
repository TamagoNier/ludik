import type { GameRules } from '../../types/game';

/** Rule summaries for the cooperatif games, written by the Ludik team (D009: summaries, never the rulebook). */
export const RULES_COOPERATIF: Record<string, GameRules> = {
  'the-crew': {
    officiel: [
      'But : réussir ensemble une série de missions en remportant des plis précis. Le jeu est entièrement coopératif.',
      'Chaque mission donne des tâches : un joueur précis doit remporter un pli contenant une carte donnée, parfois dans un ordre imposé. Le joueur qui a le sous-marin 4 commence.',
      'On joue des plis classiques : il faut suivre la couleur demandée, les sous-marins sont l’atout. La communication est très limitée : une seule fois par mission, chacun peut montrer une carte en indiquant si c’est sa plus haute, sa plus basse ou sa seule de la couleur.',
    ],
    simplifie: [
      'Répartissez les tâches de la mission.',
      'Jouez des plis : suivez la couleur, les sous-marins sont l’atout.',
      'Chacun doit remporter les cartes de ses tâches.',
      'Une seule communication par joueur et par mission.',
      'Tâche ratée : on recommence la mission.',
    ],
  },
  'pandemic': {
    officiel: [
      'But : découvrir les remèdes aux quatre maladies avant que le monde ne soit submergé.',
      'Chaque joueur a un rôle avec un pouvoir. À son tour, on fait 4 actions : se déplacer, soigner, construire une station de recherche, échanger des cartes ou découvrir un remède avec 5 cartes d’une même couleur.',
      'On pioche ensuite deux cartes Joueur, puis on infecte des villes. Les cartes Épidémie accélèrent la propagation. On perd s’il y a 8 éclosions, plus de cubes d’une maladie ou plus de cartes Joueur.',
    ],
    simplifie: [
      'Chaque joueur a un rôle spécial.',
      'Fais 4 actions : bouger, soigner, construire, échanger.',
      '5 cartes d’une couleur dans une station : un remède.',
      'Fin de tour : pioche des cartes puis infecte des villes.',
      '4 remèdes : gagné. Trop d’éclosions : perdu.',
    ],
  },
  'forbidden-island': {
    officiel: [
      'But : récupérer les quatre trésors de l’île et s’envoler ensemble depuis l’héliport avant que l’île ne sombre.',
      'À son tour, on fait jusqu’à 3 actions : se déplacer, assécher une tuile inondée, donner une carte à un joueur sur la même tuile, ou prendre un trésor en défaussant 4 cartes du même trésor sur la bonne tuile.',
      'On pioche ensuite 2 cartes Trésor, puis on inonde des tuiles. Une tuile déjà inondée qui l’est à nouveau sombre. La montée des eaux accélère le rythme.',
    ],
    simplifie: [
      'Fais jusqu’à 3 actions : bouger, assécher, donner une carte.',
      '4 cartes d’un trésor sur sa tuile : tu le récupères.',
      'Fin de tour : pioche puis inondation.',
      'Une tuile inondée deux fois disparaît.',
      'Tous les trésors et tout le monde à l’héliport : gagné.',
    ],
  },
  'hanabi': {
    officiel: [
      'But : réussir ensemble le plus beau feu d’artifice possible en posant les cartes de chaque couleur dans l’ordre, de 1 à 5.',
      'Chaque joueur tient ses cartes à l’envers : il voit celles des autres mais pas les siennes. À son tour, on donne un indice (une couleur ou une valeur dans la main d’un joueur) en dépensant un jeton, on défausse une carte pour récupérer un jeton, ou on pose une carte.',
      'Une carte posée au mauvais moment coûte un jeton d’orage ; au troisième, la partie est perdue. On compte la somme des plus hautes cartes posées.',
    ],
    simplifie: [
      'Tiens tes cartes à l’envers : tu vois celles des autres.',
      'Donne un indice : une couleur ou un chiffre.',
      'Ou défausse une carte pour récupérer un indice.',
      'Ou pose une carte : elle doit suivre la bonne suite.',
      'Trois erreurs : la partie est perdue.',
    ],
  },
  'the-mind': {
    officiel: [
      'But : franchir tous les niveaux en posant ensemble ses cartes dans l’ordre croissant, sans se parler.',
      'Au niveau 1, chacun a 1 carte, au niveau 2, 2 cartes, etc. Les cartes vont de 1 à 100. Il n’y a pas de tour : chacun pose sa plus petite carte quand il le sent.',
      'Si une carte plus petite était encore dans une main, l’équipe perd une vie et défausse les cartes trop petites. Les étoiles permettent à tous de défausser leur plus petite carte.',
    ],
    simplifie: [
      'Chacun a autant de cartes que le niveau.',
      'Sans parler, posez vos cartes dans l’ordre croissant.',
      'Pas de tour : pose quand tu le sens.',
      'Erreur : vous perdez une vie.',
      'Franchissez tous les niveaux ensemble.',
    ],
  },
  'sky-team': {
    officiel: [
      'But : faire atterrir l’avion à deux, un pilote et un copilote, sans se parler pendant qu’on joue les dés.',
      'Chaque manche, les deux joueurs lancent leurs dés en secret. On peut discuter de la stratégie avant de lancer, mais plus ensuite. Chacun pose à tour de rôle un dé sur le tableau de bord.',
      'Les dés règlent l’axe de l’avion, la vitesse, le train d’atterrissage, les volets, le café qui permet d’ajuster les dés et la radio pour dégager les avions sur la trajectoire. L’avion doit atteindre la piste équilibré et assez lent.',
    ],
    simplifie: [
      'Discutez, puis lancez vos dés en secret.',
      'Ensuite, silence : posez un dé chacun votre tour.',
      'Gardez l’avion droit et contrôlez la vitesse.',
      'Sortez le train et les volets avant la piste.',
      'Atterrissage réussi : gagné ensemble.',
    ],
  },
  'unlock': {
    officiel: [
      'But : sortir d’un escape game en moins de 60 minutes, avec des cartes et une application.',
      'Les cartes numérotées représentent des objets et des lieux. On combine deux objets en additionnant leurs numéros pour obtenir une nouvelle carte. Les cartes rouges et bleues se combinent.',
      'Les codes à 4 chiffres se saisissent dans l’application, qui gère le temps et les indices. Une mauvaise combinaison ou un mauvais code coûtent du temps.',
    ],
    simplifie: [
      'Retournez les cartes indiquées : objets et lieux.',
      'Additionnez deux numéros pour combiner deux objets.',
      'Entrez les codes dans l’application.',
      'Demandez un indice si vous bloquez.',
      'Sortez avant la fin du chrono.',
    ],
  },
  'exit': {
    officiel: [
      'But : résoudre une suite d’énigmes pour s’échapper, avec un livret, des cartes et un disque de décodage.',
      'Le livret et les objets du jeu contiennent les énigmes. Chaque réponse est un code de trois symboles qu’on entre dans le disque, qui indique une carte réponse à vérifier.',
      'Le jeu autorise à plier, découper ou annoter le matériel : une boîte ne se joue qu’une fois. Les cartes indices aident en cas de blocage ; le score dépend du temps et des indices utilisés.',
    ],
    simplifie: [
      'Cherchez les énigmes dans le livret et le matériel.',
      'Trouvez un code de 3 symboles.',
      'Le disque vous dit quelle carte réponse regarder.',
      'N’hésitez pas à plier ou découper : c’est prévu.',
      'Moins de temps et d’indices = meilleur score.',
    ],
  },
  'spirit-island': {
    officiel: [
      'But : les esprits de l’île doivent chasser les colons envahisseurs en faisant monter la peur.',
      'Chaque tour, les esprits grandissent, choisissent leurs cartes Pouvoir et les jouent avec leur énergie. Les pouvoirs rapides s’appliquent avant les envahisseurs, les lents après.',
      'Les envahisseurs explorent, construisent puis ravagent les terres selon un ordre visible à l’avance. Les Dahan, habitants de l’île, peuvent riposter. On perd si l’île est trop abîmée ou si un esprit est détruit.',
    ],
    simplifie: [
      'Chaque esprit grandit et choisit ses pouvoirs.',
      'Pouvoirs rapides avant les envahisseurs, lents après.',
      'Les envahisseurs explorent, bâtissent puis ravagent.',
      'Faites monter la peur pour les chasser.',
      'L’île est sauvée quand la peur suffit.',
    ],
  },
  'sherlock': {
    officiel: [
      'But : résoudre une affaire avec le moins de pistes possible, en explorant Londres comme le ferait Holmes.',
      'On lit l’affaire dans le livret, puis on choisit librement les lieux à visiter dans l’annuaire et le plan. Chaque visite correspond à un paragraphe du livret à lire à voix haute.',
      'On consulte aussi les journaux du jour. Quand l’équipe se sent prête, elle répond aux questions finales et compare son nombre de pistes avec celui de Holmes.',
    ],
    simplifie: [
      'Lisez l’introduction de l’affaire.',
      'Choisissez des adresses à visiter dans l’annuaire.',
      'Lisez les paragraphes correspondants.',
      'Consultez le journal et le plan.',
      'Répondez aux questions et comparez-vous à Holmes.',
    ],
  },
  'mysterium': {
    officiel: [
      'But : en sept heures, chaque médium doit retrouver son suspect, son lieu et son arme, puis le groupe doit désigner le vrai coupable.',
      'Le fantôme ne parle pas. À chaque tour, il envoie à chaque médium des cartes Vision illustrées pour l’aider à trouver le bon élément.',
      'Les médiums placent leur pion sur l’élément qu’ils pensent indiqué et peuvent parier sur les choix des autres. Une erreur fait perdre un tour ; à la fin, une dernière vision désigne le coupable.',
    ],
    simplifie: [
      'Le fantôme envoie des cartes Vision sans parler.',
      'Chaque médium cherche son suspect, son lieu, son arme.',
      'Les autres peuvent parier sur ses choix.',
      'Sept heures pour tout trouver.',
      'Une dernière vision révèle le coupable.',
    ],
  },
  'so-clover': {
    officiel: [
      'But : retrouver ensemble les associations de mots de chaque joueur. Le jeu est coopératif.',
      'Chacun reçoit un trèfle avec quatre cartes de deux mots et écrit en secret quatre indices, un pour chaque paire de mots voisins sur le trèfle.',
      'Ensuite, on joue un trèfle à la fois : son auteur se tait, ajoute une carte piège, mélange, et les autres doivent remettre les bonnes cartes au bon endroit. On marque plus en réussissant du premier coup.',
    ],
    simplifie: [
      'Chacun écrit 4 indices sur son trèfle, en secret.',
      'Un indice relie les deux mots voisins.',
      'On ajoute une carte piège et on mélange.',
      'Les autres reconstituent le trèfle, l’auteur se tait.',
      'Premier essai réussi : plus de points.',
    ],
  },
  'gloomhaven-jaws': {
    officiel: [
      'But : réussir chaque scénario de la campagne en remplissant son objectif, sans que tous les héros soient épuisés.',
      'Chaque tour, chaque joueur choisit deux cartes de sa main : une donne l’initiative. On joue la partie haute d’une carte et la partie basse de l’autre.',
      'Les monstres agissent selon une carte d’IA. Les cartes jouées se défaussent ou se perdent ; se reposer récupère sa défausse mais coûte une carte. Un héros sans cartes est épuisé.',
    ],
    simplifie: [
      'Choisis 2 cartes chaque tour.',
      'Joue le haut de l’une, le bas de l’autre.',
      'Les monstres agissent selon leur carte IA.',
      'Repose-toi pour récupérer tes cartes, au prix d’une perte.',
      'Remplissez l’objectif avant d’être épuisés.',
    ],
  },
  'flash-point': {
    officiel: [
      'But : sauver 7 victimes d’un immeuble en feu avant que 4 ne meurent ou que l’immeuble ne s’effondre.',
      'Chaque pompier a des points d’action pour se déplacer, ouvrir des portes, éteindre la fumée ou le feu, transporter des victimes et défoncer des murs.',
      'À la fin de son tour, on lance les dés pour faire avancer le feu. La fumée devient feu, le feu provoque des explosions qui endommagent les murs.',
    ],
    simplifie: [
      'Utilise tes points d’action pour bouger et éteindre.',
      'Porte les victimes jusqu’à la sortie.',
      'Fin de tour : lance les dés pour propager le feu.',
      'Explosions et murs détruits rendent le bâtiment fragile.',
      '7 victimes sauvées : gagné.',
    ],
  },
  'forbidden-desert': {
    officiel: [
      'But : retrouver les quatre pièces d’une machine volante légendaire et décoller avant de mourir de soif ou d’être ensevelis.',
      'À son tour, on fait 4 actions : se déplacer, retirer du sable, fouiller une tuile ou prendre une pièce. Les fouilles révèlent des équipements, des tunnels, des puits et les indices de position des pièces.',
      'On pioche ensuite des cartes Tempête qui déplacent les tuiles et ajoutent du sable, ou font monter la chaleur. Il faut partager l’eau pour survivre.',
    ],
    simplifie: [
      'Fais 4 actions : bouger, dégager, fouiller, ramasser.',
      'Les fouilles indiquent où sont les pièces.',
      'Fin de tour : la tempête déplace les tuiles et ajoute du sable.',
      'Partagez l’eau, sinon quelqu’un meurt de soif.',
      'Toutes les pièces et tout le monde sur la piste : décollage.',
    ],
  },
  'magic-maze': {
    officiel: [
      'But : faire voler un objet à chacun des quatre héros dans un centre commercial, puis les faire sortir, en temps limité.',
      'Chaque joueur ne peut faire qu’un type d’action pour tous les héros : aller vers le nord, prendre un escalator, explorer, etc. On joue tous en même temps.',
      'Il est interdit de parler, sauf quand un héros passe sur un sablier, qui retourne le sablier. On peut poser le pion « Fais quelque chose » devant un joueur pour l’alerter.',
    ],
    simplifie: [
      'Chacun ne peut faire qu’une seule action pour tous les héros.',
      'Tout le monde joue en même temps.',
      'Interdit de parler, sauf sur les cases sablier.',
      'Volez les 4 objets puis sortez tous.',
      'Sablier vide : c’est perdu.',
    ],
  },
  'micromacro': {
    officiel: [
      'But : résoudre des affaires criminelles en les retrouvant sur une immense carte de ville dessinée.',
      'Chaque affaire est un paquet de cartes avec des questions. Toute l’histoire est déjà sur la carte : on cherche les personnages et on suit leurs actions, à la manière d’une bande dessinée.',
      'On répond aux questions dans l’ordre en regardant la réponse au dos de la carte. Le jeu n’a ni tour ni score : on avance à son rythme, en équipe.',
    ],
    simplifie: [
      'Choisissez une affaire et lisez sa première carte.',
      'Cherchez la scène sur la grande carte.',
      'Suivez les personnages pas à pas.',
      'Répondez aux questions, vérifiez au dos.',
      'Pas de score : résolvez ensemble.',
    ],
  },
  'paleo': {
    officiel: [
      'But : fabriquer les éléments d’une peinture rupestre avant que la tribu ne s’éteigne.',
      'Chaque joueur a son propre paquet de cartes Aventure qu’il consulte. On choisit une carte, on la pose, puis on résout : trouver de la nourriture, chasser, affronter un danger, ou fuir.',
      'Les hommes de la tribu ont des compétences. Les échecs coûtent des têtes de mort. À chaque fin de journée, il faut nourrir la tribu. On construit des outils et des idées pour s’améliorer.',
    ],
    simplifie: [
      'Chacun regarde une carte de son paquet Aventure.',
      'Choisis ton action : chercher, chasser, affronter, fuir.',
      'Les échecs coûtent des têtes de mort.',
      'Nourrissez la tribu chaque soir.',
      'Peinture terminée avant la 5e tête de mort : gagné.',
    ],
  },
  'the-game': {
    officiel: [
      'But : poser ensemble les 98 cartes numérotées de 2 à 99 sur quatre piles. Le jeu est coopératif.',
      'Deux piles montent à partir de 1, deux piles descendent à partir de 100. À son tour, on doit poser au moins deux cartes (une seule quand la pioche est vide), puis on complète sa main.',
      'Une carte exactement 10 plus petite (ou plus grande) que la pile permet de revenir en arrière. On peut se dire « ne joue pas sur cette pile », mais sans donner de nombre.',
    ],
    simplifie: [
      '2 piles qui montent, 2 piles qui descendent.',
      'Pose au moins 2 cartes à chaque tour.',
      'Une carte à 10 d’écart permet de revenir en arrière.',
      'Ne dis jamais de chiffre, juste des intentions.',
      'Plus de 10 cartes restantes, c’est déjà très bien.',
    ],
  },
  'zombicide': {
    officiel: [
      'But : remplir les objectifs du scénario avec une équipe de survivants, sans que l’un d’eux meure.',
      'Chaque survivant a 3 actions par tour : se déplacer, fouiller, ouvrir une porte, attaquer, échanger ou réorganiser son équipement.',
      'À la fin du tour, les zombies se déplacent vers le bruit et les survivants visibles, puis de nouveaux zombies apparaissent. Plus un survivant tue de zombies, plus il monte de niveau… et plus il en apparaît.',
    ],
    simplifie: [
      'Chaque survivant fait 3 actions.',
      'Fouille les bâtiments pour trouver des armes.',
      'Fin de tour : les zombies bougent puis apparaissent.',
      'Le bruit attire les zombies.',
      'Remplissez les objectifs du scénario sans perdre personne.',
    ],
  },
  'andor': {
    officiel: [
      'But : réussir la légende en cours, qui fixe ses objectifs, avant que le narrateur n’arrive à la dernière lettre.',
      'Chaque jour, les héros ont un nombre d’heures à dépenser pour se déplacer, combattre ou agir. Dépasser 7 heures coûte de la volonté.',
      'Les combats se règlent avec des dés. À chaque monstre vaincu ou fin de journée, le narrateur avance et les cartes Légende apportent des événements. Les monstres qui atteignent le château l’affaiblissent.',
    ],
    simplifie: [
      'Lisez la carte Légende du scénario.',
      'Chaque héros a des heures pour bouger et agir.',
      'Combattez les monstres avec les dés, à plusieurs si besoin.',
      'Le narrateur avance : des événements arrivent.',
      'Remplissez les objectifs avant la fin de la légende.',
    ],
  },
};
