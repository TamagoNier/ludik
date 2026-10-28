# Décisions (ADR)

Une décision figée = une ligne. On ne rouvre un débat que si une nouvelle information
le justifie explicitement.

## D001 — Nom du produit : Ludik

La charte graphique écrit « Ludic », les autres documents « Ludik ». **Ludik** est
officiel (orthographe validée par l'équipe). Toute occurrence de « Ludic » est une
coquille à corriger.

## D002 — Thème clair imposé par la charte

La charte v1.0 (octobre 2026) définit un thème clair : Sable `#E9E1D2` en fond de page,
Crème `#FFFBF4` en surface, Encre `#1E2733` pour le texte. L'ancienne landing sombre
(violet dominant) n'est plus conforme. **La charte prime sur le code existant.**

## D003 — TypeScript est le langage du dépôt

Le cadrage impose TypeScript (PWA React + TS). La landing a été livrée en JavaScript
pour tenir le jalon du 31/10. **Migration effectuée le 28/10/2026** : strict activé,
`tsc --noEmit` fait partie du `npm run build`. Toute nouvelle UI est écrite en TSX.

## D004 — PWA, pas d'application native

Une seule base de code React, installable, mobile d'abord. Pas de React Native.

## D005 — Design system par tokens CSS

Toutes les couleurs, tailles et espacements passent par `src/styles/tokens.css`.
Aucun hex en dur dans un composant. Pas de Tailwind (le fichier de config existant
est un reliquat sans dépendance installée et a été supprimé).

## D006 — Données : BGG + base locale

Import via l'API BoardGameGeek, stockage local PostgreSQL, enrichissement manuel et
communautaire. Aucune dépendance à une API non documentée (MyLudo).

## D007 — Périmètre MVP limité aux Must

F01 à F07 uniquement. Toute idée nouvelle passe par le backlog et un COPIL.
F15 (trouver des joueurs) est explicitement hors v1.

## D008 — Un seul bouton Braise par écran

Règle de la charte appliquée strictement : Braise = l'action qui compte.
Les autres actions sont Encre ou contour.

## D009 — Copie des règles : résumés, pas de reproduction

Les règles officielles et les visuels appartiennent aux éditeurs. On publie des
résumés rédigés et des variantes originales créditées à leurs auteurs. Retrait sur
demande. (Risque R03.)

## D010 — Routeur : React Router 7

Le routage passe par `react-router` 7 (`createBrowserRouter`). Landing `/`, app
sous `/app` : Écran 1 en index, Écran 2 sur `/app/resultats`. La configuration du
groupe voyage dans le state de navigation ; sans state, l'Écran 2 retombe sur les
valeurs par défaut.
