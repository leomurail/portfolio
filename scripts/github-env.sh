#!/usr/bin/env bash
# Crée ou complète un Environment GitHub (Variables et Secrets), en suivant .env.example.
# À lancer sur le Mac, dans un terminal. Nécessite gh connecté (gh auth login).
#
# Usage : github-env.sh <env> [--force]       ex. github-env.sh development
#
# Pour chaque clé de .env.example, rangée en Variable ou en Secret selon son annotation :
#   - valeur imposée (fixed_value)        envoyée sans rien demander
#   - secret généré (fixed_value)         aléatoire, jamais affiché (lisible ensuite dans le .env du serveur)
#   - mot de passe à connaître (BASIC_AUTH_PASSWORD) demandé ; Entrée = généré et affiché UNE fois
#     (pas demandé si BASIC_AUTH_USER est vide : site public)
#   - le reste (domaine…)                 demandé dans le terminal (suggested_value propose une valeur)
# Niveau : une clé annotée « dépôt » vit au niveau du dépôt (commune à tous les environnements) :
# elle est vérifiée et, si absente, créée là, jamais copiée dans l'Environment. Les clés « [local] »
# sont ignorées (poste de développement seulement).
# Les clés déjà présentes dans GitHub sont gardées ; --force les redemande et les remplace.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_DIR
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
readonly ROOT_DIR
source "$SCRIPT_DIR/lib/log.sh"
source "$SCRIPT_DIR/lib/example.sh"
source "$SCRIPT_DIR/lib/project.sh"

readonly EXAMPLE_FILE="$ROOT_DIR/.env.example"

# Secrets qu'une personne doit connaître (ex. pour se connecter au site) : demandés, générés si on
# laisse vide, et alors affichés UNE fois dans ce terminal. Les secrets techniques générés par
# fixed_value (base, application) ne sont jamais affichés.
readonly -a SHOWN_GENERATED_KEYS=(BASIC_AUTH_PASSWORD)

usage() {
  echo "Usage : $(basename "$0") <env> [--force]   (ex. development)" >&2
  exit 1
}

# 32 octets aléatoires en hexadécimal : seulement [0-9a-f], sans risque dans une URL
random_secret() { openssl rand -hex 32; }

# Mot de passe à recopier : 32 lettres et chiffres aléatoires
random_password() { openssl rand -base64 48 | LC_ALL=C tr -dc 'A-Za-z0-9' | head -c 32; }

# fixed_value <clé> <env> : valeur envoyée sans rien demander ; rien = à demander.
fixed_value() {
  local key=$1 env=$2
  local db_prefix="${PROJECT_NAME//-/_}_$env"

  case $key in
    NODE_ENV)                                echo production ;;
    HOSTNAME)                                echo 0.0.0.0 ;;
    PORT)                                    echo 3000 ;;
    NEXT_TELEMETRY_DISABLED)                 echo 1 ;;
    TRAEFIK_ENTRYPOINT)                      echo websecure ;;
    TRAEFIK_CERTRESOLVER)                    echo myresolver ;;
    MYSQL_USER)                              echo "${db_prefix}_user" ;;
    MYSQL_DATABASE)                          echo "$db_prefix" ;;
    MYSQL_PORT)                              echo 3306 ;;
    MYSQL_PASSWORD | MYSQL_ROOT_PASSWORD | JWT_SECRET)
                                             random_secret ;;
  esac
  return 0
}

# suggested_value <clé> : proposition affichée dans la question (Entrée pour l'accepter)
suggested_value() {
  case $1 in
    BASIC_AUTH_USER) [[ $ENV_NAME != production ]] && echo admin ;;   # production : vide = site public
    NODE_VERSION)    echo 24.11.1 ;;
    MYSQL_VERSION)   echo 8.0 ;;
  esac
  return 0
}

# is_shown_generated <clé> : la clé fait-elle partie de SHOWN_GENERATED_KEYS ?
is_shown_generated() {
  local key
  for key in "${SHOWN_GENERATED_KEYS[@]}"; do
    [[ $1 == "$key" ]] && return 0
  done
  return 1
}

# ask_value <clé> <type> <facultatif> : demande la valeur (masquée pour un secret)
ask_value() {
  local key=$1 type=$2 optional=$3 suggestion value label

  suggestion=$(suggested_value "$key")
  label=$key
  if is_shown_generated "$key"; then
    label+=" (Entrée pour en générer un)"
  elif [[ $optional == true && -z $suggestion ]]; then
    label+=" (facultatif, Entrée pour laisser vide)"
  fi
  [[ -n $suggestion ]] && label+=" [$suggestion]"

  while true; do
    if [[ $type == secret ]]; then
      read -r -s -p "  $label : " value < /dev/tty
      echo >&2
    else
      read -r -p "  $label : " value < /dev/tty
    fi
    value=${value:-$suggestion}
    if [[ -z $value ]] && is_shown_generated "$key"; then
      value=$(random_password)
      printf '  %s généré (à noter maintenant, il ne sera plus affiché) : %s\n' "$key" "$value" >&2
    fi
    [[ -n $value || $optional == true ]] && break
    log_error "$key est obligatoire."
  done
  printf '%s' "$value"
}

