# Ludik — contexte agent

Application web/mobile (PWA) qui aide un groupe de joueurs à trouver le jeu de société
adapté à sa configuration, puis à accéder aux règles officielles ou aux variantes
partagées par la communauté.

Nom officiel : **Ludik** (jamais « Ludic »).
Pitch : « le Letterboxd des jeux de société ».
Cible de lancement : 20-30 ans, Toulon, + ludothèques et associations.

## Règles de travail

- **Ne jamais ouvrir les binaires de `docs/sources/`.** Utiliser les fiches Markdown de `docs/`.
- Lire uniquement les fichiers nécessaires à la tâche. Pas d'exploration globale sans demande.
- Modifier uniquement les fichiers demandés. Pas de refactor spontané.
- Répondre par : fichiers touchés, décision prise, résultat `npm run build` / `npm run lint`.
- Une tâche = une session. Ne pas empiler plusieurs écrans dans le même fil.

## Stack

- Front : React 19 + Vite + **TypeScript** (strict). Migration faite le 28/10/2026.
- Cible : PWA installable, mobile d'abord, responsive jusqu'à 1280 px.
- Back : NestJS (API REST) + PostgreSQL dans `api/` (Docker). Prévus : Meilisearch, Redis.
- Données : catalogue local (`src/data/`), contenu communautaire via l'API. Plus de BGG (D013).
- Dépendances UI autorisées : `lucide-react` uniquement.

## Design — source unique de vérité

- Tokens : `src/styles/tokens.css`. **Jamais de couleur en dur** dans un composant.
- Charte complète : `docs/design/tokens.md`.
- Inter (400/500/700/800), une seule famille.
- Thème **clair** : Sable `#E9E1D2` = fond de page, Crème `#FFFBF4` = surfaces.
- Braise `#E0552D` = action. **Un seul bouton Braise par écran.**
- Violet `#7B54B9` = communauté uniquement (pseudos, variantes, badges).
- Brume `#B0A8B9` = bordures et états désactivés, jamais du texte.
- 14 px minimum, pas de dégradés, pas d'ombres marquées, coins arrondis.

## Commandes

```bash
npm run dev      # serveur local
npm run build    # tsc --noEmit + vite build (gate de types)
npm run lint     # oxlint
# API et base : voir README.md (« Run the whole project »)
```

## Références

| Besoin | Fichier |
|---|---|
| Périmètre MVP, jalons, KPI | `docs/produit/mvp.md` |
| Parcours et écrans | `docs/produit/parcours.md` |
| Palette, typo, composants | `docs/design/tokens.md` |
| Recherche utilisateur, problème | `docs/research/synthese.md` |
| Décisions figées | `docs/decisions.md` |
