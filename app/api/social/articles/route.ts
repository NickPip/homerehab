import { getPayload } from "payload";
import config from "@payload-config";
import { convertMarkdownToLexical, editorConfigFactory } from "@payloadcms/richtext-lexical";
import { bodySignatureMatches } from "../../../lib/social";
import { slugify } from "../../../../cms/fields/slug";
import { SITE_URL } from "../../../lib/site";

/**
 * Publishes one of the daily AI articles after the owner or a specialist picked it in the Home
 * Rehab Telegram chat. That tap is the medical review: the post is saved as "Written by AI" with
 * the reviewer set, so the Posts rule (no AI post goes live without a reviewer) still holds.
 *
 * Only the social media agent (atomic-social) can call this: the body is signed with the shared
 * SOCIAL_WEBHOOK_SECRET (header x-social-signature: sha256=<hex>) and carries a time, so an old
 * call can't be replayed. It only ever creates a new Georgian post; it can't change or delete one.
 *
 *   POST /api/social/articles
 *   {"project":"homerehab","event":"article.publish","ts":<ms>,"by":"<who tapped>",
 *    "article":{"slug","title","excerpt","markdown","facebook"}}
 *
 * The reviewer saved on the post is the admin user whose email is in SOCIAL_REVIEWER_EMAIL.
 * Without it nothing is published. The site's own "post published" call to the agent is skipped
 * for these posts, because the agent posts them to Facebook itself right after.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_AGE_MS = 5 * 60 * 1000;

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const raw = await request.text();
  if (!bodySignatureMatches(raw, request.headers.get("x-social-signature"))) {
    return json({ ok: false, error: "forbidden" }, 403);
  }
  let body: Record<string, any>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }
  if (body?.project !== "homerehab" || body?.event !== "article.publish") {
    return json({ ok: false, error: "wrong_event" }, 400);
  }
  if (typeof body.ts !== "number" || Math.abs(Date.now() - body.ts) > MAX_AGE_MS) {
    return json({ ok: false, error: "expired" }, 400);
  }

  const article = body.article ?? {};
  const slug = slugify(text(article.slug, 80));
  const title = text(article.title, 200);
  const excerpt = text(article.excerpt, 300);
  const markdown = text(article.markdown, 40000);
  const facebook = text(article.facebook, 2000);
  const by = text(body.by, 80);
  if (!slug || !title || markdown.length < 200) return json({ ok: false, error: "incomplete_article" }, 422);

  const reviewerEmail = process.env.SOCIAL_REVIEWER_EMAIL?.trim().toLowerCase();
  if (!reviewerEmail) return json({ ok: false, error: "no_reviewer_configured" }, 503);

  const payload = await getPayload({ config });
  const reviewers = await payload.find({
    collection: "users",
    where: { email: { equals: reviewerEmail } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  const reviewer = reviewers.docs[0];
  if (!reviewer) return json({ ok: false, error: "reviewer_not_found" }, 503);

  // Never overwrite: a post with this slug, published or draft, means it was done already.
  const existing = await payload.find({
    collection: "posts",
    where: { slug: { equals: slug } },
    draft: true,
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  if (existing.docs.length > 0) return json({ ok: false, error: "already_exists", slug }, 409);

  const editorConfig = await editorConfigFactory.default({ config: payload.config });
  const content = convertMarkdownToLexical({ editorConfig, markdown });
  const now = new Date().toISOString();

  const post = await payload.create({
    collection: "posts",
    locale: "ka",
    overrideAccess: true,
    context: { skipSocialNotify: true },
    data: {
      title,
      excerpt: excerpt || undefined,
      content: content as any,
      slug,
      facebookPost: facebook || undefined,
      aiGenerated: true,
      reviewedBy: reviewer.id,
      reviewedAt: now,
      publishedAt: now,
      _status: "published",
    },
  });
  payload.logger.info(`Daily article "${slug}" published from Telegram${by ? ` by ${by}` : ""}`);
  return json({ ok: true, id: String(post.id), slug, url: `${SITE_URL}/blog/${slug}` });
}
