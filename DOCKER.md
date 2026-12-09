# Docker for HomeRehab

## The four ideas you need

- **Image**: a frozen snapshot of a filesystem plus the command to run. Built from the `Dockerfile`.
  Think of it as a class.
- **Container**: a running instance of an image. Think of it as an object. You can start, stop and
  delete containers; the image stays.
- **Volume / bind mount**: a folder shared into a container. We mount the project folder into the
  dev container so edits on your Mac show up immediately.
- **Compose**: `compose.yaml` lists the containers (here: the website and its Postgres database),
  their ports and volumes, so `docker compose up` starts everything at once.

## What runs where

```
┌──────────────── your Mac ────────────────┐
│  browser → localhost:3000                 │
│        │                                  │
│  ┌─────▼──── container: web ──────────┐  │      ┌──── container: db ─────┐
│  │ Next.js site + Payload CMS          │──┼─────▶│ Postgres 17            │
│  │ /, /ru, /blog …   /admin   /api     │  │      │ data in volume pgdata  │
│  └─────────────────────────────────────┘  │      └────────────────────────┘
└───────────────────────────────────────────┘
```

The backend is not a separate server: Payload runs inside the Next.js app and gives it the
admin panel (`/admin`), an API (`/api/...`) and the database tables.

## Setup

Install [Docker Desktop for Mac](https://www.docker.com/products/docker-desktop/) and start it
(the whale icon in the menu bar). Check it works:

```bash
docker --version
docker compose version
```

## Daily development

```bash
docker compose up            # build (first time only) and start the dev server
```

Open http://localhost:3000. Edit any file and the page reloads. `Ctrl+C` stops it.

The first time, open http://localhost:3000/admin and create your account. The first account
becomes the **admin**. Add the physiotherapists later as **editors** under Settings → Users.

```bash
docker compose up -d         # start in the background ("detached")
docker compose logs -f web   # follow the logs
docker compose down          # stop and remove the containers
```

After changing `package.json` (adding a dependency), rebuild the image and reset the container's
node_modules volume:

```bash
docker compose up --build --renew-anon-volumes
```

Prefer running Next.js directly on your Mac? Start only the database, then use npm as usual:

```bash
docker compose up -d db      # Postgres on localhost:5433 (see DATABASE_URL in .env.local)
npm run dev
```

Look inside the database with any Postgres client (pgAdmin, TablePlus…):
host `localhost`, port `5433`, user/password/database `homerehab`. Or from the terminal:

```bash
docker compose exec db psql -U homerehab
```

Run a one-off command inside the container:

```bash
docker compose exec web npm run lint
docker compose exec web sh          # open a shell inside it and look around
```

## Changing the database structure (migrations)

When you add or change fields in `cms/collections/*.ts`:

1. **In development** Payload updates the tables automatically ("push"). Just save the file.
2. **Before deploying**, record the change as a migration and commit it:

   ```bash
   npm run migrate:create -- add-product-colors    # writes cms/migrations/<date>_add-product-colors.ts
   ```

3. **In production** the server applies new migrations by itself when it starts.

Also run `npm run generate:types` so `payload-types.ts` matches the new fields.

## Starting over

```bash
docker compose down          # stop containers, keep the data
docker compose down -v       # stop AND delete the database and uploads (asks no questions!)
```

## Production image

This is the same kind of image you would deploy to a server.

```bash
docker compose --profile prod up --build web-prod     # http://localhost:3001
```

It uses its own database (`homerehab_prod`), because dev mode changes tables on the fly and
production only applies migrations; mixing the two on one database breaks the migrations.
That production container has no users yet, so open http://localhost:3001/admin and create one.

Or with plain Docker, without Compose:

```bash
docker build --target runner -t homerehab .
docker run --rm -p 3001:3000 -e DATABASE_URL=... -e PAYLOAD_SECRET=... homerehab
docker images homerehab      # see how small it is
```

## How the files fit together

| File | Purpose |
| --- | --- |
| `Dockerfile` | Recipe for the images. Stages: `deps` → `dev`, and `deps` → `builder` → `runner`. |
| `.dockerignore` | Keeps `node_modules`, `.next`, `.git` and local secrets out of the build. |
| `compose.yaml` | `db` (Postgres, port 5433), `web` (dev, port 3000) and `web-prod` (production, port 3001, `prod` profile). |
| `docker/postgres/init.sql` | Creates the separate production database the first time Postgres starts. |
| `next.config.mjs` | `output: "standalone"` lets the production image ship only what it needs. |

## Things that commonly trip people up

- **`NEXT_PUBLIC_*` variables are build-time.** Changing them in `.env.local` affects the dev
  container right away, but the production image must be rebuilt.
- **Database changes don't apply / "relation does not exist"?** The init script only runs on an
  empty volume. `docker compose down -v` resets it (deletes local data).
- **Port already in use?** Stop `npm run dev` on your Mac, or change the left number in `ports:`.
- **Out of disk space?** `docker system df` shows usage; `docker system prune` cleans unused
  images and containers.
- **The site still works without Docker.** `npm run dev` on your Mac is unchanged, and Vercel
  deploys exactly as before.
