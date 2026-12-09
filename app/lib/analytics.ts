import { sendGAEvent } from "@next/third-parties/google";
import { getVisitSource } from "./visit-source";

/** Google Analytics 4 measurement ID (G-XXXXXXXXXX). Set NEXT_PUBLIC_GA_ID in the environment. */
/** `|| undefined` so an empty value in .env.local counts as "not set" (an empty string would render
 * as a stray text node inside <head> and break hydration). */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || undefined;

/**
 * Tells the owner on Telegram that someone tapped a call, WhatsApp or Viber button. The visitor's
 * number isn't known (the tap opens their phone or app), so this only shows activity. sendBeacon
 * survives the page being left for the dialler or messenger.
 */
function notifyContactClick(channel: string, location: string) {
  if (typeof navigator === "undefined" || !navigator.sendBeacon) return;
  const body = JSON.stringify({
    channel,
    location,
    page: window.location.pathname,
    source: getVisitSource(),
  });
  navigator.sendBeacon("/api/contact-click", new Blob([body], { type: "application/json" }));
}

/** Reports a click on a "call" link so phone leads show up in GA4 as the `call_click` event. */
export function trackCallClick(location: string) {
  notifyContactClick("call", location);
  if (!GA_ID) return;
  sendGAEvent("event", "call_click", { location });
}

/** Reports a click on a messaging channel (WhatsApp, Viber) as a `message_click` event. */
export function trackMessageClick(channel: string, location: string) {
  notifyContactClick(channel, location);
  if (!GA_ID) return;
  sendGAEvent("event", "message_click", { channel, location });
}

/** Reports a callback request saved through the form, as the GA4 `generate_lead` event. */
export function trackCallbackRequest(language: string) {
  if (!GA_ID) return;
  sendGAEvent("event", "generate_lead", { method: "callback_form", language });
}
