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
    <main className="min-h-screen w-full overflow-x-hidden">
      <StructuredData locale={locale} faqItems={translations.faq.items} />
      <Providers locale={locale} translations={translations}>
        <Header />
        <Hero />
        <Services />
        <Conditions />
        <Specialist />
        <WhyUs />
        <Process />
        <Coverage />
        <FAQ />
        <CallbackForm />
        <Footer />
      </Providers>
    </main>
  );
}
