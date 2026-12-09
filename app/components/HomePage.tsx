import { StructuredData } from "./StructuredData";
import Header from "./Header";
import Hero from "./Hero";
import Services from "./Services";
import Conditions from "./Conditions";
import Specialist from "./Specialist";
import WhyUs from "./WhyUs";
import Process from "./Process";
import Coverage from "./Coverage";
import FAQ from "./FAQ";
import CallbackForm from "./CallbackForm";
import Footer from "./Footer";
import { Providers } from "../providers";
import type { SiteLocale } from "../lib/locales";
import { homeTranslations } from "../lib/home-translations";
import { russianHome } from "../lib/home-ru";

export default function HomePage({ locale }: { locale: SiteLocale }) {
  const translations = locale === "ru" ? russianHome : homeTranslations[locale];

  return (
    <Providers locale={locale} translations={translations}>
      <StructuredData locale={locale} faqItems={translations.faq.items} />
      {/* Header and footer stay outside <main>: it holds only this page's own content. */}
      <Header />
      <main className="min-h-screen w-full overflow-x-hidden">
        <Hero />
        <Services />
        <Conditions />
        <Specialist />
        <WhyUs />
        <Process />
        <Coverage />
        <FAQ />
        <CallbackForm />
      </main>
      <Footer />
    </Providers>
  );
}
