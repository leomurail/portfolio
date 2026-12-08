#!/usr/bin/env bash
# Remplit la base de données (seed) d'un environnement du serveur, puis redémarre le site.
# À lancer sur le serveur, après au moins un déploiement de cet environnement.
#
# Usage : seed.sh <env> [image_tag]          ex. seed.sh development
#   image_tag : par défaut celui actuellement déployé
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
source "$SCRIPT_DIR/lib/log.sh"
source "$SCRIPT_DIR/lib/env.sh"
source "$SCRIPT_DIR/lib/project.sh"

# Commande de seed du framework (exécutée dans l'image migrator, qui contient le code source)
readonly -a SEED_CMD=(node prisma/seed.ts)

usage() {
  echo "Usage : $(basename "$0") <env> [image_tag]   (ex. development)" >&2
  exit 1
}

# Seed sur le réseau de la stack
run_seed() {
  local env=$1 tag=$2

  log_info "Seed de $(stack_name "$env") avec $(image_migrator "$tag")..."
  docker run --rm \
    --network "$(stack_network "$env")" \
    --env-file .env \
    -e DATABASE_URL="$(stack_database_url)" \
    "$(image_migrator "$tag")" \
    "${SEED_CMD[@]}"
}

# Le site garde le contenu en cache : on le redémarre pour qu'il relise la base
restart_app() {
  local env=$1

  log_info "Redémarrage du site..."
  docker service update --force --quiet "$(stack_name "$env")_app" >/dev/null
}

main() {
  (( $# >= 1 && $# <= 2 )) || usage
  local env=$1 tag
  tag=$(resolve_stack_tag "$env" "${2:-}")

  cd "$(stack_dir "$env")"
  env_load .env
  stack_export "$env" "$tag"

  run_seed "$env" "$tag"
  restart_app "$env"
  log_success "Seed terminé, site redémarré."
}

main "$@"
