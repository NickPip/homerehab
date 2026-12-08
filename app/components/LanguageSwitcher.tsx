import { landingPaths, siteLocales, type LandingPage, type SiteLocale } from "../lib/locales";

const languageNames = { ka: "ქართული", ru: "Русский", en: "English" };
const navigationLabels = { ka: "ენის არჩევა", ru: "Выбор языка", en: "Choose language" };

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
    <nav aria-label={navigationLabels[locale]} className="flex shrink-0 items-center">
      {siteLocales.filter((language) => language !== locale).map((language) => (
        <a
          key={language}
          href={hrefs?.[language] ?? landingPaths[page][language]}
          hrefLang={language}
          lang={language}
          aria-label={languageNames[language]}
          className="inline-flex min-h-[44px] min-w-[30px] items-center justify-center rounded-lg px-1 text-sm font-semibold text-[#2C6B8E] hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-[#2C6B8E] sm:min-w-[36px]"
        >
          {language.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
