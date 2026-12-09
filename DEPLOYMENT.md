# Deployment: staging and production

```
feature branch ──PR──▶ staging ──PR──▶ main
                         │               │
              staging.homerehab.ge   www.homerehab.ge
              (check it by hand)     (live site)
```

- **Feature branches** (`feat/...`): new work. Vercel gives every push a temporary preview URL.
- **`staging`**: everything waiting to go live. Deploys to `staging.homerehab.ge`. Open it, click
  through the pages you changed, and only then open the PR into `main`.
- **`main`**: production. Only receives PRs from `staging`.

Everything below works on Vercel's free **Hobby** plan.

## What each environment uses

Staging and production never share data. A mistake on staging must not be able to touch real
posts, orders or photos.

| | Production (`main`) | Staging (`staging` branch) | Other previews (`feat/...`) |
| --- | --- | --- | --- |
| Domain | www.homerehab.ge | staging.homerehab.ge | `*.vercel.app` |
| Database | Neon `homerehab-db`, branch `main` | its own Neon branch, copied from production (automatic) | same: one Neon branch per Git branch |
| Images | Blob store `homerehab-production` | Blob store `homerehab-staging` | same as staging |
| Search engines | indexed | blocked | blocked |

Search-engine blocking is automatic: on any deployment where `VERCEL_ENV` isn't `production`, the
site sends `noindex` (meta tag and `X-Robots-Tag` header) and a `robots.txt` that disallows
everything. See `IS_INDEXABLE` in `app/lib/site.ts`.

## One-time setup

### 1. Database (Neon, Frankfurt) — done

- Vercel → **Storage** → Neon database **`homerehab-db`**, region **Frankfurt**, free plan.
- Connected to the project for **Production** and **Preview**, with **Create database branch for
  deployment → Preview** turned on. Every preview Git branch (`staging` included) gets its own Neon
  branch, copied from production, and its `DATABASE_URL` points there. Production uses `main`.

### 2. Image storage (Vercel Blob, Frankfurt) — done

- **`homerehab-production`**: connected to **Production** only.
- **`homerehab-staging`**: connected to **Preview** only.
- Both public, both with a read-write token, so each environment gets its own
  `BLOB_READ_WRITE_TOKEN`. Vercel suggests revoking the read-write token: **don't**, the Payload
  storage plugin uses it.

### 3. Environment variables

The database and Blob connections set their variables themselves. Add only:

| Variable | Production | Preview |
| --- | --- | --- |
| `PAYLOAD_SECRET` | a random value | a **different** random value |
| `NEXT_PUBLIC_GA_ID` | your GA4 ID (optional) | leave unset |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | your bot and chat (optional) | a test bot or chat, or unset |
| `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL`, `LEAD_NOTIFY_FROM` | optional, email alerts | optional |

Generate each secret with `openssl rand -hex 32`. Never reuse the production secret.

The Telegram and email variables only control how you are told about a new callback request.
Requests are saved in the admin (**Patients → Callback requests**) either way, and each one shows
whether the notification went out. See `.env.example` for how to get the values.

### 4. Staging domain — done

`staging.homerehab.ge` → environment **Preview**, Git branch **`staging`**. The DNS for
homerehab.ge is managed by Vercel, so no DNS record was needed.

### 5. Keep staging private

Vercel → **Settings** → **Deployment Protection** → **Vercel Authentication** on. Then open
`staging.homerehab.ge` in a private window: it should ask you to log in to Vercel. If it doesn't,
the domain isn't covered on your plan, and the noindex above still keeps it out of Google.

### 6. Protect `main` on GitHub

GitHub → repository → **Settings** → **Branches** → **Add rule** for `main`:
**Require a pull request before merging**. Now nothing reaches production without a PR.

## How a release goes

1. Work on a feature branch. Push, and check its preview URL.
2. Open a PR **into `staging`**, merge it.
3. Vercel builds staging: it runs the new database migrations on the **staging** database, then
   builds the site (`npm run vercel-build` = `payload migrate && next build`). If a migration
   fails, the deploy fails, and production is untouched.
4. Open `staging.homerehab.ge` and check what changed, on your phone too.
5. Open a PR **from `staging` into `main`**, merge it. The same migrations run on production.

## Content

Staging is for testing **code**. Write and publish blog posts in the **production** admin
(`www.homerehab.ge/admin`). Drafts are invisible to visitors there, and AI-written posts can't be
published without a specialist review.

To give staging fresh real content: Neon console → the branch Neon created for `staging` (named after the Git branch) →
**Reset from parent**. That replaces the staging database with a copy of production. The photos are not copied: they live
in the production Blob store, which staging deliberately can't read, so on staging those posts show
without their images. That's fine for checking code; upload a test image on staging if you need one.

## Database changes

After changing fields in `cms/collections/*.ts`:

```bash
npm run migrate:create -- short-description   # writes a migration in cms/migrations
npm run generate:types
```

Commit the migration with the code. Staging applies it first, production on the next release.
