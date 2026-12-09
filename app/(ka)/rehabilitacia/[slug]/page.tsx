import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../components/Footer";
import Header from "../../../components/Header";
import { homeTranslations } from "../../../lib/home-translations";
import { Providers } from "../../../providers";
import TrackedContactLink from "../../../components/TrackedContactLink";
import { rehabilitationPages, rehabilitationPath } from "../../../lib/rehabilitation";
import { SITE_URL } from "../../../lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return rehabilitationPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: requested } = await params;
  const page = rehabilitationPages.find(({ slug }) => slug === requested);
  if (!page) notFound();

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `${SITE_URL}${rehabilitationPath(page.slug)}` },
  };
}

export default async function RehabilitationPage({ params }: PageProps) {
  const { slug: requested } = await params;
  const page = rehabilitationPages.find(({ slug }) => slug === requested);
  if (!page) notFound();

  const contactClass = "inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#227243] px-5 py-3 font-semibold text-white hover:bg-[#1b6038] focus-visible:ring-2 focus-visible:ring-[#227243] focus-visible:ring-offset-2";

  return (
    <Providers locale="ka" translations={homeTranslations.ka}>
      <Header onHomePage={false} />
      <main className="bg-white text-slate-800">
        <section className="border-b border-[#2C6B8E]/10 bg-[#2C6B8E]/5">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
            <nav aria-label="გვერდის მდებარეობა" className="mb-6">
              <Link href="/#conditions" className="font-semibold text-[#2C6B8E] underline">
                რეაბილიტაციის მიმართულებები
              </Link>
            </nav>
            <h1 className="max-w-4xl text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed">{page.focus}</p>
          </div>
        </section>
        <div className="mx-auto max-w-5xl px-4 pb-12 sm:px-6 sm:pb-16">
          <section className="mt-8">
            <h2 className="text-2xl font-bold">როგორ იგეგმება რეაბილიტაცია</h2>
            <p className="mt-3 leading-relaxed">{page.plan}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-bold">როგორ მოვემზადოთ პირველი ვიზიტისთვის</h2>
            <p className="mt-3 leading-relaxed">
              თუ გაქვთ ექიმის რეკომენდაციები ან გამოკვლევის შედეგები, მოამზადეთ ისინი ვიზიტისთვის.
              ფიზიოთერაპევტი საჭირო აღჭურვილობას თან მოიტანს. ვიზიტის დროსა და ღირებულებას ჩაწერამდე შეგითანხმებთ.
            </p>
            <Link href="/gamodzaxeba" className="mt-3 inline-block font-semibold text-[#2C6B8E] underline">
              პირველი ვიზიტისა და ბინაზე გამოძახების დეტალები
            </Link>
          </section>

          <section className="mt-10 rounded-2xl border border-[#2C6B8E]/15 bg-[#2C6B8E]/5 p-5 sm:p-7">
            <h2 className="text-2xl font-bold">ჩაეწერეთ კონსულტაციაზე</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <TrackedContactLink channel="phone" location={page.slug} className={contactClass}>
                დარეკვა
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
