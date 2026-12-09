import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import TrackedContactLink from "./TrackedContactLink";
import LanguageSwitcher from "./LanguageSwitcher";
import { georgianVisit } from "../lib/callout";
import { russianVisit } from "../lib/callout-ru";
import { englishVisit } from "../lib/callout-en";
import { landingCopy, landingPaths, landingUrl, logoAlt, type SiteLocale } from "../lib/locales";
import { PHONE_DISPLAY, SITE_URL } from "../lib/site";

const visitCopy = { ka: georgianVisit, ru: russianVisit, en: englishVisit };

const CALL_BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#227243] font-semibold text-white transition-colors hover:bg-[#1b6038] active:bg-[#174f30] focus:outline-none focus:ring-2 focus:ring-[#227243] focus:ring-offset-2";
/**
 * schema.org for this page only. The FAQPage node lists exactly the questions rendered below, and
 * the WebPage node points back at the business declared on the home page rather than redeclaring
 * it, so Google sees one business with two pages instead of two competing entities.
 */
function CalloutStructuredData({ locale }: { locale: SiteLocale }) {
  const content = visitCopy[locale];
  const { title, description } = landingCopy(locale, "visit");
  const url = landingUrl(locale, "visit");
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: content.homeLabel, item: landingUrl(locale, "home") },
          { "@type": "ListItem", position: 2, name: content.visitLabel, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: content.faq.map((item) => ({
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
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export default function VisitPage({ locale }: { locale: SiteLocale }) {
  const content = visitCopy[locale];
  const home = landingPaths.home[locale];
  return (
    <>
      <CalloutStructuredData locale={locale} />

      {/* Outside <main>: it holds only this page's own content. */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link href={home} className="flex items-center" aria-label="HomeRehab">
            <Image
              src="/logo.png"
              alt={logoAlt(locale)}
              width={540}
              height={229}
              sizes="(min-width: 768px) 132px, 94px"
              className="h-9 w-auto object-contain sm:h-11"
            />
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} page="visit" />
            <TrackedContactLink
              channel="phone"
              location="visit_header"
              className={`${CALL_BUTTON} min-h-[44px] px-3 py-2.5 text-sm sm:px-4`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{content.callLabel}</span>
            </TrackedContactLink>
          </div>
        </div>
      </header>

      <main lang={locale} className="min-h-screen w-full overflow-x-hidden bg-white">
        <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <nav aria-label={content.breadcrumbLabel} className="mb-6">
            <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-gray-600">
              <li>
                <Link href={home} className="font-semibold text-[#2C6B8E] hover:underline">
                  {content.homeLabel}
                </Link>
              </li>
              <li aria-current="page">
                <span aria-hidden="true" className="mr-2">/</span>
                {content.visitLabel}
              </li>
            </ol>
          </nav>

          <h1 className="mb-5 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            {content.heading}
          </h1>
          <p className="mb-4 text-base leading-relaxed text-gray-700 sm:text-lg">
            {content.intro}
          </p>
          <p className="mb-10 text-base leading-relaxed text-gray-700">
            {content.scope}
          </p>

          {content.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">
                {section.heading}
              </h2>
              <p className="text-base leading-relaxed text-gray-700">{section.body}</p>
              {section.bullets && (
                <ul className="mt-4 space-y-2">
                  {section.bullets.map((item) => (
                    <li key={item} className="flex gap-2.5 text-base text-gray-700">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 flex-shrink-0 text-[#4A9D5F]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mb-10">
            <h2 className="mb-4 text-xl font-bold text-gray-900 sm:text-2xl">
              {content.faqHeading}
            </h2>
            <div className="space-y-3">
              {content.faq.map((item, index) => (
                <details
                  key={item.question}
                  open={index === 0}
                  className="group rounded-2xl border border-gray-200 bg-gray-50/70 open:bg-white"
                >
                  <summary className="cursor-pointer list-none rounded-2xl px-5 py-4 text-base font-semibold text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6B8E]">
                    {item.question}
                  </summary>
                  <p className="px-5 pb-5 text-base leading-relaxed text-gray-700">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#4A9D5F]/25 bg-[#4A9D5F]/5 p-6 sm:p-8">
            <p className="mb-5 text-base leading-relaxed text-gray-800">{content.cta}</p>
            <div className="flex flex-wrap gap-3">
              <TrackedContactLink
                channel="phone"
                location="visit_cta"
                className={`${CALL_BUTTON} min-h-[48px] px-6 py-3 shadow-md`}
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>{PHONE_DISPLAY}</span>
              </TrackedContactLink>
              <TrackedContactLink
                channel="whatsapp"
                locale={locale}
                location="visit_cta"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1e6f3c] px-6 py-3 font-semibold text-white shadow-md transition-colors hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-[#1e6f3c] focus:ring-offset-2"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>WhatsApp</span>
              </TrackedContactLink>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              {content.whatsappHint}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-[#2C6B8E]">
              <li>
                <Link href={`${home}#services`} className="hover:underline">{content.servicesLink}</Link>
              </li>
              <li>
                <Link href={`${home}#conditions`} className="hover:underline">{content.conditionsLink}</Link>
              </li>
              <li>
                <Link href={`${home}#coverage`} className="hover:underline">{content.coverageLink}</Link>
              </li>
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}
