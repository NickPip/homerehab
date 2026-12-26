import "server-only";
import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import type { Category, Media, Post, User } from "../../payload-types";
import { blogPath, siteLocales, type SiteLocale } from "./locales";
import { homeTranslations, type Translations } from "./home-translations";
import { russianHome } from "./home-ru";
import { SITE_URL } from "./site";

export type { Post, Category };

const payload = () => getPayload({ config });

/**
 * Published posts that have a title in this language. Content is not copied between languages
 * (fallback is off), so a Georgian-only post simply doesn't appear on /ru/blog or /en/blog.
 */
export const listPosts = cache(async (locale: SiteLocale) => {
  const { docs } = await (await payload()).find({
    collection: "posts",
    locale,
    fallbackLocale: false,
    where: { and: [{ _status: { equals: "published" } }, { title: { exists: true } }] },
    sort: "-publishedAt",
    depth: 1,
    limit: 100,
  });
  return docs;
});

export const getPost = cache(async (locale: SiteLocale, slug: string) => {
  const { docs } = await (await payload()).find({
    collection: "posts",
    locale,
    fallbackLocale: false,
    where: {
      and: [
        { slug: { equals: slug } },
        { _status: { equals: "published" } },
        { title: { exists: true } },
      ],
    },
    depth: 1,
    limit: 1,
  });
  return docs[0] ?? null;
});

/** Languages a post is published in, for hreflang links and the language switcher. */
export const postLanguages = cache(async (slug: string) => {
  const found = await Promise.all(
    siteLocales.map(async (locale) => ((await getPost(locale, slug)) ? locale : null)),
  );
  return found.filter((locale): locale is SiteLocale => locale !== null);
});

/** Up to three other posts, preferring ones that share a category with this one. */
export async function relatedPosts(locale: SiteLocale, post: Post) {
  const mine = new Set(categoriesOf(post).map((c) => c.id));
  const others = (await listPosts(locale)).filter((p) => p.id !== post.id);
  const score = (p: Post) => categoriesOf(p).filter((c) => mine.has(c.id)).length;
  return [...others].sort((a, b) => score(b) - score(a)).slice(0, 3);
}

export function translationsFor(locale: SiteLocale): Translations {
  return locale === "ru" ? russianHome : homeTranslations[locale];
}

export function mediaOf(value: Post["heroImage"]): Media | null {
  return value && typeof value === "object" ? value : null;
}

export function authorOf(value: Post["author"]): User | null {
  return value && typeof value === "object" ? value : null;
}

export function categoriesOf(post: Post): Category[] {
  return (post.categories ?? []).filter((c): c is Category => typeof c === "object" && c !== null && Boolean(c.title));
}

export function postUrl(locale: SiteLocale, slug: string) {
  return `${SITE_URL}${blogPath(locale, slug)}`;
}

