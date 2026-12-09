"use client";

import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { trackCallbackRequest, trackCallClick, trackMessageClick } from "../lib/analytics";
import { m } from "motion/react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { getVisitSource } from "../lib/visit-source";
import { CheckCircle2, Loader2, Phone, Send } from "lucide-react";
import {
  PHONE_DISPLAY,
  PHONE_E164,
  districtNames,
  WHATSAPP_BASE_URL,
  whatsAppUrl,
} from "../lib/site";

/**
 * Callback request form. Submissions go to /api/callback, which stores the request in the CMS and
 * notifies the owner. If that fails (network, server or database down), the form falls back to the
 * old behaviour and hands the composed message to WhatsApp, so a lead is never silently dropped.
 * With JavaScript off, the form's action still opens WhatsApp.
 */
export default function CallbackForm() {
  const { t, siteLocale } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [composedUrl, setComposedUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const composeWhatsAppUrl = () => {
    // The message is written from the patient's side. Reusing the form's own labels made it read
    // backwards — "call us out" and "your name" are the page addressing the patient, not the
    // patient addressing the clinic.
    const lines = [
      t("callback.messageIntro"),
      name && `${t("callback.messageName")}: ${name}`,
      phone && `${t("callback.messagePhone")}: ${phone}`,
      district && `${t("callback.messageDistrict")}: ${district}`,
      message && `${t("callback.messageProblem")}: ${message}`,
    ].filter(Boolean);
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setComposedUrl(null);
    try {
      const response = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          district,
          message,
          website,
          locale: siteLocale,
          page: window.location.pathname,
          source: getVisitSource(),
        }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean } | null;
      if (!response.ok || !result?.ok) throw new Error(`callback request failed: ${response.status}`);
      trackCallbackRequest(siteLocale);
      setStatus("sent");
    } catch {
      // Saving failed: offer WhatsApp with the request already written. A link the patient taps,
      // not window.open, because browsers block pop-ups opened after an await.
      setComposedUrl(composeWhatsAppUrl());
      setStatus("failed");
    }
  };

  const field =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-400 focus:border-[#2C6B8E] focus:outline-none focus:ring-2 focus:ring-[#2C6B8E]/30 min-h-[48px]";
  const label = "block text-sm font-medium text-gray-700 mb-1.5";

  return (
    <section id="callback" className="bg-white py-20 sm:py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <m.div
          className="text-center mb-8 sm:mb-10"
          initial={prefersReducedMotion ? { y: 0 } : { y: 20 }}
          whileInView={prefersReducedMotion ? {} : { y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#4A9D5F]/10 text-[#4A9D5F] rounded-full text-sm font-semibold mb-4">
            <Phone className="w-4 h-4" aria-hidden="true" />
            {t("callback.badge")}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {t("callback.title")}
          </h2>
          <p className="text-base text-gray-600 max-w-xl mx-auto">
            {t("callback.subtitle")}
          </p>
        </m.div>

        <m.form
          onSubmit={handleSubmit}
          onChange={() => {
            if (status === "failed") setStatus("idle");
            setComposedUrl(null);
          }}
          action={whatsAppUrl(siteLocale)}
          method="get"
          target="_blank"
          className="relative rounded-2xl border border-gray-200 bg-gray-50/70 p-6 sm:p-8 shadow-sm"
          initial={prefersReducedMotion ? { y: 0 } : { y: 16 }}
          whileInView={prefersReducedMotion ? {} : { y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
            <div>
              <label className={label} htmlFor="callback-name">
                {t("callback.nameLabel")}
              </label>
              <input
                id="callback-name"
                type="text"
                autoComplete="name"
                required
                pattern={String.raw`.*\S.*`}
                value={name}
                onInvalid={(event) => event.currentTarget.setCustomValidity(t("callback.nameError"))}
                onChange={(event) => {
                  event.currentTarget.setCustomValidity("");
                  setName(event.currentTarget.value);
                }}
                placeholder={t("callback.namePlaceholder")}
                className={field}
              />
            </div>
            <div>
              <label className={label} htmlFor="callback-phone">
                {t("callback.phoneLabel")}
              </label>
              <input
                id="callback-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                pattern={String.raw`\+?(?:[\s\(\)\-]*[0-9]){7,15}[\s\(\)\-]*`}
                value={phone}
                onInvalid={(event) => {
                  const field = event.currentTarget;
                  field.setCustomValidity(field.validity.valueMissing
                    ? t("callback.phoneRequired")
                    : t("callback.phoneError"));
                }}
                onChange={(event) => {
                  event.currentTarget.setCustomValidity("");
                  setPhone(event.currentTarget.value);
                }}
                placeholder={t("callback.phonePlaceholder")}
                className={field}
              />
            </div>
          </div>

          <div className="mb-4 sm:mb-5">
            <label className={label} htmlFor="callback-district">
              {t("callback.districtLabel")}
            </label>
            <select
              id="callback-district"
              value={district}
              onChange={(event) => setDistrict(event.target.value)}
              className={field}
            >
              <option value="">{t("callback.districtPlaceholder")}</option>
              {districtNames(siteLocale).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-5 sm:mb-6">
            <label className={label} htmlFor="callback-message">
              {t("callback.messageLabel")}
            </label>
            <textarea
              id="callback-message"
              rows={3}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={t("callback.messagePlaceholder")}
              className={`${field} resize-y`}
            />
          </div>

          {/* Honeypot for spam bots: hidden from people and screen readers. */}
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="callback-website">Website</label>
            <input
              id="callback-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          {status === "sent" ? (
            <div role="status" className="flex items-start gap-3 rounded-xl bg-[#4A9D5F]/10 p-4 text-gray-800">
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-[#1e6f3c]" aria-hidden="true" />
              <div>
                <p className="font-semibold">{t("callback.successTitle")}</p>
                <p className="mt-1 text-sm">{t("callback.successText")}</p>
              </div>
            </div>
          ) : (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              aria-busy={status === "sending"}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1e6f3c] px-6 py-3 font-semibold text-white shadow-md transition-all hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-[#1e6f3c] focus:ring-offset-2 disabled:cursor-wait disabled:opacity-70 min-h-[48px]"
            >
              {status === "sending" ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{t(status === "sending" ? "callback.sending" : "callback.submit")}</span>
            </button>
            <span className="text-sm text-gray-500 text-center sm:text-left">
              {t("callback.or")}
            </span>
            <a
              href={`tel:${PHONE_E164}`}
              onClick={() => trackCallClick("callback_form")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#227243] px-6 py-3 font-semibold text-white shadow-md transition-all hover:bg-[#1b6038] focus:outline-none focus:ring-2 focus:ring-[#227243] focus:ring-offset-2 min-h-[48px]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
          )}
          <p className="mt-4 text-xs text-gray-500">{t("callback.hint")}</p>
          {status === "failed" && composedUrl && (
            <div role="alert" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
              <p>{t("callback.errorText")}</p>
              <a
                href={composedUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMessageClick("whatsapp", "callback_form_fallback")}
                className="mt-2 inline-block font-semibold text-[#2C6B8E] underline underline-offset-2"
              >
                {t("callback.fallback")}
              </a>
            </div>
          )}
        </m.form>
      </div>
    </section>
  );
}
