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
- **Buttons:** take classes from `buttonClass(variant, size)` in `app/components/ui/button.ts`,
  never hand-written ones. One `primary` (green, usually "call") per screen area, `secondary`
  (white face, border) next to it, `secondaryOnDark` on photos and dark panels. No thin-outline
  "ghost" buttons, 16px labels, 44px+ height, labels that say where they go. Rules and sources
  are in the file's header comment.
- Don't remove the Next.js blocks below: `next dev` re-adds them.

## Where we left off / სად გავჩერდით

_Last updated: 2026-12-09 (fourth session of the day)_

**State**
- `staging` has PRs 10–13 and 15–18 merged: Payload CMS + blog, CI, callback requests saved in the
  CMS with a Telegram alert, Telegram alerts for call / WhatsApp / Viber taps, this AGENTS.md, the
  Playwright visitor journeys in CI (PR 17), the Postgres `sslmode=verify-full` fix (PR 17) and the
  Russian and English condition pages `/ru|/en/rehabilitacia/*` (PR 18).
- PR 14 (`staging` → `main`) is open and waits for the owner's OK. Nothing above is live on
  www.homerehab.ge yet. The owner said: merge everything into `staging`, don't touch `main` yet.
- CI on every PR into `staging`/`main`: "Lint, typecheck and build" and "Visitor journeys
  (Playwright)" (throwaway Postgres service, `ALLOW_INDEXING=true`, 3 viewport widths).
- staging.homerehab.ge is behind Vercel Authentication. Agents can check it only through Vercel
  (deployments, build logs, runtime errors), not by opening pages.
- Runtime errors on staging, last 7 days: only the pg `sslmode` warning, fixed in PR 17.
- Header redesign (from branch `claude/gallant-heisenberg-4366eg`, merged with the PR below): 5 menu
  links (services, specialists, areas, FAQ, blog; the logo goes home, the call button replaces
  "contact"), language switcher `ქარ | Рус | Eng` with the current language highlighted and not a
  link, phone number shown in the call button from 768px, header shrinks on scroll, mobile menu
  has a backdrop and Call / WhatsApp / Viber buttons. Header and footer moved out of `<main>` on
  the home and visit pages. Based on NN/g and language-selector research (no flags, native names).
- Same branch: one button system for the whole site (`app/components/ui/button.ts`, see
  Conventions). The hero "free consultation" and Services card links now go to the callback form
  (`#callback`); they pointed at the footer (`#contact`). The cards say "მოითხოვეთ ვიზიტი" /
  "Заказать визит" / "Request a home visit" instead of "Learn more".
- Branch `feat/conditions-section` (PR into `staging` with the header work above):
  - Conditions section (`app/components/Conditions.tsx`): diagnoses grouped (neurological, after
    surgery or injury, spine and joints, children and teenagers) as list rows instead of cards,
    jump links to each group on top, a row with its own page is clickable as a whole, and a
    "Don't see your diagnosis?" block with Call / Request a visit at the end. Groups come from
    `group` on each item in `conditions.items` (`CONDITION_GROUPS` in `home-translations.ts`).
  - New items "children's physiotherapy" and "flat feet in children" (copy based on the two local
    blog posts); "after a fracture or sports injury" was removed; posture/scoliosis moved to the
    children group. No links to the blog posts yet: they aren't on production.
  - Services section: two brand tints instead of six rainbow gradients, left-aligned header, no
    per-card "Request a visit" link (it was the same link six times), one call / request-visit
    band at the end.
  - `scripts/copy-posts-to-staging.mjs`: copies local blog posts, photos and categories to
    staging; asks for logins in the terminal, refuses production.
- `main` is protected (set by the owner): both CI checks must pass, no bypass, admins included.
  Agents can't change branch protection: the session's GitHub proxy refuses that API path.

**Run the visitor journeys locally** (no Docker needed in a cloud session):
`apt-get install -y postgresql`, start it, create database `homerehab`, put `DATABASE_URL` and
`PAYLOAD_SECRET` in `.env.local`, then `npx payload migrate`, `ALLOW_INDEXING=true npm run build`,
`ALLOW_INDEXING=true npx next start -p 3000`, `pip install playwright==1.65.3`,
`CHROMIUM_EXECUTABLE=/opt/pw-browsers/chromium python3 tests/visitor_journeys.py`.

**To-dos for the owner (only they can do these)**
- [ ] Have the specialists read the Russian and English condition page copy once (PR 18).
- [ ] Have the specialists read the new home-page condition copy (children's physiotherapy,
      flat feet) in all 3 languages.
- [ ] Test the Telegram click alert on staging (tap call / WhatsApp / Viber, check the message).
- [ ] Right after go-live (PR 14 merged): create the production admin at
      www.homerehab.ge/admin immediately. The first account on an empty database becomes admin.
- [ ] Rename the "admin" user (shown as post author and reviewer) to the real name.
- [ ] Google Business Profile: confirm or create it, add `?utm_source=gbp` to its website link,
      then set `NEXT_PUBLIC_SAME_AS` and `NEXT_PUBLIC_GBP_REVIEW_URL` in Vercel.
- [ ] Search Console: submit `https://www.homerehab.ge/sitemap.xml` after go-live (the sitemap
      gains the blog and the ru/en condition pages).
- [ ] A real starting price ("ვიზიტი იწყება N ლარიდან") for the FAQ and the schema `Offer`.
      Never invent one.
- [ ] Create a Vercel "Protection Bypass for Automation" key and enter it where agents can use it,
      so agents can test staging pages themselves.

**Next for an agent**
- [ ] After PR 14 goes live: check the production deploy and runtime errors on Vercel.
- [ ] More condition pages (hip fracture, back pain, Parkinson's…) only when the specialists
      supply reviewed copy. The structure is in `app/lib/rehabilitation.ts`; add all 3 languages.
- [ ] The visitor journeys don't cover the blog pages yet; add a check once staging has posts in
      a fixture or the test seeds one.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
