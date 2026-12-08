#!/usr/bin/env bash
# Prépare le développement LOCAL : vérifie les outils, installe les dépendances, crée/complète le .env.
#
# Usage : install.sh [--force]
#   --force : régénère le .env existant depuis les valeurs par défaut locales
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
readonly PROJECT_ROOT
source "$SCRIPT_DIR/lib/log.sh"

# Outils nécessaires et commande d'installation des dépendances
readonly -a REQUIRED_COMMANDS=(docker task npm)
readonly -a INSTALL_CMD=(npm install)

usage() {
  echo "Usage : $(basename "$0") [--force]" >&2
  exit 1
}

require_commands() {
  local cmd
  for cmd in "${REQUIRED_COMMANDS[@]}"; do
    command -v "$cmd" >/dev/null 2>&1 || die "$cmd n'est pas installé : installe-le avant de continuer."
  done
}

install_dependencies() {
  log_info "Installation des dépendances..."
  "${INSTALL_CMD[@]}"
}

# setup_env_file <force> : crée ou complète .env automatiquement depuis .env.example
setup_env_file() {
  local force=$1
  local -a args=()
  [[ $force == true ]] && args+=(--force)
  "$SCRIPT_DIR/env-local.sh" "${args[@]}"
}

main() {
  local force=false
  case ${1:-} in
    "") ;;
    --force) force=true ;;
    *) usage ;;
  esac

  cd "$PROJECT_ROOT"
  require_commands
  install_dependencies
  setup_env_file "$force"
  log_success "Installation locale terminée."
}

main "$@"
