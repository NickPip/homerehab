"use client";

import type { ReactNode } from "react";
import { trackCallClick, trackMessageClick } from "../lib/analytics";
import { PHONE_E164, WHATSAPP_URL } from "../lib/site";

export default function TrackedContactLink({
  channel,
  location,
  className,
  children,
}: {
  channel: "phone" | "whatsapp";
  location: string;
  className: string;
  children: ReactNode;
}) {
  const isWhatsApp = channel === "whatsapp";

  return (
    <a
      href={isWhatsApp ? WHATSAPP_URL : `tel:${PHONE_E164}`}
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
