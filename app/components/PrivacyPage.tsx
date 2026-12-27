import type { Metadata } from "next";
import { PHONE_DISPLAY, PHONE_E164, SITE_URL } from "../lib/site";
import type { SiteLocale } from "../lib/locales";

/**
 * Privacy policy (ka / ru / en). Meta asks for one before the app that posts to the HomeRehab
 * Facebook Page can go live; it also covers the callback form and analytics on this site.
 * Keep it in step with what the site actually collects (app/api/callback, app/lib/analytics.ts).
 */
const PATH = "/konfidencialuroba";
const UPDATED = { ka: "2026 წლის 27 დეკემბერი", ru: "27 декабря 2026 г.", en: "27 December 2026" };

const copy = {
  ka: {
    title: "კონფიდენციალურობის პოლიტიკა",
    description: "როგორ აგროვებს და იყენებს HomeRehab თქვენს მონაცემებს.",
    updated: "განახლდა",
    sections: [
      ["ვინ ვართ", "HomeRehab გთავაზობთ ფიზიოთერაპიასა და რეაბილიტაციას სახლში, თბილისში. ეს პოლიტიკა ეხება საიტს homerehab.ge და HomeRehab-ის Facebook გვერდს."],
      ["რა მონაცემებს ვაგროვებთ", "როცა ზარის მოთხოვნის ფორმას ავსებთ, ვინახავთ თქვენს სახელს, ტელეფონის ნომერს, უბანს, შეტყობინებას და გვერდს, საიდანაც ფორმა გამოგზავნეთ. როცა საიტზე ზარის, WhatsApp-ის ან Viber-ის ღილაკს აჭერთ, ვიგებთ მხოლოდ იმას, რომ ღილაკს დააჭირეს, რომელ გვერდზე და საიდან მოხვედით საიტზე (მაგალითად, Google-ის ძიებიდან). თქვენს ნომერს ამ დროს ვერ ვხედავთ."],
      ["რისთვის ვიყენებთ", "ფორმის მონაცემებს ვიყენებთ მხოლოდ იმისთვის, რომ დაგიკავშირდეთ და ვიზიტი შევათანხმოთ. მოთხოვნა მაშინვე მოდის ჩვენი გუნდის Telegram ჩატში, რომ სწრაფად გიპასუხოთ."],
      ["ანალიტიკა და cookie ფაილები", "საიტის მონახულების სტატისტიკისთვის ვიყენებთ Google Analytics-ს და top.ge-ს მრიცხველს. ისინი იყენებენ cookie ფაილებს და გვიჩვენებენ ზოგად სტატისტიკას, მაგალითად, რამდენი ადამიანი ეწვია გვერდს. cookie ფაილების გამორთვა ბრაუზერის პარამეტრებში შეგიძლიათ."],
      ["Facebook", "HomeRehab-ის Facebook გვერდზე სტატიებს საკუთარი აპლიკაციით ვაქვეყნებთ. ეს აპლიკაცია მხოლოდ ჩვენს გვერდზე აქვეყნებს პოსტებს და Facebook-ის მომხმარებლების მონაცემებს არ აგროვებს."],
      ["ვის ვუზიარებთ", "თქვენს მონაცემებს არ ვყიდით და რეკლამისთვის არ ვუზიარებთ. მათ ამუშავებენ მხოლოდ ის სერვისები, რომლებზეც საიტი მუშაობს: ჰოსტინგი (Vercel), მონაცემთა ბაზა (Neon), Google Analytics და Telegram."],
      ["რამდენ ხანს ვინახავთ", "ზარის მოთხოვნებს ვინახავთ იმდენ ხანს, რამდენიც საჭიროა თქვენი მომსახურებისა და ჩვენი ჩანაწერებისთვის. თუ მოგვმართავთ, თქვენს მონაცემებს წავშლით."],
      ["თქვენი უფლებები", "შეგიძლიათ მოითხოვოთ, რომ გაჩვენოთ, გაგისწოროთ ან წაგიშალოთ თქვენი მონაცემები. დაგვირეკეთ ან მოგვწერეთ WhatsApp-ზე."],
    ],
    contact: "კონტაქტი",
  },
  ru: {
    title: "Политика конфиденциальности",
    description: "Как HomeRehab собирает и использует ваши данные.",
    updated: "Обновлено",
    sections: [
      ["Кто мы", "HomeRehab предлагает физиотерапию и реабилитацию на дому в Тбилиси. Эта политика относится к сайту homerehab.ge и странице HomeRehab в Facebook."],
      ["Какие данные мы собираем", "Когда вы заполняете форму обратного звонка, мы сохраняем ваше имя, номер телефона, район, сообщение и страницу, с которой отправлена форма. Когда вы нажимаете кнопку звонка, WhatsApp или Viber, мы узнаём только сам факт нажатия, страницу и откуда вы пришли на сайт (например, из поиска Google). Ваш номер при этом нам не виден."],
      ["Зачем мы их используем", "Данные из формы мы используем только для того, чтобы связаться с вами и согласовать визит. Заявка сразу приходит в Telegram-чат нашей команды, чтобы мы быстро ответили."],
      ["Аналитика и cookie", "Для статистики посещений мы используем Google Analytics и счётчик top.ge. Они используют cookie и показывают общую статистику, например сколько людей открыли страницу. Cookie можно отключить в настройках браузера."],
      ["Facebook", "Статьи на странице HomeRehab в Facebook мы публикуем через собственное приложение. Оно только публикует посты на нашей странице и не собирает данные пользователей Facebook."],
      ["Кому мы передаём данные", "Мы не продаём ваши данные и не передаём их для рекламы. Их обрабатывают только сервисы, на которых работает сайт: хостинг (Vercel), база данных (Neon), Google Analytics и Telegram."],
      ["Сколько мы их храним", "Заявки хранятся столько, сколько нужно для вашего обслуживания и наших записей. По вашей просьбе мы удалим ваши данные."],
      ["Ваши права", "Вы можете попросить показать, исправить или удалить ваши данные. Позвоните нам или напишите в WhatsApp."],
    ],
    contact: "Контакты",
  },
  en: {
    title: "Privacy policy",
    description: "How HomeRehab collects and uses your data.",
    updated: "Updated",
    sections: [
      ["Who we are", "HomeRehab provides physiotherapy and rehabilitation at home in Tbilisi. This policy covers the website homerehab.ge and the HomeRehab Facebook Page."],
      ["What we collect", "When you fill in the callback form, we store your name, phone number, district, message and the page you sent it from. When you tap a call, WhatsApp or Viber button, we only learn that it was tapped, on which page, and where you came to the site from (for example, Google search). We can't see your number then."],
      ["How we use it", "We use the form details only to contact you and arrange a visit. Each request goes straight to our team's Telegram chat so we can answer quickly."],
      ["Analytics and cookies", "We use Google Analytics and the top.ge counter for visit statistics. They use cookies and show us general figures, such as how many people opened a page. You can turn cookies off in your browser settings."],
      ["Facebook", "We publish articles on the HomeRehab Facebook Page with our own app. The app only publishes posts on our Page and does not collect data about Facebook users."],
      ["Who we share it with", "We don't sell your data or share it for advertising. It is processed only by the services the site runs on: hosting (Vercel), database (Neon), Google Analytics and Telegram."],
      ["How long we keep it", "We keep callback requests as long as needed to serve you and for our records. We delete your data if you ask us to."],
      ["Your rights", "You can ask us to show, correct or delete your data. Call us or write to us on WhatsApp."],
    ],
    contact: "Contact",
  },
} as const;

