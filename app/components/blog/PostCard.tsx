import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import FramedImage from "./FramedImage";
import { blogCopy, categoriesOf, formatDate, mediaOf, type Post } from "../../lib/blog";
import { readingMinutes } from "../../lib/blog-content";
import { blogPath, type SiteLocale } from "../../lib/locales";

/** Blog list card. `featured` is the large side-by-side version used for the newest post. */
export default function PostCard({
  post,
  locale,
  featured = false,
}: {
  post: Post;
  locale: SiteLocale;
  featured?: boolean;
}) {
  const copy = blogCopy[locale];
  const image = mediaOf(post.heroImage);
  const href = blogPath(locale, post.slug);
  const category = categoriesOf(post)[0];
  // A specialist set in the admin, or a daily article a doctor picked in Telegram (shown without a name).
  const reviewed = Boolean(post.reviewedBy || post.reviewedInTelegramBy);
  const reviewedLabel = post.reviewedBy ? copy.reviewedBadge : copy.reviewedByDoctors;

  return (
    <article
      className={`group relative flex h-full overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2C6B8E]/30 hover:shadow-xl hover:shadow-[#2C6B8E]/5 ${
        featured ? "flex-col lg:flex-row" : "flex-col"
      }`}
    >
      {image?.url && (
        <FramedImage
          src={image.sizes?.card?.url ?? image.url}
          alt={image.alt}
          aspect={featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]" : "aspect-[16/10]"}
          className={featured ? "lg:w-[55%] lg:shrink-0" : ""}
          priority={featured}
          sizes={featured ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
        />
      )}
      <div className={`flex flex-1 flex-col ${featured ? "p-6 sm:p-8 lg:p-10" : "p-6"}`}>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
          {featured && (
            <span className="rounded-full bg-[#4A9D5F] px-3 py-1 text-white">{copy.latest}</span>
          )}
          {category && (
            <span className="rounded-full bg-[#2C6B8E]/10 px-3 py-1 text-[#2C6B8E]">{category.title}</span>
          )}
        </div>
        <h2 className={`font-bold leading-snug text-slate-900 ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          {/* The whole card is clickable through this link's ::after. */}
          <Link href={href} className="after:absolute after:inset-0 group-hover:text-[#2C6B8E]">
            {post.title}
          </Link>
        </h2>
        {post.excerpt && (
          <p className={`mt-3 leading-relaxed text-slate-600 ${featured ? "text-base sm:text-lg line-clamp-4" : "line-clamp-3"}`}>
            {post.excerpt}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-5 text-sm text-slate-500">
          {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>}
          <span aria-hidden="true">·</span>
          <span>{copy.minRead(readingMinutes(post.content))}</span>
          {reviewed && (
            <span className="inline-flex items-center gap-1 text-[#227243]" title={reviewedLabel}>
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{reviewedLabel}</span>
            </span>
          )}
          {featured && (
            <span className="ml-auto inline-flex items-center gap-1 font-semibold text-[#2C6B8E]">
              {copy.readMore}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
