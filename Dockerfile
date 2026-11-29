# ---------- Stage 1: install and build ----------
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
# Cypress is only for local/CI testing, skip its large binary in the image
ENV CYPRESS_INSTALL_BINARY=0
RUN npm install
COPY . .
# Jenkins passes the version so the page can show it
ARG APP_VERSION=dev
ENV NEXT_PUBLIC_APP_VERSION=${APP_VERSION}
RUN npm run build

# ---------- Stage 2: small runtime image ----------
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
EXPOSE 3000
# Do not run as root
USER node
CMD ["node", "server.js"]
