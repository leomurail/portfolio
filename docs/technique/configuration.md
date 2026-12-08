# Configuration et variables d'environnement

## `.env.example` comme référence unique

Le fichier `.env.example` à la racine est versionné, ne contient **aucune valeur** et sert de contrat pour :

- le poste local (`task install` ou `task env:local` génère/complète `.env` automatiquement avec des valeurs par défaut locales et des secrets aléatoires) ;
- la création des Environments GitHub (`scripts/github-env.sh` / `task github:env`) ;
- la génération du `.env` serveur au déploiement (`scripts/write-env.sh`).

### Annotations

Chaque clé est précédée d'une ligne de commentaire définissant son type et sa portée :

| Annotation | Signification |
| --- | --- |
| `# [local]` | Uniquement pour le poste local (`COMPOSE_PROJECT_NAME`, `MYSQL_TEST_DB`, `MYSQL_TEST_PORT`). Ignorée par `github-env.sh` et `write-env.sh`. |
| `# [github: variable] dépôt` | Variable commune à tous les environnements (`NODE_VERSION`, `MYSQL_VERSION`), définie au niveau du dépôt GitHub. |
| `# [github: variable]` | Variable propre à chaque Environment GitHub (`development`, `staging`, `production`). |
| `# [github: secret]` | Secret propre à chaque Environment GitHub (`JWT_SECRET`, `MYSQL_ROOT_PASSWORD`, `MYSQL_PASSWORD`). |
| `… facultatif` | Peut rester vide (`BASIC_AUTH_USER`, `BASIC_AUTH_PASSWORD`). |

> Les valeurs ne doivent jamais être entourées de guillemets ni contenir de retour à la ligne.

## Variables construites (`DATABASE_URL`)

`DATABASE_URL` ne figure pas dans `.env.example` : elle est construite directement dans `docker-compose.yml` et `docker-stack.yml` à partir de `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_PORT` et `MYSQL_DATABASE` (`mysql://${MYSQL_USER}:${MYSQL_PASSWORD}@db:${MYSQL_PORT}/${MYSQL_DATABASE}`).

Les scripts et services n'utilisent pas `env_file: .env` : chaque service déclare explicitement les variables qu'il consomme sous `environment:`.

## Gestion des Environments GitHub

Pour créer ou compléter un Environment (`development`, `staging` ou `production`) :

```bash
task github:env ENV=development
task github:env ENV=staging
task github:env ENV=production
```

Passer `FORCE=true` (`task github:env ENV=development FORCE=true`) pour redemander et écraser les clés déjà présentes.

**Règle d'exploitation** : ne jamais éditer `/srv/portfolio/<env>/.env` manuellement sur le serveur ; le fichier est réécrit atomiquement (`umask 077`) par `scripts/write-env.sh` à chaque déploiement. Toute modification se fait dans GitHub (*Settings › Environments › `<env>`*) suivie d'un redéploiement. *(Note : modifier `MYSQL_PASSWORD` dans GitHub ne met pas à jour le mot de passe d'une base MySQL déjà initialisée.)*
