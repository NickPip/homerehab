import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { en } from "@payloadcms/translations/languages/en";
import { ru } from "@payloadcms/translations/languages/ru";
import sharp from "sharp";

import { Users } from "./cms/collections/Users";
import { Media } from "./cms/collections/Media";
import { Categories } from "./cms/collections/Categories";
import { Posts } from "./cms/collections/Posts";
import { Products } from "./cms/collections/Products";
import { Orders } from "./cms/collections/Orders";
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

  collections: [Posts, Categories, Products, Orders, Media, Users],
  editor: lexicalEditor(),

  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || "" },
    // In development Payload syncs the database schema automatically ("push").
    // In production it runs the committed migrations in cms/migrations on startup instead.
    prodMigrations: migrations,
    migrationDir: path.resolve(dirname, "cms/migrations"),
  }),

  sharp,

  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },

  plugins: [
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
