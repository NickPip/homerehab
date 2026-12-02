import type { MetadataRoute } from "next";
import { landingUrl, siteLocales } from "./lib/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteLocales.flatMap((locale) => [
    { url: landingUrl(locale, "home") },
    { url: landingUrl(locale, "visit") },
  ]);
}
