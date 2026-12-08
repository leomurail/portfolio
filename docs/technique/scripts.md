# Scripts d'exploitation (`scripts/`)

Tous les scripts suivent les conventions `set -euo pipefail`, `usage()`, `main "$@"`, validation stricte des arguments et compatibilité `shellcheck` (configurée via `.shellcheckrc`).

## Bibliothèques (`scripts/lib/`)

| Fichier | Rôle |
| --- | --- |
| `lib/log.sh` | Journalisation uniforme (`log_info`, `log_success`, `log_error`, `die`) |
| `lib/env.sh` | Chargement sûr d'un `.env` (`env_load`) et vérification de présence (`env_require`) |
| `lib/example.sh` | Parseur de `.env.example` (`example_entries` → clé, type, facultatif, niveau) |
| `lib/project.sh` | Constantes du projet (`PROJECT_NAME="portfolio"`, `REGISTRY="ghcr.io/leomurail"`), nommage des stacks/réseaux/volumes/images, `stack_export`, `image_pull`, `stack_wait_update`, `stack_database_url` |
| `lib/auth.sh` | Génération du hash bcrypt pour Traefik Basic Auth (`auth_export` → `BASIC_AUTH_USERS`, `AUTH_MIDDLEWARE`) |
| `lib/db.sh` | Opérations MySQL/Prisma serveur : `db_exists`, `db_ready` (`mysqladmin ping`), `db_wait`, `db_migrate` (`npx prisma db push` via l'image `migrator`) |

## Scripts exécutables

| Script | Où il tourne | Usage | Rôle |
| --- | --- | --- | --- |
| `scripts/install.sh` | Poste local | `./scripts/install.sh [--force]` | Vérifie `docker`, `task`, `npm`, installe les dépendances et génère/complète `.env` via `env-local.sh` |
| `scripts/env-local.sh` | Poste local | `./scripts/env-local.sh [--force]` | Crée ou complète automatiquement `.env` depuis `.env.example` (valeurs locales + secrets `openssl rand -hex 32`) |
| `scripts/destroy.sh` | Poste local | `./scripts/destroy.sh` | Exécute `docker compose down -v --rmi all` et supprime `node_modules` et `.env` |
| `scripts/github-env.sh` | Poste local (`gh`) | `./scripts/github-env.sh <env> [--force]` | Crée ou complète l'Environment GitHub (Variables, Secrets, et variables de dépôt `NODE_VERSION` / `MYSQL_VERSION`) |
| `scripts/ci/audit-deps.sh` | Poste local & CI | `./scripts/ci/audit-deps.sh [dossier]` | Lance `npm audit --omit=dev --audit-level=high` (détection par lockfile) |
| `scripts/write-env.sh` | Runner VPS (CI) | `ENV_VARS_JSON=… ENV_SECRETS_JSON=… STACK_DIR=… ./scripts/write-env.sh` | Valide et écrit `/srv/portfolio/<env>/.env` en `umask 077` depuis les Variables/Secrets GitHub |
| `scripts/deploy.sh` | Runner VPS (CI) | `./scripts/deploy.sh <env> <tag>` | Pull l'image, applique le schéma Prisma, déploie la stack Swarm et vérifie l'état du service |
| `scripts/migrate.sh` | Serveur VPS | `./scripts/migrate.sh <env> [tag]` | Relance manuellement les migrations sur une stack existante |
| `scripts/seed.sh` | Serveur VPS | `./scripts/seed.sh <env> [tag]` | Exécute `node prisma/seed.ts` via l'image `migrator` puis redémarre le service `app` |
| `scripts/backup.sh` | Serveur VPS | `./scripts/backup.sh <env>` | Sauvegarde compressée (`mysqldump`) dans `/var/backups/portfolio/<env>/` avec rotation à 14 sauvegardes |
| `scripts/remove.sh` | Serveur VPS | `./scripts/remove.sh <env> [--volumes]` | Supprime la stack Swarm (et le volume `mysqldata` si `--volumes`, après confirmation `oui`) |
