# syntax=docker/dockerfile:1
#
# One Dockerfile, several "stages". Each FROM starts a new stage; later stages can copy files out of
# earlier ones. That lets us use a big image to build and ship only a small one.
#
#   base    → Node + working directory, shared by everything
#   deps    → installs node_modules from package-lock.json (cached until the lockfile changes)
#   dev     → `next dev` with hot reload; your code is mounted in by compose.yaml
#   builder → runs `next build`
#   runner  → the small production image: just the built server, no source, no dev dependencies

ARG NODE_VERSION=22

# ---------- base ----------
FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# ---------- deps ----------
FROM base AS deps
# Only the manifests are copied first. Docker caches each instruction as a layer, so as long as
# these two files don't change, `npm ci` is skipped on the next build, even if your code changed.
COPY package.json package-lock.json ./
RUN npm ci

# ---------- dev ----------
FROM deps AS dev
ENV NODE_ENV=development
EXPOSE 3000
# 0.0.0.0 makes the server reachable from outside the container (i.e. from your Mac's browser).
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]

# ---------- builder ----------
FROM deps AS builder
COPY . .
# `next build` loads the Payload config but never connects to the database, so placeholders are
# enough here. They exist only in this build stage and are not copied into the final image.
ENV DATABASE_URL=postgres://build:build@localhost:5432/build \
    PAYLOAD_SECRET=build-time-placeholder
# NEXT_PUBLIC_* values are baked into the JavaScript at build time, so they are build arguments,
# not runtime environment variables. Pass them with --build-arg or via compose.yaml.
ARG NEXT_PUBLIC_GA_ID=""
ARG NEXT_PUBLIC_GBP_REVIEW_URL=""
ARG NEXT_PUBLIC_SAME_AS=""
ENV NEXT_PUBLIC_GA_ID=$NEXT_PUBLIC_GA_ID \
    NEXT_PUBLIC_GBP_REVIEW_URL=$NEXT_PUBLIC_GBP_REVIEW_URL \
    NEXT_PUBLIC_SAME_AS=$NEXT_PUBLIC_SAME_AS
RUN npm run build

# ---------- runner ----------
FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# Don't run as root inside the container.
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs \
 && mkdir .next media && chown nextjs:nodejs .next media

# Images uploaded in the admin panel. compose.yaml mounts a volume here so they survive rebuilds.
ENV MEDIA_DIR=/app/media

# `output: "standalone"` in next.config.mjs makes `next build` emit a self-contained server.js with
# only the node_modules it actually needs. Static assets are copied next to it.
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
# On startup Payload applies any database migrations (cms/migrations) that haven't run yet.
CMD ["node", "server.js"]
