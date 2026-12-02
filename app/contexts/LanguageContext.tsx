"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Translations } from "../lib/home-translations";
import type { SiteLocale } from "../lib/locales";

interface LanguageContextType {
  siteLocale: SiteLocale;
  t: (key: string) => string;
  tList: <T>(key: string) => T[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
  children,
  locale,
  translations,
}: {
  children: ReactNode;
  locale: SiteLocale;
  translations: Translations;
}) {
  function resolve(key: string): unknown {
    return key.split(".").reduce<unknown>((value, part) =>
      value && typeof value === "object" ? (value as Record<string, unknown>)[part] : undefined,
    translations);
  }

  function t(key: string): string {
    const value = resolve(key);
    return typeof value === "string" ? value : key;
  }

  function tList<T>(key: string): T[] {
    const value = resolve(key);
    return Array.isArray(value) ? (value as T[]) : [];
  }

  return (
    <LanguageContext.Provider value={{ siteLocale: locale, t, tList }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
