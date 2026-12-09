"use client";

import { Phone, Menu, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { trackCallClick } from "../lib/analytics";
import { PHONE_DISPLAY, PHONE_E164 } from "../lib/site";
import { m, AnimatePresence } from "motion/react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useActiveSection, NAV_SECTIONS, type NavSection } from "../hooks/useActiveSection";
import Image from "next/image";
import LanguageSwitcher from "./LanguageSwitcher";
import ContactChannels from "./ContactChannels";
import { blogPath, landingPaths, logoAlt, type SiteLocale } from "../lib/locales";
import { useEffect, useRef, useState } from "react";

const sectionLabels: Record<NavSection, string> = {
  services: "nav.services",
  specialist: "nav.specialist",
  coverage: "nav.coverage",
  faq: "nav.faq",
};

/** Past this many pixels the header shrinks; it grows back only near the top, so it can't flicker. */
const SHRINK_AT = 48;
const GROW_AT = 8;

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
  const [compact, setCompact] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const visibleSection = useActiveSection();
  const activeSection = onHomePage ? visibleSection : null;
  const homePath = onHomePage ? "" : landingPaths.home[siteLocale];

  useEffect(() => {
    const update = () =>
      setCompact((current) => (current ? window.scrollY > GROW_AT : window.scrollY > SHRINK_AT));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  const links = [
    ...NAV_SECTIONS.map((section) => ({
      key: section,
      href: `${homePath}#${section}`,
      label: t(sectionLabels[section]),
      active: activeSection === section,
    })),
    { key: "blog", href: blogPath(siteLocale), label: t("nav.blog"), active: false },
  ];

  return (
    <>
      {/* Dims the page under the open mobile menu; tapping it closes the menu. */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={closeMenu}
          />
        )}
      </AnimatePresence>

      <m.header
        className={`${onHomePage ? "fixed" : "sticky"} top-0 left-0 right-0 z-50 flex max-h-[100dvh] flex-col bg-white transition-shadow duration-300 ${
          compact || mobileMenuOpen ? "shadow-md" : "shadow-sm"
        }`}
        onKeyDown={(event) => {
          if (event.key === "Escape" && mobileMenuOpen) {
            closeMenu();
            menuButtonRef.current?.focus();
          }
        }}
        initial={prefersReducedMotion ? { y: 0 } : { y: -10 }}
        animate={{ y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: "easeOut" }}
      >
        <div
          className={`mx-auto flex w-full max-w-7xl shrink-0 items-center justify-between gap-2 px-3 transition-[padding] duration-300 sm:px-6 lg:px-12 ${
            compact ? "py-2" : "py-3 sm:py-4"
          }`}
        >
          {/* Logo: also the way back to the top, so the menu needs no "Home" item */}
          <a href={homePath + "#home"} className="z-50 flex shrink-0 items-center" onClick={closeMenu}>
            <Image
              src="/logo.png"
              alt={logoAlt(siteLocale)}
              width={540}
              height={229}
              priority
              className={`w-auto object-contain transition-[height] duration-300 ${
                compact ? "h-9 sm:h-10" : "h-10 sm:h-12 md:h-14"
              }`}
              sizes="(min-width: 768px) 132px, 100px"
            />
          </a>

          {/* Desktop navigation */}
          <nav className="hidden flex-1 items-center justify-center gap-6 px-4 lg:flex xl:gap-9">
            {links.map((link) => (
              <a
                key={link.key}
                href={link.href}
                aria-current={link.active ? "location" : undefined}
                className={`relative whitespace-nowrap py-1.5 text-sm font-medium transition-colors xl:text-[15px] ${
                  link.active ? "text-[#2C6B8E]" : "text-gray-700 hover:text-[#2C6B8E]"
                }`}
              >
                {link.label}
                {link.active && (
                  <m.span
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-[#4A9D5F]"
                    layoutId="activeSection"
                    initial={false}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Right side: language, call (always visible), mobile menu toggle */}
          <div className="z-50 flex shrink-0 items-center gap-1.5 sm:gap-3">
            <LanguageSwitcher locale={siteLocale} page="home" hrefs={languageLinks} />

            <a
              href={`tel:${PHONE_E164}`}
              onClick={() => trackCallClick("header")}
              aria-label={`${t("contactChannels.call")} ${PHONE_DISPLAY}`}
              className="flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#227243] px-2.5 py-1.5 text-white shadow-sm transition-colors hover:bg-[#1b6038] focus:outline-none focus:ring-2 focus:ring-[#227243] focus:ring-offset-2 active:bg-[#174f30] sm:gap-2 sm:px-4"
            >
              <Phone className="h-4 w-4 flex-shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
              {/* The number itself from tablet width up: desktop visitors can't tap to call. */}
              {/* With the hours under it, so an evening visitor knows when someone answers. */}
              <span className="hidden flex-col leading-tight md:flex">
                <span className="whitespace-nowrap text-sm font-semibold">{PHONE_DISPLAY}</span>
                <span className="whitespace-nowrap text-[11px] font-medium text-white/80">
                  {t("footer.contact.hours")}
                </span>
              </span>
              {/* Below 360px only the icon fits next to the logo, languages and menu button. */}
              <span className="hidden text-xs font-medium min-[360px]:inline sm:text-sm md:hidden">
                {t("hero.callButton")}
              </span>
            </a>

            <button
              ref={menuButtonRef}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-gray-700 transition-colors hover:text-[#2C6B8E] sm:p-2 lg:hidden"
              aria-label={siteLocale === "ru" ? "Меню навигации" : "Toggle menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
              className="min-h-0 overflow-y-auto border-t border-gray-200 bg-white lg:hidden"
            >
              <nav className="space-y-1 px-4 pt-4">
                {links.map((link) => (
                  <a
                    key={link.key}
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={link.active ? "location" : undefined}
                    className={`block rounded-lg border-b border-gray-100 px-2 py-3 text-base font-medium transition-colors ${
                      link.active
                        ? "bg-[#2C6B8E]/5 text-[#2C6B8E]"
                        : "text-gray-700 hover:bg-gray-50 hover:text-[#2C6B8E]"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="px-4 pb-6 pt-5">
                {/* The call button is already in the header above, so the menu adds the messengers. */}
                <ContactChannels location="mobile_menu" showCall={false} />
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </m.header>
    </>
  );
}
