# Ludik — périmètre MVP

Source : note de cadrage LDK-NC-001 v1.0 (16/09/2026), tableau 7.

## Problème

Le premier irritant n'est pas la complexité des règles (hypothèse initiale) mais
**l'inadéquation entre le jeu et le groupe présent** : nombre de joueurs, niveau,
temps disponible, envie du moment. Les règles restent une friction, mais de
transmission : une bonne explication orale suffit.

## Promesse

Décrire son groupe → recevoir des jeux qui fonctionnent réellement dans cette
configuration, avec les avis de groupes similaires → choisir sa version des règles.

## MoSCoW

### Must — MVP du 18/12/2026

| Réf. | Exigence |
|---|---|
| F01 | Base de jeux alimentée depuis des catalogues existants + saisie manuelle |
| F02 | Recherche et filtres par tags (durée, joueurs, âge, complexité, ambiance) |
| F03 | Compte utilisateur + onboarding rapide (tags et jeux favoris) |
| F04 | Notes et avis **par configuration de groupe** (à 2, à 5, avec des enfants…) |
| F05 | Création et publication de règles personnalisées, avec nom de l'auteur |
| F06 | Listes personnelles : envie de jouer, déjà joué, collection |
| F07 | Modération : signalement, file de traitement, validation des tags |

### Should

F08 tags communautaires · F09 recommandation contextuelle · F10 notifications ·
F11 partage social et badges · N02 responsive mobile d'abord / RGAA AA ·
N03 disponibilité 99 % · T03 CI + conteneurs.

### Could

F12 actualités et événements partenaires · F13 premium (sans pub, stats) ·
F14 affiliation boutiques.

POC demo (18/11/2026, D014): F13 premium, F14 partner shops with QR codes,
sponsored games, an ad slot and an admin revenue dashboard are simulated in the
app, without payment.

### Won't (v1)

F15 mise en relation entre joueurs — nécessite une masse critique.

### Exigences techniques Must

N01 recherche < 500 ms dans 95 % des cas · T01 auth sécurisée (Argon2, Google en option) ·
T02 API REST documentée · T04 sauvegardes quotidiennes chiffrées et restauration testée ·
O01 charte graphique · O02 charte communautaire et procédure de modération.

## Jalons

| Date | Jalon | Livrable |
|---|---|---|
| 31/10/2026 | J3 Prototype | Landing page + formulaire d'intérêt |
| Nov. 2026 | — | Maquette cliquable testée par ~15 joueurs |
| 18/12/2026 | J4 MVP alpha | Recherche, 1 000 fiches, comptes, avis, listes, règles perso, modération |
| 31/01/2027 | J5 Bêta fermée | 2 000 fiches, notifications, tags communautaires |
| 28/02/2027 | J6 Bêta publique | Ouverture, campagne, un salon local |
| 31/03/2027 | J7 Bilan | 300 comptes actifs, 2 partenariats, décision poursuite/pivot |
| 30/04/2027 | J8 v1.0 | Événements, premium si validé, affiliation |

## Indicateurs (AARRR, cible fin de bêta)

- Acquisition : 3 000 visiteurs/mois, 10 % de conversion en inscrit.
- Activation : 60 % des inscrits choisissent 3 tags et notent un jeu sous 24 h.
- Rétention : 35 % actifs à 30 jours.
- Referral : 0,3 invitation/utilisateur, 200 partages/mois.
- Revenue : 2 partenaires payants, 2 % de conversion premium.

## Budget et modèle

- Coûts année 1 : 400 à 850 € (VPS 25-35 €/mois, domaine 15-30 €/an).
- Revenus : pub, premium 2,99 €/mois, mise en avant éditeurs, événements, affiliation.
- Seuil : ~35 abonnés premium couvrent l'infrastructure.
  Corrected 18/11/2026: after 20 % VAT and card fees (1.5 % + 0.25 €), a
  subscriber brings ~2.20 € a month, so ~46 subscribers cover 100 €/month.

## Stack validée

PWA React + TypeScript · NestJS REST · PostgreSQL · Meilisearch · Redis ·
Docker sur OVHcloud/Scaleway · GitHub Actions · Matomo ou Plausible · Figma.
Monolithe modulaire (jeux, règles, communauté, partenaires).

## Risque principal

R08 « personne ne vient » (criticité 12) → la landing page et l'enquête précèdent
le développement. Toute fonctionnalité qui n'aide pas l'acquisition ou l'activation
est reportée.
