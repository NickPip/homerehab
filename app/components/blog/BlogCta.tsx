import { MessageCircle, Phone } from "lucide-react";
import TrackedContactLink from "../TrackedContactLink";
import { blogCopy } from "../../lib/blog";
import type { SiteLocale } from "../../lib/locales";
import { PHONE_DISPLAY } from "../../lib/site";

/** Contact band at the end of blog pages. */
export default function BlogCta({ locale, location }: { locale: SiteLocale; location: string }) {
  const copy = blogCopy[locale];
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2C6B8E] to-[#1f5371] px-6 py-10 text-white sm:px-12 sm:py-14">
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5" aria-hidden="true" />
      <div className="absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-[#4A9D5F]/20" aria-hidden="true" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold leading-snug sm:text-3xl">{copy.ctaTitle}</h2>
          <p className="mt-3 text-white/80 sm:text-lg">{copy.ctaText}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <TrackedContactLink
            channel="phone"
            locale={locale}
            location={location}
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-white px-6 font-semibold text-[#2C6B8E] shadow-lg transition-colors hover:bg-slate-100"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {PHONE_DISPLAY}
          </TrackedContactLink>
          <TrackedContactLink
            channel="whatsapp"
            locale={locale}
            location={location}
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#227243] px-6 font-semibold text-white shadow-lg transition-colors hover:bg-[#1b6038]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {copy.ctaWhatsApp}
          </TrackedContactLink>
        </div>
      </div>
    </section>
  );
}
