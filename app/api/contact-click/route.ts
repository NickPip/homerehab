import { environmentTag, sendTelegramText } from "../../lib/lead-notify";
import { describeVisitSource } from "../../lib/visit-source";

/**
 * Receives a beacon when a visitor taps a call, WhatsApp or Viber button and tells the owner on
 * Telegram. There is no phone number to pass on (the tap opens the visitor's own phone or app), so
 * this only shows activity. Bots are ignored and repeat taps are throttled, so a crawler or a
 * nervous double tap doesn't flood the chat.
 */

export const dynamic = "force-dynamic";
export const maxDuration = 10;

const CHANNELS: Record<string, string> = { call: "📞 Call", whatsapp: "💬 WhatsApp", viber: "💜 Viber" };
const BOT_UA = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|whatsapp\/|telegrambot/i;

/** One alert per visitor per channel in this window. */
const PER_VISITOR_MS = 2 * 60 * 1000;
/** And at most this many alerts per server instance per minute, whatever the source. */
const MAX_PER_MINUTE = 10;

// In-memory, so each serverless instance has its own counters. Good enough to stop bursts; it is
// not meant to be an exact limit.
const lastByVisitor = new Map<string, number>();
let windowStart = 0;
let windowCount = 0;

function noContent() {
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const userAgent = request.headers.get("user-agent") || "";
  if (!userAgent || BOT_UA.test(userAgent)) return noContent();

  // Only from our own pages: browsers always send Origin with sendBeacon POSTs.
  const origin = request.headers.get("origin");
  if (!origin || new URL(origin).host !== new URL(request.url).host) return noContent();

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return noContent();
  }
  const channel = text(body?.channel, 20);
  if (!CHANNELS[channel]) return noContent();
  const location = text(body?.location, 60);
  const page = text(body?.page, 200);

  const now = Date.now();
  const visitor = `${request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"}|${channel}`;
  if (now - (lastByVisitor.get(visitor) ?? 0) < PER_VISITOR_MS) return noContent();
  if (now - windowStart > 60_000) {
    windowStart = now;
    windowCount = 0;
  }
  if (windowCount >= MAX_PER_MINUTE) return noContent();
  windowCount += 1;
  lastByVisitor.set(visitor, now);
  if (lastByVisitor.size > 5000) lastByVisitor.clear();

  const lines = [
    `${CHANNELS[channel]} button tapped${environmentTag()}`,
    `Came from: ${describeVisitSource(body?.source)}`,
    `Page: ${page || "/"}`,
    location ? `Button: ${location}` : "",
    "No phone number: the visitor may call or write to you now.",
  ].filter(Boolean);
  try {
    await sendTelegramText(lines.join("\n"));
  } catch (error) {
    console.error("Contact click notification failed", error);
  }
  return noContent();
}
