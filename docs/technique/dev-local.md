# Développement local, tests et audit

## Fonctionnement Docker Compose (`docker-compose.yml`)

Le démarrage local se fait avec :

```bash
task up
```

Cette commande exécute `docker compose up --build --watch` :

- **`app`** (`docker/Dockerfile.local`) : lance `npm run dev`. Aucun dossier de code n'est monté en volume ; `develop.watch` synchronise :
  - `sync` : `./src`, `./public`, `./prisma`
  - `sync+restart` : `./next.config.ts`, `./tsconfig.json`, `./tailwind.config.js`, `./postcss.config.js`
  - `rebuild` : `./package.json`, `./package-lock.json`, `./docker/Dockerfile.local`
- **`db`** (`mysql:${MYSQL_VERSION}`) : persiste les données dans le volume nommé `mysqldata` et expose `${MYSQL_PORT}:3306`. Un healthcheck `mysqladmin ping` conditionne le démarrage de `app`.
- **`db-test`** (`mysql:${MYSQL_VERSION}`, `profiles: [test]`) : base dédiée aux tests d'intégration et E2E, stockée en mémoire (`tmpfs: [/var/lib/mysql]`) et exposée sur `${MYSQL_TEST_PORT}:3306`. Elle ne démarre que lors des tâches `task test:int` et `task test:e2e`.

## Tests à trois niveaux

Configuration : `vitest.config.mts`, `playwright.config.ts`, `tests/int/setup.ts`.

| Niveau | Dossier | Commande | Détails |
| --- | --- | --- | --- |
| Unitaire | `tests/unit/**/*.spec.{ts,tsx}` | `task test:unit` | Rapide, sans base de données ni réseau |
| Intégration | `tests/int/**/*.spec.{ts,tsx}` | `task test:int` | Démarre `db-test`, applique `npx prisma db push`, exécute `npx vitest run --coverage`. `tests/int/setup.ts` bloque l'exécution si `DATABASE_URL` ne contient pas `test`. |
| E2E | `tests/e2e/*.spec.ts` | `task test:e2e` | Démarre `db-test`, applique `npx prisma db push` + `node prisma/seed.ts`, puis lance `npx playwright test` (qui exécute `npm run build && npm run start` via `webServer`). |

La commande `task test` enchaîne les trois niveaux dans l'ordre (`test:unit` → `test:int` → `test:e2e`).

### Seuils de couverture (cliquet daté)

Dans `vitest.config.mts`, la couverture (`v8`) mesure `src/lib/security/**/*.ts`. L'objectif du référentiel est **80 %** sur lignes, branches, fonctions et instructions. En attendant la couverture complète de `src/lib/security/session.ts` et des schémas restants de `src/lib/security/validation.ts`, un cliquet daté (`2026-12-07`) est configuré à **50 % lignes / 48 % branches / 44 % fonctions / 49 % instructions** et doit être relevé à chaque PR jusqu'à 80 %.

## Qualité et audit de sécurité

- `task lint` : lance `npm run lint` (ESLint) et `npx tsc --noEmit`.
- `task audit` : exécute `./scripts/ci/audit-deps.sh`, qui lance `npm audit --omit=dev --audit-level=high` (bloque sur les failles `high` et `critical` des dépendances de production).