const pathFor = (locale: SiteLocale) => (locale === "ka" ? PATH : `/${locale}${PATH}`);

export function privacyMetadata(locale: SiteLocale): Metadata {
  const { title, description } = copy[locale];
  return {
    title: `${title} | HomeRehab`,
    description,
    alternates: {
      canonical: `${SITE_URL}${pathFor(locale)}`,
      languages: { ka: `${SITE_URL}${pathFor("ka")}`, ru: `${SITE_URL}${pathFor("ru")}`, en: `${SITE_URL}${pathFor("en")}` },
    },
  };
}

export default function PrivacyPage({ locale }: { locale: SiteLocale }) {
  const c = copy[locale];
  return (
    <main lang={locale} className="bg-white px-4 py-16 sm:py-24">
      <article className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">{c.title}</h1>
        <p className="mt-3 text-sm text-gray-500">
          {c.updated}: {UPDATED[locale]}
        </p>
        {c.sections.map(([heading, body]) => (
          <section key={heading} className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900">{heading}</h2>
            <p className="mt-2 leading-relaxed text-gray-700">{body}</p>
          </section>
        ))}
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900">{c.contact}</h2>
          <p className="mt-2 leading-relaxed text-gray-700">
            HomeRehab, <a className="text-[#2C6B8E] underline" href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
          </p>
        </section>
      </article>
    </main>
  );
}
