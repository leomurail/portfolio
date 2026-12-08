#!/usr/bin/env bash
# Audit des dépendances selon les lockfiles présents (npm, pnpm, yarn, Composer).
# Bloque sur les failles de gravité >= AUDIT_LEVEL (high par défaut : HIGH et CRITICAL),
# dépendances de production uniquement. Lancé par la CI (job security) et par « task audit ».
#
# Usage : audit-deps.sh [dossier]          ex. audit-deps.sh .      (monorepo : lancé à la racine)
# Variable : AUDIT_LEVEL=high|critical     (défaut : high)
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
source "$SCRIPT_DIR/../lib/log.sh"

readonly AUDIT_LEVEL=${AUDIT_LEVEL:-high}

usage() {
  echo "Usage : $(basename "$0") [dossier]   (AUDIT_LEVEL=high|critical)" >&2
  exit 1
}

# Gravités Composer retenues selon le niveau demandé
composer_severities() {
  case $AUDIT_LEVEL in
    critical) echo '["critical"]' ;;
    *)        echo '["high","critical"]' ;;
  esac
}

audit_pnpm()  { log_info "pnpm audit (>= $AUDIT_LEVEL)";  pnpm audit --prod --audit-level="$AUDIT_LEVEL"; }
audit_npm()   { log_info "npm audit (>= $AUDIT_LEVEL)";   npm audit --omit=dev --audit-level="$AUDIT_LEVEL"; }
audit_yarn()  { log_info "yarn audit (>= $AUDIT_LEVEL)";  yarn npm audit --environment production --severity "$AUDIT_LEVEL"; }

# composer audit échoue sur toute faille, quelle que soit sa gravité : on lit son JSON
# et on ne retient que les gravités bloquantes (les autres sont affichées sans bloquer).
audit_composer() {
  local report blocking

  log_info "composer audit (>= $AUDIT_LEVEL)"
  report=$(composer audit --no-dev --locked --format=json --abandoned=report 2>/dev/null || true)
  [[ -n $report ]] || die "composer audit n'a rien renvoyé (Composer >= 2.4 requis)."

  blocking=$(jq --argjson keep "$(composer_severities)" \
    '[.advisories // {} | to_entries[] | .value[] | select((.severity // "") | ascii_downcase | IN($keep[]))]' \
    <<<"$report")

  jq -r '.advisories // {} | to_entries[] | .key as $p | .value[] |
    "  \($p) — \(.severity // "?") — \(.cve // .advisoryId) — \(.title)"' <<<"$report"

  if [[ $(jq 'length' <<<"$blocking") -gt 0 ]]; then
    log_error "Composer : $(jq 'length' <<<"$blocking") faille(s) >= $AUDIT_LEVEL."
    return 1
  fi
}

main() {
  (( $# <= 1 )) || usage
  cd "${1:-.}"

  local found=0 failed=0
  [[ -f pnpm-lock.yaml ]]    && { found=1; audit_pnpm     || failed=1; }
  [[ -f package-lock.json ]] && { found=1; audit_npm      || failed=1; }
  [[ -f yarn.lock ]]         && { found=1; audit_yarn     || failed=1; }
  [[ -f composer.lock ]]     && { found=1; audit_composer || failed=1; }

  (( found )) || die "Aucun lockfile (pnpm-lock.yaml, package-lock.json, yarn.lock, composer.lock) : rien à auditer."
  (( failed == 0 )) || die "Dépendances vulnérables (>= $AUDIT_LEVEL) : mettre à jour, ou justifier une exception (voir .trivyignore.yaml)."
  log_success "Aucune faille >= $AUDIT_LEVEL dans les dépendances de production."
}

main "$@"
