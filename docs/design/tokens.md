# Charte graphique Ludik — version exploitable

Source : « Charte graphique Ludic » v1.0, octobre 2026.
Le nom du produit est **Ludik**. Les tokens sont implémentés dans `src/styles/tokens.css`.

## Palette

### Principales

| Token | Hex | Rôle | Contraste |
|---|---|---|---|
| Braise | `#E0552D` | Action et sélection : boutons, puces actives, flèches | blanc dessus à partir de 18 px gras (3,8:1) |
| Encre | `#1E2733` | Titres, texte principal, cadre des écrans, bouton principal | 14,7:1 sur Crème |
| Sable | `#E9E1D2` | Fond de page et de présentation. Le décor, jamais le contenu | — |
| Crème | `#FFFBF4` | Surfaces : écrans, cartes, champs | — |

### Accompagnement

| Token | Hex | Rôle | Contraste |
|---|---|---|---|
| Rouille | `#B9402C` | Petits textes d'accent : étiquettes, prix, liens | 5,5:1 sur Crème |
| Corail | `#F7755B` | Accent sur fond Encre, survol, illustrations | 5,5:1 sur Encre |
| Violet | `#7B54B9` | **Communauté uniquement** : pseudos, variantes, badges | 5,5:1 sur Crème |
| Prune | `#4B4453` | Texte secondaire, légendes, sous-titres | 9:1 sur Crème |
| Brume | `#B0A8B9` | Bordures de puces, états désactivés. **Jamais du texte** | 2,3:1 |

### États

| Token | Hex | Rôle |
|---|---|---|
| Rose pâle | `#FCEBE2` | État sélectionné |
| Carte | `#F3EDE0` | Cartes de liste |

## Répartition

60 % Sable + Crème · 25 % Encre · 10 % Braise · 5 % secondaires.
Braise = actions et sélections. Violet = communauté. Rouille, Corail, Prune et
Brume restent des seconds rôles.

## Typographie

Une seule famille : **Inter** (repli `system-ui, sans-serif`).
Graisses : 400, 500, 700, 800.

| Style | Taille / graisse | Détail |
|---|---|---|
| Titre d'écran | 48 / 800 / −3 % | interligne 1,05 à 1,1 |
| Titre de section | 30 / 800 / −2 % | |
| Bouton | 18 / 700 | |
| Titre de carte | 18 / 700 | |
| Corps | 16 / 400 | interligne 1,4 |
| Légende | 14 / 500 | Prune |
| Étiquette | 14 / 700 | Rouille, capitales réservées aux intertitres |

Au-delà de 28 px, resserrer l'interlettrage de 2 à 3 %.
Pas de capitales courantes, pas de point final dans les titres.
**Aucun texte sous 14 px.**

## Formes

- Écran : rayon 48 px. Panneau : 32. Carte et bouton : 12. Puce : pilule.
- Espacements : 4 · 8 · 12 · 16 · 24 · 32 · 48 px.
- Aplats francs, coins très arrondis, cadre Encre autour des écrans.
- Pas de dégradés, pas d'ombres marquées, une seule famille de police.

## Composants

### Boutons

- **Encre** : action principale d'un écran (et bouton de la navigation).
- **Braise** : valider ou lancer. **Un seul par écran.**
- **Contour** : renoncer, action secondaire.

### Puces de filtre

Rempli (Braise ou Rose pâle + bord Encre) = choisi. Contour Brume = disponible.
`aria-pressed` obligatoire.

### Cartes

Fond Crème ou Carte, bordure `rgba(30,39,51,.14)`, rayon 12 à 18 px.
Titre 18/700, justification 14/500 Prune.

### Crédit communautaire

Toujours en Violet, 14/500 : `par @pseudo`.

## À faire / à éviter

| À faire | À éviter |
|---|---|
| Un seul bouton Braise par écran | Braise en texte courant (utiliser Rouille) |
| Sable pour le décor, Crème pour ce qui se lit | Texte blanc 14-16 px sur Braise |
| Violet uniquement pour la communauté | Brume en texte (contours seulement) |
| Aplats, coins arrondis, cadre Encre | Dégradés, ombres marquées, 2e police |
