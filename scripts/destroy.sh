#!/usr/bin/env bash
# Supprime TOUT l'environnement local : conteneurs, volumes (base, médias) et images.
#
# Usage : destroy.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
readonly PROJECT_ROOT
source "$SCRIPT_DIR/lib/log.sh"

main() {
  cd "$PROJECT_ROOT"
  log_info "Destruction de l'environnement local (conteneurs, volumes, images)..."
  docker compose -f docker-compose.yml down -v --rmi all
  log_success "Environnement local détruit."
}

main "$@"
