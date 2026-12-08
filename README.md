# Portfolio — Léo Murail

Portfolio personnel et back-office d'administration construits avec **Next.js 15** (App Router, `output: standalone`), **React 19**, **Three.js** (`@react-three/fiber`, `@react-three/drei`), **Prisma 6** et **MySQL 8.0**.

## Stack technique

- **Frontend / Backend** : Next.js 15, React 19, TypeScript, Tailwind CSS, Sass, Framer Motion (`motion`), Three.js
- **Base de données** : MySQL 8.0, Prisma ORM
- **Tests & Qualité** : Vitest (`@vitest/coverage-v8`), Playwright, ESLint, TypeScript (`tsc --noEmit`)
- **Infrastructure** : Docker Compose + `develop.watch` en local ; Docker Swarm + Traefik sur serveur ; CI/CD GitHub Actions + `ghcr.io`

## Prérequis

- `docker` (avec Compose v2)
- `task` ([Taskfile](https://taskfile.dev))
- `npm` (Node.js 24)
- `gh` (GitHub CLI, uniquement pour `task github:env`)

## Démarrage rapide (local)

1. **Installer les dépendances et générer `.env` automatiquement depuis `.env.example`** :

   ```bash
   task install
   ```

2. **Démarrer les conteneurs avec rechargement à chaud (`develop.watch`)** :

   ```bash
   task up
   ```

3. **Appliquer le schéma Prisma et remplir la base** :

   ```bash
   task migrate
   task seed
   ```

4. **Accéder à l'application** : [http://localhost:3000](http://localhost:3000).

> Pour compléter ou régénérer le `.env` local sans relancer `npm install`, utilisez `task env:local` (ou `task env:local FORCE=true`). Voir [docs/technique/configuration.md](docs/technique/configuration.md).

## Commandes disponibles (`Taskfile.yml`)

| Commande | Rôle |
| --- | --- |
| `task install [FORCE=true]` | Vérifie les outils, installe les dépendances et génère/complète `.env` |
| `task env:local [FORCE=true]` | Crée ou complète automatiquement `.env` depuis `.env.example` |
| `task up` | Lance `docker compose up --build --watch` (code synchronisé par `develop.watch`) |
| `task down` | Arrête et supprime les conteneurs locaux |
| `task logs -- [service]` | Affiche les journaux en continu (`task logs -- app`) |
| `task sh` | Ouvre un shell dans le conteneur `app` |
| `task lint` | Exécute ESLint (`npm run lint`) et la vérification des types (`npx tsc --noEmit`) |
| `task test` | Lance tous les tests dans l'ordre : `test:unit` → `test:int` → `test:e2e` |
| `task test:unit` | Tests unitaires Vitest (sans base de données) |
| `task test:int` | Tests d'intégration + couverture sur la base éphémère `db-test` |
| `task test:e2e [-- --ui]` | Tests E2E Playwright sur l'application compilée (base `db-test`) |
| `task audit` | Audit des dépendances de production (bloque à partir de `high`) |
| `task migrate` | Applique le schéma Prisma (`npx prisma db push`) dans `app` |
| `task migrate:create NAME=…` | Génère une migration Prisma sur l'hôte (`npx prisma migrate dev`) |
| `task seed` | Exécute `node prisma/seed.ts` dans `app` |
| `task clear` | Supprime les conteneurs et le volume de base de données local |
| `task destroy` | Supprime tout l'environnement local (conteneurs, volumes, images, `node_modules`) |
| `task github:env ENV=<env> [FORCE=true]` | Crée ou complète un Environment GitHub (`development`, `staging`, `production`) |

## Documentation technique

- [Vue d'ensemble et architecture](docs/technique/README.md)
- [Développement local, tests et audit](docs/technique/dev-local.md)
- [Configuration et variables d'environnement](docs/technique/configuration.md)
- [CI/CD et déploiement Swarm](docs/technique/deploiement.md)
- [Scripts d'exploitation](docs/technique/scripts.md)
