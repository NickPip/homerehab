import type { Metadata } from "next";
import { landingPaths, siteLocales, type SiteLocale } from "./locales";
import { SITE_URL } from "./site";

type ConditionCopy = {
  /** Matches the condition's title in the homepage Conditions section, which links here. */
  conditionTitle: string;
  title: string;
  description: string;
  focus: string;
  plan: string;
};

/**
 * One page per condition, in every site language. The Russian and English copy translates the
 * reviewed Georgian copy and adds no claims of its own. Slugs are shared across languages, like
 * /gamodzaxeba, so equivalent pages are easy to pair for hreflang.
 */
export const rehabilitationPages = [
  {
    slug: "insultis-shemdeg",
    copy: {
      ka: {
        conditionTitle: "ინსულტის შემდგომი რეაბილიტაცია სახლში",
        title: "ინსულტის შემდეგ რეაბილიტაცია სახლში თბილისში",
        description:
          "ინსულტის შემდეგ ბინაზე რეაბილიტაცია თბილისში. გაიგეთ, რაზე მუშაობს ფიზიოთერაპევტი და როგორ მოემზადოთ პირველი ვიზიტისთვის.",
        focus:
          "ინსულტის შემდეგ ფიზიოთერაპევტი პაციენტთან მუშაობს მოძრაობაზე, კუნთების ძალაზე, წონასწორობასა და თვითმოვლის უნარებზე. სახლში ჩატარებული შეფასება საშუალებას აძლევს სპეციალისტს, დააკვირდეს, როგორ დგება, ჯდება და გადაადგილდება პაციენტი მისთვის ნაცნობ გარემოში.",
        plan:
          "რეაბილიტაციის დაწყების დრო მკურნალ ექიმთან შეათანხმეთ. დატვირთვა და ვარჯიშები პაციენტის მდგომარეობასა და ექიმის მითითებებს ერგება. შეფასებას შეიძლება დაესწროს ოჯახის წევრიც, რომელიც პაციენტს ყოველდღიურად ეხმარება.",
      },
      ru: {
        conditionTitle: "Восстановление после инсульта",
        title: "Реабилитация после инсульта на дому в Тбилиси",
        description:
          "Реабилитация после инсульта на дому в Тбилиси. Узнайте, над чем работает физиотерапевт и как подготовиться к первому визиту.",
        focus:
          "После инсульта физиотерапевт работает с пациентом над движениями, мышечной силой, равновесием и навыками самообслуживания. Оценка на дому позволяет специалисту увидеть, как пациент встаёт, садится и передвигается в привычной обстановке.",
        plan:
          "Время начала реабилитации согласуйте с лечащим врачом. Нагрузку и упражнения подбирают с учётом состояния пациента и указаний врача. На оценке может присутствовать член семьи, который ежедневно помогает пациенту.",
      },
      en: {
        conditionTitle: "Rehabilitation after a stroke",
        title: "Rehabilitation at Home after a Stroke in Tbilisi",
        description:
          "Home rehabilitation after a stroke in Tbilisi. Learn what the physiotherapist works on and how to prepare for the first visit.",
        focus:
          "After a stroke, the physiotherapist works with the patient on movement, muscle strength, balance and self-care skills. Assessing the patient at home lets the specialist see how they stand up, sit down and move around in familiar surroundings.",
        plan:
          "Agree with the treating doctor on when to start rehabilitation. The load and exercises are adapted to the patient's condition and the doctor's instructions. A family member who helps the patient day to day can also attend the assessment.",
      },
    },
  },
  {
    slug: "endoprotezirebis-shemdeg",
    copy: {
      ka: {
        conditionTitle: "მუხლისა და მენჯ-ბარძაყის სახსრის ენდოპროთეზირების შემდგომი რეაბილიტაცია",
        title: "ენდოპროთეზირების შემდეგ რეაბილიტაცია სახლში თბილისში",
        description:
          "მუხლის ან მენჯ-ბარძაყის სახსრის ენდოპროთეზირების შემდეგ რეაბილიტაცია თბილისში, პაციენტის სახლში. გაეცანით პირველი ვიზიტის პირობებს.",
        focus:
          "მუხლის ან მენჯ-ბარძაყის სახსრის ენდოპროთეზირების შემდეგ პროგრამა შეიძლება მოიცავდეს ოპერირებული კიდურის ეტაპობრივ დატვირთვას, სახსრის მოძრაობაზე მუშაობას და სიარულის ხელახლა სწავლას. მიზანია ყოველდღიურ აქტივობებში ეტაპობრივი დაბრუნება.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი აფასებს მოძრაობას და ეცნობა ექიმის რეკომენდაციებს. დატვირთვის ტემპი ინდივიდუალურია და უნდა შეესაბამებოდეს მკურნალი ექიმის მითითებებს.",
      },
      ru: {
        conditionTitle: "После замены коленного или тазобедренного сустава",
        title: "Реабилитация после эндопротезирования на дому в Тбилиси",
        description:
          "Реабилитация после эндопротезирования коленного или тазобедренного сустава в Тбилиси, у пациента дома. Узнайте, как проходит первый визит.",
        focus:
          "После эндопротезирования коленного или тазобедренного сустава программа может включать постепенную нагрузку на оперированную ногу, работу над движениями в суставе и повторное обучение ходьбе. Цель — постепенное возвращение к повседневной активности.",
        plan:
          "На первом визите физиотерапевт оценивает движения и знакомится с рекомендациями врача. Темп увеличения нагрузки индивидуален и должен соответствовать указаниям лечащего врача.",
      },
      en: {
        conditionTitle: "Rehabilitation after knee or hip replacement",
        title: "Rehabilitation at Home after Knee or Hip Replacement in Tbilisi",
        description:
          "Rehabilitation after knee or hip replacement in Tbilisi, in the patient's home. Find out what the first visit involves.",
        focus:
          "After knee or hip replacement, the programme may include gradually loading the operated leg, working on joint movement and relearning to walk. The aim is a gradual return to everyday activities.",
        plan:
          "At the first visit the physiotherapist assesses movement and reviews the doctor's recommendations. The pace of loading is individual and should follow the treating doctor's instructions.",
      },
    },
  },
] as const satisfies ReadonlyArray<{ slug: string; copy: Record<SiteLocale, ConditionCopy> }>;

