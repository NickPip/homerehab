"use client";

import { LanguageProvider } from "./contexts/LanguageContext";
import type { Translations } from "./lib/home-translations";
import type { SiteLocale } from "./lib/locales";
import MotionProvider from "./components/MotionProvider";
import { useEffect } from "react";
import { captureVisitSource } from "./lib/visit-source";

export function Providers({
  children,
  locale,
  translations,
}: {
  children: React.ReactNode;
  locale: SiteLocale;
  translations: Translations;
}) {
  useEffect(captureVisitSource, []);
  return (
    <LanguageProvider locale={locale} translations={translations}>
      <MotionProvider>{children}</MotionProvider>
    </LanguageProvider>
  );
}
