import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import BlogShell from "./BlogShell";
import BlogCta from "./BlogCta";
import PostCard from "./PostCard";
import { blogCopy, categoriesOf, listPosts, type Category } from "../../lib/blog";
import { blogPath, siteLocales, type SiteLocale } from "../../lib/locales";
import { SITE_URL } from "../../lib/site";

export function blogIndexMetadata(locale: SiteLocale): Metadata {
  const copy = blogCopy[locale];
  const url = `${SITE_URL}${blogPath(locale)}`;
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(siteLocales.map((l) => [l, `${SITE_URL}${blogPath(l)}`])),
        "x-default": `${SITE_URL}${blogPath("ka")}`,
      },
    },
    openGraph: { type: "website", url, title: copy.title, description: copy.description, siteName: "HomeRehab" },
  };
}

export default async function BlogIndex({ locale, category }: { locale: SiteLocale; category?: string }) {
  const copy = blogCopy[locale];
  const all = await listPosts(locale);

  // Categories that actually have posts in this language, for the filter chips.
  const categories = new Map<number, Category>();
  for (const post of all) for (const c of categoriesOf(post)) categories.set(c.id, c);
  const active = category && [...categories.values()].some((c) => c.slug === category) ? category : undefined;

  const posts = active ? all.filter((p) => categoriesOf(p).some((c) => c.slug === active)) : all;
  const [featured, ...rest] = posts;
  const languageLinks = Object.fromEntries(siteLocales.map((l) => [l, blogPath(l)]));

  const chip = (selected: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
      selected ? "bg-[#2C6B8E] text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-[#2C6B8E]"
    }`;

  return (
    <BlogShell locale={locale} languageLinks={languageLinks}>
      {/* ---------- Header ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#2C6B8E]/[0.08] via-[#4A9D5F]/[0.04] to-white">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#4A9D5F]/10 blur-2xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 sm:pb-14 sm:pt-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#2C6B8E]">{copy.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">{copy.heading}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">{copy.intro}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#4A9D5F]/30 bg-white/70 px-4 py-2 text-sm font-semibold text-[#1b6038]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            {copy.trust}
          </p>

          {categories.size > 0 && (
            <nav aria-label={copy.heading} className="mt-8 flex flex-wrap gap-2">
              <Link href={blogPath(locale)} className={chip(!active)} aria-current={!active ? "page" : undefined}>
                {copy.all}
              </Link>
              {[...categories.values()].map((c) => (
                <Link
                  key={c.id}
                  href={`${blogPath(locale)}?category=${c.slug}`}
                  className={chip(active === c.slug)}
                  aria-current={active === c.slug ? "page" : undefined}
                >
                  {c.title}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-4 pb-16 sm:px-6 sm:pb-20">
        {!featured ? (
          <p className="py-10 text-lg text-slate-600">{copy.empty}</p>
        ) : (
          <>
            <PostCard post={featured} locale={locale} featured />
            {rest.length > 0 && (
              <section>
                <h2 className="mb-6 text-2xl font-bold text-slate-900">{copy.more}</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post) => (
                    <PostCard key={post.id} post={post} locale={locale} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
        <BlogCta locale={locale} location="blog_index" />
      </div>
    </BlogShell>
  );
}
