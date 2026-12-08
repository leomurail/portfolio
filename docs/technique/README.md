# Documentation technique — `leomurail/portfolio`

## Sommaire

1. [Développement local, tests et audit](dev-local.md)
2. [Configuration et variables d'environnement](configuration.md)
3. [CI/CD et déploiement Swarm](deploiement.md)
4. [Scripts d'exploitation](scripts.md)

## Vue d'ensemble de l'architecture

Le projet sépare strictement l'environnement de développement local et l'environnement serveur :

| Aspect | Local | Serveur (VPS) |
| --- | --- | --- |
| Orchestration | Docker Compose (`docker-compose.yml`) | Docker Swarm (`docker-stack.yml`) |
| Image applicative | `docker/Dockerfile.local` (`npm run dev`) | `docker/Dockerfile` multi-stage (`target: runner`, `node server.js`) |
| Synchronisation du code | `develop.watch` (aucun bind mount de code) | Code embarqué dans l'image publiée sur `ghcr.io` |
| Base de données | Service `db` (`mysql:${MYSQL_VERSION}`, volume `mysqldata`) + `db-test` (profil `test`, `tmpfs`) | Service `db` (`mysql:${MYSQL_VERSION}`, volume `mysqldata`, contraint sur `node.role == manager`) |
| Exposition réseau | Ports publiés (`${PORT}`, `${MYSQL_PORT}`, `${MYSQL_TEST_PORT}`) | Aucun port publié : routage HTTPS via Traefik (`traefik_proxy`) |
| Configuration | `.env` copié depuis `.env.example` | `/srv/portfolio/<env>/.env` généré par la CI depuis les Environments GitHub |

## Images publiées sur `ghcr.io`

Le workflow `.github/workflows/cicd.yml` construit et scanne deux cibles depuis `docker/Dockerfile` :

- `ghcr.io/leomurail/portfolio:<env>-<sha7>` (`target: runner`) : image minimale de production contenant `.next/standalone`, `.next/static` et `public/`, exécutée sous l'utilisateur non-root `node`.
- `ghcr.io/leomurail/portfolio-migrator:<env>-<sha7>` (`target: builder`) : image contenant les dépendances complètes et le CLI Prisma pour exécuter `npx prisma db push` (et `node prisma/seed.ts` via `scripts/seed.sh`) sur le réseau overlay de la stack avant la mise à jour du service `app`.
