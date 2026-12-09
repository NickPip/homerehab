import { firagoLatin as font } from "../fonts";
import SiteLayout, { siteMetadata, siteViewport } from "../site-layout";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="en" fontVariable={font.variable}>{children}</SiteLayout>;
}
