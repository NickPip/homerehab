import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { en } from "@payloadcms/translations/languages/en";
import { ru } from "@payloadcms/translations/languages/ru";
import sharp from "sharp";

import { Users } from "./cms/collections/Users";
import { Media } from "./cms/collections/Media";
import { Categories } from "./cms/collections/Categories";
import { Posts } from "./cms/collections/Posts";
import { Products } from "./cms/collections/Products";
import { Orders } from "./cms/collections/Orders";
import { Leads } from "./cms/collections/Leads";
import { migrations } from "./cms/migrations";
import { SITE_URL } from "./app/lib/site";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  // No serverURL: media URLs stay relative (/api/media/file/...), so they work on localhost,
  // in Docker and on www.homerehab.ge without changes.
  secret: process.env.PAYLOAD_SECRET || "",

  admin: {
    user: Users.slug,
    meta: { titleSuffix: " — HomeRehab admin" },
    importMap: { baseDir: dirname },
  },

  // Admin panel UI languages (Payload has no Georgian UI translation yet).
  i18n: { supportedLanguages: { en, ru }, fallbackLanguage: "en" },

  // Content languages. Each localized field (title, body, SEO...) is stored per language.
  // fallback: false so a post that only exists in Georgian is NOT shown on /ru or /en with
  // Georgian text in it, which would look like duplicate content to Google.
  localization: {
    locales: [
      { code: "ka", label: "ქართული" },
      { code: "ru", label: "Русский" },
      { code: "en", label: "English" },
    ],
    defaultLocale: "ka",
    fallback: false,
  },

  collections: [Leads, Posts, Categories, Products, Orders, Media, Users],
  editor: lexicalEditor(),

  db: postgresAdapter({
    pool: { connectionString: explicitSslMode(process.env.DATABASE_URL || "") },
    // In development Payload syncs the database schema automatically ("push"). In production the
    // committed migrations in cms/migrations are applied instead:
    // - on Vercel, during the build (`npm run vercel-build`), once per deployment;
    // - elsewhere (the Docker image), when the server starts.
    prodMigrations: process.env.VERCEL ? undefined : migrations,
    migrationDir: path.resolve(dirname, "cms/migrations"),
  }),

  sharp,

  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },

  plugins: [
    // Uploaded images go to Vercel Blob when BLOB_READ_WRITE_TOKEN is set (staging, production),
    // because Vercel deployments have no lasting disk. Without it they stay in ./media (local, Docker).
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      token: process.env.BLOB_READ_WRITE_TOKEN,
      collections: { media: true },
      // Same database columns whether the plugin is on or off, so one set of migrations fits all.
      alwaysInsertFields: true,
      // Upload straight from the browser to Blob: Vercel functions reject request bodies over 4.5 MB,
      // which full-size phone photos often exceed.
      clientUploads: true,
    }),
    seoPlugin({
      collections: ["posts", "products"],
      uploadsCollection: "media",
      tabbedUI: true,
      generateTitle: ({ doc }) => (doc?.title ? `${doc.title} | HomeRehab` : "HomeRehab"),
      generateDescription: ({ doc }) => doc?.excerpt ?? "",
      generateURL: ({ doc, collectionSlug, locale }) => {
        const prefix = !locale || locale === "ka" ? "" : `/${locale}`;
        const section = collectionSlug === "posts" ? "blog" : "shop";
        return `${SITE_URL}${prefix}/${section}/${doc?.slug ?? ""}`;
      },
    }),
  ],
});

/**
 * Neon's connection strings say `sslmode=require`, which node-postgres already treats as
 * `verify-full` and warns about on every cold start. Spelling out `verify-full` keeps today's
 * behaviour (certificate and host are verified) and silences the warning.
 */
function explicitSslMode(url: string) {
  return url.replace(/([?&]sslmode=)(prefer|require|verify-ca)(?=&|$)/, "$1verify-full");
}
