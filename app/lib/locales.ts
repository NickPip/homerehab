import type { Metadata } from "next";
import { SITE_URL } from "./site";

export type SiteLocale = "ka" | "ru";
export type LandingPage = "home" | "visit";

export const landingPaths = {
  home: { ka: "/", ru: "/ru" },
  visit: { ka: "/gamodzaxeba", ru: "/ru/gamodzaxeba" },
} as const;

const copy = {
  ka: {
    logoAlt: "HomeRehab — რეაბილიტაცია და ფიზიოთერაპია სახლში თბილისში",
    home: {
      title: "რეაბილიტაცია და ფიზიოთერაპია სახლში თბილისში | HomeRehab",
      description: "გაეცანით HomeRehab-ის რეაბილიტაციის სერვისებს სახლში და თბილისის დაფარვის ზონას. ვიზიტის დროსა და ღირებულებას დაჯავშნამდე შეგითანხმებთ.",
    },
    visit: {
      title: "ფიზიოთერაპევტის გამოძახება თბილისში — პირველი ვიზიტი | HomeRehab",
      description: "როგორ მიდის ფიზიოთერაპევტის ბინაზე გამოძახება თბილისში: ზარი, დროისა და რაიონის შეთანხმება, პირველი ვიზიტი, გეგმა და სეანსები. ორშ-შაბ 09:00-19:00.",
    },
  },
  ru: {
    logoAlt: "HomeRehab — физиотерапия и реабилитация на дому в Тбилиси",
    home: {
      title: "Физиотерапия и реабилитация на дому в Тбилиси | HomeRehab",
      description: "HomeRehab проводит физиотерапию и реабилитацию на дому в Тбилиси. Узнайте о программах и районах выезда. Стоимость и время согласуем до записи.",
    },
    visit: {
      title: "Физиотерапевт на дом в Тбилиси — первый визит | HomeRehab",
      description: "Как вызвать физиотерапевта на дом в Тбилиси, что подготовить к первому визиту и как проходит оценка. Запись по телефону или через WhatsApp.",
    },
  },
} satisfies Record<SiteLocale, Record<LandingPage, { title: string; description: string }> & { logoAlt: string }>;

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
      languages: { ka: landingUrl("ka", page), ru: landingUrl("ru", page) },
    },
    openGraph: {
      type: page === "home" ? "website" : "article",
      locale: locale === "ru" ? "ru_RU" : "ka_GE",
      url,
      siteName: "HomeRehab",
      title,
      description,
      images: [{ url: "/cover.jpg", width: 1600, height: 876, alt: logoAlt(locale) }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/cover.jpg"] },
  };
}
