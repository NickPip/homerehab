import Link from "next/link";
import { CheckCircle2, TriangleAlert } from "lucide-react";
import Footer from "./Footer";
import Header from "./Header";
import TrackedContactLink from "./TrackedContactLink";
import { Providers } from "../providers";
import { homeTranslations } from "../lib/home-translations";
import { russianHome } from "../lib/home-ru";
import { blogPath, landingPaths, landingUrl, siteLocales, type SiteLocale } from "../lib/locales";
import {
  conditionsSectionPath,
  rehabilitationLabels,
  rehabilitationPages,
  rehabilitationPath,
  rehabilitationUrl,
  type RehabilitationSlug,
} from "../lib/rehabilitation";
import { SITE_URL } from "../lib/site";
import { buttonClass } from "./ui/button";

/**
 * schema.org for one condition page. Like the visit page, it points back at the business declared
 * on the home page instead of redeclaring it, and the FAQPage node lists exactly the questions
 * rendered on the page.
 */
function RehabilitationStructuredData({ slug, locale }: { slug: RehabilitationSlug; locale: SiteLocale }) {
  const page = rehabilitationPages.find((candidate) => candidate.slug === slug)!;
  const copy = page.copy[locale];
  const labels = rehabilitationLabels[locale];
  const url = rehabilitationUrl(slug, locale);
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: copy.title,
        description: copy.description,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: labels.homeLabel, item: landingUrl(locale, "home") },
          { "@type": "ListItem", position: 2, name: copy.conditionTitle, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: copy.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}

/** A condition page (stroke, joint replacement, back pain…) in one of the site languages. */
export default function RehabilitationPage({ slug, locale }: { slug: RehabilitationSlug; locale: SiteLocale }) {
  const page = rehabilitationPages.find((candidate) => candidate.slug === slug)!;
  const copy = page.copy[locale];
  const labels = rehabilitationLabels[locale];
  const translations = locale === "ru" ? russianHome : homeTranslations[locale];
  const languageLinks = Object.fromEntries(
    siteLocales.map((language) => [language, rehabilitationPath(slug, language)]),
  );
  const related = rehabilitationPages.filter((candidate) => candidate.slug !== slug);

  return (
    <Providers locale={locale} translations={translations}>
      <RehabilitationStructuredData slug={slug} locale={locale} />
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
          <div className="max-w-3xl">
            <section className="mt-8">
              <h2 className="text-2xl font-bold">{copy.aboutHeading}</h2>
              {copy.about.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-bold">{labels.helpsHeading}</h2>
              <ul className="mt-4 space-y-3">
                {copy.helps.map((item) => (
                  <li key={item} className="flex items-start gap-3 leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#227243]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-bold">{labels.homeHeading}</h2>
              <p className="mt-3 leading-relaxed">{copy.home}</p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-bold">{labels.planHeading}</h2>
              <p className="mt-3 leading-relaxed">{copy.plan}</p>
              {"article" in copy && copy.article ? (
                <p className="mt-3 leading-relaxed">
                  {labels.readAlsoLabel}:{" "}
                  <Link href={blogPath(locale, copy.article.slug)} className="font-semibold text-[#2C6B8E] underline">
                    {copy.article.title}
                  </Link>
                </p>
              ) : null}
            </section>

            <aside className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <TriangleAlert className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-700" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="font-semibold text-slate-900">{labels.cautionLabel}: </strong>
                {copy.caution}
              </p>
            </aside>

            <section className="mt-8">
              <h2 className="text-2xl font-bold">{labels.prepareHeading}</h2>
              <p className="mt-3 leading-relaxed">{labels.prepare}</p>
              <Link href={landingPaths.visit[locale]} className="mt-3 inline-block font-semibold text-[#2C6B8E] underline">
                {labels.visitLink}
              </Link>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-bold">{labels.faqHeading}</h2>
              <div className="mt-4 space-y-3">
                {copy.faq.map((item, index) => (
                  <details
                    key={item.question}
                    open={index === 0}
                    className="group rounded-2xl border border-gray-200 bg-gray-50/70 open:bg-white"
                  >
                    <summary className="cursor-pointer list-none rounded-2xl px-5 py-4 text-base font-semibold text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6B8E]">
                      {item.question}
                    </summary>
                    <p className="px-5 pb-5 text-base leading-relaxed text-gray-700">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-10 rounded-2xl border border-[#2C6B8E]/15 bg-[#2C6B8E]/5 p-5 sm:p-7">
            <h2 className="text-2xl font-bold">{labels.bookHeading}</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <TrackedContactLink channel="phone" locale={locale} location={page.slug} className={buttonClass("primary")}>
                {labels.call}
              </TrackedContactLink>
              <TrackedContactLink channel="whatsapp" locale={locale} location={page.slug} className={buttonClass("secondary")}>
                WhatsApp
              </TrackedContactLink>
            </div>
          </section>

          <nav aria-labelledby="related-conditions" className="mt-10">
            <h2 id="related-conditions" className="text-2xl font-bold">
              {labels.relatedHeading}
            </h2>
            <ul className="mt-4 space-y-2">
              {related.map((candidate) => (
                <li key={candidate.slug}>
                  <Link
                    href={rehabilitationPath(candidate.slug, locale)}
                    className="font-semibold text-[#2C6B8E] underline"
                  >
                    {candidate.copy[locale].conditionTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={conditionsSectionPath(locale)} className="font-semibold text-[#2C6B8E] underline">
                  {labels.breadcrumb}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </main>
      <Footer onHomePage={false} />
    </Providers>
  );
}
