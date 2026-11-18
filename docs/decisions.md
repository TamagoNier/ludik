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

## D006 — Données : base locale uniquement (révisée le 17/11/2026)

~~Import via l'API BoardGameGeek~~ : abandonné, voir D013. Le catalogue est rédigé
par l'équipe et versionné dans le dépôt ; le contenu communautaire vit dans
PostgreSQL. Aucune dépendance à une API de jeux externe.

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

## D012 — État persistant côté client (POC, attend l'API)

Le store React `src/state/appState.tsx` (Context sans dépendance) persiste la
configuration du groupe et les avis en attente (`localStorage`, clé versionnée
`ludik:app-state:v1`). Le store est la source de vérité de la navigation ;
le `state` React Router (D010) reste toléré pour les deep-links, avec repli sur
le store. Quand l'API NestJS arrive, on remplace le stockage du provider — les
écrans n'ont pas à changer.

## D011 — Import BGG : application enregistrée + Bearer token (abandonnée, voir D013)

Depuis la policy BGG du 02/07/2025, la XML API exige une application approuvée et
un `Authorization: Bearer <token>` (ex. curl 401 vérifié le 04/11/2026). Ludik
est enregistrée en licence commerciale (gratuite tant que < 100 comptes payants,
prévu au modèle F13). Le script `tools/bgg-import.mjs` (`npm run bgg:import`) lit
les `bggId` des fiches d'amorçage, appelle `thing?stats=1` par lots de 40 avec
retry sur 503/202, et écrit `data/bgg-catalog.json` + un rapport d'écarts. Le
token vit dans l'environnement (`BGG_TOKEN`), jamais dans le dépôt.

## D013 — Catalogue local, plus d'API BoardGameGeek (17/11/2026)

Ludik se désolidarise de BGG : le script `tools/bgg-import.mjs` et les champs
`bggId` / `bggName` sont supprimés. Le catalogue (~105 jeux) vit dans
`src/data/catalog/`, les résumés de règles officielles et simplifiées dans
`src/data/rules/` (toujours des résumés, D009). Les avis, variantes et versions
courtes de la communauté sont des posts de l'API ; des comptes, avis et variantes
de démonstration se chargent avec `npm run seed` (dossier `api/`).

## D014 — Simulated business model in the POC (18/11/2026)

The POC demonstrates the revenue streams of the business plan without taking
any money or calling any outside service: Premium switches a flag on the
account (`/app/premium`), ads come from made-up advertisers, shop links and ad
clicks show a demo message instead of leaving the app. Every view, click, QR
scan and plan change is stored in the API's `metrics` table; the admin screen
`/app/revenus` estimates revenue from these counts and the hypotheses in
`src/data/revenueAssumptions.ts`. A sponsored game is shown only when the group
can play it (player count and time available), at most one per results page.

