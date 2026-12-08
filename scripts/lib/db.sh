# shellcheck shell=bash
# Base de données d'une stack du serveur : existence, attente, migrations (MySQL + Prisma).
# Bibliothèque : à inclure avec « source », n'exécute rien. Dépend de lib/log.sh et lib/project.sh.
# À appeler depuis le dossier de la stack, avec le .env chargé (MYSQL_*), après stack_export.
#
# Note : tant que le projet utilise prisma/schema.prisma sans dossier prisma/migrations/,
# MIGRATE_CMD exécute « node ./node_modules/prisma/build/index.js db push » (npx est absent de migrator).
# Passer à « migrate deploy » dès qu'une migration initiale aura été générée.

[[ -n ${_LIB_DB_LOADED:-} ]] && return
readonly _LIB_DB_LOADED=1

readonly DB_WAIT_ATTEMPTS=30   # × DB_WAIT_DELAY
readonly DB_WAIT_DELAY=2       # secondes
readonly -a MIGRATE_CMD=(node ./node_modules/prisma/build/index.js db push)

# db_exists <env> : la base existe-t-elle déjà ? (sinon : premier déploiement)
db_exists() {
  local env=$1
  docker service inspect "$(stack_name "$env")_db" >/dev/null 2>&1
}

# db_ready <env> : MySQL accepte-t-il les connexions ? (même image que la stack)
db_ready() {
  local env=$1
  docker run --rm --network "$(stack_network "$env")" \
    -e MYSQL_PWD="$MYSQL_PASSWORD" \
    "mysql:${MYSQL_VERSION}" \
    mysqladmin ping -h db -u "$MYSQL_USER" --silent
}

# db_wait <env> : attend que la base réponde, ou arrête le script
db_wait() {
  local env=$1 attempt

  log_info "Attente de la base de données..."
  for (( attempt = 1; attempt <= DB_WAIT_ATTEMPTS; attempt++ )); do
    db_ready "$env" && return 0
    sleep "$DB_WAIT_DELAY"
  done
  die "La base de données ne répond pas après $(( DB_WAIT_ATTEMPTS * DB_WAIT_DELAY )) secondes."
}

# db_migrate <env> <tag> : applique le schéma / les migrations avec l'image migrator <tag>
db_migrate() {
  local env=$1 tag=$2

  log_info "Migrations de la base avec $(image_migrator "$tag")..."
  docker run --rm \
    --network "$(stack_network "$env")" \
    --env-file .env \
    -e DATABASE_URL="$(stack_database_url)" \
    "$(image_migrator "$tag")" \
    "${MIGRATE_CMD[@]}"
}
