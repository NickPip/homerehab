import "server-only";
import { createHmac, timingSafeEqual } from "crypto";

/**
 * Signatures shared with the social media agent (atomic-social). Both sides hold the same random
 * string: SOCIAL_WEBHOOK_SECRET here, CMS_SECRET_HOMEREHAB there. It is never sent, only used to
 * sign: the site signs "a post was published", the agent signs "publish this article" and the
 * titles it prints on share cards.
 */
const secret = () => process.env.SOCIAL_WEBHOOK_SECRET ?? "";

function same(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** `x-social-signature: sha256=<hex>` over the raw request body. */
export function bodySignatureMatches(raw: string, header: string | null) {
  const key = secret();
  if (!key || !header) return false;
  return same(`sha256=${createHmac("sha256", key).update(raw).digest("hex")}`, header);
}

/** The 32-hex signature the agent puts on an unpublished title (?t=…&s=…). */
export function cardSignatureMatches(title: string, signature: string) {
  const key = secret();
  if (!key || !title || !/^[0-9a-f]{32}$/.test(signature)) return false;
  return same(createHmac("sha256", key).update(`card:${title}`).digest("hex").slice(0, 32), signature);
}
