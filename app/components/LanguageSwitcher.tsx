import { landingPaths, siteLocales, type LandingPage, type SiteLocale } from "../lib/locales";

const languageNames = { ka: "ქართული", ru: "Русский", en: "English" };
/** Short labels in each language's own script: speakers recognise their language faster than an ISO code. */
const shortNames = { ka: "ქარ", ru: "Рус", en: "Eng" };
const navigationLabels = { ka: "ენის არჩევა", ru: "Выбор языка", en: "Choose language" };

/**
 * All three languages stay visible, the current one highlighted and not a link: one tap to switch,
 * and visitors can always see which language they are reading.
 */
export default function LanguageSwitcher({
  locale,
  page,
  hrefs,
}: {
  locale: SiteLocale;
  page: LandingPage;
  hrefs?: Partial<Record<SiteLocale, string>>;
}) {
  return (
    <nav
      aria-label={navigationLabels[locale]}
      className="flex shrink-0 items-center rounded-lg bg-gray-100 p-0.5"
    >
      {siteLocales.map((language) =>
        language === locale ? (
          <span
            key={language}
            lang={language}
            aria-current="true"
            title={languageNames[language]}
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md bg-white px-1.5 text-xs font-bold text-[#2C6B8E] shadow-sm sm:min-w-[42px] sm:text-sm"
          >
            <span aria-hidden="true">{shortNames[language]}</span>
            <span className="sr-only">{languageNames[language]}</span>
          </span>
        ) : (
          <a
            key={language}
            href={hrefs?.[language] ?? landingPaths[page][language]}
            hrefLang={language}
            lang={language}
            aria-label={languageNames[language]}
            title={languageNames[language]}
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md px-1.5 text-xs font-semibold text-gray-600 transition-colors hover:bg-white/70 hover:text-[#2C6B8E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6B8E] sm:min-w-[42px] sm:text-sm"
          >
            {shortNames[language]}
          </a>
        ),
      )}
    </nav>
  );
}
