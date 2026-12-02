"use client";

import { LanguageProvider } from "./contexts/LanguageContext";
import type { Translations } from "./lib/home-translations";
import type { SiteLocale } from "./lib/locales";
import MotionProvider from "./components/MotionProvider";

export function Providers({
  children,
  locale,
  translations,
}: {
  children: React.ReactNode;
  locale: SiteLocale;
  translations: Translations;
}) {
  return (
    <LanguageProvider locale={locale} translations={translations}>
      <MotionProvider>{children}</MotionProvider>
    </LanguageProvider>
  );
}
