import type { Metadata } from "next";
import { SITE_URL } from "./site";

export const siteLocales = ["ka", "ru", "en"] as const;
export type SiteLocale = (typeof siteLocales)[number];
export type LandingPage = "home" | "visit";

export const landingPaths = {
  home: { ka: "/", ru: "/ru", en: "/en" },
  visit: { ka: "/gamodzaxeba", ru: "/ru/gamodzaxeba", en: "/en/gamodzaxeba" },
} as const;

const copy = {
  ka: {
    logoAlt: "HomeRehab — რეაბილიტაცია და ფიზიოთერაპია სახლში თბილისში",
    home: {
      title: "ფიზიოთერაპია და რეაბილიტაცია ბინაზე, გამოძახებით — თბილისი | HomeRehab",
      description: "ფიზიოთერაპევტისა და რეაბილიტოლოგის გამოძახება ბინაზე თბილისში: ინსულტის, ოპერაციისა და ტრავმის შემდეგ. უფასო კონსულტაცია, ორშ–შაბ 09:00–19:00.",
    },
    visit: {
      title: "პირველი ვიზიტი ბინაზე: როგორ მიდის ფიზიოთერაპია სახლში | HomeRehab",
      description: "როგორ მიდის ფიზიოთერაპევტის ბინაზე გამოძახება თბილისში: ზარი, დროისა და რაიონის შეთანხმება, პირველი ვიზიტი, გეგმა და სეანსები. ორშ-შაბ 09:00-19:00.",
    },
  },
  ru: {
    logoAlt: "HomeRehab — физиотерапия и реабилитация на дому в Тбилиси",
    home: {
      title: "Физиотерапевт и реабилитолог на дом в Тбилиси | HomeRehab",
      description: "Вызов физиотерапевта и реабилитолога на дом в Тбилиси: после инсульта, операции и травмы. Бесплатная консультация, пн–сб 09:00–19:00.",
    },
    visit: {
      title: "Первый визит физиотерапевта на дом: как всё проходит | HomeRehab",
      description: "Как вызвать физиотерапевта на дом в Тбилиси, что подготовить к первому визиту и как проходит оценка. Запись по телефону или через WhatsApp.",
    },
  },
  en: {
    logoAlt: "HomeRehab — physiotherapy and rehabilitation at home in Tbilisi",
    home: {
      title: "Physiotherapist Home Visits in Tbilisi | HomeRehab",
      description: "A physiotherapist or rehabilitation specialist comes to your home in Tbilisi: after a stroke, surgery or injury. Free consultation, Mon–Sat 09:00–19:00.",
    },
    visit: {
      title: "Your First Home Physiotherapy Visit: What to Expect | HomeRehab",
      description: "Find out what to prepare, what your first home physiotherapy visit in Tbilisi includes, and how to book with HomeRehab by phone or WhatsApp.",
    },
  },
} satisfies Record<SiteLocale, Record<LandingPage, { title: string; description: string }> & { logoAlt: string }>;

/** Blog index path, or a post's path when a slug is given: /blog/x, /ru/blog/x, /en/blog/x. */
export function blogPath(locale: SiteLocale, slug?: string) {
  const base = locale === "ka" ? "/blog" : `/${locale}/blog`;
  return slug ? `${base}/${slug}` : base;
}

export function landingUrl(locale: SiteLocale, page: LandingPage) {
  const path = landingPaths[page][locale];
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export function logoAlt(locale: SiteLocale) {
  return copy[locale].logoAlt;
}

export function landingCopy(locale: SiteLocale, page: LandingPage) {
  return copy[locale][page];
}

export function landingMetadata(locale: SiteLocale, page: LandingPage): Metadata {
  const { title, description } = landingCopy(locale, page);
  const url = landingUrl(locale, page);

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(siteLocales.map((language) => [language, landingUrl(language, page)])),
    },
    openGraph: {
      type: page === "home" ? "website" : "article",
      locale: { ka: "ka_GE", ru: "ru_RU", en: "en_US" }[locale],
      url,
      siteName: "HomeRehab",
      title,
      description,
      images: [{ url: "/cover.jpg", width: 1600, height: 876, alt: logoAlt(locale) }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/cover.jpg"] },
  };
}
