# shellcheck shell=bash
# Lecture de .env.example : la liste de référence des variables, avec leur type et leur niveau.
# Bibliothèque : à inclure avec « source », n'exécute rien.
#
# Au-dessus de chaque clé, une annotation :
#   # [github: variable|secret]          valeur propre à chaque Environment (development, production…)
#   # [github: variable|secret] dépôt    valeur commune à tous les environnements, au niveau du dépôt
#                                        (ex. versions d'images) ; GitHub la fusionne dans vars/secrets
#   # [local]                            poste de développement seulement : jamais dans GitHub ni sur le serveur
# éventuellement suivie de « facultatif » (la valeur peut rester vide).

[[ -n ${_LIB_EXAMPLE_LOADED:-} ]] && return
readonly _LIB_EXAMPLE_LOADED=1

# example_entries <fichier>
# Affiche une ligne par variable du modèle : « CLÉ type facultatif niveau »
#   type       variable | secret | local | none (annotation manquante)
#   facultatif true | false
#   niveau     environment | depot
example_entries() {
  local file=$1 line type="" optional=false level=environment

  while IFS= read -r line || [[ -n $line ]]; do
    if [[ $line =~ ^#[[:space:]]*\[local\] ]]; then
      type=local optional=true level=environment
    elif [[ $line =~ ^#[[:space:]]*\[github:[[:space:]]*([a-z]+)\](.*)$ ]]; then
      type=${BASH_REMATCH[1]}
      optional=false level=environment
      if [[ ${BASH_REMATCH[2]} == *facultatif* ]]; then optional=true; fi
      if [[ ${BASH_REMATCH[2]} == *dépôt* ]]; then level=depot; fi
    elif [[ $line =~ ^([A-Z0-9_]+)= ]]; then
      printf '%s %s %s %s\n' "${BASH_REMATCH[1]}" "${type:-none}" "$optional" "$level"
      type="" optional=false level=environment
    fi
  done < "$file"
}

# Le type « opposé » : utile pour repérer une valeur rangée au mauvais endroit
other_type() { [[ $1 == variable ]] && echo secret || echo variable; }

# level_label <niveau> : où créer la valeur dans GitHub (messages d'erreur)
level_label() {
  if [[ $1 == depot ]]; then
    echo "au niveau du dépôt, Settings › Secrets and variables › Actions"
  else
    echo "dans l'Environment GitHub"
  fi
}
