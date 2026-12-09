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
| Database | Neon branch `main` | Neon branch `staging` | Neon branch per preview (automatic) or the staging branch |
| Images | Blob store `homerehab-production` | Blob store `homerehab-staging` | same as staging |
| Search engines | indexed | blocked | blocked |

Search-engine blocking is automatic: on any deployment where `VERCEL_ENV` isn't `production`, the
site sends `noindex` (meta tag and `X-Robots-Tag` header) and a `robots.txt` that disallows
everything. See `IS_INDEXABLE` in `app/lib/site.ts`.

## One-time setup

### 1. Database (Neon, Frankfurt)

1. Vercel → your project → **Storage** → **Create Database** → **Neon**. Choose region
   **Frankfurt (eu-central-1)**, the same region as the app (`fra1` in `vercel.json`).
2. In the Neon console, open the project → **Branches** → **Create branch** named `staging`
   from `main`. Copy its connection string.
3. Optional but recommended: in the Neon integration settings on Vercel, turn on
   **create a database branch for each preview deployment**. Feature branches then get their own
   throwaway copy of the database, so their migrations never touch staging.

### 2. Image storage (Vercel Blob)

Vercel → **Storage** → **Create** → **Blob**, twice: `homerehab-production` and
`homerehab-staging`. Copy each store's `BLOB_READ_WRITE_TOKEN`.

### 3. Environment variables

Vercel → project → **Settings** → **Environment Variables**.

| Variable | Production | Preview, branch `staging` | Preview, all other branches |
| --- | --- | --- | --- |
| `DATABASE_URL` | Neon `main` | Neon `staging` | Neon preview branch (set by the integration) or Neon `staging` |
| `PAYLOAD_SECRET` | its own random value | another random value | same as staging |
| `BLOB_READ_WRITE_TOKEN` | production store | staging store | staging store |
| `NEXT_PUBLIC_GA_ID` | your GA4 ID | leave empty | leave empty |

When adding a variable for **Preview**, Vercel asks which Git branch: choose `staging` for the
staging values. Generate secrets with `openssl rand -hex 32`. Never reuse the production secret.

### 4. Staging domain

1. Vercel → **Settings** → **Domains** → add `staging.homerehab.ge`.
2. Edit it: environment **Preview**, Git branch **`staging`**.
3. At your DNS provider, add the CNAME record Vercel shows.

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

To give staging fresh real content: Neon console → branch `staging` → **Reset from parent**.
That replaces the staging database with a copy of production. The photos are not copied: they live
in the production Blob store, which staging deliberately can't read, so on staging those posts show
without their images. That's fine for checking code; upload a test image on staging if you need one.

## Database changes

After changing fields in `cms/collections/*.ts`:

```bash
npm run migrate:create -- short-description   # writes a migration in cms/migrations
npm run generate:types
```

Commit the migration with the code. Staging applies it first, production on the next release.
