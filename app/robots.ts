import type { MetadataRoute } from "next";
import { IS_INDEXABLE, SITE_URL } from "./lib/site";

export default function robots(): MetadataRoute.Robots {
  // Staging and preview deployments: keep every crawler out.
  if (!IS_INDEXABLE) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/admin",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
