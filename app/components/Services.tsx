"use client";

import { useLanguage } from "../contexts/LanguageContext";
import { trackCallClick } from "../lib/analytics";
import { PHONE_DISPLAY, PHONE_E164 } from "../lib/site";
import { m } from "motion/react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Activity, Bone, Brain, Hand, HeartPulse, Phone, Wind } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { buttonClass } from "./ui/button";

type ServiceKey = "orthopedic" | "postSurgery" | "neurological" | "manualTherapy" | "respiratory" | "seniors";

/**
 * Two brand tints only, alternating, instead of one rainbow gradient per card: established
 * home-physio sites (Luna, Medella) keep icons in the brand colour so the section reads as one
 * calm, clinical whole rather than a template.
 */
const services: Array<{ key: ServiceKey; icon: LucideIcon; tint: "green" | "blue" }> = [
  { key: "orthopedic", icon: Bone, tint: "green" },
  { key: "postSurgery", icon: Activity, tint: "blue" },
  { key: "neurological", icon: Brain, tint: "green" },
  { key: "manualTherapy", icon: Hand, tint: "blue" },
  { key: "respiratory", icon: Wind, tint: "green" },
  { key: "seniors", icon: HeartPulse, tint: "blue" },
];

const tints = {
  green: "bg-[#4A9D5F]/10 text-[#227243]",
  blue: "bg-[#2C6B8E]/10 text-[#2C6B8E]",
} as const;

/**
 * What we offer. Cards are information, not six copies of the same link: every card used to end
 * in "Request a visit" pointing at the same form, which only added noise. The section now has one
 * clear next step, the band at the bottom (call first, request a visit next to it), following the
 * site's button rules in `ui/button.ts`.
 */
export default function Services() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: prefersReducedMotion ? { y: 0 } : { y: 20 },
    whileInView: prefersReducedMotion ? {} : { y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.45, delay },
  });

  return (
    <section id="services" className="bg-gray-50 py-20 sm:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header: title on the left, intro on the right from laptop width. */}
        <m.div
          className="mb-10 sm:mb-14 grid gap-4 text-center lg:grid-cols-2 lg:items-end lg:gap-12 lg:text-left"
          {...reveal()}
        >
          <div>
            <span className="inline-block px-4 py-2 bg-[#4A9D5F]/10 text-[#227243] rounded-full text-sm font-semibold mb-4">
              {t("services.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900">
              {t("services.title")}
            </h2>
          </div>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-gray-600 lg:mx-0 lg:pb-2">
            {t("services.subtitle")}
          </p>
        </m.div>

        <ul className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ key, icon: Icon, tint }, index) => (
            <m.li
              key={key}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-7"
              {...reveal(Math.min(index, 5) * 0.05)}
            >
              {/* Icon beside the title on phones (shorter cards), above it from tablet width. */}
              <div className="mb-3 flex items-center gap-4 md:mb-2 md:block">
                <span
                  className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl md:mb-5 ${tints[tint]}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg sm:text-xl font-bold leading-snug text-gray-900">
                  {t(`services.${key}.title`)}
                </h3>
              </div>
              <p className="text-base leading-relaxed text-gray-600">{t(`services.${key}.description`)}</p>
            </m.li>
          ))}
        </ul>

        {/* One next step for the whole section. */}
        <m.div
          className="mt-6 sm:mt-8 flex flex-col gap-6 rounded-2xl border border-gray-200 border-l-4 border-l-[#4A9D5F] bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between"
          {...reveal()}
        >
          <div>
            <p className="mb-1.5 text-xl sm:text-2xl font-bold text-gray-900">{t("services.cta.title")}</p>
            <p className="max-w-xl text-base leading-relaxed text-gray-600">{t("services.cta.description")}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-shrink-0">
            <a
              href={`tel:${PHONE_E164}`}
              onClick={() => trackCallClick("services_cta")}
              aria-label={`${t("contactChannels.call")} ${PHONE_DISPLAY}`}
              className={buttonClass("primary", "lg", "whitespace-nowrap")}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              <span>{t("services.cta.button")}</span>
            </a>
            <a href="#callback" className={buttonClass("secondary", "lg", "whitespace-nowrap")}>
              {t("services.requestVisit")}
            </a>
          </div>
        </m.div>
      </div>
    </section>
  );
}
