import Link from "next/link";
import Footer from "./Footer";
import Header from "./Header";
import TrackedContactLink from "./TrackedContactLink";
import { Providers } from "../providers";
import { homeTranslations } from "../lib/home-translations";
import { russianHome } from "../lib/home-ru";
import { landingPaths, siteLocales, type SiteLocale } from "../lib/locales";
import {
  conditionsSectionPath,
  rehabilitationLabels,
  rehabilitationPages,
  rehabilitationPath,
  type RehabilitationSlug,
} from "../lib/rehabilitation";

const contactClass =
  "inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#227243] px-5 py-3 font-semibold text-white hover:bg-[#1b6038] focus-visible:ring-2 focus-visible:ring-[#227243] focus-visible:ring-offset-2";

/** A condition page (stroke, joint replacement…) in one of the site languages. */
export default function RehabilitationPage({ slug, locale }: { slug: RehabilitationSlug; locale: SiteLocale }) {
  const page = rehabilitationPages.find((candidate) => candidate.slug === slug)!;
  const copy = page.copy[locale];
  const labels = rehabilitationLabels[locale];
  const translations = locale === "ru" ? russianHome : homeTranslations[locale];
  const languageLinks = Object.fromEntries(
    siteLocales.map((language) => [language, rehabilitationPath(slug, language)]),
  );

  return (
    <Providers locale={locale} translations={translations}>
      <Header onHomePage={false} languageLinks={languageLinks} />
      <main className="bg-white text-slate-800">
        <section className="border-b border-[#2C6B8E]/10 bg-[#2C6B8E]/5">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
            <nav aria-label={labels.breadcrumbLabel} className="mb-6">
              <Link href={conditionsSectionPath(locale)} className="font-semibold text-[#2C6B8E] underline">
                {labels.breadcrumb}
              </Link>
            </nav>
            <h1 className="max-w-4xl text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed">{copy.focus}</p>
          </div>
        </section>
        <div className="mx-auto max-w-5xl px-4 pb-12 sm:px-6 sm:pb-16">
          <section className="mt-8">
            <h2 className="text-2xl font-bold">{labels.planHeading}</h2>
            <p className="mt-3 leading-relaxed">{copy.plan}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-bold">{labels.prepareHeading}</h2>
            <p className="mt-3 leading-relaxed">{labels.prepare}</p>
            <Link href={landingPaths.visit[locale]} className="mt-3 inline-block font-semibold text-[#2C6B8E] underline">
              {labels.visitLink}
            </Link>
          </section>

          <section className="mt-10 rounded-2xl border border-[#2C6B8E]/15 bg-[#2C6B8E]/5 p-5 sm:p-7">
            <h2 className="text-2xl font-bold">{labels.bookHeading}</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <TrackedContactLink channel="phone" location={page.slug} className={contactClass}>
                {labels.call}
              </TrackedContactLink>
              <TrackedContactLink channel="whatsapp" location={page.slug} className={contactClass}>
                WhatsApp
              </TrackedContactLink>
            </div>
          </section>
        </div>
      </main>
      <Footer onHomePage={false} />
    </Providers>
  );
}
