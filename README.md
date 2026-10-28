# Ludik

Le Letterboxd des jeux de société : trouver le bon jeu pour son groupe, et les règles
qui vont avec.

**Statut** : landing page de la bêta (jalon J3, 31/10/2026). MVP prévu le 18/12/2026.

## Démarrer

```bash
npm install
npm run dev
```

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run lint` | Oxlint |
| `npm run preview` | Prévisualiser le build |

## Structure

```
src/
  Landing.tsx                 page d'accueil (route /)
  main.tsx                    routeur (createBrowserRouter)
  components/landing/         sections de la landing (TSX)
  components/app/             coquille de l'app et puces de filtre
  pages/                      écrans du parcours (Écran 1 = Qui est là ?)
  data/games.ts               jeux d'amorçage (mock, avant import BGG)
  data/rules.ts               résumés de règles d'amorçage (Écran 3)
  types/group.ts              configuration du groupe (Étape 1)
  types/game.ts               fiches jeu, pertinence, filtres (Écran 2)
  styles/tokens.css           design tokens (charte v1.0)
  styles/landing.css          styles de la landing
  styles/app.css              styles de l'application
  index.css                   reset et base
tsconfig.json                  TypeScript strict, noEmit (gate du build)
docs/                          documentation distillée (voir docs/README.md)
AGENTS.md                      contexte pour les agents IA
```

## Documentation

Tout le contexte produit, design et technique est dans `docs/` :
périmètre MVP, parcours, charte, recherche utilisateur, décisions.
Les documents d'origine ne sont pas versionnés.

## Équipe

Egor Gututui (CEO, recherche) · Romain Clément (CTO, développement) ·
Arthur Demoisson (CFO, modèle économique et partenariats). Équipe Chisinau, Toulon.
