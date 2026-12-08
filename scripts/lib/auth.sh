# shellcheck shell=bash
# Protection par mot de passe (Basic Auth) d'une stack, appliquée par Traefik.
# Bibliothèque : à inclure avec « source », n'exécute rien. Dépend de lib/log.sh.
# À appeler depuis deploy.sh, après env_load .env et stack_export (STACK_NAME).
#
#   BASIC_AUTH_USER rempli (Environment GitHub)  -> middleware <stack>-auth actif sur le routeur
#   BASIC_AUTH_USER vide (ex. production)         -> site public
#
# Exporte, pour les labels de docker-stack.yml :
#   BASIC_AUTH_USERS  ligne htpasswd « utilisateur:hachage bcrypt » (vide si site public)
#   AUTH_MIDDLEWARE   nom du middleware à poser sur le routeur (vide si site public)
# Le mot de passe en clair ne quitte pas le serveur : seul le hachage atteint les labels.

[[ -n ${_LIB_AUTH_LOADED:-} ]] && return
readonly _LIB_AUTH_LOADED=1

auth_export() {
  export BASIC_AUTH_USERS="" AUTH_MIDDLEWARE=""

  if [[ -z ${BASIC_AUTH_USER:-} ]]; then
    log_info "Basic Auth : désactivée, site public."
    return 0
  fi

  [[ -n ${BASIC_AUTH_PASSWORD:-} ]] || die "BASIC_AUTH_USER est défini mais BASIC_AUTH_PASSWORD est vide."
  command -v htpasswd >/dev/null 2>&1 || die "htpasswd absent sur le serveur (paquet apache2-utils, installé par ansible-vps)."

  # bcrypt (-B) ; mot de passe par l'entrée standard (-i) : il n'apparaît pas dans la liste des processus
  BASIC_AUTH_USERS=$(printf '%s' "$BASIC_AUTH_PASSWORD" | htpasswd -niB "$BASIC_AUTH_USER")
  AUTH_MIDDLEWARE="${STACK_NAME}-auth"
  log_info "Basic Auth : activée pour « $BASIC_AUTH_USER »."
}
