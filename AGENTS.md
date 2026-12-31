# AGENTS.md

Rules and commands for AI coding agents (Claude Code, Codex, Cursor…) working on HomeRehab.
Humans: see [README.md](README.md), [DEPLOYMENT.md](DEPLOYMENT.md) and [DOCKER.md](DOCKER.md).

## Hard rules (never break these)

1. **`main` is production** (www.homerehab.ge). Never push, merge or open an auto-merge into `main`
   without the owner's explicit OK for that specific change.
2. **Branch flow (owner's choice, 2026-12-26):** the site is small, so staging is only for
   database changes. A change with a new migration in `cms/migrations/` (or any change to
   `cms/collections/*.ts` that needs one) goes feature branch → PR into `staging` → verify on
   staging.homerehab.ge → release PR to `main`. Every other change (text, pages, design, code
   without a migration) goes feature branch → PR straight into `main`, after the checks below
   pass locally and with the owner's OK (rule 1). Never commit directly to `staging` or `main`.
   After a direct-to-`main` change, merge `main` into `staging` with a small PR so the two stay
   in step.
3. **Secrets:** the owner types every password, secret, token and verification code. Never
   generate, paste, print, commit or ask for one in chat. `.env*.local` stays out of git.
4. **Vercel and Neon:** use them freely to *check* (deployments, build logs, runtime errors, env var
   names, branches, tables, read-only SQL). Any delete, reset, env var change, promote, rollback or
   data write needs the owner's OK first.
5. **Production data:** never write to the production database or the `homerehab-production` Blob
   store from a script. Content for production is entered in the production admin. One exception,
   agreed by the owner on 2026-12-26: `app/api/social/articles` may create a new Georgian post when
   the owner or a specialist taps it in the Home Rehab Telegram chat (signed call from
   atomic-social). It creates only; it never edits or deletes.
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
- Database changes: push / merge into `staging` → staging.homerehab.ge. Check the changed pages
  (phone width too) and the Vercel build log before proposing the release PR to `main`.
- Everything else: PR straight into `main` (rule 2). Merge into `main` (owner's OK only) →
  www.homerehab.ge, with the same migrations on production. Then check the changed pages live.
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

_Last updated: 2026-12-30_

**State**
- **Preview databases (2026-12-28):** previews on new branches failed from 2026-12-27 with "Resource
  provisioning failed" because homerehab-db (Neon free plan) had all 10 branches used: main,
  preview/staging and 8 old `preview/<branch>` copies. The owner OK'd deleting those 8, and previews
  build again. The Vercel-managed Neon integration only removes a preview branch when Vercel deletes
  its last deployment (months), so `.github/workflows/neon-preview-cleanup.yml` deletes
  `preview/<branch>` when its PR is merged or closed (never `staging`, `main` or the default branch).
  It does nothing until the owner sets `NEON_PROJECT_ID` and `NEON_API_KEY` (to-do below). Branches
  pushed without a PR still need deleting by hand in Neon.
- **Daily articles (live since 2026-12-26, PR 41 on staging, PR 42 release to `main`; doctors' wording and no email in PR 44 on staging, PR 45 release to `main`; owner's OK):** `ARTICLE-WRITER.md` is the
  writing guide for a daily scheduled Claude task that pushes 3 Georgian articles to an
  `article-options/<date>` branch (Vercel skips those branches, see `vercel.json`). atomic-social
  sends them to Telegram at 10:00 Tbilisi with branded cards (`app/api/social/card`); a tap calls
  `app/api/social/articles`, which publishes the post as "Written by AI" with "Approved by (doctor)"
  set to whoever tapped (field `reviewedInTelegramBy`, migration `20261226_203703_telegram_reviewer`).
  That name stays in the admin: the article page and card show only "Reviewed by HomeRehab doctors"
  (owner's wish, 2026-12-26; schema.org `reviewedBy` is the HomeRehab organization). atomic-social posts it to Facebook. Posts without a picture get the branded
  card as their Facebook/Google preview image. Does nothing until `CRON_SECRET` and
  `TELEGRAM_CHAT_ID_HOMEREHAB` are set in atomic-social. No email setting: the owner asked for
  Telegram only (2026-12-26).
  2026-12-27: `ARTICLE-WRITER.md` got a "Georgian that reads naturally" section (style rules, a
  glossary of the site's own terms, and an editing pass before pushing), because the owner wants
  more natural Georgian. Owner can send the day's options on demand by typing /options to
  @atomic_impact_bot (atomic-social PR 12).
  2026-12-28: `ARTICLE-WRITER.md` step 3 now requires three different conditions, none with a post
  in the last 60 days and none offered in the last 14 days' options, because the 2026-12-27 options
  were all on flat feet, close to the 2026-12-09 post (atomic-social Jira AS-29). Later the same
  day the editing pass got step 7 (count words, 600 to 900, and `##` headings, at most 7) because two
  2026-12-27 options were just under 600 words and one had 9 headings; atomic-social now flags both
  in Telegram (AS-21).
  2026-12-28 (open PR, AS-31): `.github/workflows/generate-options.yml` lets the owner start an
  extra batch from Telegram (`/generate` in atomic-social). It runs the writer in GitHub Actions,
  pushes `article-options/<date>-<batch>` and tells atomic-social, which sends the options. Needs the
  repository secret `ANTHROPIC_API_KEY` (owner types it). `ARTICLE-WRITER.md` has an "Extra batch"
  section for that run.
  2026-12-29 (open PR, atomic-social AS-39, owner's choice: no paid Claude API): the daily writer
  sends its options to atomic-social (`node scripts/atomic-social.mjs send article <date>`, POST
  /api/v1/posts as the day's batch) instead of pushing a branch, and reads what was offered in the
  last 14 days with `recent article`. Needs `INTAKE_KEY_HOMEREHAB` in the writer's cloud environment,
  the same value as in atomic-social's Vercel (owner types both). Without it,
  or when atomic-social can't be reached, the writer pushes the branch as before.
  2026-12-27: privacy policy at /konfidencialuroba (ka, ru, en; `app/components/PrivacyPage.tsx`),
  because Meta needs a Privacy Policy URL before the posting app can go Live (in Development mode
  its Facebook posts are visible only to app roles). Keep it in step with what the site collects.
- **Facebook posting (live since 2026-12-25, PR 35 on staging, PR 39 release to `main`):** posts get a "Facebook post
  (Georgian)" field (`facebookPost`, migration `20261225_183901_facebook_post`), and
  `cms/hooks/notifySocial.ts` tells atomic-social (NickPip/atomic-social, project `homerehab`)
  the first time a post is published. The owner then gets it in Telegram with "Post to Facebook /
  Skip"; nothing is posted without that tap. Off until `SOCIAL_WEBHOOK_URL` and
  `SOCIAL_WEBHOOK_SECRET` are set (they are, on production only). Tested locally: first publish sends one
  signed call, re-publishing after an edit sends none, AI posts without a reviewer stay blocked.
- **Everything is live.** PR 14 (`staging` → `main`) was merged on 2026-12-09, so www.homerehab.ge
  runs the Payload CMS + blog, callback form with Telegram alerts, click alerts, the header
  redesign, the button system, the grouped Conditions section, the reworked Services section and
  the ru/en condition pages. `staging` and `main` were identical after that merge.
- Production checked on 2026-12-13: robots.txt allows crawling, pages say `index, follow` with
  correct canonical and hreflang, sitemap lists 15 URLs (no blog posts yet: production has none),
  no old URL was removed. Only runtime error: the pg `sslmode` warning (fixed in PR 17).
- Search Console (Georgia, last 3 months, export from the owner): ~25 impressions and ~1.5 clicks
  a day, average position ~6, growing since September. No drop after the Dec 9 release (Dec 8 was a
  record day). Top queries: "ფიზიოთერაპია გამოძახებით" (150 impr., pos. 3.8, CTR only 3.3%),
  "ფიზიოთერაპია ბინაზე" (94, pos. 5.3), "რეაბილიტოლოგი გამოძახებით" (64, pos. 3.7, CTR 23%).
  "რეჰაბი" is another clinic's name, not worth targeting. `/ru` ranks ~50. Condition pages have
  almost no impressions yet. People search for prices ("რა ღირს", "ფასი").
- Google Analytics (GA4, same period): 189 users, 82% mobile. Sources: Google 55%, Direct 29%,
  AI assistants 11% (highest engagement), social and referral almost none. 21 users tapped call
  (`call_click`), 7 WhatsApp/Viber, no `generate_lead` yet. No Key events are marked in GA4, and
  internal traffic is not filtered. Tracking code is intact on every call/message button.
- **Live since 2026-12-13** (PR 21 into `staging`, PR 22 `staging` → `main`, owner's OK): new
  home/visit titles and descriptions in all 3 languages built around "ბინაზე / გამოძახებით"
  (home) and "first visit, how it works" (visit page, so the two don't compete), and a 308 redirect
  from `/insultis-shemdeg` and `/endoprotezirebis-shemdeg` to `/rehabilitacia/...` (GA showed
  visits to the short URL). Checked on production: new titles render, redirect works, `index,
  follow`, no runtime errors. Baseline to beat: CTR 3.3% for "ფიზიოთერაპია გამოძახებით".
- Price: the owner says a visit costs ~80 GEL on average and varies. PR 24 (in `staging`, not on
  `main` yet) adds it to the price FAQ in ka/ru/en and as `priceRange` on the `MedicalBusiness`
  schema. Don't turn it into a "from N" price without the owner.
- Competitors seen in search: Geo-Medi, Mobilmed, GT Clinic, Caritas "შინმოვლა" (all publish
  prices, several have one page per condition). Russian results for home physiotherapy in Tbilisi
  are thin: an opening for `/ru`.
- staging.homerehab.ge is behind Vercel Authentication; agents can open its pages (and production
  pages) through the Vercel MCP `web_fetch_vercel_url` tool. Vercel Web Analytics is off. The
  cloud session's network can't reach google.com or www.homerehab.ge directly.
- Holiday snowfall (`app/components/Snowfall.tsx`, mounted in `app/site-layout.tsx`, so not on
  `/admin`): shows Dec 15 to Jan 14 on the visitor's date, off for reduced motion, starts after
  idle, canvas with `pointer-events: none`. Added 2026-12-24 on `claude/christmas-snow`; it turns
  itself off after Jan 14, so nothing needs removing.
- TOP.GE counter (`app/components/TopGeCounter.tsx`, mounted in `app/site-layout.tsx`, so it
  survives client navigation and stays off `/admin`): TOP.GE's own async code, script loaded with
  `lazyOnload`, shown as a small strip under the footer, only on production and only once
  `TOP_GE_SITE_ID` in `app/lib/site.ts` is set (site ID 119299, registered by the owner on
  2026-12-25; Top.ge moderates new sites for up to a week). Added on `claude/top-ge-counter`. TOP.GE rules: the
  badge must stay visible and unchanged, one per page, no iframes, only on the registered site.
- Condition pages (`app/lib/rehabilitation.ts`, rendered by `app/components/RehabilitationPage.tsx`):
  stroke, knee/hip replacement and, since 2026-12-25, flat feet in children (`/rehabilitacia/brtqelterpianoba`),
  hip fracture (`bardzaqis-qelis-motekhiloba`), back pain and disc herniation (`zurgis-tkivili`),
  Parkinson's and neurological conditions (`parkinsonis-daavadeba`) and scoliosis/posture (`skoliozi`).
  Hip fracture has its own page, separate from joint replacement, because the homepage lists it as
  its own condition and the patient and plan differ (sudden fall, fall prevention); its FAQ explains
  the overlap.
  Each has an explanation of the condition, what home rehab works on, why at home, a caution box
  (when to see a doctor or call 112), three FAQs (also as FAQPage JSON-LD), and links to the other
  condition pages. Added on `claude/diagnosis-pages` to bring in diagnosis searches. Copy follows
  the claims already on the site and SEO.md's "Claims deliberately not made"; a therapist should
  read it. The 4 pages added on `claude/diagnosis-pages-2` went live on 2026-12-25 (PR 32 into
  `staging`, PR 33 `staging` → `main`, owner's OK); production sitemap lists all 21 condition URLs.
  Ten more on `claude/diagnosis-pages-3` (PR 36 into `staging`; put live on 2026-12-25 on their
  own through `claude/release-diagnosis-pages-3` → `main`, owner's OK, without the Facebook change):
  arthrosis (`artrozi`), babies and children (`bavshvis-fizioterapia`), multiple sclerosis
  (`gapantuli-sklerozi`), arm or leg fracture (`motekhilobis-shemdeg`), cruciate ligament and
  meniscus (`jvaredini-iogi`), shoulder pain (`mkhris-tkivili`), neck pain (`kisris-tkivili`),
  breathing rehab (`suntkviti-reabilitatsia`), older people and falls (`khandazmulebi`) and
  bedridden patients (`tsoliti-patsienti`). Picked from the site's own Services and Conditions
  (orthopedic, post-injury, neurological, respiratory, seniors). The homepage Conditions section
  got a fifth group, `older` ("Older people and after illness"), for the last three.
  Not made on purpose: cerebral palsy and spinal cord injury (the site claims neither).
  2026-12-30 (live since 2026-12-31, PR 60 straight into `main`, owner's OK; owner chose a separate page over a
  section on the back and neck pages): back and neck pain from desk work (`mjdomare-samushao`),
  for office workers and others who sit all day, in the homepage `spine` group. It keeps to
  workspace setup, breaks and exercise at work, and its FAQ sends disc herniation and
  osteochondrosis to `zurgis-tkivili` and `kisris-tkivili`, so the three don't compete in search.
  A new page needs its `conditionTitle` to match the homepage Conditions item exactly, which is
  what links it from the homepage, and its slug added to `REHABILITATION_SLUGS` in the tests.
- **Children 6 to 17, posture and scoliosis (2026-12-30, branch `claude/children-posture-scoliosis`,
  PR into `main`, not merged):** new condition page `/rehabilitacia/bavshvis-tanadoba` in ka, ru,
  en, in the homepage "Children and teenagers" group, written for parents (school desk, school bag,
  screens, sport). The existing `skoliozi` page was narrowed to adults (title, description, intro
  and homepage item, now in the "Spine and joints" group) so the two pages don't compete for the
  same searches. Condition pages can now link one blog post (`article`, per language); the ka page
  links `/blog/mozardis-zurgi-da-poza`, which exists only in Georgian and only in production.
  Tbilisi search on 2026-12-30: children's scoliosis is offered in clinics (Symmetry, Bubnovsky
  centre, New Hospitals' spine centre, KW Clinic); none found offering it at home. Hardly anyone
  publishes prices; one Saburtalo clinic lists exercise therapy at 40 GEL for 20 min and 80 GEL for
  40 min. No price on the page. A specialist should read the copy in all 3 languages.
- `main` is protected (set by the owner): both CI checks must pass, no bypass, admins included.

**Run the visitor journeys locally** (no Docker needed in a cloud session):
`apt-get install -y postgresql`, start it, create database `homerehab`, put `DATABASE_URL` and
`PAYLOAD_SECRET` in `.env.local`, then `npx payload migrate`, `ALLOW_INDEXING=true npm run build`,
`ALLOW_INDEXING=true npx next start -p 3000`, `pip install playwright==1.65.3`,
`CHROMIUM_EXECUTABLE=/opt/pw-browsers/chromium python3 tests/visitor_journeys.py`.

**To-dos for the owner (only they can do these)**
- [ ] Preview database cleanup: in GitHub > Settings > Secrets and variables > Actions, add the
      variable `NEON_PROJECT_ID` = `fancy-sunset-74849975` (homerehab-db) and the secret `NEON_API_KEY`
      (Neon Console > Account settings > API keys).
- [ ] Daily articles: add `CRON_SECRET` and `TELEGRAM_CHAT_ID_HOMEREHAB` (the specialists' group)
      in atomic-social. Then the daily writer task is scheduled.
- [ ] Facebook posting: delete the unused `META_TOKEN_HOMEREHAB` env var from this Vercel project (it belongs to atomic-social, where it is set). The first real test is the next post published in the production admin.
- [ ] Have the specialists read the Russian and English condition page copy and the home-page
      condition copy (children's physiotherapy, flat feet) in all 3 languages.
- [ ] Create the production admin at www.homerehab.ge/admin if not done yet (the first account on
      an empty database becomes admin), then rename the "admin" user to the real name.
- [ ] Publish the 2 local blog posts in the production admin, with a specialist set as reviewer.
- [ ] Google Business Profile: confirm or create it (category Physiotherapist, Tbilisi service
      area, photos), add `?utm_source=gbp` to its website link, ask patients for reviews, then set
      `NEXT_PUBLIC_SAME_AS` and `NEXT_PUBLIC_GBP_REVIEW_URL` in Vercel.
- [ ] Search Console: submit `https://www.homerehab.ge/sitemap.xml` and request indexing for the
      ru/en condition pages and `/blog`.
- [ ] GA4: mark `call_click`, `message_click` (and `generate_lead` once it appears) as Key events;
      define internal traffic and activate the filter.
- [ ] List HomeRehab in Georgian medical/business directories (e.g. madloba.info, vipmed.ge) and
      link the site from Facebook/Instagram.
- [ ] Optional: turn on Vercel Web Analytics; create a Vercel "Protection Bypass for Automation"
      key for agents.

**Next for an agent**
- [ ] ~2026-12-27 and monthly: compare a new Search Console export (Georgia) with the numbers
      above, especially CTR for "ფიზიოთერაპია გამოძახებით" after the new titles.
- [ ] More condition pages only when the owner asks or the specialists supply reviewed copy
      (17 exist as of 2026-12-25). The structure is in `app/lib/rehabilitation.ts`; add all 3
      languages and link them from the home page.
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