export type RehabilitationSlug = (typeof rehabilitationPages)[number]["slug"];

/** Interface text shared by every condition page. */
export const rehabilitationLabels = {
  ka: {
    breadcrumbLabel: "გვერდის მდებარეობა",
    breadcrumb: "რეაბილიტაციის მიმართულებები",
    planHeading: "როგორ იგეგმება რეაბილიტაცია",
    prepareHeading: "როგორ მოვემზადოთ პირველი ვიზიტისთვის",
    prepare:
      "თუ გაქვთ ექიმის რეკომენდაციები ან გამოკვლევის შედეგები, მოამზადეთ ისინი ვიზიტისთვის. ფიზიოთერაპევტი საჭირო აღჭურვილობას თან მოიტანს. ვიზიტის დროსა და ღირებულებას ჩაწერამდე შეგითანხმებთ.",
    visitLink: "პირველი ვიზიტისა და ბინაზე გამოძახების დეტალები",
    bookHeading: "ჩაეწერეთ კონსულტაციაზე",
    call: "დარეკვა",
  },
  ru: {
    breadcrumbLabel: "Навигация",
    breadcrumb: "Направления реабилитации",
    planHeading: "Как планируется реабилитация",
    prepareHeading: "Как подготовиться к первому визиту",
    prepare:
      "Если у вас есть рекомендации врача или результаты обследований, подготовьте их к визиту. Физиотерапевт привезёт необходимое оборудование с собой. Время и стоимость визита согласуем до записи.",
    visitLink: "Подробнее о первом визите и вызове на дом",
    bookHeading: "Запишитесь на консультацию",
    call: "Позвонить",
  },
  en: {
    breadcrumbLabel: "Breadcrumb",
    breadcrumb: "Rehabilitation by diagnosis",
    planHeading: "How rehabilitation is planned",
    prepareHeading: "How to prepare for the first visit",
    prepare:
      "If you have the doctor's recommendations or test results, have them ready for the visit. The physiotherapist brings the equipment needed. We agree on the time and price of the visit before booking.",
    visitLink: "More about the first visit and home call-outs",
    bookHeading: "Book a consultation",
    call: "Call",
  },
} satisfies Record<SiteLocale, Record<string, string>>;

/** /rehabilitacia/x, /ru/rehabilitacia/x, /en/rehabilitacia/x. */
export function rehabilitationPath(slug: RehabilitationSlug, locale: SiteLocale = "ka") {
  return `${locale === "ka" ? "" : `/${locale}`}/rehabilitacia/${slug}`;
}

export function rehabilitationUrl(slug: RehabilitationSlug, locale: SiteLocale) {
  return `${SITE_URL}${rehabilitationPath(slug, locale)}`;
}

export function findRehabilitationPage(slug: string) {
  return rehabilitationPages.find((page) => page.slug === slug);
}

/** The condition page a homepage Conditions item links to, if it has one. */
export function rehabilitationPageForCondition(locale: SiteLocale, conditionTitle: string) {
  return rehabilitationPages.find((page) => page.copy[locale].conditionTitle === conditionTitle);
}

/** Links from the breadcrumb back to the Conditions section of that language's homepage. */
export function conditionsSectionPath(locale: SiteLocale) {
  const home = landingPaths.home[locale];
  return `${home === "/" ? "/" : home}#conditions`;
}

export function rehabilitationMetadata(slug: RehabilitationSlug, locale: SiteLocale): Metadata {
  const page = rehabilitationPages.find((candidate) => candidate.slug === slug)!;
  const { title, description } = page.copy[locale];
  const url = rehabilitationUrl(slug, locale);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(siteLocales.map((language) => [language, rehabilitationUrl(slug, language)])),
    },
    openGraph: {
      type: "article",
      locale: { ka: "ka_GE", ru: "ru_RU", en: "en_US" }[locale],
      url,
      siteName: "HomeRehab",
      title,
      description,
      images: [{ url: "/cover.jpg", width: 1600, height: 876, alt: title }],
    },
  };
}
