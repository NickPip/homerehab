import type { Metadata, Viewport } from "next";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import { GA_ID } from "./lib/analytics";
import Snowfall from "./components/Snowfall";
import TopGeCounter from "./components/TopGeCounter";
import { IS_INDEXABLE, SITE_URL } from "./lib/site";
import type { SiteLocale } from "./lib/locales";

/**
 * Search Console "HTML tag" verification token for https://www.homerehab.ge.
 *
 * Checked in rather than kept in the environment: the token is rendered into a meta tag on every
 * page, so it is public by construction and nothing is protected by hiding it. Keeping it here
 * means the tag cannot silently disappear from a deploy that is missing an environment variable,
 * which would un-verify the property. NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION still overrides it if
 * the property is ever re-created with a new token.
 */
const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
  "-Kv5Wu_wjrJnW6hK15dGVcL9usExsUHSln87btphi9U";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "HomeRehab", template: "%s | HomeRehab" },
  applicationName: "HomeRehab",
  authors: [{ name: "HomeRehab" }],
  creator: "HomeRehab",
  publisher: "HomeRehab",
  category: "Health",
  robots: IS_INDEXABLE
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: false },
  verification: { google: GOOGLE_SITE_VERIFICATION },
};

export const siteViewport: Viewport = {
  themeColor: "#2C6B8E",
  width: "device-width",
  initialScale: 1,
};

export default function SiteLayout({
  children,
  locale,
  fontVariable,
}: Readonly<{
  children: React.ReactNode;
  locale: SiteLocale;
  fontVariable: string;
}>) {
  return (
    <html lang={locale} className={fontVariable}>
      <head>
        {GA_ID ? (
          <link
            rel="preconnect"
            href="https://www.googletagmanager.com"
            crossOrigin=""
          />
        ) : null}
      </head>
      <body className="antialiased">
        {children}
        <TopGeCounter />
        <Snowfall />
        {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
      </body>
    </html>
  );
}
