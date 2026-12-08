#!/usr/bin/env bash
# Sauvegarde la base MySQL d'un environnement du serveur dans /var/backups/<projet>/<env>/,
# en gardant les BACKUP_KEEP plus récentes. À lancer sur le serveur (à la main ou planifié).
#
# Usage : backup.sh <env>                    ex. backup.sh production
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
source "$SCRIPT_DIR/lib/log.sh"
source "$SCRIPT_DIR/lib/env.sh"
source "$SCRIPT_DIR/lib/project.sh"

readonly BACKUPS_ROOT=/var/backups
readonly BACKUP_KEEP=14

usage() {
  echo "Usage : $(basename "$0") <env>   (ex. production)" >&2
  exit 1
}

backup_dir() { printf '%s/%s/%s' "$BACKUPS_ROOT" "$PROJECT_NAME" "$1"; }

# Dump SQL compressé, lu depuis le conteneur db (aucun mot de passe en argument)
dump_database() {
  local env=$1 target=$2 container

  container=$(docker ps -q -f "name=$(stack_name "$env")_db" | head -n 1)
  [[ -n $container ]] || die "Aucun conteneur db en marche pour $(stack_name "$env")."

  log_info "Dump de la base..."
  docker exec -e MYSQL_PWD="$MYSQL_PASSWORD" "$container" \
    sh -c 'mysqldump -u "$MYSQL_USER" --single-transaction --routines --triggers "$MYSQL_DATABASE"' \
    | gzip > "$target/db.sql.gz"
}

# Garde les BACKUP_KEEP sauvegardes les plus récentes
rotate() {
  local dir=$1
  find "$dir" -mindepth 1 -maxdepth 1 -type d | sort -r | tail -n +$(( BACKUP_KEEP + 1 )) \
    | xargs -r rm -rf
}

main() {
  (( $# == 1 )) || usage
  local env=$1 target
  target="$(backup_dir "$env")/$(date -u +%Y-%m-%d_%H%M)"

  cd "$(stack_dir "$env")"
  env_load .env
  ( umask 077 && mkdir -p "$target" )

  dump_database "$env" "$target"
  rotate "$(backup_dir "$env")"
  log_success "Sauvegarde écrite dans $target."
}

main "$@"
