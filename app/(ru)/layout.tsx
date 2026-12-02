import { Noto_Sans } from "next/font/google";
import SiteLayout, { siteMetadata, siteViewport } from "../site-layout";

const font = Noto_Sans({
  subsets: ["cyrillic", "latin"],
  display: "swap",
  variable: "--font-georgian",
});

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function RussianLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="ru" fontVariable={font.variable}>{children}</SiteLayout>;
}
