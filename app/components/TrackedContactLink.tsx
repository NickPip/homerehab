"use client";

import type { ReactNode } from "react";
import { trackCallClick, trackMessageClick } from "../lib/analytics";
import type { SiteLocale } from "../lib/locales";
import { PHONE_E164, whatsAppUrl } from "../lib/site";

export default function TrackedContactLink({
  channel,
  locale = "ka",
  location,
  className,
  children,
}: {
  channel: "phone" | "whatsapp";
  locale?: SiteLocale;
  location: string;
  className: string;
  children: ReactNode;
}) {
  const isWhatsApp = channel === "whatsapp";

  return (
    <a
      href={isWhatsApp ? whatsAppUrl(locale) : `tel:${PHONE_E164}`}
      target={isWhatsApp ? "_blank" : undefined}
      rel={isWhatsApp ? "noopener noreferrer" : undefined}
      onClick={() =>
        isWhatsApp ? trackMessageClick("whatsapp", location) : trackCallClick(location)
      }
      className={className}
    >
      {children}
    </a>
  );
}
