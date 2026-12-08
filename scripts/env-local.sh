#!/usr/bin/env bash
# Crée ou complète le fichier .env LOCAL en suivant .env.example.
# À lancer sur le poste de développement (ou via « task env:local » / « task install »).
#
# Usage : env-local.sh [--force]
#   --force : régénère toutes les valeurs (y compris les secrets) depuis les valeurs par défaut locales
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
readonly ROOT_DIR
source "$SCRIPT_DIR/lib/log.sh"
source "$SCRIPT_DIR/lib/example.sh"
source "$SCRIPT_DIR/lib/project.sh"

readonly EXAMPLE_FILE="$ROOT_DIR/.env.example"
readonly ENV_FILE="$ROOT_DIR/.env"

usage() {
  echo "Usage : $(basename "$0") [--force]" >&2
  exit 1
}

# 32 octets aléatoires en hexadécimal : seulement [0-9a-f], sans risque dans une URL
random_secret() { openssl rand -hex 32; }

# existing_value <clé> : lit la valeur actuelle dans .env si le fichier existe (sans guillemets)
existing_value() {
  local key=$1 val=""
  [[ -f $ENV_FILE ]] || return 0
  val=$(grep -E "^${key}=" "$ENV_FILE" | head -n 1 | cut -d= -f2- || true)
  val=${val%\"} ; val=${val#\"}
  val=${val%\'} ; val=${val#\'}
  printf '%s' "$val"
}

# local_default <clé> : valeur par défaut pour le développement local
local_default() {
  local key=$1
  local db_prefix="${PROJECT_NAME//-/_}"

  case $key in
    COMPOSE_PROJECT_NAME)    echo "$PROJECT_NAME" ;;
    NODE_VERSION)            echo 24.23.0 ;;
    MYSQL_VERSION)           echo 8.0 ;;
    NODE_ENV)                echo development ;;
    HOSTNAME)                echo 0.0.0.0 ;;
    PORT)                    echo 3000 ;;
    NEXT_TELEMETRY_DISABLED) echo 1 ;;
    DOMAIN_NAME)             echo localhost ;;
    TRAEFIK_ENTRYPOINT)      echo websecure ;;
    TRAEFIK_CERTRESOLVER)    echo myresolver ;;
    BASIC_AUTH_USER | BASIC_AUTH_PASSWORD)
                             echo "" ;;
    MYSQL_DATABASE)          echo "${db_prefix}_local" ;;
    MYSQL_USER)              echo "${db_prefix}_user" ;;
    MYSQL_PORT)              echo 3306 ;;
    MYSQL_TEST_DB)           echo "${db_prefix}_test" ;;
    MYSQL_TEST_PORT)         echo 3307 ;;
    JWT_SECRET | MYSQL_ROOT_PASSWORD | MYSQL_PASSWORD)
                             random_secret ;;
  esac
  return 0
}

# write_env_file <CLÉ=valeur>... : écriture atomique en umask 077
write_env_file() {
  (
    umask 077
    printf '%s\n' "$@" > "$ENV_FILE.tmp"
  )
  mv "$ENV_FILE.tmp" "$ENV_FILE"
}

main() {
  local force=false
  case ${1:-} in
    "") ;;
    --force) force=true ;;
    *) usage ;;
  esac

  [[ -f $EXAMPLE_FILE ]] || die ".env.example introuvable dans $ROOT_DIR."

  local key type optional level value
  local -a lines=()
  local kept=0 filled=0

  while read -r key type optional level; do
    [[ $type == none ]] && die "$key : pas d'annotation « # [github: …] » ou « # [local] » au-dessus dans .env.example"

    value=""
    if [[ $force == false ]]; then
      value=$(existing_value "$key")
    fi

    if [[ -n $value ]]; then
      kept=$(( kept + 1 ))
    else
      value=$(local_default "$key")
      filled=$(( filled + 1 ))
    fi
    lines+=("$key=$value")
  done < <(example_entries "$EXAMPLE_FILE")

  write_env_file "${lines[@]}"
  log_success ".env local prêt ($kept conservées, $filled remplies)."
}

main "$@"
