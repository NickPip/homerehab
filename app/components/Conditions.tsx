"use client";

import Link from "next/link";
import { rehabilitationPageForCondition, rehabilitationPath } from "../lib/rehabilitation";
import { CONDITION_GROUPS, type ConditionGroup } from "../lib/home-translations";
import { PHONE_E164 } from "../lib/site";
import { trackCallClick } from "../lib/analytics";
import { useLanguage } from "../contexts/LanguageContext";
import { m } from "motion/react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { buttonClass } from "./ui/button";
import { ArrowRight, Baby, Bone, Brain, HeartHandshake, MessageCircleQuestion, Phone, Stethoscope } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ConditionItem = { group: ConditionGroup; title: string; description: string };

const groupIcons: Record<ConditionGroup, LucideIcon> = {
  neuro: Brain,
  surgery: Stethoscope,
  spine: Bone,
  kids: Baby,
  older: HeartHandshake,
};

/**
 * Conditions treated, one h3 per diagnosis. Patients search by their diagnosis rather than by the
 * name of a therapy, so this section is what makes queries like "ინსულტის შემდეგ რეაბილიტაცია
 * სახლში" matchable at all.
 *
 * Layout follows the "conditions we treat" pages of established home-physio providers and
 * health.gov's Health Literacy Online guidance, not the card grid used for Services:
 * - Diagnoses are text of the same shape, so they read as a list (title, description, divider),
 *   not as cards. Cards suit mixed content; a list is quicker to scan top to bottom.
 * - A few plain group headings, on the left from laptop width, with a row of jump links on top
 *   so a visitor goes straight to their group ("children", "after surgery"…).
 * - A row with its own page is clickable as a whole through one link and ends in an arrow.
 * - The section ends with a "not listed?" block and a next step instead of a dead end.
 */
export default function Conditions() {
  const { siteLocale, t, tList } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const items = tList<ConditionItem>("conditions.items");
  const groups = CONDITION_GROUPS.map((group) => ({
    group,
    items: items.filter((item) => item.group === group),
  })).filter(({ items }) => items.length > 0);

  const reveal = (delay = 0) => ({
    initial: prefersReducedMotion ? { y: 0 } : { y: 20 },
    whileInView: prefersReducedMotion ? {} : { y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 0.4, delay },
  });

  return (
    <section id="conditions" className="bg-white py-20 sm:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <m.div className="text-center mb-8 sm:mb-10" {...reveal()}>
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#2C6B8E]/10 text-[#2C6B8E] rounded-full text-sm font-semibold mb-4">
            <Stethoscope className="w-4 h-4" aria-hidden="true" />
            {t("conditions.badge")}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t("conditions.title")}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            {t("conditions.subtitle")}
          </p>
        </m.div>

        {/* Jump links: the visitor picks their group instead of reading every row. */}
        <nav aria-label={t("conditions.title")} className="mb-10 sm:mb-14">
          <ul className="flex flex-wrap justify-center gap-2">
            {groups.map(({ group }) => {
              const Icon = groupIcons[group];
              return (
                <li key={group}>
                  <a
                    href={`#conditions-${group}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-[15px] font-medium text-gray-800 shadow-sm transition-colors hover:border-[#4A9D5F]/50 hover:bg-[#4A9D5F]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6B8E] focus-visible:ring-offset-2"
                  >
                    <Icon className="h-4 w-4 text-[#227243]" aria-hidden="true" />
                    {t(`conditions.groups.${group}`)}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {groups.map(({ group, items: groupItems }) => {
            const Icon = groupIcons[group];
            const headingId = `conditions-${group}-title`;

            return (
              <div
                key={group}
                id={`conditions-${group}`}
                role="group"
                aria-labelledby={headingId}
                className="grid gap-4 py-8 sm:py-10 lg:grid-cols-[17rem_1fr] lg:gap-12"
              >
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#4A9D5F]/10 text-[#227243]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <p id={headingId} className="text-xl font-bold leading-snug text-gray-900">
                      {t(`conditions.groups.${group}`)}
                    </p>
                  </div>
                </div>

                <ul className="divide-y divide-gray-100">
                  {groupItems.map((item) => {
                    const page = rehabilitationPageForCondition(siteLocale, item.title);

                    return (
                      <li
                        key={item.title}
                        className={`relative -mx-3 rounded-xl px-3 py-5 first:pt-2 sm:first:pt-3 ${
                          page ? "transition-colors hover:bg-gray-50 focus-within:bg-gray-50" : ""
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className="min-w-0 flex-1">
                            <h3 className="mb-1.5 text-lg font-bold leading-snug text-gray-900">
                              {page ? (
                                <Link
                                  href={rehabilitationPath(page.slug, siteLocale)}
                                  className="hover:text-[#2C6B8E] focus-visible:outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-[#2C6B8E]"
                                >
                                  {item.title}
                                </Link>
                              ) : (
                                item.title
                              )}
                            </h3>
                            <p className="text-base leading-relaxed text-gray-600">{item.description}</p>
                            {page && (
                              <p className="mt-2 text-base font-semibold text-[#2C6B8E]" aria-hidden="true">
                                {t("conditions.detailLink")}
                              </p>
                            )}
                          </div>
                          {page && (
                            <ArrowRight className="mt-1 h-5 w-5 flex-shrink-0 text-[#2C6B8E]" aria-hidden="true" />
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <m.div
          className="mt-12 sm:mt-14 flex flex-col gap-5 rounded-2xl bg-[#2C6B8E]/[0.06] p-6 sm:p-8 md:flex-row md:items-center md:justify-between"
          {...reveal()}
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white text-[#2C6B8E] shadow-sm">
              <MessageCircleQuestion className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg sm:text-xl font-bold text-gray-900 mb-1">{t("conditions.notListed.title")}</p>
              <p className="text-base text-gray-600 leading-relaxed max-w-xl">{t("conditions.notListed.text")}</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-shrink-0">
            <a
              href={`tel:${PHONE_E164}`}
              onClick={() => trackCallClick("conditions")}
              className={buttonClass("primary", "md")}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {t("hero.callButton")}
            </a>
            <a href="#callback" className={buttonClass("secondary", "md")}>
              {t("services.requestVisit")}
            </a>
          </div>
        </m.div>
      </div>
    </section>
  );
}