export function initialsOf(name?: string | null) {
  return (name ?? "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    // Georgian has no lowercase/uppercase pair in everyday text (toUpperCase would give Mtavruli).
    .map((part) => (/[\u10A0-\u10FF]/.test(part[0]) ? part[0] : part[0].toUpperCase()))
    .join("");
}

export function formatDate(iso: string, locale: SiteLocale) {
  return new Date(iso).toLocaleDateString(blogCopy[locale].dateLocale, { dateStyle: "long" });
}

export const blogCopy = {
  ka: {
    title: "ბლოგი — რეაბილიტაცია და ფიზიოთერაპია | HomeRehab",
    heading: "ბლოგი",
    eyebrow: "HomeRehab-ის ბლოგი",
    intro: "პრაქტიკული რჩევები რეაბილიტაციაზე, ფიზიოთერაპიასა და სახლში ვარჯიშზე — HomeRehab-ის სპეციალისტებისგან.",
    description: "სტატიები რეაბილიტაციაზე, ფიზიოთერაპიასა და სახლში ვარჯიშზე HomeRehab-ის სპეციალისტებისგან.",
    trust: "ყველა სტატიას ფიზიოთერაპევტი ამოწმებს",
    all: "ყველა",
    latest: "ახალი სტატია",
    more: "სხვა სტატიები",
    empty: "სტატიები მალე დაემატება.",
    readMore: "წაიკითხეთ",
    back: "ბლოგი",
    minRead: (n: number) => `${n} წთ კითხვა`,
    by: "ავტორი",
    reviewedBy: "გადაამოწმა",
    reviewedBadge: "სპეციალისტის მიერ გადამოწმებული",
    reviewedByDoctors: "გადამოწმებულია HomeRehab-ის ექიმების მიერ",
    updated: "განახლდა",
    toc: "ამ სტატიაში",
    share: "გაზიარება",
    copyLink: "ბმულის კოპირება",
    copied: "დაკოპირდა",
    aboutAuthor: "სტატია მოამზადა",
    disclaimerTitle: "მნიშვნელოვანია",
    disclaimer:
      "სტატია საინფორმაციო ხასიათისაა და არ ცვლის ექიმის კონსულტაციას. მკურნალობის დაწყებამდე მიმართეთ თქვენს ექიმს.",
    ctaTitle: "გსურთ ფიზიოთერაპევტის ვიზიტი სახლში?",
    ctaText: "მოგვწერეთ ან დაგვირეკეთ — ვიზიტის დროსა და ღირებულებას წინასწარ შეგითანხმებთ.",
    ctaCall: "დარეკვა",
    ctaWhatsApp: "WhatsApp",
    related: "მსგავსი სტატიები",
    dateLocale: "ka-GE",
    breadcrumb: "გვერდის მდებარეობა",
    home: "მთავარი",
  },
  ru: {
    title: "Блог о реабилитации и физиотерапии | HomeRehab",
    heading: "Блог",
    eyebrow: "Блог HomeRehab",
    intro: "Практические советы о реабилитации, физиотерапии и упражнениях дома — от специалистов HomeRehab.",
    description: "Статьи о реабилитации, физиотерапии и упражнениях дома от специалистов HomeRehab в Тбилиси.",
    trust: "Каждую статью проверяет физиотерапевт",
    all: "Все",
    latest: "Новая статья",
    more: "Другие статьи",
    empty: "Статьи скоро появятся.",
    readMore: "Читать",
    back: "Блог",
    minRead: (n: number) => `${n} мин чтения`,
    by: "Автор",
    reviewedBy: "Проверил",
    reviewedBadge: "Проверено специалистом",
    reviewedByDoctors: "Проверено врачами HomeRehab",
    updated: "Обновлено",
    toc: "В этой статье",
    share: "Поделиться",
    copyLink: "Скопировать ссылку",
    copied: "Скопировано",
    aboutAuthor: "Статью подготовил",
    disclaimerTitle: "Важно",
    disclaimer:
      "Статья носит информационный характер и не заменяет консультацию врача. Перед началом лечения обратитесь к своему врачу.",
    ctaTitle: "Нужен визит физиотерапевта на дом?",
    ctaText: "Напишите или позвоните нам — время и стоимость визита согласуем заранее.",
    ctaCall: "Позвонить",
    ctaWhatsApp: "WhatsApp",
    related: "Похожие статьи",
    dateLocale: "ru-RU",
    breadcrumb: "Навигация",
    home: "Главная",
  },
  en: {
    title: "Blog — Rehabilitation and Physiotherapy | HomeRehab",
    heading: "Blog",
    eyebrow: "The HomeRehab blog",
    intro: "Practical advice on rehabilitation, physiotherapy and exercising at home, from HomeRehab's specialists.",
    description: "Articles on rehabilitation, physiotherapy and exercising at home from HomeRehab's specialists in Tbilisi.",
    trust: "Every article is reviewed by a physiotherapist",
    all: "All",
    latest: "Latest article",
    more: "More articles",
    empty: "Articles are coming soon.",
    readMore: "Read",
    back: "Blog",
    minRead: (n: number) => `${n} min read`,
    by: "By",
    reviewedBy: "Reviewed by",
    reviewedBadge: "Reviewed by a specialist",
    reviewedByDoctors: "Reviewed by HomeRehab doctors",
    updated: "Updated",
    toc: "In this article",
    share: "Share",
    copyLink: "Copy link",
    copied: "Copied",
    aboutAuthor: "Written by",
    disclaimerTitle: "Important",
    disclaimer:
      "This article is for general information and does not replace a doctor's advice. Talk to your doctor before starting treatment.",
    ctaTitle: "Would you like a physiotherapist to visit you at home?",
    ctaText: "Message or call us — we agree the visit time and price before booking.",
    ctaCall: "Call",
    ctaWhatsApp: "WhatsApp",
    related: "Related articles",
    dateLocale: "en-GB",
    breadcrumb: "Breadcrumb",
    home: "Home",
  },
} satisfies Record<SiteLocale, Record<string, string | ((n: number) => string)>>;
