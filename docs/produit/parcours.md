# Parcours produit

Le cœur de Ludik tient en trois écrans. Tout le reste est secondaire.

## Étape 1 — « Qui est là ? »

Trois réglages, pas plus :

| Champ | Type | Valeurs |
|---|---|---|
| Joueurs | puces | 2, 3, 4, 5, 6, 7+ |
| Niveau | puces | Débutants, Mixtes, Experts |
| Temps | puces | 15 min, 30 min, 45 min, 1 h, 2 h et + |

Comportement : valeurs par défaut raisonnables (4 joueurs, mixtes, 45 min) pour
qu'un utilisateur puisse lancer une recherche sans rien toucher. L'action principale
est « Trouver un jeu ».

## Étape 2 — « Pour vous »

- 3 à 6 cartes de jeux, classées par pertinence pour la configuration.
- Chaque carte porte une **preuve sociale contextuelle** : « Top à 6 débutants »,
  « Bien en équipes », « Rapide, du bluff ».
- Une carte = visuel, titre, 1 ligne de justification, durée, note.
- Filtres secondaires : ambiance, mécanique, âge. Ils ne doivent jamais masquer
  le résultat principal.

## Étape 3 — « Les règles »

Pour le jeu choisi, trois onglets :

1. **Officielles** — résumé rédigé par l'équipe, jamais la copie du livret.
2. **Simplifiées** — version courte pour débutants, créditée à son auteur.
3. **Variantes** — coop, rééquilibrée, maison ; créditées (`par @clem_ludo`).

L'action finale est « C'est parti ». Les règles s'ouvrent en lecture pendant la partie,
avec une typo confortable et pas de navigation profonde.

## Écrans Must (MVP)

| Écran | Contenu | Exigence |
|---|---|---|
| Accueil / recherche | Les 3 réglages + résultats | F02 |
| Fiche jeu | Infos, tags, avis par configuration, règles | F02, F04, F05 |
| Publier une règle | Éditeur simple, titre, version, crédit | F05 |
| Mes listes | Envie, déjà joué, collection | F06 |
| Onboarding | 3 tags + 3 jeux favoris | F03 |
| Modération | File de signalements, valider/rejeter un tag | F07 |

## Règles d'UX

- Onboarding en moins de 2 minutes, sans email obligatoire avant la première valeur.
- Une action principale par écran (un seul bouton Braise).
- Toujours afficher la configuration du groupe en rappel en haut des résultats.
- Aucun écran vide : proposer un contenu d'amorçage éditorial.
- Mobile d'abord : cible 360 px de large, zones tactiles ≥ 44 px.
- Accessibilité RGAA AA visée : contraste, focus visible, labels explicites.

## Ce qui n'est pas dans le parcours v1

Trouver des joueurs (F15), messagerie, jeu en ligne, achat intégré.
