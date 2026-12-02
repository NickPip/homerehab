import { landingPaths, type LandingPage, type SiteLocale } from "../lib/locales";

export default function LocaleLink({ locale, page }: { locale: SiteLocale; page: LandingPage }) {
  const target = locale === "ru" ? "ka" : "ru";
  return (
    <a
      href={landingPaths[page][target]}
      hrefLang={target}
      aria-label={target === "ru" ? "Русская версия" : "Грузинская версия"}
      lang="ru"
      className="inline-flex min-h-[44px] min-w-[40px] shrink-0 items-center justify-center rounded-lg px-2 text-sm font-semibold text-[#2C6B8E] hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-[#2C6B8E]"
    >
      {target.toUpperCase()}
    </a>
  );
}
