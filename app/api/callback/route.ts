import { getPayload } from "payload";
import config from "@payload-config";
import { siteLocales, type SiteLocale } from "../../lib/locales";
import { notifyOwner } from "../../lib/lead-notify";
import { describeVisitSource } from "../../lib/visit-source";

/**
 * Receives the callback form. Saves the request in the database first, then tells the owner by
 * Telegram and/or email. The form only reports success once the request is saved; if saving fails
 * it falls back to WhatsApp, so a lead is never silently dropped.
 */

export const dynamic = "force-dynamic";
export const maxDuration = 15;

const PHONE_PATTERN = /^\+?(?:[\s()-]*[0-9]){7,15}[\s()-]*$/;
/** A second submission from the same phone within this window is treated as a double click. */
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }
  if (!body || typeof body !== "object") return json({ ok: false, error: "invalid_json" }, 400);

  // Honeypot: a field hidden from people. Bots fill it in; pretend it worked and store nothing.
  if (text(body.website, 200)) return json({ ok: true });

  const name = text(body.name, 100);
  const phone = text(body.phone, 40);
  const district = text(body.district, 100);
  const message = text(body.message, 2000);
  const page = text(body.page, 300);
  const source = describeVisitSource(body.source).slice(0, 120);
  const locale: SiteLocale = siteLocales.includes(body.locale as SiteLocale) ? (body.locale as SiteLocale) : "ka";

  if (!name) return json({ ok: false, error: "name_required" }, 422);
  if (!PHONE_PATTERN.test(phone)) return json({ ok: false, error: "phone_invalid" }, 422);

  const payload = await getPayload({ config });

  const recent = await payload.find({
    collection: "leads",
    overrideAccess: true,
    depth: 0,
    limit: 1,
    where: {
      and: [
        { phone: { equals: phone } },
        { createdAt: { greater_than: new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString() } },
      ],
    },
  });
  if (recent.totalDocs > 0) return json({ ok: true, duplicate: true });

  const lead = await payload.create({
    collection: "leads",
    overrideAccess: true,
    data: { name, phone, district, message, locale, page, source, status: "new" },
  });

  const { channels, errors } = await notifyOwner({ ...lead, locale });
  if (errors.length) payload.logger.error({ msg: "Callback request notification failed", leadId: lead.id, errors });
  await payload
    .update({
      collection: "leads",
      id: lead.id,
      overrideAccess: true,
      data: {
        notification: {
          sentAt: channels.length ? new Date().toISOString() : null,
          channels: channels.join(", ") || null,
          error: errors.join("; ").slice(0, 500) || null,
        },
      },
    })
    .catch((error) => payload.logger.error({ msg: "Could not record notification result", leadId: lead.id, err: error }));

  return json({ ok: true });
}
