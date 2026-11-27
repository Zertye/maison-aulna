# Étape 1 — génération du site statique
FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Adresse publique du site : fournie par Railway au moment du build (voir astro.config.mjs)
ARG SITE_URL
ARG RAILWAY_PUBLIC_DOMAIN
ENV SITE_URL=$SITE_URL RAILWAY_PUBLIC_DOMAIN=$RAILWAY_PUBLIC_DOMAIN
RUN npm run build

# Étape 2 — un petit serveur de fichiers (Caddy) qui ne contient que le site généré
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
