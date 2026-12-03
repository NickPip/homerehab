import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Shop from "./Shop";

export const metadata: Metadata = {
  title: "სარეაბილიტაციო ნივთების კატალოგი",
  description: "HomeRehab-ის სავარჯიშო და სარეაბილიტაციო ნივთების კატალოგი.",
  alternates: { canonical: `${SITE_URL}/shop` },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function ShopPage() {
  return <Shop />;
}
