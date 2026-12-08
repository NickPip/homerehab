"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

const button =
  "inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:border-[#2C6B8E] hover:text-[#2C6B8E]";

export default function ShareButtons({
  url,
  title,
  label,
  copyLabel,
  copiedLabel,
}: {
  url: string;
  title: string;
  label: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const text = encodeURIComponent(`${title} ${url}`);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-slate-500">{label}</span>
      <a className={button} href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
        Facebook
      </a>
      <a className={button} href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <a className={button} href={`viber://forward?text=${text}`}>
        Viber
      </a>
      <button
        type="button"
        className={button}
        aria-label={copied ? copiedLabel : copyLabel}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            // Clipboard can be blocked (e.g. in an embedded browser); nothing else to do.
          }
        }}
      >
        {copied ? <Check className="h-4 w-4 text-[#227243]" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
        <span className="sr-only sm:not-sr-only">{copied ? copiedLabel : copyLabel}</span>
      </button>
    </div>
  );
}
