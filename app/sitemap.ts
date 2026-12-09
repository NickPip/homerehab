import type { MetadataRoute } from "next";
import { blogPath, landingUrl, siteLocales } from "./lib/locales";
import { listPosts, postUrl } from "./lib/blog";
import { rehabilitationPages, rehabilitationUrl } from "./lib/rehabilitation";
import { SITE_URL } from "./lib/site";

// Built on request (not at build time) because blog posts come from the database.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    ...siteLocales.flatMap((locale) => [
      { url: landingUrl(locale, "home") },
      { url: landingUrl(locale, "visit") },
      { url: `${SITE_URL}${blogPath(locale)}` },
    ]),
    ...siteLocales.flatMap((locale) =>
      rehabilitationPages.map(({ slug }) => ({ url: rehabilitationUrl(slug, locale) })),
    ),
  ];

  try {
    const posts = (
      await Promise.all(
        siteLocales.map(async (locale) =>
          (await listPosts(locale)).map((post) => ({
            url: postUrl(locale, post.slug),
            lastModified: post.updatedAt,
          })),
        ),
      )
    ).flat();
    return [...staticPages, ...posts];
  } catch (error) {
    // Never let a database hiccup take the whole sitemap down.
    console.error("sitemap: could not load blog posts", error);
    return staticPages;
  }
}
