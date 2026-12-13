import type { Translations } from "../lib/home-translations";
import { landingCopy, landingUrl, type SiteLocale } from "../lib/locales";
import { PHONE_E164, SITE_URL, TBILISI_DISTRICTS } from "../lib/site";

/**
 * Profile URLs Google can reconcile this business against: the Google Business Profile listing,
 * a Facebook page, an Instagram profile. Set NEXT_PUBLIC_SAME_AS to a comma-separated list.
 */
const SAME_AS = (process.env.NEXT_PUBLIC_SAME_AS ?? "")
  .split(",")
  .map((url) => url.trim())
  .filter(Boolean);

/**
 * schema.org JSON-LD describing the business, its therapists and its services.
 *
 * The server renders the graph with the initial page HTML. It describes the service area shown
 * on the page and uses Georgian for names and descriptions.
 */

const SERVICES = [
  {
    name: "ორთოპედიული რეაბილიტაცია სახლში",
    description:
      "სახსრების, ხერხემლისა და საყრდენ-მამოძრავებელი სისტემის დაავადებების რეაბილიტაცია სახლის პირობებში: ტკივილის შემცირება და მოძრაობის მოცულობის მაქსიმალური აღდგენა.",
  },
  {
    name: "პოსტოპერაციული და ტრავმის შემდგომი რეაბილიტაცია",
    description:
      "ოპერაციის, მოტეხილობის ან სპორტული ტრავმის შემდეგ ფუნქციის ეტაპობრივი აღდგენა ინდივიდუალური გეგმით, პაციენტის სახლში.",
  },
  {
    name: "ნევროლოგიური რეაბილიტაცია სახლში",
    description:
      "მოძრაობის, წონასწორობისა და დამოუკიდებლობის აღდგენა ინსულტის, ნევროლოგიური დაავადებების ან ნერვული სისტემის დაზიანების შემდეგ.",
  },
  {
    name: "მანუალური თერაპია",
    description:
      "ხელით ზემოქმედების მეთოდები კუნთების დაძაბულობის მოსახსნელად, სახსრების მობილობის გასაუმჯობესებლად და ტკივილის შესამცირებლად.",
  },
  {
    name: "სუნთქვითი რეაბილიტაცია",
    description:
      "სუნთქვითი ვარჯიშები და ფილტვების ფუნქციის გაუმჯობესება ხანგრძლივი დაავადების, ოპერაციის ან ინფექციის შემდეგ.",
  },
  {
    name: "ხანდაზმულთა რეაბილიტაცია სახლში",
    description:
      "წონასწორობის, ძალისა და ყოველდღიური აქტივობის შენარჩუნება ხანდაზმულებში, დაცემის რისკის შემცირება და დამოუკიდებელი ცხოვრება სახლში.",
  },
];

const THERAPISTS = [
  {
    name: "ნიკოლოზ თოდუა",
    jobTitle: "ფიზიკური თერაპევტი და რეაბილიტაციის სპეციალისტი",
    alumniOf: "თბილისის სახელმწიფო სამედიცინო უნივერსიტეტი",
    image: `${SITE_URL}/doctor.jpeg`,
  },
  {
    name: "გიორგი პაიჭაძე",
    jobTitle: "ფიზიკური თერაპევტი, რეაბილიტაციის სპეციალისტი",
    alumniOf: "თბილისის სახელმწიფო სამედიცინო უნივერსიტეტი",
    image: `${SITE_URL}/doctor2.jpeg`,
  },
];


export function StructuredData({
  locale,
  faqItems,
}: {
  locale: SiteLocale;
  faqItems: Translations["faq"]["items"];
}) {
  const isGeorgian = locale === "ka";
  const url = landingUrl(locale, "home");
  const faq = {
    "@type": "FAQPage",
    "@id": `${isGeorgian ? `${SITE_URL}/` : url}#faq`,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
  const { title, description } = landingCopy(locale, "home");
  const graph = {
    "@context": "https://schema.org",
    "@graph": !isGeorgian ? [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
      },
      faq,
    ] : [
      {
        "@type": "MedicalBusiness",
        "@id": `${SITE_URL}/#business`,
        name: "HomeRehab",
        slogan: "ფიზიო თერაპია და რეაბილიტაცია ბინაზე გამოძახებით",
        description:
          "ლიცენზირებული ფიზიოთერაპევტების გუნდი, რომელიც ბინაზე გამოძახებით ატარებს სარეაბილიტაციო კურსს თბილისსა და მიმდებარე რაიონებში.",
        url: SITE_URL,
        telephone: PHONE_E164,
        // Owner-supplied average (2026-12-13); the exact price is agreed per patient.
        priceRange: "~80 GEL per visit",
        currenciesAccepted: "GEL",
        image: `${SITE_URL}/cover.jpg`,
        logo: `${SITE_URL}/logo.png`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "თბილისი",
          addressRegion: "თბილისი",
          addressCountry: "GE",
        },
        areaServed: [
          {
            "@type": "City",
            name: "თბილისი",
            sameAs: "https://www.wikidata.org/wiki/Q994",
          },
          // The districts are named in the visible Coverage section; repeating them here is what
          // makes neighbourhood-level coverage machine-readable rather than prose-only.
          ...TBILISI_DISTRICTS.map((district) => ({
            "@type": "Place",
            name: district,
            containedInPlace: { "@type": "City", name: "თბილისი" },
          })),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "ფიზიო თერაპია და რეაბილიტაცია ბინაზე გამოძახებით",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.name,
              description: s.description,
              serviceType: "ფიზიოთერაპევტის გამოძახება ბინაზე",
              areaServed: { "@type": "City", name: "თბილისი" },
            },
          })),
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        employee: THERAPISTS.map((t) => ({
          "@type": "Person",
          name: t.name,
          jobTitle: t.jobTitle,
          image: t.image,
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: t.alumniOf,
          },
        })),
        knowsLanguage: ["ka", "en"],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: PHONE_E164,
          contactType: "customer service",
          areaServed: "GE",
          availableLanguage: ["Georgian", "English"],
        },
        ...(SAME_AS.length > 0 ? { sameAs: SAME_AS } : {}),
        potentialAction: {
          "@type": "CommunicateAction",
          name: "უფასო კონსულტაცია",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `tel:${PHONE_E164}`,
            actionPlatform: [
              "https://schema.org/DesktopWebPlatform",
              "https://schema.org/MobileWebPlatform",
            ],
          },
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "HomeRehab",
        inLanguage: "ka-GE",
        publisher: { "@id": `${SITE_URL}/#business` },
      },
      faq,
    ],
  };

  return (
    <script
      type="application/ld+json"
      // The payload is a static object built at module scope; no user input reaches it.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
