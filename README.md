# Ludik

The Letterboxd of board games: find the right game for your group, with the
rules that go with it.

**Status**: Toulon beta (December 2026). MVP planned for 18/12/2026.

## Run the whole project

Ludik has two parts: the web app (React + Vite, repo root) and the API
(NestJS + PostgreSQL, `api/`). Both must run for accounts, reviews, lists,
moderation and events to work.

### Prerequisites

- Node.js 22 or newer (the API scripts use `node --env-file`)
- Docker, for the local PostgreSQL database

### First run

```bash
# 1. Install the web app
npm install

# 2. Install and configure the API
cd api
npm install
cp .env.example .env        # local defaults, nothing to change in development

# 3. Start PostgreSQL (container "ludik-db", port 5432)
npm run db:up

# 4. Start the API on http://localhost:3001 (creates the tables on first start)
npm run start:dev
```

In a second terminal:

```bash
# 5. Load the demo data: 23 accounts, ~220 reviews, ~110 community rules
cd api
npm run seed

# 6. Start the web app on http://localhost:5173
cd ..
npm run dev
```

Open http://localhost:5173: the home page links to the app (`/app`), which asks
you to sign in or create an account.

### Become an admin

Create an account in the app, then, from `api/`:

```bash
npm run promote -- you@example.com
```

Sign out and back in: the **Modération** (reported posts) and **Événements**
(home page event cards) screens appear in the header.

### Demo accounts

`npm run seed` creates accounts named after their pseudo, for example
`clem_ludo@demo.ludik.test`, all with the password `ludik-demo-2026` (override
it with `SEED_PASSWORD`). The seed is idempotent: it deletes and recreates only
the `@demo.ludik.test` accounts and their posts. The list of pseudos is in
`api/seed/users.json`. It also makes 7 of them Premium and adds 30 days of
demo measurements, so the revenue dashboard is not empty.

### Every day after that

```bash
cd api && npm run db:up && npm run start:dev   # terminal 1
npm run dev                                    # terminal 2, repo root
```

`npm run db:down` (in `api/`) stops the database; data is kept in the
`ludik-db-data` Docker volume.

## Scripts

Web app (repo root):

| Command | Purpose |
|---|---|
| `npm run dev` | Development server (port 5173) |
| `npm run build` | Type check (`tsc --noEmit`) + production build |
| `npm run lint` | Oxlint |
| `npm run preview` | Preview the production build |
| `npm run covers` | Regenerate the box covers in `public/games/` |

API (`api/`):

| Command | Purpose |
|---|---|
| `npm run db:up` / `db:down` | Start / stop PostgreSQL in Docker |
| `npm run start:dev` | API in watch mode (port 3001) |
| `npm run build` / `start` | Production build / run |
| `npm run seed` | Load the demo accounts, reviews, community rules and measurements |
| `npm run promote -- <email>` | Give an account the admin role |

The web app reads the API URL from `VITE_API_URL` (default
`http://localhost:3001`). The API allows the origin set in `CORS_ORIGIN`
(`api/.env`).

## How it works

- **Catalog**: ~105 games written by the team, in `src/data/catalog/`, with
  official and short rule summaries in `src/data/rules/`. No external games
  API (see D013 in `docs/decisions.md`).
- **Community**: reviews, variants and short versions are published at once
  and stored by the API. Any member can report a post with a written reason;
  only reported posts reach the admin queue, where the admin keeps the post,
  deletes it, or deletes it and bans the author.
- **Lists**: every account has a Favoris list and can create its own lists.
- **Events**: admins post event cards (date, place) shown on the home page.
- **Business model (demo, no payment, D014)**:
  - `/app/premium` switches the account to Premium (no ads, collection
    statistics at `/app/stats`) and back.
  - Results show at most one sponsored game, only if the group can play it,
    and one ad slot for free accounts.
  - Game pages list the Toulon partner shops that stock the game.
    `/qr/<shop>/<game>` is the link to print as a QR code on a box: it counts
    the scan and opens the game page.
  - Admins see `/app/revenus`: measurements of the last 30 days, revenue
    estimated from `src/data/revenueAssumptions.ts`, the Premium break-even
    point and a QR link builder.

## Structure

```
src/
  Landing.tsx                 home page (route /)
  main.tsx                    router (createBrowserRouter)
  components/landing/         home page sections
  components/app/             app shell, chips, covers, report button
  pages/                      app screens (/app/...)
  data/catalog/               game catalog, by style
  data/rules/                 rule summaries, by style
  data/news.ts                beta news shown on the home page
  data/covers.ts              optional real box photos
  lib/api.ts                  API client
  state/                      auth, app state, lists
  styles/                     design tokens, home page and app styles
public/games/                 generated box covers (npm run covers)
tools/generate-covers.mjs     cover generator
api/
  src/auth, src/users         accounts and JWT auth
  src/community               reviews, community rules, reports, moderation
  src/lists                   personal lists
  src/events                  home page events
  seed/, tools/seed.mjs       demo data and its loader
  tools/promote.mjs           admin promotion
docs/                         product, design and decision docs (docs/README.md)
AGENTS.md                     context for AI agents
```

## Documentation

Product, design and technical context lives in `docs/`: MVP scope, user
journeys, design system, user research, decisions.

## Team

Egor Gututui (CEO, research) · Romain Clément (CTO, development) ·
Arthur Demoisson (CFO, business model and partnerships). Chisinau team, Toulon.
