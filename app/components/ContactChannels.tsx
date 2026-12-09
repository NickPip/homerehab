"use client";

import { MessageCircle, Phone } from "lucide-react";
import { trackCallClick, trackMessageClick } from "../lib/analytics";
import { useLanguage } from "../contexts/LanguageContext";
import { PHONE_DISPLAY, PHONE_E164, VIBER_URL, whatsAppUrl } from "../lib/site";
import { buttonClass, messengerIconClass } from "./ui/button";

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
          className={buttonClass("primary", "sm")}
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
        className={buttonClass("secondary", "sm")}
      >
        <MessageCircle className={`w-4 h-4 ${messengerIconClass.whatsapp}`} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href={VIBER_URL}
        onClick={() => trackMessageClick("viber", location)}
        aria-label="Viber"
        className={buttonClass("secondary", "sm")}
      >
        <MessageCircle className={`w-4 h-4 ${messengerIconClass.viber}`} aria-hidden="true" />
        <span>Viber</span>
      </a>
    </div>
  );
}
