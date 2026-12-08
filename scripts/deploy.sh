#!/usr/bin/env bash
# Déploie la stack sur le serveur (Docker Swarm) à partir des images publiées sur ghcr.io.
# Lancé par le workflow GitHub (job deploy), sur le serveur.
#
# Usage : deploy.sh <env> <image_tag>        ex. deploy.sh development development-25eba1d
#
# Le dossier /srv/<projet>/<env>/ doit contenir docker-stack.yml et le .env
# (écrits par le workflow juste avant).
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
source "$SCRIPT_DIR/lib/log.sh"
source "$SCRIPT_DIR/lib/env.sh"
source "$SCRIPT_DIR/lib/project.sh"
source "$SCRIPT_DIR/lib/auth.sh"
source "$SCRIPT_DIR/lib/db.sh"

usage() {
  echo "Usage : $(basename "$0") <env> <image_tag>   (ex. development development-25eba1d)" >&2
  exit 1
}

# Met à jour la stack (--with-registry-auth : Swarm peut télécharger les images privées)
deploy_stack() {
  local env=$1 tag=$2

  log_info "Déploiement de $(stack_name "$env") avec $(image_app "$tag")..."
  docker stack deploy --with-registry-auth -c docker-stack.yml "$(stack_name "$env")"
}

main() {
  (( $# == 2 )) || usage
  local env=$1 tag=$2

  cd "$(stack_dir "$env")"
  env_load .env
  env_require MYSQL_VERSION MYSQL_ROOT_PASSWORD MYSQL_USER MYSQL_PASSWORD MYSQL_DATABASE
  stack_export "$env" "$tag"
  auth_export
  image_pull "$tag"

  if db_exists "$env"; then
    # Migrations AVANT le site : le nouveau code ne tourne jamais sur l'ancienne structure
    db_wait "$env"
    db_migrate "$env" "$tag"
    deploy_stack "$env" "$tag"
  else
    # Premier déploiement : la base fait partie de la stack. On la lance seule (site à 0),
    # on crée sa structure, puis on démarre le site sur une base prête
    APP_REPLICAS=0 deploy_stack "$env" "$tag"
    db_wait "$env"
    db_migrate "$env" "$tag"
    deploy_stack "$env" "$tag"
  fi

  # La mise à jour ne compte que si Swarm l'a menée à bien (sinon il remet l'ancienne version)
  stack_wait_update "$env" "$tag"

  log_success "$(stack_name "$env") déployée, migrations appliquées."
}

main "$@"
