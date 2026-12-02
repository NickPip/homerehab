import type { MetadataRoute } from "next";
import { landingUrl } from "./lib/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: landingUrl("ka", "home") },
    { url: landingUrl("ka", "visit") },
    { url: landingUrl("ru", "home") },
    { url: landingUrl("ru", "visit") },
  ];
}
