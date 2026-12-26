import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, ChevronRight, Clock, Info, ShieldCheck } from "lucide-react";
import BlogShell from "./BlogShell";
import BlogCta from "./BlogCta";
import FramedImage from "./FramedImage";
import PostCard from "./PostCard";
import ReadingProgress from "./ReadingProgress";
import RichContent from "./RichContent";
import ShareButtons from "./ShareButtons";
import { TocInline, TocSidebar } from "./TableOfContents";
import {
  authorOf,
  blogCopy,
  categoriesOf,
  formatDate,
  getPost,
  initialsOf,
  mediaOf,
  postLanguages,
  postUrl,
  relatedPosts,
} from "../../lib/blog";
import { headingsOf, readingMinutes } from "../../lib/blog-content";
import { blogPath, landingPaths, type SiteLocale } from "../../lib/locales";
import { PHONE_E164, SITE_URL } from "../../lib/site";
import { buttonClass } from "../ui/button";

export async function blogPostMetadata(locale: SiteLocale, slug: string): Promise<Metadata> {
  const post = await getPost(locale, slug);
  if (!post) return {};

  const languages = await postLanguages(slug);
  const title = post.meta?.title || `${post.title} | HomeRehab`;
  const description = post.meta?.description || post.excerpt || undefined;
  const image = mediaOf(post.meta?.image ?? null) ?? mediaOf(post.heroImage);

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: postUrl(locale, slug),
      languages: Object.fromEntries(languages.map((l) => [l, postUrl(l, slug)])),
    },
    openGraph: {
      type: "article",
      url: postUrl(locale, slug),
      title,
      description,
      siteName: "HomeRehab",
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      // No picture of its own: the branded HomeRehab card (Georgian titles only, the card's font).
      images: image?.url
        ? [{ url: image.url, alt: image.alt }]
        : locale === "ka"
          ? [{ url: `${SITE_URL}/api/social/card?slug=${encodeURIComponent(slug)}`, width: 1200, height: 630, alt: post.title }]
          : undefined,
    },
  };
}

function Avatar({ name, className = "" }: { name?: string | null; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2C6B8E] to-[#4A9D5F] font-bold text-white ${className}`}
    >
      {initialsOf(name) || "HR"}
    </span>
  );
}

