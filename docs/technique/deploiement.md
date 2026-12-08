# CI/CD et déploiement Swarm

## Correspondance branches ↔ environnements

| Branche | Environnement GitHub | Stack Swarm | Dossier serveur | Déploiement |
| --- | --- | --- | --- | --- |
| `develop` | `development` | `portfolio_development` | `/srv/portfolio/development/` | Automatique sur `push` |
| `release-*` | `staging` | `portfolio_staging` | `/srv/portfolio/staging/` | Automatique sur `push` |
| `main` | `production` | `portfolio_production` | `/srv/portfolio/production/` | Automatique sur `push` |
| `feature-*` / `fix-*` / `hotfix-*` | — | — | — | CI sur PR uniquement |

## Pipeline `.github/workflows/cicd.yml`

1. **`context`** : calcule `env`, `tag` (`<env>-<sha7>`) et `deploy` (`true` uniquement sur `push` vers `develop`, `release-*` ou `main`).
2. **`security`** (parallèle) :
   - `gitleaks` sur tout l'historique (`fetch-depth: 0`) ;
   - `trivy fs` (`CRITICAL,HIGH`, `ignore-unfixed: true`, `.trivyignore.yaml`) + upload SARIF ;
   - `scripts/ci/audit-deps.sh` (`npm audit --omit=dev --audit-level=high`) ;
   - `hadolint` sur `docker/Dockerfile*` ;
   - `dependency-review-action` sur les PR (`fail-on-severity: high`).
3. **`codeql`** (parallèle) : analyse SAST `javascript-typescript` (`security-extended`).
4. **`quality`** (parallèle) : `npm ci`, `npm run lint`, `npx tsc --noEmit`, `shellcheck`, `actionlint`, et validation de `docker-compose.yml` + `docker-stack.yml` avec un `.env` factice généré depuis `.env.example`.
5. **`test-unit`** (après `security` et `quality`) : `npx vitest run --project unit`.
6. **`test-integration`** (après `test-unit`, parallèle à `test-e2e`) : service MySQL `ci_test`, `npx prisma db push`, `npx vitest run --coverage`, résumé et artefact `coverage/`.
7. **`test-e2e`** (après `test-unit`, parallèle à `test-integration`) : service MySQL `ci_test`, cache Playwright, `npx prisma db push`, `node prisma/seed.ts`, `npx playwright test`, artefact `playwright-report/` en cas d'échec.
8. **`build`** (`push` sur branche d'environnement uniquement, après `context`, `codeql`, `test-integration`, `test-e2e`) :
   - Matrix `app` (`target: runner`) et `migrator` (`target: builder`, suffixe `-migrator`) ;
   - Build local (`load: true`) → scan `trivy image` (`CRITICAL,HIGH`, bloquant) → push (`push: true`) vers `ghcr.io` avec les tags `:<env>-<sha7>` et `:<env>`.
9. **`deploy`** (sur runner `[self-hosted, portfolio]`) :
   - Checkout sparse (`.env.example`, `docker-stack.yml`, `scripts/`) ;
   - Génération atomique de `/srv/portfolio/<env>/.env` via `scripts/write-env.sh` ;
   - Copie de `docker-stack.yml` et `scripts/` dans `/srv/portfolio/<env>/` ;
   - Exécution de `scripts/deploy.sh <env> <tag>` :
     - tire l'image `app` avant déploiement (`image_pull`) ;
     - au premier déploiement (service `db` absent), démarre la stack avec `APP_REPLICAS=0`, attend MySQL, applique `npx prisma db push` via `portfolio-migrator`, puis passe à `APP_REPLICAS=1` ;
     - aux déploiements suivants, applique `npx prisma db push` **avant** de mettre à jour `app` (`order: start-first`, `failure_action: rollback`) et vérifie avec `stack_wait_update` que Swarm n'a pas annulé la mise à jour ;
   - Smoke test HTTPS sur `https://${DOMAIN_NAME}/` (attend `200`, ou `401` si `BASIC_AUTH_USER` est défini) et `docker image prune -f`.

## Workflows annexes & sécurité continue

- **`.github/workflows/security-scheduled.yml`** : scan nocturne (04:00 UTC) `trivy fs` (SARIF toutes gravités + échec sur `HIGH/CRITICAL`) et `trivy image` sur les tags déployés (`development`, `staging`, `production`).
- **`.github/workflows/ghcr-cleanup.yml`** : nettoyage hebdomadaire (dimanche 03:00 UTC) des anciennes versions d'images sur `ghcr.io` (`portfolio` et `portfolio-migrator`).
- **`.github/dependabot.yml`** : mises à jour hebdomadaires vers `develop` pour `npm`, `github-actions` et `docker` (`/docker`).
- **`.trivyignore.yaml`** : fichier des exceptions Trivy ; toute entrée doit être justifiée (`statement`) et datée (`expired_at`).
