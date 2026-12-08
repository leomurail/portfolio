# shellcheck shell=bash
# Lecture des fichiers .env.
# Bibliothèque : à inclure avec « source », n'exécute rien. Dépend de lib/log.sh.

[[ -n ${_LIB_ENV_LOADED:-} ]] && return
readonly _LIB_ENV_LOADED=1

# env_load <fichier>
# Exporte chaque ligne « CLÉ=valeur » du fichier. Les commentaires et lignes vides
# sont ignorés. Les valeurs sont prises telles quelles (convention : pas de guillemets).
env_load() {
  local file=$1 line

  [[ -f $file ]] || die "Fichier introuvable : $file"

  while IFS= read -r line || [[ -n $line ]]; do
    [[ $line =~ ^[[:space:]]*(#|$) ]] && continue
    [[ $line =~ ^([A-Za-z_][A-Za-z0-9_]*)=(.*)$ ]] || continue
    export "${BASH_REMATCH[1]}=${BASH_REMATCH[2]}"
  done < "$file"
}

# env_require <VARIABLE>...
# Arrête le script si une des variables est absente ou vide.
env_require() {
  local name
  local -a missing=()

  for name in "$@"; do
    [[ -n ${!name:-} ]] || missing+=("$name")
  done

  (( ${#missing[@]} == 0 )) || die "Variables manquantes : ${missing[*]}"
}
