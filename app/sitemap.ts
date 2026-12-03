import type { MetadataRoute } from "next";
import { landingUrl, siteLocales } from "./lib/locales";

import { rehabilitationPages, rehabilitationPath } from "./lib/rehabilitation";
import { SITE_URL } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...siteLocales.flatMap((locale) => [
      { url: landingUrl(locale, "home") },
      { url: landingUrl(locale, "visit") },
    ]),
    ...rehabilitationPages.map(({ slug }) => ({ url: `${SITE_URL}${rehabilitationPath(slug)}` })),
  ];
}
