#!/usr/bin/env bash
# Écrit le .env du serveur à partir des Variables et Secrets de l'Environment GitHub
# (development, staging ou production), en suivant la structure de .env.example.
# Lancé par le workflow GitHub (job deploy), sur le serveur.
#
# Entrées, fournies par le workflow (variables d'environnement) :
#   ENV_VARS_JSON     toJSON(vars)     les « Variables » de l'Environment GitHub
#   SECRET_<CLÉ>      chaque secret de .env.example passé explicitement (ex. SECRET_JWT_SECRET)
#                     — évite toJSON(secrets) et l'alerte anti-exfiltration GitHub
#   STACK_DIR         dossier de destination, ex. /srv/<projet>/development
#
# Dans .env.example, chaque clé est précédée de « # [github: variable|secret] » (suivi de « dépôt »
# pour une valeur commune, et/ou de « facultatif »), ou de « # [local] » (ignorée ici).
# toJSON(vars) contient déjà les deux niveaux (dépôt et Environment) fusionnés.
# Rien n'est écrit s'il manque une valeur.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
source "$SCRIPT_DIR/lib/log.sh"
source "$SCRIPT_DIR/lib/env.sh"
source "$SCRIPT_DIR/lib/example.sh"

readonly EXAMPLE_FILE="$SCRIPT_DIR/../.env.example"

# Lit la valeur selon le type : JSON (stdin jq) pour les variables, variable d'environnement
# explicite SECRET_<CLÉ> pour les secrets (évite toJSON(secrets) et les collisions d'env).
github_value() {
  local key=$1 type=$2 var_name
  case $type in
    variable)
      jq -r --arg k "$key" '.[$k] // empty' <<<"$ENV_VARS_JSON"
      ;;
    secret)
      var_name="SECRET_${key}"
      printf '%s' "${!var_name:-}"
      ;;
    *)
      return 0
      ;;
  esac
}

# check_entry <clé> <type> <facultatif> <valeur> <valeur_dans_l_autre_type> <niveau>
# Affiche le problème éventuel ; n'affiche rien si la valeur est correcte.
check_entry() {
  local key=$1 type=$2 optional=$3 value=$4 misplaced=$5 level=$6

  if [[ $type == none ]]; then
    echo "$key : pas d'indication « # [github: …] » au-dessus dans .env.example"
  elif [[ -z $value && -n $misplaced ]]; then
    echo "$key : rangé en $(other_type "$type") dans GitHub, mais doit être un $type"
  elif [[ -z $value && $optional == false ]]; then
    echo "$key : absent (à créer en $type $(level_label "$level"))"
  elif [[ $value == *$'\n'* ]]; then
    echo "$key : la valeur contient un retour à la ligne"
  fi
}

# write_env_file <fichier> <CLÉ=valeur>...
# Fichier lisible seulement par l'utilisateur du runner, remplacé d'un seul coup.
write_env_file() {
  local target=$1
  shift

  mkdir -p "$(dirname "$target")"
  (
    umask 077
    {
      echo "# Écrit par le workflow GitHub ($(date -u +%Y-%m-%dT%H:%MZ)) : ne pas modifier à la main."
      printf '%s\n' "$@"
    } > "$target.tmp"
  )
  mv "$target.tmp" "$target"
}

main() {
  env_require ENV_VARS_JSON STACK_DIR

  local key type optional value misplaced problem
  local -a lines=() problems=()

  while read -r key type optional level; do
    [[ $type == local ]] && continue   # poste de développement seulement
    value=$(github_value "$key" "$type")
    misplaced=$(github_value "$key" "$(other_type "$type")")
    problem=$(check_entry "$key" "$type" "$optional" "$value" "$misplaced" "$level")

    [[ -n $problem ]] && problems+=("$problem")
    lines+=("$key=$value")
  done < <(example_entries "$EXAMPLE_FILE")

  if (( ${#problems[@]} > 0 )); then
    log_error "Configuration incomplète, rien n'a été écrit :"
    printf '   - %s\n' "${problems[@]}" >&2
    exit 1
  fi

  write_env_file "$STACK_DIR/.env" "${lines[@]}"
  log_success "$STACK_DIR/.env écrit (${#lines[@]} variables)."
}

main "$@"
