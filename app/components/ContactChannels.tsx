"use client";

import { MessageCircle, Phone } from "lucide-react";
import { trackCallClick, trackMessageClick } from "../lib/analytics";
import { useLanguage } from "../contexts/LanguageContext";
import { PHONE_DISPLAY, PHONE_E164, VIBER_URL, whatsAppUrl } from "../lib/site";

export default function ContactChannels({
  location,
  showCall = true,
}: {
  location: string;
  /** Leave the call button out where one is already on screen, e.g. the mobile menu under the header. */
  showCall?: boolean;
}) {
  const { t, siteLocale } = useLanguage();

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      {showCall && (
        <a
          href={`tel:${PHONE_E164}`}
          onClick={() => trackCallClick(location)}
          aria-label={`${t("contactChannels.call")} ${PHONE_DISPLAY}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#227243] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1b6038] active:bg-[#174f30] focus:outline-none focus:ring-2 focus:ring-[#227243] focus:ring-offset-2 min-h-[44px]"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>{t("contactChannels.call")}</span>
        </a>
      )}
      <a
        href={whatsAppUrl(siteLocale)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackMessageClick("whatsapp", location)}
        aria-label="WhatsApp"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1e6f3c] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-[#1e6f3c] focus:ring-offset-2 min-h-[44px]"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href={VIBER_URL}
        onClick={() => trackMessageClick("viber", location)}
        aria-label="Viber"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5842bf] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-[#5842bf] focus:ring-offset-2 min-h-[44px]"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>Viber</span>
      </a>
    </div>
  );
}
