/**
 * Where a visitor came from (Google search, Google Maps, an ad, Facebook...), so callback requests
 * and contact-button alerts can say it. Captured once per browser tab session on the first page the
 * visitor lands on, because later pages only have our own site as referrer.
 *
 * Note: a tap on the Call button inside Google Search or Maps themselves never reaches the site, so
 * it can't be reported here.
 */

export type VisitSource = {
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  gclid?: boolean;
};

const STORAGE_KEY = "homerehab-visit-source";

/** Call on every page load; only the first call in a tab session records anything. */
export function captureVisitSource() {
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    let referrer = "";
    if (document.referrer) {
      const url = new URL(document.referrer);
      if (url.host !== window.location.host) referrer = `${url.host}${url.pathname}`.slice(0, 200);
    }
    const source: VisitSource = {
      referrer: referrer || undefined,
      utmSource: params.get("utm_source")?.slice(0, 60) || undefined,
      utmMedium: params.get("utm_medium")?.slice(0, 60) || undefined,
      utmCampaign: params.get("utm_campaign")?.slice(0, 60) || undefined,
      gclid: params.has("gclid") || params.has("gbraid") || params.has("wbraid") || undefined,
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(source));
  } catch {
    // Storage blocked (private mode, embedded browser): the alert just says "unknown".
  }
}

export function getVisitSource(): VisitSource | null {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as VisitSource) : null;
  } catch {
    return null;
  }
}

function clean(value: unknown, max = 60) {
  return typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";
}

/** A short human label, e.g. "Google search", "Google Maps", "Google Ads", "facebook.com", "Direct". */
export function describeVisitSource(raw: unknown): string {
  if (!raw || typeof raw !== "object") return "Unknown";
  const source = raw as Record<string, unknown>;
  const utmSource = clean(source.utmSource).toLowerCase();
  const utmMedium = clean(source.utmMedium).toLowerCase();
  const campaign = clean(source.utmCampaign);
  const referrer = clean(source.referrer, 200).toLowerCase();
  const host = referrer.split("/")[0].replace(/^www\./, "");
  const withCampaign = (label: string) => (campaign ? `${label} (${campaign})` : label);

  if (source.gclid === true || ["cpc", "ppc", "paid"].includes(utmMedium)) return withCampaign("Google Ads");
  if (["gbp", "google_business", "google_business_profile", "gmb"].includes(utmSource) || utmMedium === "gbp")
    return "Google Business Profile";
  if (utmSource) return withCampaign(utmMedium ? `${utmSource} / ${utmMedium}` : utmSource);
  if (!host) return "Direct (typed the address, bookmark or an app)";
  if (/(^|\.)google\.[a-z.]+$/.test(host) || host === "maps.app.goo.gl") {
    return referrer.includes("/maps") || host.startsWith("maps.") || host === "maps.app.goo.gl"
      ? "Google Maps"
      : "Google search";
  }
  if (/(^|\.)(facebook|fb)\.com$/.test(host) || host === "l.facebook.com" || host === "m.facebook.com") return "Facebook";
  if (/(^|\.)instagram\.com$/.test(host)) return "Instagram";
  if (/(^|\.)bing\.com$/.test(host)) return "Bing";
  if (/(^|\.)yandex\.[a-z]+$/.test(host)) return "Yandex";
  return host;
}
