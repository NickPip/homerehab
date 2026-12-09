"use client";

import { Phone, Menu, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { trackCallClick } from "../lib/analytics";
import { PHONE_DISPLAY, PHONE_E164 } from "../lib/site";
import { m, AnimatePresence } from "motion/react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useActiveSection } from "../hooks/useActiveSection";
import Image from "next/image";
import LanguageSwitcher from "./LanguageSwitcher";
import { blogPath, landingPaths, logoAlt, type SiteLocale } from "../lib/locales";
import { useRef, useState } from "react";

export default function Header({
  onHomePage = true,
  languageLinks,
}: {
  onHomePage?: boolean;
  /** Where the language switcher should send each language, e.g. the same blog post translated. */
  languageLinks?: Partial<Record<SiteLocale, string>>;
}) {
  const { t, siteLocale } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const visibleSection = useActiveSection();
  const activeSection = onHomePage ? visibleSection : null;
  const homePath = onHomePage ? "" : landingPaths.home[siteLocale];

  return (
    <m.header
      className={`${onHomePage ? "fixed" : "sticky"} top-0 left-0 right-0 z-50 flex max-h-[100dvh] flex-col bg-white shadow-sm`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileMenuOpen) {
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
      initial={
        prefersReducedMotion ? { y: 0 } : { y: -10 }
      }
      animate={{ y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.5,
        ease: "easeOut",
      }}
    >
      <div className="mx-auto w-full max-w-7xl shrink-0 px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between lg:px-12">
        {/* Logo/Brand - clickable to scroll to hero */}
        <m.a
          href={homePath + "#home"}
          className="flex items-center z-50"
          initial={prefersReducedMotion ? { y: 0 } : { y: 12 }}
          animate={{ y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: prefersReducedMotion ? 0 : 0.1,
            ease: "easeOut",
          }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <Image
            src="/logo.png"
            alt={logoAlt(siteLocale)}
            width={540}
            height={229}
            className="h-8 sm:h-12 md:h-14 w-auto object-contain"
            sizes="(min-width: 768px) 132px, 94px"
          />
        </m.a>

        {/* Desktop Navigation Menu - centered */}
        <m.nav
          className="hidden lg:flex flex-1 items-center justify-center gap-2.5 xl:gap-7 px-3"
          initial={prefersReducedMotion ? { y: 0 } : { y: 12 }}
          animate={{ y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: prefersReducedMotion ? 0 : 0.15,
            ease: "easeOut",
          }}
        >
          <a
            href={homePath + "#home"}
            className={`relative whitespace-nowrap text-sm font-medium transition-colors ${
              activeSection === "home"
                ? "text-[#2C6B8E]"
                : "text-gray-700 hover:text-[#2C6B8E]"
            }`}
          >
            {t("nav.home")}
            {activeSection === "home" && (
              <m.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A9D5F]"
                layoutId="activeSection"
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30,
                }}
              />
            )}
          </a>
          <a
            href={homePath + "#services"}
            className={`relative whitespace-nowrap text-sm font-medium transition-colors ${
              activeSection === "services"
                ? "text-[#2C6B8E]"
                : "text-gray-700 hover:text-[#2C6B8E]"
            }`}
          >
            {t("nav.services")}
            {activeSection === "services" && (
              <m.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A9D5F]"
                layoutId="activeSection"
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30,
                }}
              />
            )}
          </a>
          <a
            href={homePath + "#specialist"}
            className={`relative whitespace-nowrap text-sm font-medium transition-colors ${
              activeSection === "specialist"
                ? "text-[#2C6B8E]"
                : "text-gray-700 hover:text-[#2C6B8E]"
            }`}
          >
            {t("nav.specialist")}
            {activeSection === "specialist" && (
              <m.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A9D5F]"
                layoutId="activeSection"
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30,
                }}
              />
            )}
          </a>
          <a
            href={homePath + "#why-us"}
            className={`relative whitespace-nowrap text-sm font-medium transition-colors ${
              activeSection === "why-us"
                ? "text-[#2C6B8E]"
                : "text-gray-700 hover:text-[#2C6B8E]"
            }`}
          >
            {t("nav.whyUs")}
            {activeSection === "why-us" && (
              <m.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A9D5F]"
                layoutId="activeSection"
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30,
                }}
              />
            )}
          </a>
          <a
            href={homePath + "#coverage"}
            className={`relative hidden whitespace-nowrap xl:inline-block text-sm font-medium transition-colors ${
              activeSection === "coverage"
                ? "text-[#2C6B8E]"
                : "text-gray-700 hover:text-[#2C6B8E]"
            }`}
          >
            {t("nav.coverage")}
            {activeSection === "coverage" && (
              <m.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A9D5F]"
                layoutId="activeSection"
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30,
                }}
              />
            )}
          </a>
          <a
            href={homePath + "#faq"}
            className={`relative hidden whitespace-nowrap xl:inline-block text-sm font-medium transition-colors ${
              activeSection === "faq"
                ? "text-[#2C6B8E]"
                : "text-gray-700 hover:text-[#2C6B8E]"
            }`}
          >
            {t("nav.faq")}
            {activeSection === "faq" && (
              <m.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A9D5F]"
                layoutId="activeSection"
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30,
                }}
              />
            )}
          </a>
          <a
            href={blogPath(siteLocale)}
            className="relative whitespace-nowrap text-sm font-medium text-gray-700 transition-colors hover:text-[#2C6B8E]"
          >
            {t("nav.blog")}
          </a>
          <a
            href={homePath + "#contact"}
            className={`relative whitespace-nowrap text-sm font-medium transition-colors ${
              activeSection === "contact"
                ? "text-[#2C6B8E]"
                : "text-gray-700 hover:text-[#2C6B8E]"
            }`}
          >
            {t("nav.contact")}
            {activeSection === "contact" && (
              <m.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A9D5F]"
                layoutId="activeSection"
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30,
                }}
              />
            )}
          </a>
        </m.nav>

        {/* Right side actions */}
        <m.div
          className="flex items-center gap-1 sm:gap-2 z-50"
          initial={prefersReducedMotion ? { y: 0 } : { y: 12 }}
          animate={{ y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: prefersReducedMotion ? 0 : 0.2,
            ease: "easeOut",
          }}
        >
          <LanguageSwitcher locale={siteLocale} page="home" hrefs={languageLinks} />

          {/* Phone Number - always visible */}
          <a
            href={`tel:${PHONE_E164}`}
            onClick={() => trackCallClick("header")}
            aria-label={`${t("contactChannels.call")} ${PHONE_DISPLAY}`}
            className="flex items-center gap-1.5 sm:gap-2 bg-[#227243] text-white px-2 sm:px-4 py-2 sm:py-2.5 rounded-lg hover:bg-[#1b6038] active:bg-[#174f30] transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#227243] focus:ring-offset-2 text-sm sm:text-base"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" aria-hidden="true" />
            <span className="hidden xs:inline font-medium text-xs sm:text-sm">{PHONE_DISPLAY}</span>
            <span className="xs:hidden font-medium">{t("hero.callButton")}</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 text-gray-700 hover:text-[#2C6B8E] transition-colors"
            aria-label={siteLocale === "ru" ? "Меню навигации" : "Toggle menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </m.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden min-h-0 overflow-y-auto border-t border-gray-200 bg-white"
          >
            <nav className="px-4 py-6 space-y-1">
              <a
                href={homePath + "#home"}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 px-2 rounded-lg transition-colors font-medium text-base border-b border-gray-100 ${
                  activeSection === "home"
                    ? "text-[#2C6B8E] bg-[#2C6B8E]/5"
                    : "text-gray-700 hover:text-[#2C6B8E] hover:bg-gray-50"
                }`}
              >
                {t("nav.home")}
              </a>
              <a
                href={homePath + "#services"}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 px-2 rounded-lg transition-colors font-medium text-base border-b border-gray-100 ${
                  activeSection === "services"
                    ? "text-[#2C6B8E] bg-[#2C6B8E]/5"
                    : "text-gray-700 hover:text-[#2C6B8E] hover:bg-gray-50"
                }`}
              >
                {t("nav.services")}
              </a>
              <a
                href={homePath + "#specialist"}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 px-2 rounded-lg transition-colors font-medium text-base border-b border-gray-100 ${
                  activeSection === "specialist"
                    ? "text-[#2C6B8E] bg-[#2C6B8E]/5"
                    : "text-gray-700 hover:text-[#2C6B8E] hover:bg-gray-50"
                }`}
              >
                {t("nav.specialist")}
              </a>
              <a
                href={homePath + "#why-us"}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 px-2 rounded-lg transition-colors font-medium text-base border-b border-gray-100 ${
                  activeSection === "why-us"
                    ? "text-[#2C6B8E] bg-[#2C6B8E]/5"
                    : "text-gray-700 hover:text-[#2C6B8E] hover:bg-gray-50"
                }`}
              >
                {t("nav.whyUs")}
              </a>
              <a
                href={homePath + "#coverage"}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 px-2 rounded-lg transition-colors font-medium text-base border-b border-gray-100 ${
                  activeSection === "coverage"
                    ? "text-[#2C6B8E] bg-[#2C6B8E]/5"
                    : "text-gray-700 hover:text-[#2C6B8E] hover:bg-gray-50"
                }`}
              >
                {t("nav.coverage")}
              </a>
              <a
                href={homePath + "#faq"}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 px-2 rounded-lg transition-colors font-medium text-base border-b border-gray-100 ${
                  activeSection === "faq"
                    ? "text-[#2C6B8E] bg-[#2C6B8E]/5"
                    : "text-gray-700 hover:text-[#2C6B8E] hover:bg-gray-50"
                }`}
              >
                {t("nav.faq")}
              </a>
              <a
                href={blogPath(siteLocale)}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-2 rounded-lg transition-colors font-medium text-base border-b border-gray-100 text-gray-700 hover:text-[#2C6B8E] hover:bg-gray-50"
              >
                {t("nav.blog")}
              </a>
              <a
                href={homePath + "#contact"}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 px-2 rounded-lg transition-colors font-medium text-base border-b border-gray-100 ${
                  activeSection === "contact"
                    ? "text-[#2C6B8E] bg-[#2C6B8E]/5"
                    : "text-gray-700 hover:text-[#2C6B8E] hover:bg-gray-50"
                }`}
              >
                {t("nav.contact")}
              </a>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
}
