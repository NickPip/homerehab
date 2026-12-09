# AGENTS.md

Rules and commands for AI coding agents (Claude Code, Codex, Cursor…) working on HomeRehab.
Humans: see [README.md](README.md), [DEPLOYMENT.md](DEPLOYMENT.md) and [DOCKER.md](DOCKER.md).

## Hard rules (never break these)

1. **`main` is production** (www.homerehab.ge). Never push, merge or open an auto-merge into `main`
   without the owner's explicit OK for that specific change.
2. **Branch flow:** feature branch → PR into `staging` → verify on staging.homerehab.ge → PR
   `staging` → `main`. Never commit directly to `staging` or `main`.
3. **Secrets:** the owner types every password, secret, token and verification code. Never
   generate, paste, print, commit or ask for one in chat. `.env*.local` stays out of git.
4. **Vercel and Neon:** use them freely to *check* (deployments, build logs, runtime errors, env var
   names, branches, tables, read-only SQL). Any delete, reset, env var change, promote, rollback or
   data write needs the owner's OK first.
5. **Production data:** never write to the production database or the `homerehab-production` Blob
   store from a script. Content for production is entered in the production admin.
6. Reply to the owner in the language they write in. Keep reports short: what was done, how it was
   verified, what is left for them.
7. **This file is the handoff doc.** Read "Where we left off" below before starting. At the end of
   every session, update that section (date, state, open PRs, to-dos) in the same PR as your work,
   or in a small docs PR into `staging`.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS 3, languages: Georgian (default), Russian
  (`/ru`), English (`/en`).
- Payload CMS 3.95 inside the Next app: admin at `/admin`, API at `/api`, config in
  `payload.config.ts`, collections in `cms/collections`, migrations in `cms/migrations`.
- Postgres (`@payloadcms/db-postgres`): Neon in the cloud, Docker Postgres 17 locally.
- Images: Vercel Blob (`@payloadcms/storage-vercel-blob`) in the cloud, `./media` locally.
- Hosting: Vercel, region `fra1`.

## Environments

| | Local | Staging | Production |
| --- | --- | --- | --- |
| Git branch | any | `staging` | `main` |
| URL | http://localhost:3000 | https://staging.homerehab.ge | https://www.homerehab.ge |
| Database | Docker Postgres (port 5433) | Neon branch created for `staging` | Neon `homerehab-db`, branch `main` |
| Images | `./media` | Blob `homerehab-staging` | Blob `homerehab-production` |
| Indexed by Google | no | no (`noindex`) | yes |

The first account created on an empty `/admin` becomes the **admin**; later accounts are editors.

## Commands

```bash
# Run locally (Docker: Postgres + dev server with hot reload)
docker compose up                      # http://localhost:3000, admin at /admin
# or only the database in Docker, Next on the Mac
cp .env.example .env.local             # owner fills in PAYLOAD_SECRET
docker compose up -d db
npm install
npm run dev

# Checks before a PR
npm run lint
npx tsc --noEmit
npm run build                          # needs DATABASE_URL and PAYLOAD_SECRET

# Database changes (after editing cms/collections/*.ts)
npm run migrate:create -- short-description   # writes cms/migrations/<date>_short-description.ts
npm run generate:types                        # updates payload-types.ts
npm run generate:importmap                    # after adding admin components
npm run migrate                               # apply pending migrations to DATABASE_URL
```

Locally Payload "pushes" schema changes in dev mode; cloud databases only change through committed
migrations. Always commit the migration together with the collection change.

## Deploy

- Vercel builds every push. Build command: `npm run vercel-build` = `payload migrate && next build`,
  so migrations run on that environment's database before the build. A failed migration fails the
  deploy and leaves the live site untouched.
- Push / merge into `staging` → staging.homerehab.ge. Check the changed pages (phone width too)
  and the Vercel build log before proposing the `staging` → `main` PR.
- Merge `staging` → `main` (owner's OK only) → www.homerehab.ge, same migrations on production.
- Feature branches get `*.vercel.app` previews with their own Neon branch.

## Conventions

- Keep PRs focused on one change; other work may be in flight on other branches.
- Blog posts are medical content: posts marked "Written by AI" can't be published without a
  specialist set in "Reviewed by specialist" (enforced in `cms/collections/Posts.ts`).
- Don't remove the Next.js blocks below: `next dev` re-adds them.

## Where we left off / სად გავჩერდით

_Last updated: 2026-12-09_

**State**
- `staging` has PRs 10, 11, 12, 13 and 15 merged: Payload CMS + blog, CI (lint, typecheck, build),
  callback requests saved in the CMS ("Callback requests") with a Telegram alert, Telegram alerts
  when visitors tap call / WhatsApp / Viber (with traffic source), and this AGENTS.md.
- PR 14 (`staging` → `main`) is open and waits for the owner's OK. Nothing of the above is live on
  www.homerehab.ge yet.
- staging.homerehab.ge is behind Vercel Authentication. Automated checks need the owner's
  "Protection Bypass for Automation" secret (owner enters it; never paste it in chat).
- The staging admin account exists. The 3 blog posts (babies, flat feet, teens) and their 13 photos
  were copied from local to staging and are published there (Georgian only).

**To-dos**
- [ ] Test the Telegram click alert on staging (tap call / WhatsApp / Viber, check the message).
- [ ] Right after go-live (PR 14 merged): create the production admin at
      www.homerehab.ge/admin immediately. The first account on an empty database becomes admin.
- [ ] Add `?utm_source=gbp` to the website link in the Google Business Profile.
- [ ] Rename the "admin" user (shown as post author and reviewer) to the real name, under
      Settings → Users.

**Next session**
- [ ] Turn on GitHub branch protection for `main`: changes only through a PR, with green CI
      required. The owner changes this setting.
- [ ] The owner creates a Vercel "Protection Bypass for Automation" key and enters it where agents
      can use it, so agents can test staging themselves.
- [ ] Fix the Playwright tests in `tests/` (sitemap, noindex and specialist photo failures) and run
      them in CI.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
