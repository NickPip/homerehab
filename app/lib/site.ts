import type { SiteLocale } from "./locales";

/** Canonical origin of the production site. Used for metadata, sitemap, robots and JSON-LD. */
export const SITE_URL = "https://www.homerehab.ge";

/**
 * Whether search engines may index this deployment. Only the live site: Vercel sets VERCEL_ENV to
 * "production" for main, and "preview" for staging and feature branches, which must stay out of
 * Google (they would compete with homerehab.ge as duplicate content). A production server outside
 * Vercel (e.g. the Docker image) opts in with ALLOW_INDEXING=true.
 */
export const IS_INDEXABLE =
  process.env.VERCEL_ENV === "production" || process.env.ALLOW_INDEXING === "true";

/**
 * TOP.GE site ID (the number in the counter code TOP.GE gives after registration, and in
 * www.top.ge/stat/<id>). Public by construction: it is printed in the page's HTML. The counter is
 * left out while this is empty, so nothing half-working ships before the site is registered.
 * Set it here once TOP.GE has given the ID (NEXT_PUBLIC_TOP_GE_SITE_ID works too).
 */
export const TOP_GE_SITE_ID = process.env.NEXT_PUBLIC_TOP_GE_SITE_ID || "";

/** Business phone in E.164, for tel: links and structured data. */
export const PHONE_E164 = "+995591314222";

/** Business phone formatted for display. */
export const PHONE_DISPLAY = "+995 591 31 42 22";

/** Opening line prefilled into the messenger apps so the patient only has to press send. */
const FIRST_MESSAGE = "გამარჯობა, მაინტერესებს რეაბილიტაცია სახლში";

/** WhatsApp click-to-chat link. wa.me expects the number without "+" or separators. */
/** Bare wa.me endpoint, for callers that compose their own message body. */
export const WHATSAPP_BASE_URL = `https://wa.me/${PHONE_E164.replace("+", "")}`;

/** Viber deep link. Viber is the most widely used messenger in Georgia after WhatsApp. */
export const VIBER_URL = `viber://chat?number=${encodeURIComponent(PHONE_E164)}`;

/**
 * Tbilisi districts served. Shared by the visible Coverage section and the schema.org areaServed
 * list so the two never disagree. Georgian names, since that is what patients search with.
 */
export const TBILISI_DISTRICTS = [
  "ვაკე",
  "საბურთალო",
  "მთაწმინდა",
  "ისანი",
  "სამგორი",
  "გლდანი",
  "ნაძალადევი",
  "დიდუბე",
  "ჩუღურეთი",
  "კრწანისი",
  "დიდი დიღომი",
  "ვარკეთილი",
] as const;

/**
 * Google Business Profile "write a review" short link (g.page/r/<id>/review). The review CTA is
 * hidden entirely while this is unset, so nothing broken ships before the listing exists.
 */
export const GBP_REVIEW_URL = process.env.NEXT_PUBLIC_GBP_REVIEW_URL ?? "";

const russianDistricts: Record<(typeof TBILISI_DISTRICTS)[number], string> = {
  ვაკე: "Ваке",
  საბურთალო: "Сабуртало",
  მთაწმინდა: "Мтацминда",
  ისანი: "Исани",
  სამგორი: "Самгори",
  გლდანი: "Глдани",
  ნაძალადევი: "Надзаладеви",
  დიდუბე: "Дидубе",
  ჩუღურეთი: "Чугурети",
  კრწანისი: "Крцаниси",
  "დიდი დიღომი": "Диди Дигоми",
  ვარკეთილი: "Варкетили",
};

const englishDistricts: Record<(typeof TBILISI_DISTRICTS)[number], string> = {
  ვაკე: "Vake",
  საბურთალო: "Saburtalo",
  მთაწმინდა: "Mtatsminda",
  ისანი: "Isani",
  სამგორი: "Samgori",
  გლდანი: "Gldani",
  ნაძალადევი: "Nadzaladevi",
  დიდუბე: "Didube",
  ჩუღურეთი: "Chughureti",
  კრწანისი: "Krtsanisi",
  "დიდი დიღომი": "Didi Digomi",
  ვარკეთილი: "Varketili",
};

const translatedDistrictNames = { en: englishDistricts, ru: russianDistricts };

export function districtNames(locale: SiteLocale) {
  if (locale === "ka") return TBILISI_DISTRICTS;
  return TBILISI_DISTRICTS.map((name) => translatedDistrictNames[locale][name]);
}

const chatOpeners: Record<SiteLocale, string> = {
  ka: FIRST_MESSAGE,
  en: "Hello! I'd like to ask about home physiotherapy in Tbilisi.",
  ru: "Здравствуйте! Хочу узнать о реабилитации на дому в Тбилиси.",
};

export function whatsAppUrl(locale: SiteLocale) {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(chatOpeners[locale])}`;
}
