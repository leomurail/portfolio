#!/usr/bin/env bash
# Applique à la main les migrations de la base d'un environnement du serveur.
# Le déploiement les applique déjà : ceci sert à relancer une migration hors déploiement.
#
# Usage : migrate.sh <env> [image_tag]       ex. migrate.sh development
#   image_tag : par défaut <env>, c'est-à-dire l'image du dernier déploiement
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
source "$SCRIPT_DIR/lib/log.sh"
source "$SCRIPT_DIR/lib/env.sh"
source "$SCRIPT_DIR/lib/project.sh"
source "$SCRIPT_DIR/lib/db.sh"

usage() {
  echo "Usage : $(basename "$0") <env> [image_tag]   (ex. development)" >&2
  exit 1
}

main() {
  (( $# >= 1 && $# <= 2 )) || usage
  local env=$1
  local tag
  tag=$(resolve_stack_tag "$env" "${2:-}")

  cd "$(stack_dir "$env")"
  env_load .env
  env_require MYSQL_VERSION MYSQL_ROOT_PASSWORD MYSQL_USER MYSQL_PASSWORD MYSQL_DATABASE
  stack_export "$env" "$tag"

  db_exists "$env" || die "$(stack_name "$env") n'a pas encore de base : déployer d'abord."
  db_wait "$env"
  db_migrate "$env" "$tag"
  log_success "Migrations appliquées sur $(stack_name "$env")."
}

main "$@"
