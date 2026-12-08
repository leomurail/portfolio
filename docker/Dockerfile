# Images du SERVEUR (development, staging, production), construites par le workflow GitHub.
# Le développement local utilise docker/Dockerfile.local.
#
#   deps        dépendances (node_modules + client Prisma généré)
#   builder     code + compilation
#   migrator    image minimale pour les migrations et le seed (target: migrator)
#   runner      site compilé, minimal     -> image de l'APPLICATION (target: runner)
#
# Aucun secret ni valeur d'exécution ici : tout arrive au démarrage par l'environnement du service.

# Version fournie par la CI (vars.NODE_VERSION) ou le .env local, ex. 24.11.1 ; la variante
# d'image (alpine) est un choix du Dockerfile, pas de l'environnement.
ARG NODE_VERSION

FROM node:${NODE_VERSION}-alpine AS base
# Applique les derniers correctifs de sécurité OS Alpine publiés depuis le build de l'image
RUN apk upgrade --no-cache


# --- deps : dépendances --------------------------------------------------------
FROM base AS deps
# libc6-compat : nécessaire à certains modules natifs sous Alpine (sharp, prisma…)
# hadolint ignore=DL3018
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
COPY prisma ./prisma/
# postinstall exécute « prisma generate »
RUN --mount=type=cache,id=npm,target=/root/.npm \
  npm ci


# --- builder : compilation (et image des migrations) --------------------------
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Valeurs factices exigées par la compilation, définies le temps de cette seule commande
RUN --mount=type=cache,id=next-cache,target=/app/.next/cache \
  export DATABASE_URL="mysql://build:build@localhost:3306/build" \
         JWT_SECRET="build-only-secret-at-least-32-chars-long" \
         NEXT_TELEMETRY_DISABLED=1 && \
  npm run build


# --- migrator : image minimale pour les migrations et le seed -----------------
FROM base AS migrator
# libc6-compat : requis par les moteurs Prisma sous Alpine
# hadolint ignore=DL3018
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Supprime npm/yarn/corepack inutiles à l'exécution (élimine les CVE du npm embarqué)
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
           /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
           /opt/yarn* /usr/local/bin/yarn /usr/local/bin/yarnpkg

COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./
COPY prisma ./prisma/


# --- runner : image de l'application ------------------------------------------
FROM base AS runner
WORKDIR /app

# Supprime npm/yarn/corepack inutiles à l'exécution (réduit la surface d'attaque)
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
           /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
           /opt/yarn* /usr/local/bin/yarn /usr/local/bin/yarnpkg

COPY --from=builder --chown=node:node /app/public ./public
# Dossier où Next.js écrit son cache runtime
RUN mkdir -p .next && chown node:node .next

COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node

# Forme JSON : node reçoit directement SIGTERM et s'arrête proprement
CMD ["node", "server.js"]
