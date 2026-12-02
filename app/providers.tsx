"use client";

import { LanguageProvider, type Translations } from "./contexts/LanguageContext";
import MotionProvider from "./components/MotionProvider";

export function Providers({
  children,
  russianTranslations,
}: {
  children: React.ReactNode;
  russianTranslations?: Translations;
}) {
  return (
    <LanguageProvider russianTranslations={russianTranslations}>
      <MotionProvider>{children}</MotionProvider>
    </LanguageProvider>
  );
}
