import { firagoCyrillic as font } from "../fonts";
import SiteLayout, { siteMetadata, siteViewport } from "../site-layout";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function RussianLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="ru" fontVariable={font.variable}>{children}</SiteLayout>;
}
