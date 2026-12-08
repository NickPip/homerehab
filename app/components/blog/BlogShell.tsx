import Header from "../Header";
import Footer from "../Footer";
import { Providers } from "../../providers";
import { translationsFor } from "../../lib/blog";
import type { SiteLocale } from "../../lib/locales";

/** Site header and footer around a blog page, with the language switcher pointing at `languageLinks`. */
export default function BlogShell({
  locale,
  languageLinks,
  children,
}: {
  locale: SiteLocale;
  languageLinks: Partial<Record<SiteLocale, string>>;
  children: React.ReactNode;
}) {
  return (
    <Providers locale={locale} translations={translationsFor(locale)}>
      <Header onHomePage={false} languageLinks={languageLinks} />
      <main className="min-h-[60vh] bg-white text-slate-800">{children}</main>
      <Footer onHomePage={false} />
    </Providers>
  );
}
