# Journal — Ludik

> Une entrée par session de travail, **la plus récente en premier**.
> Pour chaque entrée : date, objectif, fichiers touchés, décisions, état des gates.
> Les décisions figées (produit, design) continuent d'aller dans `docs/decisions.md`.

## 2026-11-05 — Rôle admin : modération réservée

- **Objectif** : la modération n'est plus accessible à tout le monde — un compte admin est requis.
- **Touché** : `api/src/users/user.entity.ts` (colonne `role` : `member` par défaut), `api/src/users/users.service.ts` (role dans `PublicUser`), `api/src/auth/auth.service.ts` (role dans la charge des jetons), `api/tools/promote.mjs` + script `npm run promote -- <email>` (promu un compte inscrit), `src/lib/api.ts` (type `UserRole`), `src/components/app/RequireAdmin.tsx` (garde de route, redirect `/app` si non admin), `src/main.tsx` (route `moderation` derrière `RequireAdmin`), `src/components/app/AppLayout.tsx` (lien « Modération » affiché uniquement aux admins).
- **Décisions** : le rôle est géré côté API (colonne, jamais modifiable par le client — pas d'endpoint d'affectation) ; la promotion d'un admin passe par le script CLI `promote.mjs` (pas d'auto-inscription admin) ; protection front par `RequireAdmin` en attendant des endpoints API de modération.
- **Compte de test** : `moderation@ludik.fr` / `motdepasse42` (admin) — DB de dev locale.
- **Gates** : `npm run build` ✅ (front + API) · `npm run lint` ✅ · parcours testé sur l'API (register → `member`, promote → `admin`, login/me → `role: admin`) et `npm run promote -- personne@ludik.fr` → message d'erreur propre.

## 2026-11-05 — Jalon 1 : comptes + auth + PWA

- **Objectif** : système de création de compte (email + mot de passe), backend NestJS, PWA installable.
- **Touché** :
  - Backend (nouveau) : `api/` — Nest 12 + TypeORM 1.x + Postgres 16 (`docker-compose.yml`), module `auth` (JWT access 15 min + refresh 7 j), module `users` (entité : email unique, hash bcryptjs, pseudo), DTOs class-validator, `.env.example`.
  - Front : `src/lib/api.ts` (client HTTP + `ApiError`), `src/state/auth.tsx` + `src/state/authContext.ts` (restauration de session, refresh silencieux), `src/pages/AuthScreen.tsx`, `src/components/app/RequireAuth.tsx` (garde de route → `/app/connexion`), `src/components/app/AppLayout.tsx` (pseudo Violet + « Quitter »), `src/main.tsx`, `src/styles/app.css` (blocs `.auth`), `src/vite-env.d.ts`, `vite.config.ts`, `index.html`, `.gitignore`.
  - PWA : `vite-plugin-pwa` (devDep), manifest auto-géré, icônes générées depuis le dé Ludik (Encre/Crème) : `public/pwa-192x192.png`, `public/pwa-512x512.png`, `public/pwa-maskable-512.png`, `public/apple-touch-icon.png`.
- **Décisions** :
  - Nest 12 + TypeORM 1.x (versions actuelles) ; `synchronize: true` uniquement en dev.
  - TypeScript 6 dans `api/` seulement : TS 7 n'expose pas encore l'API compilateur du CLI Nest ; le front reste en TS 7.
  - Tokens en JSON (Bearer), access en sessionStorage / refresh en localStorage ; secrets access ≠ refresh ; cookie httpOnly différé au déploiement.
  - Suppression de `vite.config.js` : résidu pré-migration TS qui prenait la précédence et masquait le plugin PWA.
  - `vite.config.ts` : plugin PWA + `injectRegister` auto (le SW s'enregistre tout seul, `virtual:pwa-register` pas nécessaire au build Vite 8).
- **Gates** : `npm run build` ✅ · `npm run lint` ✅ · API testée :3001 (register / 409 doublon / 400 validation / login / me / refresh / 401) · PWA en `vite preview` : manifest + SW + icônes servis, fallback SPA OK.
- **Lancer** : `cd api && npm run db:up && npm run start:dev` puis `npm run dev`.

<!-- Prochaine entrée : l'insérer au-dessus de celle-ci. -->
