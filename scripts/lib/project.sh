# shellcheck shell=bash
# Noms et emplacements du projet sur le serveur : définis UNE fois, ici.
# Bibliothèque : à inclure avec « source », n'exécute rien. Dépend de lib/log.sh (log_info, die).
#
# À renseigner pour chaque projet : PROJECT_NAME et REGISTRY. Tout le reste en découle.

[[ -n ${_LIB_PROJECT_LOADED:-} ]] && return
readonly _LIB_PROJECT_LOADED=1

readonly PROJECT_NAME="portfolio"             # = nom du dépôt
readonly REGISTRY="ghcr.io/leomurail"
readonly PROJECTS_ROOT="/srv"                 # convention FHS du VPS
readonly DEFAULT_APP_REPLICAS=1

# <env> = development | staging | production
stack_name()    { printf '%s_%s' "$PROJECT_NAME" "$1"; }             # portfolio_development
stack_dir()     { printf '%s/%s/%s' "$PROJECTS_ROOT" "$PROJECT_NAME" "$1"; }
stack_network() { printf '%s_default' "$(stack_name "$1")"; }       # réseau interne de la stack
stack_volume()  { printf '%s_%s' "$(stack_name "$1")" "$2"; }       # stack_volume development mysqldata

# <tag> = ex. development-25eba1d
image_app()      { printf '%s/%s:%s' "$REGISTRY" "$PROJECT_NAME" "$1"; }
image_migrator() { printf '%s/%s-migrator:%s' "$REGISTRY" "$PROJECT_NAME" "$1"; }

# image_pull <tag> : télécharge l'image du site AVANT la mise à jour de la stack.
# Laisser Swarm la télécharger lui-même échoue parfois avec le stockage containerd de Docker ≥ 29
# (« lease does not exist ») : la tâche est rejetée et Swarm annule la mise à jour.
image_pull() {
  log_info "Téléchargement de $(image_app "$1")..."
  docker pull -q "$(image_app "$1")" >/dev/null
}

readonly UPDATE_WAIT_ATTEMPTS=60 # × 3 s

# stack_wait_update <env> <tag> : attend que le service app tourne réellement sur <tag>.
# docker stack deploy rend la main tout de suite : sans cette attente, une mise à jour annulée par
# Swarm (rollback) passerait inaperçue et l'ancienne version resterait en ligne.
stack_wait_update() {
  local env=$1 tag=$2 service spec state running attempt
  service="$(stack_name "$env")_app"

  for (( attempt = 1; attempt <= UPDATE_WAIT_ATTEMPTS; attempt++ )); do
    spec=$(docker service inspect "$service" --format '{{.Spec.TaskTemplate.ContainerSpec.Image}}')
    state=$(docker service inspect "$service" --format '{{if .UpdateStatus}}{{.UpdateStatus.State}}{{end}}')
    running=$(docker service ps "$service" --filter desired-state=running --format '{{.Image}}|{{.CurrentState}}')

    # Swarm a remis l'ancienne image : la mise à jour a échoué. (L'état seul ne suffit pas : il
    # garde « rollback_completed » d'une mise à jour précédente tant que la suivante n'a pas commencé.)
    if [[ ${spec%@*} != *":$tag" ]]; then
      docker service ps "$service" --no-trunc --format '  {{.Image}} | {{.CurrentState}} | {{.Error}}' | head -4 >&2
      die "Mise à jour de $service annulée par Swarm (état : ${state:-?}) : l'ancienne version reste en ligne."
    fi
    [[ $state != updating && $running == *":$tag"*"|Running"* ]] && return 0
    sleep 3
  done
  die "$service ne tourne pas sur $tag après $(( UPDATE_WAIT_ATTEMPTS * 3 )) secondes."
}

# stack_export <env> <tag> : variables lues par docker-stack.yml, en plus du .env
# APP_REPLICAS peut être imposé par l'appelant (0 au premier déploiement).
stack_export() {
  export STACK_NAME IMAGE_APP IMAGE_TAG APP_REPLICAS
  STACK_NAME=$(stack_name "$1")
  IMAGE_APP="$REGISTRY/$PROJECT_NAME"
  IMAGE_TAG=$2
  APP_REPLICAS=${APP_REPLICAS:-$DEFAULT_APP_REPLICAS}
}

# stack_database_url
# Adresse de la base telle que docker-stack.yml la donne au site : écrite à un seul endroit.
# À appeler depuis le dossier de la stack, après env_load .env et stack_export.
stack_database_url() {
  local config

  # Avertissements masqués : Compose signale les réglages propres à Swarm (deploy.labels…)
  config=$(docker compose -f docker-stack.yml config --format json 2>/dev/null) \
    || die "Lecture de docker-stack.yml impossible (lancer « docker compose -f docker-stack.yml config » pour le détail)."

  jq -er '.services.app.environment.DATABASE_URL' <<<"$config" \
    || die "DATABASE_URL introuvable dans le service app de docker-stack.yml."
}

# resolve_stack_tag <env> [tag_explicite]
# Tag explicite s'il est fourni, sinon celui actuellement déployé, sinon le tag flottant <env>.
resolve_stack_tag() {
  local env=$1 explicit=${2:-} image no_digest tag

  if [[ -n $explicit ]]; then
    printf '%s' "$explicit"
    return
  fi

  image=$(docker service inspect "$(stack_name "$env")_app" \
    --format '{{.Spec.TaskTemplate.ContainerSpec.Image}}' 2>/dev/null || true)
  no_digest=${image%@*}
  tag=${no_digest##*:}
  if [[ -n $image && $tag != "$no_digest" ]]; then
    printf '%s' "$tag"
    return
  fi

  printf '%s' "$env"
}
