import { createHmac } from "crypto";
import type { CollectionAfterChangeHook } from "payload";

/**
 * Tells the social media agent (atomic-social, shared with atomimpact) that a post was published,
 * so the owner gets it in Telegram with "Post to Facebook / Skip". Nothing is posted without that
 * tap, and the agent reads the post back from this site's public API, so it only ever shares what
 * visitors can already see.
 *
 * Off unless both env vars are set (set them on production only):
 *   SOCIAL_WEBHOOK_URL     https://<atomic-social>/api/cms
 *   SOCIAL_WEBHOOK_SECRET  the same random string as CMS_SECRET_HOMEREHAB in atomic-social
 *
 * Runs only the first time a post is published: re-publishing after an edit doesn't ask again.
 * A failed call never blocks publishing.
 */
export const notifySocialOnPublish: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  const url = process.env.SOCIAL_WEBHOOK_URL;
  const secret = process.env.SOCIAL_WEBHOOK_SECRET;
  if (!url || !secret) return doc;
  // Daily articles published from Telegram (app/api/social/articles): the agent posts them itself.
  if (req.context?.skipSocialNotify) return doc;
  if (doc?._status !== "published" || previousDoc?._status === "published") return doc;
  // A draft edit of a live post is re-published from "draft" too; only the first publish counts.
  const published = await req.payload.findVersions({
    collection: "posts",
    where: { and: [{ parent: { equals: doc.id } }, { "version._status": { equals: "published" } }] },
    limit: 2,
    depth: 0,
    pagination: false,
    req,
  });
  if (published.docs.length > 1) return doc;

  const body = JSON.stringify({ project: "homerehab", event: "post.published", id: String(doc.id) });
  const signature = `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-cms-signature": signature },
      body,
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) req.payload.logger.warn(`Social agent answered ${response.status} for post ${doc.id}`);
  } catch (error) {
    req.payload.logger.warn(`Social agent not reached for post ${doc.id}: ${String(error)}`);
  }
  return doc;
};
