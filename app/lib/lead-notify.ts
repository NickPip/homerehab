import "server-only";

/**
 * Tells the owner about a new callback request. Two channels, each turned on by its environment
 * variables, so either, both or neither can be used:
 *
 * - Telegram: TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID. Free, and arrives as a phone notification.
 * - Email through Resend: RESEND_API_KEY, LEAD_NOTIFY_EMAIL (where to send) and optionally
 *   LEAD_NOTIFY_FROM (a sender on a domain verified in Resend).
 *
 * The request is already saved before this runs, so a failed notification never loses a lead: it
 * is recorded on the request and the request still shows as "New" in the admin.
 */

export type LeadSummary = {
  id: number | string;
  name: string;
  phone: string;
  district?: string | null;
  message?: string | null;
  locale: string;
  page?: string | null;
};

export type NotifyResult = { channels: string[]; errors: string[] };

const TIMEOUT_MS = 5000;

function adminUrl(id: LeadSummary["id"]) {
  const base =
    process.env.LEAD_ADMIN_BASE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && process.env.VERCEL_ENV === "production"
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_BRANCH_URL
        ? `https://${process.env.VERCEL_BRANCH_URL}`
        : "");
  return base ? `${base}/admin/collections/leads/${id}` : "";
}

function textLines(lead: LeadSummary) {
  const env = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production" ? ` [${process.env.VERCEL_ENV}]` : "";
  return [
    `New callback request${env}`,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    lead.district ? `District: ${lead.district}` : "",
    lead.message ? `Problem: ${lead.message}` : "",
    `Language: ${lead.locale}`,
    adminUrl(lead.id),
  ].filter(Boolean);
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function post(url: string, init: RequestInit) {
  const response = await fetch(url, { ...init, method: "POST", signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`${response.status} ${body.slice(0, 200)}`);
  }
}

async function sendTelegram(lead: LeadSummary) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;
  await post(`https://api.telegram.org/bot${token}/sendMessage`, {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: textLines(lead).join("\n"), disable_web_page_preview: true }),
  });
  return true;
}

async function sendEmail(lead: LeadSummary) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!key || !to) return false;
  const lines = textLines(lead);
  await post("https://api.resend.com/emails", {
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      from: process.env.LEAD_NOTIFY_FROM || "HomeRehab <onboarding@resend.dev>",
      to: to.split(",").map((address) => address.trim()).filter(Boolean),
      subject: `Callback request: ${lead.name}, ${lead.phone}`,
      text: lines.join("\n"),
      html: lines.map((line) => `<p>${escapeHtml(line)}</p>`).join(""),
    }),
  });
  return true;
}

export async function notifyOwner(lead: LeadSummary): Promise<NotifyResult> {
  const attempts = [
    ["telegram", sendTelegram],
    ["email", sendEmail],
  ] as const;
  const results = await Promise.allSettled(attempts.map(([, send]) => send(lead)));
  const channels: string[] = [];
  const errors: string[] = [];
  results.forEach((result, index) => {
    const name = attempts[index][0];
    if (result.status === "fulfilled") {
      if (result.value) channels.push(name);
    } else {
      errors.push(`${name}: ${result.reason instanceof Error ? result.reason.message : String(result.reason)}`);
    }
  });
  if (!channels.length && !errors.length) errors.push("no notification channel configured");
  return { channels, errors };
}
