import { withPayload } from "@payloadcms/next/withPayload";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Emit a self-contained server in .next/standalone for the Docker image. Vercel ignores this.
  output: "standalone",
  // The share card reads its font and the logo from disk; make sure they ship with the function.
  outputFileTracingIncludes: {
    "/api/social/card": ["./app/api/social/card/*.ttf", "./public/logo.png"],
  },
  // Serve modern formats for the next/image-optimized assets.
  images: {
    formats: ["image/avif", "image/webp"],
    // Optimised variants are immutable per source file, so there is no reason to re-derive them.
    minimumCacheTTL: 31536000,
  },
  // Collapse the apex domain onto the canonical www host so link equity and crawl budget are not
  // split across two origins. Vercel also needs the apex added as a redirecting domain in the
  // project's Domains settings for this to apply to requests that never reach the app.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "homerehab.ge" }],
        destination: "https://www.homerehab.ge/:path*",
        permanent: true,
      },
      // Condition pages live under /rehabilitacia/. Visitors have arrived at the short form (seen in
      // Google Analytics), so send it to the real page instead of a 404.
      {
        source: "/:slug(insultis-shemdeg|endoprotezirebis-shemdeg)",
        destination: "/rehabilitacia/:slug",
        permanent: true,
      },
    ];
  },
  async headers() {
    // Same rule as IS_INDEXABLE in app/lib/site.ts: only the live site may be indexed. The header
    // also covers responses without HTML <meta> tags (images, API, admin) on staging and previews.
    const indexable =
      process.env.VERCEL_ENV === "production" || process.env.ALLOW_INDEXING === "true";
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          ...(indexable ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
        ],
      },
    ];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
