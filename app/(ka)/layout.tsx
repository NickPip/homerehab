import { Noto_Sans_Georgian } from "next/font/google";
import SiteLayout, { siteMetadata, siteViewport } from "../site-layout";

const font = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-georgian",
});

export const metadata = { ...siteMetadata, keywords: [
    "რეაბილიტაცია სახლში",
    "ფიზიოთერაპია სახლში",
    "ფიზიოთერაპია ბინაზე",
    "ფიზიო თერაპია ბინაზე",
    "ფიზიოთერაპევტის გამოძახება",
    "ფიზიოთერაპევტის გამოძახება ბინაზე",
    "რეაბილიტოლოგის გამოძახება ბინაზე",
    "რეაბილიტაცია ბინაზე",
    "ფიზიოთერაპევტი სახლში",
    "რეაბილიტაცია თბილისში",
    "ფიზიოთერაპია თბილისი",
    "რეაბილიტოლოგი სახლში",
    "ფიზიკური თერაპია სახლში",
    "ინსულტის შემდგომი რეაბილიტაცია",
    "პოსტოპერაციული რეაბილიტაცია",
    "მანუალური თერაპია",
    "ლფკ სახლში",
    "physiotherapy at home Tbilisi",
    "home rehabilitation Georgia",
  ] };
export const viewport = siteViewport;

export default function GeorgianLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="ka" fontVariable={font.variable}>{children}</SiteLayout>;
}
