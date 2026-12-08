# shellcheck shell=bash
# Messages et arrêt sur erreur.
# Bibliothèque : à inclure avec « source », n'exécute rien.

[[ -n ${_LIB_LOG_LOADED:-} ]] && return
readonly _LIB_LOG_LOADED=1

readonly _COLOR_BLUE=$'\033[0;34m'
readonly _COLOR_GREEN=$'\033[0;32m'
readonly _COLOR_RED=$'\033[0;31m'
readonly _COLOR_RESET=$'\033[0m'

log_info()    { printf '%sℹ️  %s%s\n' "$_COLOR_BLUE" "$*" "$_COLOR_RESET"; }
log_success() { printf '%s✅ %s%s\n' "$_COLOR_GREEN" "$*" "$_COLOR_RESET"; }
log_error()   { printf '%s❌ %s%s\n' "$_COLOR_RED" "$*" "$_COLOR_RESET" >&2; }

# Affiche l'erreur et arrête le script
die() {
  log_error "$*"
  exit 1
}
