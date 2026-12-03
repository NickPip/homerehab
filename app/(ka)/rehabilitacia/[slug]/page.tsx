import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TrackedContactLink from "../../../components/TrackedContactLink";
import { rehabilitationPages, rehabilitationPath } from "../../../lib/rehabilitation";
import { SITE_URL } from "../../../lib/site";

type PageProps = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return rehabilitationPages.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const page = rehabilitationPages.find(({ slug }) => slug === params.slug);
  if (!page) notFound();

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `${SITE_URL}${rehabilitationPath(page.slug)}` },
  };
}

export default function RehabilitationPage({ params }: PageProps) {
  const page = rehabilitationPages.find(({ slug }) => slug === params.slug);
  if (!page) notFound();

  const contactClass = "inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#227243] px-5 py-3 font-semibold text-white hover:bg-[#1b6038] focus-visible:ring-2 focus-visible:ring-[#227243] focus-visible:ring-offset-2";

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 text-slate-800 sm:py-16">
      <nav aria-label="გვერდის მდებარეობა" className="mb-8">
        <Link href="/#conditions" className="font-semibold text-[#2C6B8E] underline">
          რეაბილიტაციის მიმართულებები
        </Link>
      </nav>
      <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">{page.title}</h1>
      <p className="mt-5 text-lg leading-relaxed">{page.focus}</p>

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

      <section className="mt-10 rounded-2xl bg-slate-100 p-5 sm:p-7">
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
    </main>
  );
}
