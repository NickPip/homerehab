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
import { russianHome } from "../lib/home-ru";

export default function HomePage({ locale }: { locale: SiteLocale }) {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <StructuredData locale={locale} />
      <Providers russianTranslations={locale === "ru" ? russianHome : undefined}>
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