export default async function BlogPost({ locale, slug }: { locale: SiteLocale; slug: string }) {
  const post = await getPost(locale, slug);
  if (!post) notFound();

  const copy = blogCopy[locale];
  const [languages, related] = await Promise.all([postLanguages(slug), relatedPosts(locale, post)]);
  // Languages without a translation of this post send visitors to that language's blog index.
  const languageLinks = {
    ka: blogPath("ka"),
    ru: blogPath("ru"),
    en: blogPath("en"),
    ...Object.fromEntries(languages.map((l) => [l, blogPath(l, slug)])),
  };
  const image = mediaOf(post.heroImage);
  const author = authorOf(post.author);
  const reviewer = authorOf(post.reviewedBy ?? null);
  // Daily articles a doctor picked in Telegram: the site says "reviewed by HomeRehab doctors", no name
  // (owner's wish, 2026-12-26). The name saved in reviewedInTelegramBy stays in the admin only.
  const reviewedByDoctors = !reviewer?.name && Boolean(post.reviewedInTelegramBy);
  const categories = categoriesOf(post);
  const headings = headingsOf(post.content);
  const minutes = readingMinutes(post.content);
  const url = postUrl(locale, slug);
  const updatedLater =
    post.publishedAt && new Date(post.updatedAt).getTime() - new Date(post.publishedAt).getTime() > 7 * 24 * 3600 * 1000;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt ?? undefined,
    inLanguage: locale,
    mainEntityOfPage: url,
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.updatedAt,
    image: image?.url ? `${SITE_URL}${image.url}` : undefined,
    timeRequired: `PT${minutes}M`,
    author: author ? { "@type": "Person", name: author.name, jobTitle: author.title ?? undefined } : { "@type": "Organization", name: "HomeRehab" },
    // Medical reviewer, the trust signal health publishers show (schema.org reviewedBy is a
    // WebPage property, so it sits on the page the post lives on).
    isPartOf: reviewer
      ? { "@type": "WebPage", "@id": url, reviewedBy: { "@type": "Person", name: reviewer.name, jobTitle: reviewer.title ?? undefined } }
      : reviewedByDoctors
        ? { "@type": "WebPage", "@id": url, reviewedBy: { "@type": "Organization", name: "HomeRehab", url: SITE_URL } }
        : undefined,
    publisher: {
      "@type": "Organization",
      name: "HomeRehab",
      url: SITE_URL,
      telephone: PHONE_E164,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
  };

  return (
    <BlogShell locale={locale} languageLinks={languageLinks}>
      <ReadingProgress targetId="article-body" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <article>
        {/* ---------- Header ---------- */}
        <header className="bg-gradient-to-b from-[#2C6B8E]/[0.07] via-[#4A9D5F]/[0.03] to-white">
          <div className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-12">
            <nav aria-label={copy.breadcrumb} className="mb-6 flex items-center gap-1.5 text-sm text-slate-500">
              <Link href={landingPaths.home[locale]} className="hover:text-[#2C6B8E]">{copy.home}</Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              <Link href={blogPath(locale)} className="font-semibold text-[#2C6B8E] hover:underline">{copy.back}</Link>
            </nav>

            {categories.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`${blogPath(locale)}?category=${c.slug}`}
                    className="rounded-full bg-[#2C6B8E]/10 px-3 py-1 text-xs font-semibold text-[#2C6B8E] hover:bg-[#2C6B8E]/15"
                  >
                    {c.title}
                  </Link>
                ))}
              </div>
            )}

            <h1 className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-xl">{post.excerpt}</p>
            )}

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              {author?.name && (
                <div className="flex items-center gap-3">
                  <Avatar name={author.name} className="h-11 w-11 text-sm" />
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-slate-900">{author.name}</p>
                    {author.title && <p className="text-sm text-slate-500">{author.title}</p>}
                  </div>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
                {post.publishedAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
                  </span>
                )}
                {updatedLater && (
                  <span>
                    {copy.updated}: <time dateTime={post.updatedAt}>{formatDate(post.updatedAt, locale)}</time>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {copy.minRead(minutes)}
                </span>
              </div>
            </div>

            {reviewer?.name && (
              <p className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#4A9D5F]/30 bg-[#4A9D5F]/10 py-1.5 pl-2 pr-4 text-sm text-[#1b6038]">
                <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="font-semibold">{copy.reviewedBadge}</span>
                <span className="text-[#1b6038]/80">
                  · {copy.reviewedBy}: {reviewer.name}
                  {reviewer.title ? `, ${reviewer.title}` : ""}
                </span>
              </p>
            )}
            {reviewedByDoctors && (
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#4A9D5F]/30 bg-[#4A9D5F]/10 py-1.5 pl-2 pr-4 text-sm text-[#1b6038]">
                <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="font-semibold">{copy.reviewedByDoctors}</span>
              </p>
            )}
          </div>
        </header>

        {/* ---------- Hero image ---------- */}
        {image?.url && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <FramedImage
              src={image.sizes?.hero?.url ?? image.url}
              alt={image.alt}
              priority
              aspect="aspect-[4/3] sm:aspect-[16/9]"
              className="rounded-3xl shadow-sm"
              sizes="(min-width: 1152px) 1104px, 100vw"
            />
          </div>
        )}

        {/* ---------- Body + sidebar ---------- */}
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div id="article-body" className="min-w-0">
            <TocInline headings={headings} title={copy.toc} />

            <div className="mx-auto max-w-[42rem] lg:mx-0">
              <RichContent data={post.content} />

              <aside className="mt-12 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
                <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p>
                  <strong className="font-semibold">{copy.disclaimerTitle}: </strong>
                  {copy.disclaimer}
                </p>
              </aside>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <ShareButtons url={url} title={post.title} label={copy.share} copyLabel={copy.copyLink} copiedLabel={copy.copied} />
              </div>

              {(author?.name || reviewer?.name) && (
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {author?.name && (
                    <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
                      <Avatar name={author.name} className="h-14 w-14 text-lg" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{copy.aboutAuthor}</p>
                        <p className="mt-1 font-semibold text-slate-900">{author.name}</p>
                        {author.title && <p className="text-sm text-slate-600">{author.title}</p>}
                      </div>
                    </div>
                  )}
                  {reviewer?.name && (
                    <div className="flex items-center gap-4 rounded-2xl bg-[#4A9D5F]/10 p-5">
                      <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#227243] text-white" aria-hidden="true">
                        <ShieldCheck className="h-7 w-7" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#1b6038]/80">{copy.reviewedBy}</p>
                        <p className="mt-1 font-semibold text-slate-900">{reviewer.name}</p>
                        {reviewer.title && <p className="text-sm text-slate-600">{reviewer.title}</p>}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              <TocSidebar headings={headings} title={copy.toc} />
              <div className="rounded-2xl bg-[#2C6B8E]/[0.06] p-5">
                <p className="font-semibold leading-snug text-slate-900">{copy.ctaTitle}</p>
                <a
                  href={`tel:${PHONE_E164}`}
                  className={buttonClass("primary", "md", "mt-4 w-full px-4")}
                >
                  {copy.ctaCall}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* ---------- Contact + related ---------- */}
      <div className="mx-auto max-w-6xl space-y-16 px-4 pb-16 sm:px-6 sm:pb-20">
        <BlogCta locale={locale} location="blog_post" />
        {related.length > 0 && (
          <section>
            <h2 className="mb-6 text-2xl font-bold text-slate-900">{copy.related}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.id} post={p} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </div>
    </BlogShell>
  );
}