require_gh() {
  command -v gh >/dev/null 2>&1 || die "gh n'est pas installé : brew install gh"
  gh auth status >/dev/null 2>&1 || die "gh n'est pas connecté : lance « gh auth login »."
}

# existing_names <dépôt> [env] : noms des variables et secrets déjà définis, dans l'Environment
# <env>, ou au niveau du dépôt si <env> est vide
existing_names() {
  local repo=$1 env=${2:-}
  local -a scope=(--repo "$repo")
  [[ -n $env ]] && scope+=(--env "$env")
  gh variable list "${scope[@]}" --json name -q '.[].name'
  gh secret list "${scope[@]}" --json name -q '.[].name'
}

# push_entry <dépôt> <env> <clé> <type> <valeur>   (env vide : niveau du dépôt)
# Un secret passe par l'entrée standard : il n'apparaît pas dans la liste des processus.
push_entry() {
  local repo=$1 env=$2 key=$3 type=$4 value=$5
  local -a scope=(--repo "$repo")
  [[ -n $env ]] && scope+=(--env "$env")

  if [[ $type == secret ]]; then
    printf '%s' "$value" | gh secret set "$key" "${scope[@]}" >/dev/null
  else
    gh variable set "$key" "${scope[@]}" --body "$value" < /dev/null >/dev/null
  fi
}

main() {
  if (( $# < 1 || $# > 2 )) || [[ ! $1 =~ ^[a-z]+$ ]]; then
    usage
  fi
  local env=$1 force=false
  case ${2:-} in
    "") ;;
    --force) force=true ;;
    *) usage ;;
  esac

  local key type optional level value repo entry existing existing_repo target
  local -a entries=()
  local sent=0 kept=0 empty=0
  ENV_NAME=$env  # lu par suggested_value
  AUTH_USER=""   # retenu : sans utilisateur Basic Auth (ex. production), pas de mot de passe

  while read -r key type optional level; do
    [[ $type == none ]] && die "$key : pas d'annotation « # [github: …] » ou « # [local] » au-dessus dans .env.example"
    [[ $type == local ]] && continue   # poste de développement seulement
    entries+=("$key $type $optional $level")
  done < <(example_entries "$EXAMPLE_FILE")

  require_gh
  repo=$(cd "$ROOT_DIR" && gh repo view --json nameWithOwner -q .nameWithOwner)

  log_info "Environment « $env » sur $repo"
  gh api --method PUT "repos/$repo/environments/$env" --silent
  existing=$(existing_names "$repo" "$env")
  existing_repo=$(existing_names "$repo")

  for entry in "${entries[@]}"; do
    read -r key type optional level <<<"$entry"

    # Clé commune (« dépôt ») : cherchée et créée au niveau du dépôt, pas dans l'Environment
    if [[ $level == depot ]]; then
      target=""
      grep -qx "$key" <<<"$existing_repo" && [[ $force == false ]] && { kept=$(( kept + 1 )); continue; }
      log_info "$key : commune à tous les environnements, créée au niveau du dépôt."
    else
      target=$env
    fi

    if [[ $level != depot && $force == false ]] && grep -qx "$key" <<<"$existing"; then
      [[ $key == BASIC_AUTH_USER ]] && AUTH_USER=existant
      kept=$(( kept + 1 ))
      continue
    fi

    if [[ $key == BASIC_AUTH_PASSWORD && -z $AUTH_USER ]]; then
      empty=$(( empty + 1 ))   # site public : aucun mot de passe à créer
      continue
    fi

    value=$(fixed_value "$key" "$env")
    [[ -z $value ]] && value=$(ask_value "$key" "$type" "$optional")
    [[ $key == BASIC_AUTH_USER ]] && AUTH_USER=$value

    if [[ -z $value ]]; then
      empty=$(( empty + 1 ))   # facultatif laissé vide
      continue
    fi
    push_entry "$repo" "$target" "$key" "$type" "$value"
    sent=$(( sent + 1 ))
  done

  log_success "Environment « $env » : $sent envoyées, $kept déjà présentes gardées, $empty facultatives laissées vides."
  log_info "Les secrets générés ne sont affichés nulle part : après le déploiement, ils sont dans $(stack_dir "$env")/.env."
}

main "$@"
