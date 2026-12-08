#!/usr/bin/env bash
# Supprime la stack d'un environnement du serveur.
# Par défaut le volume de base est conservé ; --volumes le supprime aussi.
#
# Usage : remove.sh <env> [--volumes]      ex. remove.sh development
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
source "$SCRIPT_DIR/lib/log.sh"
source "$SCRIPT_DIR/lib/project.sh"

readonly VOLUMES=(mysqldata)
readonly STOP_WAIT_ATTEMPTS=30   # × 1 s

usage() {
  echo "Usage : $(basename "$0") <env> [--volumes]   (ex. development)" >&2
  exit 1
}

# Demande confirmation ; toute autre réponse que « oui » arrête le script
confirm() {
  local answer
  read -r -p "$1 Taper « oui » pour confirmer : " answer
  [[ $answer == oui ]] || die "Annulé."
}

remove_stack() {
  local env=$1

  log_info "Suppression de la stack $(stack_name "$env")..."
  docker stack rm "$(stack_name "$env")"
}

# Swarm arrête les conteneurs en tâche de fond : on attend qu'ils libèrent les volumes
wait_for_containers() {
  local env=$1 attempt

  for (( attempt = 1; attempt <= STOP_WAIT_ATTEMPTS; attempt++ )); do
    [[ -z $(docker ps -q --filter "label=com.docker.stack.namespace=$(stack_name "$env")") ]] && return 0
    sleep 1
  done
  die "Les conteneurs de $(stack_name "$env") tournent encore après ${STOP_WAIT_ATTEMPTS} secondes."
}

remove_volumes() {
  local env=$1 volume

  for volume in "${VOLUMES[@]}"; do
    docker volume rm "$(stack_volume "$env" "$volume")"
  done
}

main() {
  (( $# >= 1 && $# <= 2 )) || usage
  local env=$1 with_volumes=${2:-}
  [[ -z $with_volumes || $with_volumes == --volumes ]] || usage

  if [[ -n $with_volumes ]]; then
    confirm "Supprimer $(stack_name "$env") ET sa base de données ? C'est définitif."
    remove_stack "$env"
    wait_for_containers "$env"
    remove_volumes "$env"
    log_success "Stack et volume supprimés."
  else
    confirm "Supprimer la stack $(stack_name "$env") ? (base conservée)"
    remove_stack "$env"
    log_success "Stack supprimée (volume conservé)."
  fi
}

main "$@"
